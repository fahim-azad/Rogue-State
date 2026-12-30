import { dist, hasLineOfSight2D, lerpAngle, pointToSegmentDistSq, raycastColliders2D } from '../math';
import { WEAPON_SPECS } from '../data/wardrobe';
import { alertNearbyPeds, knockDownPed, movePedWithCollisions } from '../entities/pedestrian';
import { hasNearbyWitness, raiseWanted } from './wanted';
import type {
  AABB,
  CameraState,
  GameEvent,
  PedState,
  PlayerState,
  SparkEffect,
  StatsState,
  TracerEffect,
  VehicleState,
  WantedState,
} from '../types';

export interface CombatContext {
  player: PlayerState;
  peds: PedState[];
  vehicles: VehicleState[];
  wanted: WantedState;
  stats: StatsState;
  tracers: TracerEffect[];
  sparks: SparkEffect[];
  colliders: AABB[];
  timeNow: number;
  nextFxId: () => number;
  emit: (e: GameEvent) => void;
  onDamagePlayer: (amount: number, source: 'bullet' | 'punch' | 'car') => void;
  onBusted: () => void;
}

const COMBO_MOVE_LABELS = ['JAB', 'CROSS', 'UPPERCUT!', 'ROUNDHOUSE K.O.!'];
const COMBO_DMG_MULT = [1.0, 1.2, 1.55, 1.95];

/** Cast a true 3D ray through the center reticle (from camera position through camera look target) */
function computeReticleAimPoint(
  cam: CameraState,
  player: PlayerState,
  peds: PedState[],
  colliders: AABB[],
  maxRange = 72,
): { x: number; y: number; z: number; hitPed: PedState | null; hitWall: boolean } {
  const rx = cam.lookX - cam.x;
  const ry = cam.lookY - cam.y;
  const rz = cam.lookZ - cam.z;
  const rLen = Math.hypot(rx, ry, rz) || 1;
  const dx = rx / rLen;
  const dy = ry / rLen;
  const dz = rz / rLen;

  let endX = cam.x + dx * maxRange;
  let endY = cam.y + dy * maxRange;
  let endZ = cam.z + dz * maxRange;
  let hitWall = false;

  if (dy < -0.01) {
    const tGround = (player.y - cam.y) / dy;
    if (tGround > 1 && tGround < maxRange) {
      endX = cam.x + dx * tGround;
      endY = player.y;
      endZ = cam.z + dz * tGround;
    }
  }

  const wallHit = raycastColliders2D(cam.x, cam.z, endX, endZ, colliders);
  if (wallHit) {
    const hitDist3D = Math.hypot(wallHit.x - cam.x, wallHit.z - cam.z) / Math.max(0.05, Math.hypot(dx, dz));
    const hitY = cam.y + dy * hitDist3D;
    endX = wallHit.x;
    endY = Math.max(0.2, hitY);
    endZ = wallHit.z;
    hitWall = true;
  }

  let hitPed: PedState | null = null;
  const horizRange = Math.hypot(endX - cam.x, endZ - cam.z);
  let bestT = 1.01;
  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (p.role === 'giver' || !p.alive || p.pose === 'knocked') continue;
    const toPedCamDist = Math.hypot(p.x - cam.x, p.z - cam.z);
    if (toPedCamDist < 1.8 || toPedCamDist > horizRange + 0.5) continue;
    const seg = pointToSegmentDistSq(p.x, p.z, cam.x, cam.z, endX, endZ);
    if (seg.distSq < 0.72 * 0.72 && seg.t < bestT) {
      const rayDist3D = (seg.t * horizRange) / Math.max(0.05, Math.hypot(dx, dz));
      const ryAtPed = cam.y + dy * rayDist3D;
      if (ryAtPed >= p.y - 0.3 && ryAtPed <= p.y + 2.25) {
        bestT = seg.t;
        hitPed = p;
      }
    }
  }

  if (hitPed) {
    return { x: hitPed.x, y: hitPed.y + 1.25, z: hitPed.z, hitPed, hitWall: false };
  }
  return { x: endX, y: Math.max(0.15, endY), z: endZ, hitPed: null, hitWall };
}

/** Update soft lock-on target ONLY inside the center reticle cone with clear building LOS */
export function updateSoftLockOn(
  player: PlayerState,
  peds: PedState[],
  camera: CameraState,
  colliders: AABB[],
): void {
  const wspec = WEAPON_SPECS[player.weapon];
  if (player.inVehicleId !== null || !wspec.isGun) {
    player.lockTargetId = null;
    player.lockTargetIsCop = false;
    return;
  }

  const aim = computeReticleAimPoint(camera, player, peds, colliders, wspec.range);
  if (aim.hitPed && hasLineOfSight2D(player.x, player.z, aim.hitPed.x, aim.hitPed.z, colliders)) {
    player.lockTargetId = aim.hitPed.id;
    player.lockTargetIsCop = aim.hitPed.role === 'cop';
    return;
  }

  player.lockTargetId = null;
  player.lockTargetIsCop = false;
}

