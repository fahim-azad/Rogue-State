import { onMarina, constrainHarbor } from '../data/harbor';
import { BRAND } from '../brand';
import { WATER_EDGES, WORLD_BOUNDS } from '../data/city';
import { BEACH } from '../data/expansion';
import { VEHICLE_SPECS } from '../data/vehicles';
import { WEAPON_SPECS } from '../data/wardrobe';
import { clamp, dist, lerpAngle, pushCircleOutOfAABB } from '../math';
import type { AABB, GameEvent, InputState, PedState, PlayerState, VehicleState } from '../types';
import { getSurfaceKind, getWalkHeight } from '../world/noise';

const COMBO_POSES: Array<PlayerState['pose']> = [
  'punch_jab',
  'punch_cross',
  'punch_upper',
  'kick_roundhouse',
];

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
  if (player.fireCooldown > 0) player.fireCooldown = Math.max(0, player.fireCooldown - dt);
  if (player.actionTimer > 0) player.actionTimer = Math.max(0, player.actionTimer - dt);
  if (player.muzzleFlashTimer > 0) player.muzzleFlashTimer = Math.max(0, player.muzzleFlashTimer - dt);
  if (player.talkTimer > 0) player.talkTimer = Math.max(0, player.talkTimer - dt);
  if (player.dodgeCooldown > 0) player.dodgeCooldown = Math.max(0, player.dodgeCooldown - dt);
  if (player.comboResetTimer > 0) {
    player.comboResetTimer -= dt;
    if (player.comboResetTimer <= 0) {
      player.comboResetTimer = 0;
      player.comboStep = 0;
    }
  }
  if (player.comboTimer > 0) {
    player.comboTimer -= dt;
    if (player.comboTimer <= 0) {
      player.comboTimer = 0;
      player.comboCount = 0;
      player.comboBanner = null;
    }
  }
  if (player.hitstopTimer > 0) {
    player.hitstopTimer = Math.max(0, player.hitstopTimer - dt);
    return 0; // Crisp Street Fighter impact freeze frame!
  }
  if (player.reloadTimer > 0) {
    player.reloadTimer -= dt;
    if (player.reloadTimer <= 0) {
      player.reloadTimer = 0;
      const wspec = WEAPON_SPECS[player.weapon];
      const mag = wspec.magSize || player.maxAmmo;
      player.ammo = mag;
      player.maxAmmo = mag;
      player.weaponAmmo[player.weapon] = mag;
    }
  }

  // Health regenerates slowly up to 50% when not recently hurt
  if (timeNow - player.lastDamageTime > 5.0 && player.health > 0 && player.health < BRAND.gameplay.healthRegenCap) {
    player.health = Math.min(BRAND.gameplay.healthRegenCap, player.health + dt * 4.5);
  }

  // Handle tumble / knocked state
  if (player.pose === 'tumble' || player.pose === 'knocked') {
    player.knockedTimer -= dt;
    player.vx *= Math.max(0, 1 - dt * 3.5);
    player.vz *= Math.max(0, 1 - dt * 3.5);
    player.x += player.vx * dt;
    player.z += player.vz * dt;
    resolvePlayerCollisions(player, colliders);
    player.y = getWalkHeight(player.x, player.z, player.y);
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
    const doorX = v.x - Math.cos(v.yaw) * (spec.width * 0.65 + 0.55);
    const doorZ = v.z + Math.sin(v.yaw) * (spec.width * 0.65 + 0.55);
    const d = dist(player.x, player.z, doorX, doorZ);
    player.enterTimer += dt;
    if (d < 1.3 || player.enterTimer > 1.4) {
      player.enteringVehicleId = null;
      player.enterTimer = 0;
      player.inVehicleId = v.id;
      player.pose = 'drive';
      player.blocking = false;
      v.parked = false;
      v.doorTargetL = 0;        // Door slams firmly shut as driver settles into seat!
      v.doorHoldTimerL = 0;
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
    player.y = getWalkHeight(player.x, player.z, player.y);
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

  // Trigger John Wick tactical dodge roll (C)
  if (input.dodgePressed && player.dodgeTimer <= 0 && player.dodgeCooldown <= 0 && player.onGround) {
    player.dodgeTimer = 0.48;
    player.dodgeCooldown = 0.85;
    player.actionTimer = 0.48;
    player.blocking = false;
    if (mLen > 0.1) {
      player.dodgeDirX = mx;
      player.dodgeDirZ = mz;
    } else {
      player.dodgeDirX = Math.sin(player.yaw);
      player.dodgeDirZ = Math.cos(player.yaw);
    }
    player.yaw = Math.atan2(player.dodgeDirX, player.dodgeDirZ);
    emit({ type: 'dodge' });
  }

  const surface = getSurfaceKind(player.x, player.z);
  const surfSpeedScale = surface === 'river' ? 0.58 : surface === 'sand' ? 0.86 : 1.0;

  if (player.dodgeTimer > 0) {
    player.dodgeTimer = Math.max(0, player.dodgeTimer - dt);
    const rollSpeed = 10.6 * surfSpeedScale;
    player.vx = player.dodgeDirX * rollSpeed;
    player.vz = player.dodgeDirZ * rollSpeed;
    player.pose = 'dodge';
    const prevX = player.x;
    const prevZ = player.z;
    player.x += player.vx * dt;
    player.z += player.vz * dt;
    resolvePlayerCollisions(player, colliders);
    player.y = Math.max(
      surface === 'river' ? WATER_EDGES.riverWaterY - 0.5 : -99,
      getWalkHeight(player.x, player.z, player.y),
    );
    return Math.hypot(player.x - prevX, player.z - prevZ);
  }

  // Street Fighter guard / block (G)
  player.blocking = Boolean(input.blockHeld) && player.actionTimer <= 0.05 && player.onGround;
  const moveSpeed = (player.blocking ? 1.8 : input.sprint ? 8.8 : 5.1) * surfSpeedScale;
  player.vx = mx * moveSpeed;
  player.vz = mz * moveSpeed;

  // Jump
  if (input.jumpOrBrake && player.onGround && !player.blocking) {
    player.vy = 7.4;
    player.onGround = false;
    emit({ type: 'jump' });
  }

  const prevX = player.x;
  const prevZ = player.z;
  player.x += player.vx * dt;
  player.z += player.vz * dt;
  resolvePlayerCollisions(player, colliders);

  // Gravity against multi-level walkable height (Foot Overbridges up to 4.8m, Underpasses down to -2.2m, river wading!)
  let groundY = getWalkHeight(player.x, player.z, player.y);
  if (surface === 'river' && groundY > -2.5) {
    groundY = Math.max(groundY, WATER_EDGES.riverWaterY - 0.5);
  }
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
  if (mLen > 0.08 && !player.blocking) {
    const targetYaw = Math.atan2(mx, mz);
    player.yaw = lerpAngle(player.yaw, targetYaw, clamp(dt * 12, 0, 1));
    player.walkPhase += dt * (input.sprint ? 12.8 : 8.4);
    if (player.onGround && Math.floor(player.walkPhase / Math.PI) !== prevPhase) {
      emit({ type: 'step', sprint: input.sprint });
    }
  }

  const wspec = WEAPON_SPECS[player.weapon];
  // Pose priority: active attack -> block -> gun CAR stance -> jump -> walk/run -> idle
  if (player.actionTimer > 0 && player.weapon === 'fists') {
    const prevIdx = (player.comboStep + 3) % COMBO_POSES.length;
    player.pose = COMBO_POSES[prevIdx];
  } else if (player.actionTimer > 0 && wspec.isBlade) {
    player.pose = 'slash';
  } else if (player.blocking) {
    player.pose = 'block';
  } else if (wspec.isGun && (player.actionTimer > 0 || player.lockTargetId !== null)) {
    player.pose = 'gun_car';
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
    if (c.topY !== undefined && player.y >= c.topY) continue;
    if (Math.abs(player.x - (c.minX + c.maxX) * 0.5) > (c.maxX - c.minX) * 0.5 + 1.5) continue;
    if (Math.abs(player.z - (c.minZ + c.maxZ) * 0.5) > (c.maxZ - c.minZ) * 0.5 + 1.5) continue;
    const res = pushCircleOutOfAABB(player.x, player.z, r, c.minX, c.maxX, c.minZ, c.maxZ);
    if (res.hit) {
      player.x += res.dx;
      player.z += res.dz;
    }
  }
  player.x = Math.min(player.x, WORLD_BOUNDS.maxX - 1);
  player.z = clamp(player.z, WORLD_BOUNDS.minZ + 1.0, WORLD_BOUNDS.maxZ - 1.0);
  constrainHarbor(player, WORLD_BOUNDS.minX + 1);
  if (player.z > WATER_EDGES.seaStartZ - 4.0 && !onMarina(player.x,player.z)) {
    // Sea pier exception: the Palm Beach pier deck walks out over the shallows
    const pw = BEACH.pierWalk;
    const onPier = player.x >= pw.minX && player.x <= pw.maxX;
    player.z = onPier ? Math.min(player.z, pw.maxZ) : WATER_EDGES.seaStartZ - 4.0;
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
    gender: 'male',
    hairStyle: 'hair_short_crop',
    outfitId: isCop ? 'm_shirt' : 'm_tshirt',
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
    shoeColor: '#1a1d22',
    blinkPhase: (ex + ez) * 0.17,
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
