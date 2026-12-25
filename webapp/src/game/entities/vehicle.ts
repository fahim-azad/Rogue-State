import { CITY_CAR_BOUNDS, WORLD_BOUNDS } from '../data/city';
import { VEHICLE_SPECS } from '../data/vehicles';
import { clamp, lerp, pushCircleOutOfAABB } from '../math';
import type { AABB, GameEvent, VehicleState } from '../types';

export interface VehicleInput {
  throttle: number;  // -1..1
  steer: number;     // -1 left, +1 right
  handbrake: boolean;
  horn: boolean;
}

export function stepVehiclePhysics(
  v: VehicleState,
  input: VehicleInput,
  dt: number,
  colliders: AABB[],
  emit: (e: GameEvent) => void,
  isPlayerDriven: boolean,
): number {
  const spec = VEHICLE_SPECS[v.kind];
  v.hitFlash = Math.max(0, v.hitFlash - dt * 4);
  v.hornOn = !v.wrecked && input.horn;

  const sinY = Math.sin(v.yaw);
  const cosY = Math.cos(v.yaw);
  const fx = sinY;
  const fz = cosY;
  const rx = cosY;
  const rz = -sinY;

  // Project velocity into vehicle local frame
  let forwardV = v.vx * fx + v.vz * fz;
  let lateralV = v.vx * rx + v.vz * rz;

  if (!v.wrecked) {
    const throttle = clamp(input.throttle, -1, 1);
    const steerTarget = clamp(input.steer, -1, 1) * 0.55;
    v.steerAngle = lerp(v.steerAngle, steerTarget, clamp(dt * 10, 0, 1));

    // Acceleration / braking / reverse
    if (throttle > 0.05) {
      if (forwardV < -0.5) {
        forwardV += spec.brake * throttle * dt;
      } else {
        forwardV += spec.accel * throttle * dt;
      }
    } else if (throttle < -0.05) {
      if (forwardV > 0.5) {
        forwardV += spec.brake * throttle * dt;
      } else {
        forwardV += spec.accel * 0.65 * throttle * dt;
      }
    } else {
      // Rolling drag
      const drag = Math.sign(forwardV) * Math.min(Math.abs(forwardV), 5.0 * dt);
      forwardV -= drag;
    }

    if (input.handbrake) {
      const hb = Math.sign(forwardV) * Math.min(Math.abs(forwardV), spec.brake * 0.9 * dt);
      forwardV -= hb;
    }

    forwardV = clamp(forwardV, -spec.reverseSpeed, spec.maxSpeed);

    // Speed-sensitive steering
    const speedFactor = clamp(Math.abs(forwardV) / 5.5, 0, 1);
    const highSpeedTame = 1 - clamp((Math.abs(forwardV) - 18) / 30, 0, 0.42);
    const dirSign = forwardV >= -0.2 ? 1 : -1;
    const driftBoost = input.handbrake && Math.abs(forwardV) > 4 ? 1.48 : 1.0;
    const yawRate = -input.steer * spec.turnRate * speedFactor * highSpeedTame * driftBoost * dirSign;
    v.yaw += yawRate * dt;

    // Lateral grip (lower when handbraking for arcade drifts!)
    const grip = input.handbrake ? spec.driftGrip * 0.25 : spec.driftGrip;
    lateralV *= Math.pow(1 - grip, dt * 8.5);

    // Body roll and pitch animation
    const targetRoll = clamp(input.steer * (forwardV / spec.maxSpeed) * (input.handbrake ? 0.14 : 0.08), -0.16, 0.16);
    const targetPitch = clamp(-throttle * 0.04 + (input.handbrake ? 0.04 : 0), -0.06, 0.06);
    v.bodyRoll = lerp(v.bodyRoll, targetRoll, clamp(dt * 8, 0, 1));
    v.bodyPitch = lerp(v.bodyPitch, targetPitch, clamp(dt * 8, 0, 1));
  } else {
    forwardV *= Math.max(0, 1 - dt * 2.5);
    lateralV *= Math.max(0, 1 - dt * 4);
    v.bodyRoll = lerp(v.bodyRoll, 0, dt * 5);
    v.bodyPitch = lerp(v.bodyPitch, 0, dt * 5);
    v.sirenOn = false;
  }

  // Reconstruct world velocity using updated yaw
  const nSin = Math.sin(v.yaw);
  const nCos = Math.cos(v.yaw);
  v.vx = nSin * forwardV + nCos * lateralV;
  v.vz = nCos * forwardV - nSin * lateralV;
  v.speed = forwardV;

  // Integrate position
  const prevX = v.x;
  const prevZ = v.z;
  v.x += v.vx * dt;
  v.z += v.vz * dt;
  v.wheelSpin += (forwardV / spec.wheelRadius) * dt;

  // Collision against static AABBs using two sphere proxy (front & back)
  let crashImpact = 0;
  const halfLen = spec.length * 0.34;
  const colR = spec.width * 0.48;
  for (let pass = 0; pass < 2; pass++) {
    const offs = pass === 0 ? halfLen : -halfLen;
    const px = v.x + nSin * offs;
    const pz = v.z + nCos * offs;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (Math.abs(px - (c.minX + c.maxX) * 0.5) > (c.maxX - c.minX) * 0.5 + 4) continue;
      if (Math.abs(pz - (c.minZ + c.maxZ) * 0.5) > (c.maxZ - c.minZ) * 0.5 + 4) continue;
      const res = pushCircleOutOfAABB(px, pz, colR, c.minX, c.maxX, c.minZ, c.maxZ);
      if (res.hit) {
        v.x += res.dx;
        v.z += res.dz;
        const nLen = Math.hypot(res.dx, res.dz) || 1;
        const nx = res.dx / nLen;
        const nz = res.dz / nLen;
        const vn = v.vx * nx + v.vz * nz;
        if (vn < 0) {
          crashImpact = Math.max(crashImpact, -vn);
          v.vx -= nx * vn * 1.28;
          v.vz -= nz * vn * 1.28;
          v.vx *= 0.72;
          v.vz *= 0.72;
        }
      }
    }
  }

  // Soft world boundary containment
  const bounds = isPlayerDriven ? WORLD_BOUNDS : CITY_CAR_BOUNDS;
  const pad = 2.5;
  if (v.x < bounds.minX + pad) {
    v.x = bounds.minX + pad;
    if (v.vx < 0) { crashImpact = Math.max(crashImpact, -v.vx * 0.7); v.vx = -v.vx * 0.3; }
  } else if (v.x > bounds.maxX - pad) {
    v.x = bounds.maxX - pad;
    if (v.vx > 0) { crashImpact = Math.max(crashImpact, v.vx * 0.7); v.vx = -v.vx * 0.3; }
  }
  if (v.z < bounds.minZ + pad) {
    v.z = bounds.minZ + pad;
    if (v.vz < 0) { crashImpact = Math.max(crashImpact, -v.vz * 0.7); v.vz = -v.vz * 0.3; }
  } else if (v.z > bounds.maxZ - pad) {
    v.z = bounds.maxZ - pad;
    if (v.vz > 0) { crashImpact = Math.max(crashImpact, v.vz * 0.7); v.vz = -v.vz * 0.3; }
  }

  if (crashImpact > 4.2 && !v.wrecked) {
    const dmg = (crashImpact - 3.5) * (isPlayerDriven ? 1.8 : 0.6);
    v.hp = Math.max(0, v.hp - dmg);
    v.hitFlash = 0.6;
    if (v.hp <= 0) {
      v.wrecked = true;
      v.sirenOn = false;
    }
    if (isPlayerDriven) {
      emit({ type: 'crash', intensity: clamp(crashImpact / 22, 0.2, 1) });
    }
  }

  return Math.hypot(v.x - prevX, v.z - prevZ);
}

