import { dist, lerpAngle, pointToSegmentDistSq } from '../math';
import { alertNearbyPeds, knockDownPed, movePedWithCollisions } from '../entities/pedestrian';
import { hasNearbyWitness, raiseWanted } from './wanted';
import type {
  AABB,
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

/** Update soft lock-on target when holding pistol on foot */
export function updateSoftLockOn(player: PlayerState, peds: PedState[], cameraYaw: number): void {
  if (player.inVehicleId !== null || player.weapon !== 'pistol') {
    player.lockTargetId = null;
    player.lockTargetIsCop = false;
    return;
  }
  const fx = -Math.sin(cameraYaw);
  const fz = -Math.cos(cameraYaw);

  let best: PedState | null = null;
  let bestScore = Infinity;

  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (!p.alive || p.role === 'giver' || p.pose === 'knocked') continue;
    const dx = p.x - player.x;
    const dz = p.z - player.z;
    const d = Math.hypot(dx, dz);
    if (d > 34 || d < 1.2) continue;
    const dot = (dx * fx + dz * fz) / d;
    if (dot < 0.72) continue; // ~44 deg forward cone
    const copPriority = p.role === 'cop' ? 0.65 : p.role === 'marco' ? 0.55 : 1.0;
    const score = d * (1.25 - dot) * copPriority;
    if (score < bestScore) {
      bestScore = score;
      best = p;
    }
  }

  player.lockTargetId = best ? best.id : null;
  player.lockTargetIsCop = best ? best.role === 'cop' : false;
}

export function performPlayerAttack(ctx: CombatContext, cameraYaw: number): void {
  const { player, peds, wanted, stats, tracers, sparks, timeNow, nextFxId, emit } = ctx;
  if (player.inVehicleId !== null || player.enteringVehicleId !== null) return;
  if (player.pose === 'knocked' || player.pose === 'tumble') return;
  if (player.fireCooldown > 0) return;

  if (player.weapon === 'fists') {
    player.fireCooldown = 0.42;
    player.actionTimer = 0.28;
    const fx = Math.sin(player.yaw);
    const fz = Math.cos(player.yaw);
    let hitAny = false;

    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (p.role === 'giver') continue;
      const d = dist(player.x, player.z, p.x, p.z);
      if (d > 2.6) continue;
      const dx = (p.x - player.x) / (d || 1);
      const dz = (p.z - player.z) / (d || 1);
      if (dx * fx + dz * fz < 0.15 && d > 1.2) continue;

      hitAny = true;
      // Two punches drop a civilian (hp=20, damage=12)
      const knocked = knockDownPed(p, player.x, player.z, 5.2, 12);
      if (knocked) stats.peopleKnockedDown++;
      sparks.push({
        id: nextFxId(),
        x: p.x,
        y: 1.2,
        z: p.z,
        vx: dx * 2,
        vy: 2.2,
        vz: dz * 2,
        ttl: 0.22,
        color: '#ffe082',
      });
      if (p.role === 'cop') {
        raiseWanted(wanted, stats, Math.max(wanted.stars, 2), player.x, player.z);
      } else if (hasNearbyWitness(player.x, player.z, peds, ctx.vehicles, 40)) {
        raiseWanted(wanted, stats, 1, player.x, player.z);
      }
      alertNearbyPeds(peds, player.x, player.z, 18, 6.0);
    }

    emit({ type: 'punch', hit: hitAny });
    return;
  }

  // Pistol shot with soft lock-on
  if (player.ammo <= 0) {
    player.ammo = player.maxAmmo;
  }
  player.ammo--;
  player.fireCooldown = 0.24;
  player.actionTimer = 0.35;
  player.muzzleFlashTimer = 0.08;
  stats.shotsFired++;

  let targetPed: PedState | null = null;
  if (player.lockTargetId !== null) {
    targetPed = peds.find((p) => p.id === player.lockTargetId && p.alive) ?? null;
  }

  let dirX = -Math.sin(cameraYaw);
  let dirZ = -Math.cos(cameraYaw);
  let endX = player.x + dirX * 48;
  let endY = 1.35;
  let endZ = player.z + dirZ * 48;

  if (targetPed) {
    dirX = targetPed.x - player.x;
    dirZ = targetPed.z - player.z;
    const len = Math.hypot(dirX, dirZ) || 1;
    dirX /= len;
    dirZ /= len;
    player.yaw = Math.atan2(dirX, dirZ);
    endX = targetPed.x;
    endY = 1.25;
    endZ = targetPed.z;
  }

  const startX = player.x + dirX * 0.7;
  const startY = player.y + 1.38;
  const startZ = player.z + dirZ * 0.7;

  // Hit detection against target or segment
  let hitPed = targetPed;
  if (!hitPed) {
    let bestD = Infinity;
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (p.role === 'giver' || !p.alive) continue;
      const seg = pointToSegmentDistSq(p.x, p.z, startX, startZ, endX, endZ);
      if (seg.distSq < 0.75 * 0.75 && seg.t * 48 < bestD) {
        bestD = seg.t * 48;
        hitPed = p;
        endX = p.x;
        endZ = p.z;
      }
    }
  }

  if (hitPed) {
    const knocked = knockDownPed(hitPed, player.x, player.z, 6.5, hitPed.role === 'cop' ? 30 : 25);
    if (knocked) stats.peopleKnockedDown++;
    sparks.push({
      id: nextFxId(),
      x: endX,
      y: 1.25,
      z: endZ,
      vx: -dirX * 2.5,
      vy: 2.5,
      vz: -dirZ * 2.5,
      ttl: 0.25,
      color: '#ffd56b',
    });
    if (hitPed.role === 'cop') {
      raiseWanted(wanted, stats, Math.max(wanted.stars, 3), player.x, player.z);
    } else {
      raiseWanted(wanted, stats, Math.max(wanted.stars, 1), player.x, player.z);
    }
  } else if (hasNearbyWitness(player.x, player.z, peds, ctx.vehicles, 55)) {
    raiseWanted(wanted, stats, Math.max(wanted.stars, 1), player.x, player.z);
  }

  tracers.push({
    id: nextFxId(),
    x1: startX,
    y1: startY,
    z1: startZ,
    x2: endX,
    y2: endY,
    z2: endZ,
    ttl: 0.1,
    maxTtl: 0.1,
    color: '#ffe88a',
  });

  alertNearbyPeds(peds, player.x, player.z, 34, 8.0);
  emit({ type: 'gunshot', byPlayer: true });
  void timeNow;
}

