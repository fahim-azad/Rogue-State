import { BRAND } from '../brand';
import { WORLD_BOUNDS, isInWater } from '../data/city';
import { VEHICLE_SPECS } from '../data/vehicles';
import { clamp, dist, lerpAngle, pushCircleOutOfAABB } from '../math';
import type { AABB, GameEvent, InputState, PedState, PlayerState, VehicleState } from '../types';
import { getGroundHeight, getSurfaceKind } from '../world/noise';

export function stepPlayerOnFoot(
  player: PlayerState,
  input: InputState,
  cameraYaw: number,
  dt: number,
  colliders: AABB[],
  vehicles: VehicleState[],
  emit: (e: GameEvent) => void,
  timeNow: number,
): number {
  if (player.fireCooldown > 0) player.fireCooldown -= dt;
  if (player.actionTimer > 0) player.actionTimer -= dt;
  if (player.muzzleFlashTimer > 0) player.muzzleFlashTimer -= dt;

  // Health regenerates slowly up to 50% when not recently hurt
  if (timeNow - player.lastDamageTime > 5.0 && player.health > 0 && player.health < BRAND.gameplay.healthRegenCap) {
    player.health = Math.min(BRAND.gameplay.healthRegenCap, player.health + dt * 4.5);
  }

  // Handle tumble / knocked state (e.g. bailing out at speed)
  if (player.pose === 'tumble' || player.pose === 'knocked') {
    player.knockedTimer -= dt;
    player.vx *= Math.max(0, 1 - dt * 3.5);
    player.vz *= Math.max(0, 1 - dt * 3.5);
    player.x += player.vx * dt;
    player.z += player.vz * dt;
    resolvePlayerCollisions(player, colliders);
    player.y = getGroundHeight(player.x, player.z);
    if (player.knockedTimer <= 0) {
      player.pose = 'idle';
    }
    return Math.hypot(player.vx, player.vz) * dt;
  }

  // Walking to driver door before getting in
  if (player.enteringVehicleId !== null) {
    const v = vehicles.find((car) => car.id === player.enteringVehicleId);
    if (!v || v.wrecked) {
      player.enteringVehicleId = null;
      return 0;
    }
    const spec = VEHICLE_SPECS[v.kind];
    // Driver door sits on left side of vehicle (-right vector = (-cos(yaw), sin(yaw)))
    const doorX = v.x - Math.cos(v.yaw) * (spec.width * 0.65 + 0.55);
    const doorZ = v.z + Math.sin(v.yaw) * (spec.width * 0.65 + 0.55);
    const d = dist(player.x, player.z, doorX, doorZ);
    player.enterTimer += dt;
    if (d < 1.3 || player.enterTimer > 1.4) {
      // Complete entry
      player.enteringVehicleId = null;
      player.enterTimer = 0;
      player.inVehicleId = v.id;
      player.pose = 'drive';
      v.parked = false;
      emit({ type: 'door' });
      return 0;
    }
    const dx = doorX - player.x;
    const dz = doorZ - player.z;
    const spd = 6.2;
    player.vx = (dx / d) * spd;
    player.vz = (dz / d) * spd;
    player.x += player.vx * dt;
    player.z += player.vz * dt;
    player.y = getGroundHeight(player.x, player.z);
    player.yaw = lerpAngle(player.yaw, Math.atan2(dx, dz), dt * 12);
    player.pose = 'run';
    player.walkPhase += dt * 12;
    return spd * dt;
  }

  // Camera-relative movement direction
  const forwardX = -Math.sin(cameraYaw);
  const forwardZ = -Math.cos(cameraYaw);
  const rightX = Math.cos(cameraYaw);
  const rightZ = -Math.sin(cameraYaw);

  let mx = forwardX * input.forward + rightX * input.right;
  let mz = forwardZ * input.forward + rightZ * input.right;
  const mLen = Math.hypot(mx, mz);
  if (mLen > 0.01) {
    mx /= Math.max(1, mLen);
    mz /= Math.max(1, mLen);
  }

  const surface = getSurfaceKind(player.x, player.z);
  const surfSpeedScale = surface === 'sand' ? 0.86 : 1.0;
  const moveSpeed = (input.sprint ? 8.6 : 5.0) * surfSpeedScale;
  player.vx = mx * moveSpeed;
  player.vz = mz * moveSpeed;

  // Jump
  if (input.jumpOrBrake && player.onGround) {
    player.vy = 7.4;
    player.onGround = false;
    emit({ type: 'jump' });
  }

  const prevX = player.x;
  const prevZ = player.z;
  player.x += player.vx * dt;
  player.z += player.vz * dt;
  resolvePlayerCollisions(player, colliders);

  // Gravity against noise-displaced terrain heightfield
  const groundY = getGroundHeight(player.x, player.z);
  player.vy -= 20.0 * dt;
  player.y += player.vy * dt;
  if (player.y <= groundY) {
    player.y = groundY;
    player.vy = 0;
    player.onGround = true;
  } else if (player.y - groundY < 0.35 && player.vy <= 0 && player.onGround) {
    player.y = groundY;
  }

  // Softly push out of parked/slow cars on foot
  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (Math.abs(v.x - player.x) > 4.2 || Math.abs(v.z - player.z) > 4.2) continue;
    const spec = VEHICLE_SPECS[v.kind];
    const r = Math.min(spec.width, spec.length) * 0.65;
    const dx = player.x - v.x;
    const dz = player.z - v.z;
    const d = Math.hypot(dx, dz);
    if (d < r + 0.4 && d > 1e-4) {
      player.x += (dx / d) * (r + 0.4 - d) * 0.7;
      player.z += (dz / d) * (r + 0.4 - d) * 0.7;
    }
  }

  const prevPhase = Math.floor(player.walkPhase / Math.PI);
  if (mLen > 0.08) {
    const targetYaw = Math.atan2(mx, mz);
    player.yaw = lerpAngle(player.yaw, targetYaw, clamp(dt * 12, 0, 1));
    player.walkPhase += dt * (input.sprint ? 12.5 : 8.2);
    if (player.onGround && Math.floor(player.walkPhase / Math.PI) !== prevPhase) {
      emit({ type: 'step', sprint: input.sprint });
    }
  }

  // Pose priority
  if (player.actionTimer > 0 && player.weapon === 'fists') {
    player.pose = 'punch';
  } else if (player.weapon === 'pistol' && (player.actionTimer > 0 || player.lockTargetId !== null)) {
    player.pose = 'pistol';
  } else if (!player.onGround) {
    player.pose = 'jump';
  } else if (mLen > 0.08) {
    player.pose = input.sprint ? 'run' : 'walk';
  } else {
    player.pose = 'idle';
  }

  return Math.hypot(player.x - prevX, player.z - prevZ);
}