/** Resolve vehicle-to-vehicle collisions cleanly */
export function resolveVehicleCollisions(
  vehicles: VehicleState[],
  playerVehicleId: number | null,
  emit: (e: GameEvent) => void,
): number {
  let playerImpact = 0;
  for (let i = 0; i < vehicles.length; i++) {
    const a = vehicles[i];
    const sa = VEHICLE_SPECS[a.kind];
    const ra = Math.max(sa.width, sa.length * 0.56) * 0.78;
    for (let j = i + 1; j < vehicles.length; j++) {
      const b = vehicles[j];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const maxD = ra + 2.8;
      if (Math.abs(dx) > maxD || Math.abs(dz) > maxD) continue;
      const sb = VEHICLE_SPECS[b.kind];
      const rb = Math.max(sb.width, sb.length * 0.56) * 0.78;
      const minDist = ra + rb;
      const dSq = dx * dx + dz * dz;
      if (dSq >= minDist * minDist || dSq < 1e-6) continue;
      const d = Math.sqrt(dSq);
      const nx = dx / d;
      const nz = dz / d;
      const overlap = minDist - d;

      const invA = 1 / sa.mass;
      const invB = 1 / sb.mass;
      const invSum = invA + invB;
      a.x -= nx * overlap * (invA / invSum);
      a.z -= nz * overlap * (invA / invSum);
      b.x += nx * overlap * (invB / invSum);
      b.z += nz * overlap * (invB / invSum);

      const rvx = b.vx - a.vx;
      const rvz = b.vz - a.vz;
      const relN = rvx * nx + rvz * nz;
      if (relN < 0) {
        const restitution = 0.25;
        const jImp = (-(1 + restitution) * relN) / invSum;
        a.vx -= nx * jImp * invA;
        a.vz -= nz * jImp * invA;
        b.vx += nx * jImp * invB;
        b.vz += nz * jImp * invB;

        const impact = -relN;
        if (impact > 4.5) {
          if (a.id === playerVehicleId || b.id === playerVehicleId) {
            playerImpact = Math.max(playerImpact, impact);
            emit({ type: 'crash', intensity: clamp(impact / 20, 0.2, 1) });
          }
          if (!a.wrecked) {
            a.hp = Math.max(0, a.hp - impact * 0.8);
            if (a.hp <= 0) a.wrecked = true;
          }
          if (!b.wrecked) {
            b.hp = Math.max(0, b.hp - impact * 0.8);
            if (b.hp <= 0) b.wrecked = true;
          }
        }
      }
    }
  }
  return playerImpact;
}

export function repairAndResprayVehicle(v: VehicleState, newColor: string): void {
  const spec = VEHICLE_SPECS[v.kind];
  v.color = newColor;
  v.hp = spec.hp;
  v.wrecked = false;
  v.hitFlash = 0;
}