function registerComboHit(player: PlayerState, label: string | null, hitstopSec: number, wasKo: boolean, emit: (e: GameEvent) => void): void {
  player.comboCount++;
  player.comboTimer = 2.6;
  player.hitstopTimer = Math.max(player.hitstopTimer, wasKo ? hitstopSec + 0.05 : hitstopSec);
  if (wasKo) {
    player.comboBanner = 'K.O.!';
    emit({ type: 'ko' });
  } else if (label) {
    player.comboBanner = label;
  }
}

export function performPlayerAttack(ctx: CombatContext, camera: CameraState): void {
  const { player, peds, wanted, stats, tracers, sparks, nextFxId, emit } = ctx;
  if (player.inVehicleId !== null || player.enteringVehicleId !== null) return;
  if (player.pose === 'knocked' || player.pose === 'tumble' || player.dodgeTimer > 0) return;
  if (player.fireCooldown > 0) return;

  const wspec = WEAPON_SPECS[player.weapon];

  // ============== 1. STREET FIGHTER FISTS & BLADES (Karambit / Tanto / Machete) ==============
  if (!wspec.isGun) {
    const step = player.comboResetTimer > 0 ? player.comboStep : 0;
    const isHeavy = step >= 2;
    const dmgMult = player.weapon === 'fists' ? COMBO_DMG_MULT[step] : 1 + step * 0.2;
    player.comboStep = (step + 1) % 4;
    player.comboResetTimer = 0.85;
    player.fireCooldown = wspec.cooldown * (step === 3 ? 1.35 : 1.0);
    player.actionTimer = Math.min(0.42, wspec.cooldown * 1.15);
    player.talkTimer = 0.28; // Kiai fighting shout jaw movement!

    const fx = Math.sin(player.yaw);
    const fz = Math.cos(player.yaw);
    let hitAny = false;

    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (p.role === 'giver' || !p.alive) continue;
      const d = dist(player.x, player.z, p.x, p.z);
      if (d > wspec.range) continue;
      const dx = (p.x - player.x) / (d || 1);
      const dz = (p.z - player.z) / (d || 1);
      if (dx * fx + dz * fz < (wspec.isBlade ? -0.1 : 0.1) && d > 1.25) continue;

      hitAny = true;
      const dmg = Math.round(wspec.damage * dmgMult);
      const kb = wspec.knockback * (isHeavy ? 1.45 : 1.0);
      const wasAlive = p.alive;
      const knocked = knockDownPed(p, player.x, player.z, kb, dmg);
      const wasKo = wasAlive && !p.alive;
      if (knocked) stats.peopleKnockedDown++;

      for (let s = 0; s < (isHeavy ? 5 : 3); s++) {
        sparks.push({
          id: nextFxId(),
          x: p.x,
          y: p.y + 1.25,
          z: p.z,
          vx: dx * (2.5 + s * 0.6) + Math.sin(s * 2.1) * 1.8,
          vy: 2.2 + s * 0.45,
          vz: dz * (2.5 + s * 0.6) + Math.cos(s * 2.1) * 1.8,
          ttl: isHeavy ? 0.3 : 0.22,
          color: isHeavy ? '#ff7d38' : wspec.tracerColor,
          kind: 'hitspark',
        });
      }

      registerComboHit(
        player,
        player.weapon === 'fists' ? COMBO_MOVE_LABELS[step] : `${wspec.shortLabel} SLASH!`,
        wspec.hitstopSec * (isHeavy ? 1.65 : 1.0),
        wasKo,
        emit,
      );

      if (p.role === 'cop') {
        raiseWanted(wanted, stats, Math.max(wanted.stars, 2), player.x, player.z);
      } else if (hasNearbyWitness(player.x, player.z, peds, ctx.vehicles, 40)) {
        raiseWanted(wanted, stats, 1, player.x, player.z);
      }
      alertNearbyPeds(peds, player.x, player.z, 18, 6.0);
    }

    if (wspec.isBlade) {
      emit({ type: 'slash', hit: hitAny, heavy: isHeavy });
    } else {
      emit({ type: 'punch', hit: hitAny, comboStep: step, heavy: isHeavy });
    }
    return;
  }

  // ============== 2. JOHN WICK GUN-FU (CAR stance, close takedown, shells, pellets!) ==============
  if (player.reloadTimer > 0) return;
  if (player.ammo <= 0) {
    player.reloadTimer = wspec.reloadSec;
    emit({ type: 'reload' });
    return;
  }

  // Check for close-range John Wick GUN-FU takedown (< 2.3 m in front!)
  let closeTarget: PedState | null = null;
  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (p.role === 'giver' || !p.alive || p.pose === 'knocked') continue;
    if (dist(player.x, player.z, p.x, p.z) < 2.25) {
      closeTarget = p;
      break;
    }
  }

  player.ammo--;
  player.weaponAmmo[player.weapon] = player.ammo;
  player.fireCooldown = wspec.cooldown;
  player.actionTimer = Math.max(0.28, wspec.cooldown + 0.14);
  player.muzzleFlashTimer = 0.075;
  stats.shotsFired++;

  const aim = computeReticleAimPoint(camera, player, peds, ctx.colliders, wspec.range);
  const baseTargetX = closeTarget ? closeTarget.x : aim.x;
  const baseTargetY = closeTarget ? closeTarget.y + 1.25 : aim.y;
  const baseTargetZ = closeTarget ? closeTarget.z : aim.z;

  const toTargetX = baseTargetX - player.x;
  const toTargetZ = baseTargetZ - player.z;
  const horizLen = Math.hypot(toTargetX, toTargetZ) || 1;
  const baseDirX = toTargetX / horizLen;
  const baseDirZ = toTargetZ / horizLen;
  player.yaw = Math.atan2(baseDirX, baseDirZ);

  const startX = player.x + baseDirX * wspec.muzzleOffset;
  const startY = player.y + 1.38;
  const startZ = player.z + baseDirZ * wspec.muzzleOffset;

  // Eject spinning brass shell casing sideways-right out of the breech!
  const rightX = Math.cos(player.yaw);
  const rightZ = -Math.sin(player.yaw);
  sparks.push({
    id: nextFxId(),
    x: player.x + baseDirX * 0.35 + rightX * 0.18,
    y: player.y + 1.44,
    z: player.z + baseDirZ * 0.35 + rightZ * 0.18,
    vx: rightX * (2.1 + Math.sin(ctx.timeNow * 43) * 0.5),
    vy: 2.8 + Math.cos(ctx.timeNow * 31) * 0.4,
    vz: rightZ * (2.1 + Math.cos(ctx.timeNow * 37) * 0.5),
    ttl: 0.9,
    color: '#d9b44a',
    kind: 'shell',
    rot: 0,
  });
  emit({ type: 'shell' });

  const pellets = Math.max(1, wspec.pellets);
  let totalHitPed = false;
  for (let pi = 0; pi < pellets; pi++) {
    const spreadAng =
      pellets === 1
        ? ((Math.sin(ctx.timeNow * 97 + stats.shotsFired * 13) * wspec.spread) * (player.dodgeTimer > 0 ? 1.5 : 1.0))
        : ((pi / (pellets - 1)) - 0.5) * 2.0 * wspec.spread + Math.sin(ctx.timeNow * 71 + pi * 17) * 0.012;
    const cosA = Math.cos(spreadAng);
    const sinA = Math.sin(spreadAng);
    const dirX = baseDirX * cosA - baseDirZ * sinA;
    const dirZ = baseDirX * sinA + baseDirZ * cosA;
    const maxSegLen = closeTarget ? 3.0 : Math.min(wspec.range, Math.hypot(baseTargetX - startX, baseTargetZ - startZ) + 0.5);
    let targetX = startX + dirX * maxSegLen;
    let targetY = baseTargetY;
    let targetZ = startZ + dirZ * maxSegLen;

    const muzzleBlock = raycastColliders2D(startX, startZ, targetX, targetZ, ctx.colliders);
    let hitPed: PedState | null = closeTarget && pi === 0 ? closeTarget : pellets === 1 ? aim.hitPed : null;
    if (muzzleBlock) {
      targetX = muzzleBlock.x;
      targetZ = muzzleBlock.z;
      hitPed = null;
    }

    if (!hitPed) {
      let bestD = Infinity;
      const segLen = Math.hypot(targetX - startX, targetZ - startZ);
      for (let i = 0; i < peds.length; i++) {
        const p = peds[i];
        if (p.role === 'giver' || !p.alive || p.pose === 'knocked') continue;
        const seg = pointToSegmentDistSq(p.x, p.z, startX, startZ, targetX, targetZ);
        if (seg.distSq < 0.58 * 0.58 && seg.t * segLen < bestD) {
          bestD = seg.t * segLen;
          hitPed = p;
          targetX = p.x;
          targetY = p.y + 1.25;
          targetZ = p.z;
        }
      }
    }

    let hitVeh: VehicleState | null = null;
    if (!hitPed) {
      let bestV = Infinity;
      const segLenV = Math.hypot(targetX - startX, targetZ - startZ);
      for (let i = 0; i < ctx.vehicles.length; i++) {
        const v = ctx.vehicles[i];
        const seg = pointToSegmentDistSq(v.x, v.z, startX, startZ, targetX, targetZ);
        if (seg.distSq < 1.55 * 1.55 && seg.t * segLenV < bestV) {
          bestV = seg.t * segLenV;
          hitVeh = v;
          targetX = seg.cx;
          targetY = v.y + 0.9;
          targetZ = seg.cz;
        }
      }
    }

    if (hitPed) {
      totalHitPed = true;
      const isGunFu = Boolean(closeTarget && hitPed.id === closeTarget.id);
      const dmg = isGunFu ? Math.round(wspec.damage * 1.75) : wspec.damage;
      const wasAlive = hitPed.alive;
      const knocked = knockDownPed(hitPed, player.x, player.z, wspec.knockback, dmg);
      const wasKo = wasAlive && !hitPed.alive;
      if (knocked) stats.peopleKnockedDown++;
      sparks.push({
        id: nextFxId(),
        x: targetX,
        y: targetY,
        z: targetZ,
        vx: -dirX * 2.5,
        vy: 2.5,
        vz: -dirZ * 2.5,
        ttl: 0.25,
        color: isGunFu ? '#ff6f3c' : '#ffd56b',
        kind: isGunFu ? 'hitspark' : 'spark',
      });
      if (pi === 0) {
        registerComboHit(
          player,
          isGunFu ? 'GUN-FU!' : null,
          wspec.hitstopSec,
          wasKo,
          emit,
        );
      }
      if (hitPed.role === 'cop') {
        raiseWanted(wanted, stats, Math.max(wanted.stars, 3), player.x, player.z);
      } else {
        raiseWanted(wanted, stats, Math.max(wanted.stars, 1), player.x, player.z);
      }
    } else if (hitVeh) {
      if (!hitVeh.wrecked) {
        hitVeh.hp = Math.max(0, hitVeh.hp - Math.round(wspec.damage * 0.45));
        hitVeh.hitFlash = 0.6;
        if (hitVeh.hp <= 0) {
          hitVeh.wrecked = true;
          hitVeh.sirenOn = false;
        }
      }
      for (let s = 0; s < 2; s++) {
        sparks.push({
          id: nextFxId(),
          x: targetX,
          y: targetY,
          z: targetZ,
          vx: -dirX * (2.2 + s * 0.8) + (s - 0.5) * 1.6,
          vy: 2.4 + s * 0.5,
          vz: -dirZ * (2.2 + s * 0.8),
          ttl: 0.26,
          color: '#ffe07a',
          kind: 'spark',
        });
      }
      if (pi === 0) {
        emit({ type: 'crash', intensity: 0.25 });
        if (hitVeh.kind === 'sentry_cruiser') {
          raiseWanted(wanted, stats, Math.max(wanted.stars, 2), player.x, player.z);
        }
      }
    } else if (muzzleBlock || aim.hitWall) {
      sparks.push({
        id: nextFxId(),
        x: targetX,
        y: targetY,
        z: targetZ,
        vx: -dirX * 3.0,
        vy: 2.0,
        vz: -dirZ * 3.0,
        ttl: 0.2,
        color: '#ffdd99',
        kind: 'spark',
      });
    }

    tracers.push({
      id: nextFxId(),
      x1: startX,
      y1: startY,
      z1: startZ,
      x2: targetX,
      y2: targetY,
      z2: targetZ,
      ttl: 0.085,
      maxTtl: 0.085,
      color: wspec.tracerColor,
    });
  }

  if (!totalHitPed && hasNearbyWitness(player.x, player.z, peds, ctx.vehicles, 55)) {
    raiseWanted(wanted, stats, Math.max(wanted.stars, 1), player.x, player.z);
  }

  alertNearbyPeds(peds, player.x, player.z, 34, 8.0);
  emit({ type: 'gunshot', byPlayer: true, weapon: player.weapon });
  if (player.ammo <= 0) {
    player.reloadTimer = wspec.reloadSec;
    emit({ type: 'reload' });
  }
}

