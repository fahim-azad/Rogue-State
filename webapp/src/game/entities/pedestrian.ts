import { BLOCK_COORDS, WORLD_BOUNDS } from '../data/city';
import { clamp, dist, lerpAngle, pushCircleOutOfAABB } from '../math';
import type { AABB, PedState, PlayerState } from '../types';
import { getGroundHeight } from '../world/noise';

export function getSidewalkCorner(blockIdx: number, corner: number): { x: number; z: number } {
  const bx = blockIdx % 8;
  const bz = Math.floor(blockIdx / 8);
  const cx = BLOCK_COORDS[bx];
  const cz = BLOCK_COORDS[bz];
  const off = 32.8;
  switch (corner & 3) {
    case 0: return { x: cx - off, z: cz - off };
    case 1: return { x: cx + off, z: cz - off };
    case 2: return { x: cx + off, z: cz + off };
    default: return { x: cx - off, z: cz + off };
  }
}

export function stepPedestrian(
  ped: PedState,
  player: PlayerState,
  dt: number,
  colliders: AABB[],
): void {
  if (ped.hitFlash > 0) ped.hitFlash = Math.max(0, ped.hitFlash - dt * 4);
  if (ped.shootCooldown > 0) ped.shootCooldown -= dt;
  if (ped.punchCooldown > 0) ped.punchCooldown -= dt;

  // Mission givers stand calmly in place
  if (ped.role === 'giver') {
    ped.pose = 'idle';
    const d = dist(ped.x, ped.z, player.x, player.z);
    if (d < 10) {
      ped.yaw = lerpAngle(ped.yaw, Math.atan2(player.x - ped.x, player.z - ped.z), dt * 4);
    }
    return;
  }

  // Knocked down state — non-graphic: falls over, then gets up and runs!
  if (ped.pose === 'knocked') {
    ped.knockedTimer -= dt;
    ped.vx *= Math.max(0, 1 - dt * 6);
    ped.vz *= Math.max(0, 1 - dt * 6);
    ped.x += ped.vx * dt;
    ped.z += ped.vz * dt;
    ped.y = getGroundHeight(ped.x, ped.z);
    if (ped.knockedTimer <= 0 && ped.alive) {
      if (ped.role === 'cop') {
        ped.pose = 'idle';
      } else {
        ped.pose = 'flee';
        ped.fleeTimer = 8.0;
        ped.fleeFromX = player.x;
        ped.fleeFromZ = player.z;
      }
    }
    return;
  }

  // Marco (Debt Collector target): hangs around yard until he spots player, then sprints away!
  if (ped.role === 'marco') {
    if (!ped.alive) {
      ped.pose = 'knocked';
      return;
    }
    const dToPlayer = dist(ped.x, ped.z, player.x, player.z);
    if (dToPlayer < 26) {
      ped.fleeTimer = Math.max(ped.fleeTimer, 10);
      ped.fleeFromX = player.x;
      ped.fleeFromZ = player.z;
    }
    if (ped.fleeTimer > 0) {
      ped.fleeTimer -= dt;
      const dx = ped.x - ped.fleeFromX;
      const dz = ped.z - ped.fleeFromZ;
      const len = Math.hypot(dx, dz) || 1;
      const runSpd = 6.2;
      ped.vx = (dx / len) * runSpd;
      ped.vz = (dz / len) * runSpd;
      ped.yaw = lerpAngle(ped.yaw, Math.atan2(ped.vx, ped.vz), dt * 8);
      ped.pose = 'flee';
      ped.walkPhase += dt * 11;
    } else {
      ped.vx = 0;
      ped.vz = 0;
      ped.pose = 'idle';
    }
    movePedWithCollisions(ped, dt, colliders);
    return;
  }

  // Cops handled in combat system for chasing/shooting/cuffing
  if (ped.role === 'cop') {
    return;
  }

  // Civilian fleeing from danger (gunfire, fights, fast cars)
  if (ped.fleeTimer > 0) {
    ped.fleeTimer -= dt;
    const dx = ped.x - ped.fleeFromX;
    const dz = ped.z - ped.fleeFromZ;
    const len = Math.hypot(dx, dz) || 1;
    const fleeSpd = 5.4;
    ped.vx = (dx / len) * fleeSpd;
    ped.vz = (dz / len) * fleeSpd;
    ped.yaw = lerpAngle(ped.yaw, Math.atan2(ped.vx, ped.vz), dt * 8);
    ped.pose = 'flee';
    ped.walkPhase += dt * 10;
    movePedWithCollisions(ped, dt, colliders);
    return;
  }

  // Normal sidewalk loop patrol
  const target = getSidewalkCorner(ped.loopBlockIndex, ped.loopCorner);
  const dx = target.x - ped.x;
  const dz = target.z - ped.z;
  const d = Math.hypot(dx, dz);
  if (d < 1.8) {
    ped.loopCorner = (ped.loopCorner + ped.loopDir + 4) % 4;
  } else {
    ped.vx = (dx / d) * ped.speed;
    ped.vz = (dz / d) * ped.speed;
    ped.yaw = lerpAngle(ped.yaw, Math.atan2(ped.vx, ped.vz), dt * 6);
  }
  ped.pose = 'walk';
  ped.walkPhase += dt * (ped.speed * 2.4);
  movePedWithCollisions(ped, dt, colliders);
}

