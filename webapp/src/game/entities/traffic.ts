import { LANE_OFFSET } from '../data/city';
import { VEHICLE_SPECS } from '../data/vehicles';
import { clamp, dist, wrapAngle } from '../math';
import type { PlayerState, VehicleState } from '../types';
import type { RoadGraph } from '../world/roadGraph';
import type { VehicleInput } from './vehicle';

/**
 * Pure-pursuit lane driving for AI civilian traffic.
 * Slows for turns, brakes for vehicles/player ahead, overtakes stopped blockers.
 */
export function computeTrafficInput(
  v: VehicleState,
  allVehicles: VehicleState[],
  player: PlayerState,
  graph: RoadGraph,
  dt: number,
  rng: () => number,
): VehicleInput {
  if (v.wrecked || v.parked || v.driverType === 'none') {
    return { throttle: 0, steer: 0, handbrake: true, horn: false };
  }

  // Ensure a valid target node
  if (v.aiPath.length < 2) {
    const start = graph.findNearestNode(v.x, v.z);
    const n = graph.nodes[start];
    const next = n.neighbors[Math.floor(rng() * n.neighbors.length) % n.neighbors.length];
    v.aiPath = [start, next];
    v.aiTargetNode = next;
  }

  const fromId = v.aiPath[0];
  const toId = v.aiPath[1];
  const fromNode = graph.nodes[fromId];
  const toNode = graph.nodes[toId];
  const segX = toNode.x - fromNode.x;
  const segZ = toNode.z - fromNode.z;
  const segLen = Math.hypot(segX, segZ) || 1;
  const dirX = segX / segLen;
  const dirZ = segZ / segLen;
  const rightX = -dirZ;
  const rightZ = dirX;

  // Overtake offset decay
  if (v.aiOvertakeTimer > 0) {
    v.aiOvertakeTimer -= dt;
    if (v.aiOvertakeTimer <= 0) v.aiOvertakeSide = 0;
  }
  const laneOff = LANE_OFFSET + v.aiOvertakeSide * 3.0;

  // Lookahead point along segment
  const relX = v.x - fromNode.x;
  const relZ = v.z - fromNode.z;
  const proj = relX * dirX + relZ * dirZ;
  const lookDist = clamp(Math.abs(v.speed) * 0.9 + 8, 8, 20);
  const targetProj = Math.min(segLen, proj + lookDist);
  const tx = fromNode.x + dirX * targetProj + rightX * laneOff;
  const tz = fromNode.z + dirZ * targetProj + rightZ * laneOff;

  // Advance intersection node when close
  if (segLen - proj < 12) {
    const candidates = toNode.neighbors.filter((nb) => nb !== fromId);
    const nextId =
      candidates.length > 0
        ? candidates[Math.floor(rng() * candidates.length) % candidates.length]
        : fromId;
    v.aiPath = [toId, nextId];
    v.aiTargetNode = nextId;
  }

  const desiredYaw = Math.atan2(tx - v.x, tz - v.z);
  const err = wrapAngle(desiredYaw - v.yaw);
  const steer = clamp(-err * 1.9, -1, 1);

  const spec = VEHICLE_SPECS[v.kind];
  const cruiseSpeed = Math.min(spec.maxSpeed * 0.48, 12.5);
  const turnSlow = 1 - clamp(Math.abs(err) / 1.1, 0, 0.55);
  let targetSpeed = cruiseSpeed * turnSlow;

  // Obstacle detection ahead (ignores oncoming opposite-lane traffic & shoulder-parked cars!)
  const fx = Math.sin(v.yaw);
  const fz = Math.cos(v.yaw);
  let blockerDist = Infinity;
  let blockerSpeed = 0;
  let blockerStopped = false;
  let blockerLatSigned = 0;

  for (let i = 0; i < allVehicles.length; i++) {
    const other = allVehicles[i];
    if (other.id === v.id) continue;
    const dx = other.x - v.x;
    const dz = other.z - v.z;
    const fwd = dx * fx + dz * fz;
    if (fwd < 1.8 || fwd > 17) continue;
    // Ignore oncoming opposite-direction cars so two-way lanes never deadlock!
    const otherDot = Math.sin(other.yaw) * fx + Math.cos(other.yaw) * fz;
    if (!other.parked && otherDot < -0.25) continue;
    const latSigned = -dx * fz + dz * fx;
    const lat = Math.abs(latSigned);
    const laneTol = other.parked ? 1.95 : 2.35;
    if (lat < laneTol && fwd < blockerDist) {
      blockerDist = fwd;
      blockerSpeed = other.speed;
      blockerStopped = other.parked || Math.abs(other.speed) < 1.6;
      blockerLatSigned = latSigned;
    }
  }

  // Player on foot ahead
  if (player.inVehicleId === null) {
    const dx = player.x - v.x;
    const dz = player.z - v.z;
    const fwd = dx * fx + dz * fz;
    if (fwd > 0 && fwd < 13) {
      const lat = Math.abs(-dx * fz + dz * fx);
      if (lat < 1.9 && fwd < blockerDist) {
        blockerDist = fwd;
        blockerSpeed = 0;
        blockerStopped = false;
      }
    }
  }

  // Active timed unstick maneuver (holds reverse for 1.1s so cars reliably escape bumpers/curbs!)
  if (v.aiWaitTimer > 0) {
    v.aiWaitTimer -= dt;
    return { throttle: -0.75, steer: v.aiOvertakeSide >= 0 ? -0.85 : 0.85, handbrake: false, horn: false };
  }

  let horn = false;
  if (blockerStopped && blockerDist < 15) {
    // Dynamically overtake stopped blockers cleanly by shifting around the clear side!
    v.aiOvertakeSide = blockerLatSigned >= 0 ? -1.25 : 1.05;
    v.aiOvertakeTimer = 4.2;
    targetSpeed = Math.max(targetSpeed * 0.72, 6.5);
    if (blockerDist < 5.5) {
      targetSpeed = 0;
      horn = rng() < 0.25;
    }
  } else if (blockerDist < 7.2) {
    targetSpeed = Math.min(targetSpeed, Math.max(0, blockerSpeed * 0.8));
  } else if (blockerDist < 16) {
    targetSpeed = Math.min(targetSpeed, Math.max(4.0, blockerSpeed * 0.95));
  }

  // Stuck recovery with full 1.1s reverse+turn hold
  if (Math.abs(v.speed) < 0.8) {
    v.aiStuckTimer += dt;
    if (v.aiStuckTimer > 1.8) {
      v.aiStuckTimer = 0;
      v.aiWaitTimer = 1.1;
      v.aiOvertakeSide = v.aiOvertakeSide >= 0 ? -1.25 : 1.05;
      v.aiOvertakeTimer = 4.5;
      return { throttle: -0.75, steer: -steer, handbrake: false, horn: false };
    }
  } else {
    v.aiStuckTimer = Math.max(0, v.aiStuckTimer - dt);
  }

  let throttle = 0;
  if (v.speed < targetSpeed - 0.6) {
    throttle = clamp((targetSpeed - v.speed) * 0.25, 0.2, 0.85);
  } else if (v.speed > targetSpeed + 1.2) {
    throttle = -0.65;
  }

  return { throttle, steer, handbrake: targetSpeed === 0 && v.speed < 2, horn };
}