export function stepCopCombat(ctx: CombatContext, dt: number): void {
  const { player, peds, wanted, tracers, colliders, nextFxId, emit, onDamagePlayer, onBusted } = ctx;
  if (wanted.stars <= 0) {
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (p.role === 'cop' && p.alive && p.pose !== 'knocked') {
        p.vx = 0;
        p.vz = 0;
        p.pose = 'idle';
      }
    }
    return;
  }

  for (let i = 0; i < peds.length; i++) {
    const cop = peds[i];
    if (cop.role !== 'cop' || !cop.alive || cop.pose === 'knocked') continue;
    const d = dist(cop.x, cop.z, player.x, player.z);
    const dx = (player.x - cop.x) / (d || 1);
    const dz = (player.z - cop.z) / (d || 1);
    cop.yaw = lerpAngle(cop.yaw, Math.atan2(dx, dz), dt * 8);

    if (wanted.stars <= 2 && player.inVehicleId === null && d < 2.2) {
      player.pose = 'hands_up';
      onBusted();
      return;
    }

    const desiredRange = wanted.stars >= 2 ? 12 : 1.5;
    if (d > desiredRange) {
      const spd = 5.4;
      cop.vx = dx * spd;
      cop.vz = dz * spd;
      cop.pose = 'run';
      cop.walkPhase += dt * 10;
      movePedWithCollisions(cop, dt, colliders);
    } else {
      cop.vx = 0;
      cop.vz = 0;
      cop.pose = wanted.stars >= 2 ? 'shoot' : 'idle';
    }

    if (wanted.stars >= 2 && d < 32 && cop.shootCooldown <= 0) {
      if (!hasLineOfSight2D(cop.x, cop.z, player.x, player.z, colliders)) continue;
      cop.shootCooldown = Math.max(0.55, 1.45 - wanted.stars * 0.16);
      cop.talkTimer = 0.45;
      const hitChance = player.inVehicleId !== null ? 0.35 : 0.52;
      const hit = ((cop.id * 37 + Math.floor(ctx.timeNow * 13)) % 100) / 100 < hitChance;
      const spreadX = hit ? 0 : Math.sin(ctx.timeNow * 11 + cop.id) * 1.4;
      const spreadZ = hit ? 0 : Math.cos(ctx.timeNow * 7 + cop.id) * 1.4;
      const wallBlock = raycastColliders2D(cop.x + dx * 0.6, cop.z + dz * 0.6, player.x + spreadX, player.z + spreadZ, colliders);
      tracers.push({
        id: nextFxId(),
        x1: cop.x + dx * 0.6,
        y1: cop.y + 1.35,
        z1: cop.z + dz * 0.6,
        x2: wallBlock ? wallBlock.x : player.x + spreadX,
        y2: player.y + 1.25,
        z2: wallBlock ? wallBlock.z : player.z + spreadZ,
        ttl: 0.11,
        maxTtl: 0.11,
        color: '#ffcf70',
      });
      emit({ type: 'gunshot', byPlayer: false, weapon: 'pistol' });
      if (hit && !wallBlock) {
        onDamagePlayer(player.inVehicleId !== null ? 6 : 9, 'bullet');
      }
    }
  }
}