export function movePedWithCollisions(ped: PedState, dt: number, colliders: AABB[]): void {
  ped.x += ped.vx * dt;
  ped.z += ped.vz * dt;

  const r = 0.45;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (Math.abs(ped.x - (c.minX + c.maxX) * 0.5) > (c.maxX - c.minX) * 0.5 + 1.5) continue;
    if (Math.abs(ped.z - (c.minZ + c.maxZ) * 0.5) > (c.maxZ - c.minZ) * 0.5 + 1.5) continue;
    const res = pushCircleOutOfAABB(ped.x, ped.z, r, c.minX, c.maxX, c.minZ, c.maxZ);
    if (res.hit) {
      ped.x += res.dx;
      ped.z += res.dz;
    }
  }

  ped.x = clamp(ped.x, WORLD_BOUNDS.minX + 1.5, WORLD_BOUNDS.maxX - 1.5);
  ped.z = clamp(ped.z, WORLD_BOUNDS.minZ + 1.5, WORLD_BOUNDS.maxZ - 1.5);
  ped.y = getGroundHeight(ped.x, ped.z);
}

export function alertNearbyPeds(
  peds: PedState[],
  x: number,
  z: number,
  radius: number,
  duration = 6.5,
): void {
  const rSq = radius * radius;
  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (p.role !== 'civilian' || p.pose === 'knocked') continue;
    const dx = p.x - x;
    const dz = p.z - z;
    if (dx * dx + dz * dz < rSq) {
      p.fleeTimer = Math.max(p.fleeTimer, duration);
      p.fleeFromX = x;
      p.fleeFromZ = z;
    }
  }
}

export function knockDownPed(
  ped: PedState,
  fromX: number,
  fromZ: number,
  force: number,
  damage: number,
): boolean {
  if (ped.role === 'giver') return false;
  const wasUp = ped.pose !== 'knocked';
  ped.hp -= damage;
  ped.hitFlash = 0.8;
  const dx = ped.x - fromX;
  const dz = ped.z - fromZ;
  const len = Math.hypot(dx, dz) || 1;
  ped.vx = (dx / len) * force;
  ped.vz = (dz / len) * force;
  if (ped.hp <= 0) {
    ped.pose = 'knocked';
    ped.knockedTimer = ped.role === 'marco' ? 999 : 4.2;
    if (ped.role === 'marco' || ped.role === 'cop') {
      ped.alive = false;
    }
    return wasUp;
  } else {
    ped.pose = 'knocked';
    ped.knockedTimer = 1.6;
    return wasUp;
  }
}