/**
 * Police pursuit AI: chases player aggressively, rams when player is in a vehicle,
 * pulls up short when player is on foot so two officers can disembark.
 */
export function computePoliceCarInput(
  v: VehicleState,
  player: PlayerState,
  targetX: number,
  targetZ: number,
  stars: number,
  dt: number,
): VehicleInput {
  if (v.wrecked || v.driverType !== 'police') {
    return { throttle: 0, steer: 0, handbrake: true, horn: false };
  }

  v.sirenOn = stars > 0;
  v.aiSirenPhase += dt * 7;

  const d = dist(v.x, v.z, targetX, targetZ);

  // Pull up short of player on foot so officers can get out
  if (player.inVehicleId === null && d < 12.5) {
    v.aiPulledUp = true;
    return { throttle: 0, steer: 0, handbrake: true, horn: false };
  }

  const desiredYaw = Math.atan2(targetX - v.x, targetZ - v.z);
  const err = wrapAngle(desiredYaw - v.yaw);
  const steer = clamp(-err * 2.2, -1, 1);

  const spec = VEHICLE_SPECS[v.kind];
  const chaseSpeed = Math.min(spec.maxSpeed * (0.68 + stars * 0.06), 28);
  const wantReverse = Math.abs(err) > 2.1 && d < 14;

  // Stuck unstick
  if (Math.abs(v.speed) < 1.0 && !wantReverse) {
    v.aiStuckTimer += dt;
    if (v.aiStuckTimer > 1.3) {
      v.aiStuckTimer = 0;
      return { throttle: -0.9, steer: -steer, handbrake: false, horn: false };
    }
  } else {
    v.aiStuckTimer = Math.max(0, v.aiStuckTimer - dt);
  }

  if (wantReverse) {
    return { throttle: -0.8, steer: -steer, handbrake: false, horn: false };
  }

  const throttle = v.speed < chaseSpeed ? 0.95 : 0.2;
  return { throttle, steer, handbrake: Math.abs(err) > 1.25 && v.speed > 10, horn: false };
}