export function resolvePlayerCollisions(player: PlayerState, colliders: AABB[]): void {
  const r = 0.48;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (Math.abs(player.x - (c.minX + c.maxX) * 0.5) > (c.maxX - c.minX) * 0.5 + 1.5) continue;
    if (Math.abs(player.z - (c.minZ + c.maxZ) * 0.5) > (c.maxZ - c.minZ) * 0.5 + 1.5) continue;
    const res = pushCircleOutOfAABB(player.x, player.z, r, c.minX, c.maxX, c.minZ, c.maxZ);
    if (res.hit) {
      player.x += res.dx;
      player.z += res.dz;
    }
  }
  player.x = clamp(player.x, WORLD_BOUNDS.minX + 1.0, WORLD_BOUNDS.maxX - 1.0);
  player.z = clamp(player.z, WORLD_BOUNDS.minZ + 1.0, WORLD_BOUNDS.maxZ - 1.0);
  if (isInWater(player.x, player.z)) {
    player.x = clamp(player.x, -356, WORLD_BOUNDS.maxX);
    player.z = clamp(player.z, WORLD_BOUNDS.minZ, 405);
  }
}

export function findNearestEnterableVehicle(
  player: PlayerState,
  vehicles: VehicleState[],
  maxDist = 5.5,
): VehicleState | null {
  let best: VehicleState | null = null;
  let bestD = maxDist;
  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (v.wrecked) continue;
    const d = dist(player.x, player.z, v.x, v.z);
    if (d < bestD) {
      bestD = d;
      best = v;
    }
  }
  return best;
}

/** Drag out an existing civilian/police driver when hijacking */
export function dragOutDriver(
  v: VehicleState,
  peds: PedState[],
  nextPedId: () => number,
): PedState | null {
  if (v.driverType !== 'civilian' && v.driverType !== 'police') return null;
  const spec = VEHICLE_SPECS[v.kind];
  const ex = v.x - Math.cos(v.yaw) * (spec.width * 0.8 + 0.9);
  const ez = v.z + Math.sin(v.yaw) * (spec.width * 0.8 + 0.9);
  const isCop = v.driverType === 'police';
  const ped: PedState = {
    id: nextPedId(),
    role: isCop ? 'cop' : 'civilian',
    name: isCop ? 'Officer' : 'Driver',
    x: ex,
    y: 0,
    z: ez,
    vx: 0,
    vz: 0,
    yaw: v.yaw + Math.PI / 2,
    hp: isCop ? 50 : 20,
    maxHp: isCop ? 50 : 20,
    alive: true,
    pose: 'knocked',
    knockedTimer: isCop ? 1.5 : 2.2,
    fleeTimer: isCop ? 0 : 9.0,
    fleeFromX: v.x,
    fleeFromZ: v.z,
    walkPhase: 0,
    shirtColor: isCop ? '#1f324f' : '#c98a4a',
    pantsColor: isCop ? '#162030' : '#3d4554',
    skinColor: '#d6a483',
    hairColor: '#261e1a',
    hatColor: isCop ? '#152236' : undefined,
    loopBlockIndex: 0,
    loopCorner: 0,
    loopDir: 1,
    speed: 2.0,
    shootCooldown: 0.6,
    punchCooldown: 0.6,
    hitFlash: 0,
  };
  peds.push(ped);
  v.driverType = 'none';
  return ped;
}