export function checkVehiclePedHits(
  vehicles: VehicleState[],
  peds: PedState[],
  playerVehicleId: number | null,
  wanted: WantedState,
  stats: StatsState,
  player: PlayerState,
  emit: (e: GameEvent) => void,
): void {
  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    const spd = Math.hypot(v.vx, v.vz);
    if (spd < 3.5) continue;
    for (let j = 0; j < peds.length; j++) {
      const p = peds[j];
      if (p.role === 'giver' || !p.alive || p.pose === 'knocked') continue;
      if (Math.abs(v.x - p.x) > 2.6 || Math.abs(v.z - p.z) > 2.6) continue;
      const d = dist(v.x, v.z, p.x, p.z);
      if (d < 1.85) {
        const dmg = spd >= 11 ? 30 : 10;
        const knocked = knockDownPed(p, v.x, v.z, 7.5 + spd * 0.35, dmg);
        if (v.id === playerVehicleId) {
          if (knocked) stats.peopleKnockedDown++;
          emit({ type: 'ped_hit' });
          if (p.role === 'cop') {
            raiseWanted(wanted, stats, Math.max(wanted.stars, 2), player.x, player.z);
          } else if (hasNearbyWitness(p.x, p.z, peds, vehicles, 48)) {
            raiseWanted(wanted, stats, Math.max(wanted.stars, 1), player.x, player.z);
          }
          alertNearbyPeds(peds, p.x, p.z, 22, 7.0);
        }
      }
    }
  }
}