/** Step cops on foot: chase player, cuff at 1-2 stars, shoot from 2+ stars */
export function stepCopCombat(ctx: CombatContext, dt: number): void {
  const { player, peds, wanted, tracers, colliders, nextFxId, emit, onDamagePlayer, onBusted } = ctx;
  if (wanted.stars <= 0) {
    // Calm idle cops when stars clear
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (p.role === 'cop' && p.pose !== 'knocked') {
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

    // At 1-2 stars officers who reach you on foot cuff you: BUSTED
    if (wanted.stars <= 2 && player.inVehicleId === null && d < 2.2) {
      player.pose = 'hands_up';
      onBusted();
      return;
    }

    // Move closer if far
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

    // From 2 stars cops shoot
    if (wanted.stars >= 2 && d < 32 && cop.shootCooldown <= 0) {
      cop.shootCooldown = Math.max(0.55, 1.45 - wanted.stars * 0.16);
      const hitChance = player.inVehicleId !== null ? 0.35 : 0.52;
      const hit = ((cop.id * 37 + Math.floor(ctx.timeNow * 13)) % 100) / 100 < hitChance;
      const spreadX = hit ? 0 : (Math.sin(ctx.timeNow * 11 + cop.id) * 1.4);
      const spreadZ = hit ? 0 : (Math.cos(ctx.timeNow * 7 + cop.id) * 1.4);
      tracers.push({
        id: nextFxId(),
        x1: cop.x + dx * 0.6,
        y1: 1.35,
        z1: cop.z + dz * 0.6,
        x2: player.x + spreadX,
        y2: 1.25,
        z2: player.z + spreadZ,
        ttl: 0.11,
        maxTtl: 0.11,
        color: '#ffcf70',
      });
      emit({ type: 'gunshot', byPlayer: false });
      if (hit) {
        onDamagePlayer(player.inVehicleId !== null ? 6 : 9, 'bullet');
      }
    }
  }
}

/** Handle high-speed vehicles hitting pedestrians */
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
      if (p.role === 'giver' || p.pose === 'knocked') continue;
      if (Math.abs(v.x - p.x) > 2.6 || Math.abs(v.z - p.z) > 2.6) continue;
      const d = dist(v.x, v.z, p.x, p.z);
      if (d < 1.85) {
        const knocked = knockDownPed(p, v.x, v.z, 7.5 + spd * 0.35, 22);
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
