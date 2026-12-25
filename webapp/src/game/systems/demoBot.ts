import { getSpecialLot } from '../data/city';
import { getMissionDef } from '../data/missions';
import { clamp, dist, wrapAngle } from '../math';
import type { InputState, MissionRuntime, PlayerState, Vec2, VehicleState, WantedState } from '../types';
import type { RoadGraph } from '../world/roadGraph';

export interface DemoBotState {
  phaseLabel: string;
  route: Vec2[];
  routeTimer: number;
  lastGoalX: number;
  lastGoalZ: number;
  startedMission: boolean;
  stuckTimer: number;
  recoverTimer: number;
  lastPosX: number;
  lastPosZ: number;
}

export function createDemoBotState(): DemoBotState {
  return {
    phaseLabel: 'DEMO: Heading to Rico',
    route: [],
    routeTimer: 0,
    lastGoalX: 9999,
    lastGoalZ: 9999,
    startedMission: false,
    stuckTimer: 0,
    recoverTimer: 0,
    lastPosX: 0,
    lastPosZ: 0,
  };
}

/**
 * Autonomous ?demo=1 attract bot that plays Hot Wheels end to end:
 * Walk to Rico's marker -> run to Corvo Stallion -> steal it ->
 * police chase -> drive into Respray -> deliver to Rico's Garage -> MISSION PASSED.
 */
export function computeDemoBotInput(
  bot: DemoBotState,
  player: PlayerState,
  vehicle: VehicleState | null,
  mission: MissionRuntime,
  wanted: WantedState,
  graph: RoadGraph,
  cameraYaw: number,
  dt: number,
): InputState {
  const input: InputState = {
    forward: 0,
    right: 0,
    sprint: false,
    jumpOrBrake: false,
    interactPressed: false,
    attackHeld: false,
    attackPressed: false,
    switchWeaponPressed: false,
    hornHeld: false,
    cameraCyclePressed: false,
    mapPressed: false,
    pausePressed: false,
    lookYawDelta: 0,
    lookPitchDelta: 0,
  };

  if (mission.outcome?.passed) {
    bot.phaseLabel = 'DEMO: MISSION PASSED!';
    return input;
  }

  let goal: Vec2 = getMissionDef('hot_wheels').markerPos;
  let wantEnter = false;
  let slowAtGoal = false;

  if (!mission.activeId) {
    bot.phaseLabel = 'DEMO: Starting Hot Wheels at Rico';
    goal = getMissionDef('hot_wheels').markerPos;
  } else if (mission.activeId === 'hot_wheels') {
    if (mission.stage === 0) {
      bot.phaseLabel = 'DEMO: Heading to Corvo Stallion';
      goal = mission.targetPos ?? goal;
      if (player.inVehicleId === null && dist(player.x, player.z, goal.x, goal.z) < 5.2) {
        wantEnter = true;
      }
    } else if (wanted.stars > 0) {
      bot.phaseLabel = 'DEMO: Police chase — heading to Respray';
      goal = getSpecialLot('respray').zoneCenter;
      slowAtGoal = true;
    } else {
      bot.phaseLabel = "DEMO: Delivering car to Rico's Garage";
      goal = getSpecialLot('rico_garage').zoneCenter;
      slowAtGoal = true;
    }
  }

  // Refresh A* route when goal changes or route finishes
  const goalChanged = dist(goal.x, goal.z, bot.lastGoalX, bot.lastGoalZ) > 10;
  bot.routeTimer -= dt;
  if (goalChanged || bot.route.length === 0) {
    bot.routeTimer = 4.0;
    bot.lastGoalX = goal.x;
    bot.lastGoalZ = goal.z;
    bot.route = graph.findRoute(player.x, player.z, goal.x, goal.z);
    if (bot.route.length > 1) bot.route.shift(); // skip current pos node
  }

  // Advance waypoint along route
  while (bot.route.length > 1 && dist(player.x, player.z, bot.route[0].x, bot.route[0].z) < 13) {
    bot.route.shift();
  }
  const wp = bot.route[0] ?? goal;
  const distToGoal = dist(player.x, player.z, goal.x, goal.z);

  if (wantEnter) {
    input.interactPressed = true;
    return input;
  }

  // Stuck recovery detector
  if (bot.recoverTimer > 0) {
    bot.recoverTimer -= dt;
    if (vehicle) {
      input.forward = -0.8;
      input.right = 0.8;
    } else {
      input.forward = -0.4;
      input.right = 1.0;
      input.sprint = true;
    }
    return input;
  }
  const moved = dist(player.x, player.z, bot.lastPosX, bot.lastPosZ);
  if (moved < 0.015 && distToGoal > 3.5 && player.enteringVehicleId === null) {
    bot.stuckTimer += dt;
    if (bot.stuckTimer > 1.4) {
      bot.stuckTimer = 0;
      bot.recoverTimer = 0.9;
      bot.route = graph.findRoute(player.x, player.z, goal.x, goal.z);
      if (bot.route.length > 1) bot.route.shift();
    }
  } else {
    bot.stuckTimer = Math.max(0, bot.stuckTimer - dt * 0.5);
  }
  bot.lastPosX = player.x;
  bot.lastPosZ = player.z;

  if (vehicle) {
    const desiredYaw = Math.atan2(wp.x - vehicle.x, wp.z - vehicle.z);
    const err = wrapAngle(desiredYaw - vehicle.yaw);
    input.right = clamp(-err * 2.2, -1, 1);
    let targetSpd = Math.abs(err) > 0.7 ? 9 : 20;
    if (slowAtGoal && distToGoal < 16) targetSpd = 7;
    input.forward = vehicle.speed < targetSpd ? 0.95 : vehicle.speed > targetSpd + 3 ? -0.5 : 0.1;
    if (Math.abs(err) > 1.3 && vehicle.speed > 7) {
      input.jumpOrBrake = true;
    }
    return input;
  }

  // On foot: steer toward waypoint relative to camera yaw
  const dx = wp.x - player.x;
  const dz = wp.z - player.z;
  const len = Math.hypot(dx, dz) || 1;
  const dirX = dx / len;
  const dirZ = dz / len;
  const fwdX = -Math.sin(cameraYaw);
  const fwdZ = -Math.cos(cameraYaw);
  const rightX = Math.cos(cameraYaw);
  const rightZ = -Math.sin(cameraYaw);

  input.forward = clamp(dirX * fwdX + dirZ * fwdZ, -1, 1);
  input.right = clamp(dirX * rightX + dirZ * rightZ, -1, 1);
  input.sprint = distToGoal > 6;
  const desiredCamYaw = Math.atan2(-dirX, -dirZ);
  input.lookYawDelta = -wrapAngle(desiredCamYaw - cameraYaw) * dt * 2.5;
  return input;
}
