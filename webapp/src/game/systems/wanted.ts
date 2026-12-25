import { BRAND } from '../brand';
import { CITY_CAR_BOUNDS, ROAD_COORDS } from '../data/city';
import { clamp, dist } from '../math';
import type { PedState, PlayerState, StatsState, VehicleState, WantedState } from '../types';

export function raiseWanted(
  wanted: WantedState,
  stats: StatsState,
  minStars: number,
  playerX: number,
  playerZ: number,
): void {
  const clamped = clamp(Math.round(minStars), 1, BRAND.gameplay.maxWantedStars);
  if (clamped > wanted.stars) {
    wanted.stars = clamped;
    stats.maxStars = Math.max(stats.maxStars, wanted.stars);
  }
  wanted.evading = false;
  wanted.evadeTimer = 0;
  wanted.flashing = false;
  wanted.lastSeenX = playerX;
  wanted.lastSeenZ = playerZ;
  wanted.hasLineOfSight = true;
}

export function clearWanted(wanted: WantedState): void {
  wanted.stars = 0;
  wanted.heat = 0;
  wanted.evading = false;
  wanted.evadeTimer = 0;
  wanted.flashing = false;
  wanted.hasLineOfSight = false;
}

export function hasNearbyWitness(
  x: number,
  z: number,
  peds: PedState[],
  vehicles: VehicleState[],
  radius = 45,
): boolean {
  const rSq = radius * radius;
  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (p.role === 'cop' && p.alive) {
      if ((p.x - x) ** 2 + (p.z - z) ** 2 < rSq * 1.4) return true;
    } else if (p.role === 'civilian' && p.alive) {
      if ((p.x - x) ** 2 + (p.z - z) ** 2 < rSq * 0.5) return true;
    }
  }
  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (v.kind === 'sentry_cruiser' && !v.wrecked && v.driverType === 'police') {
      if ((v.x - x) ** 2 + (v.z - z) ** 2 < rSq * 1.8) return true;
    }
  }
  return false;
}

export function stepWantedSystem(
  wanted: WantedState,
  player: PlayerState,
  vehicles: VehicleState[],
  peds: PedState[],
  dt: number,
  nextVehicleId: () => number,
  nextPedId: () => number,
  rng: () => number,
): void {
  if (wanted.stars <= 0) {
    wanted.evading = false;
    wanted.evadeTimer = 0;
    wanted.flashing = false;
    wanted.hasLineOfSight = false;
    return;
  }

  // Check if any active police unit sees the player
  const sightRadius = 60 + wanted.stars * 8;
  let seen = false;
  let activeCopCars = 0;
  let activeCopPeds = 0;

  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (v.kind === 'sentry_cruiser' && !v.wrecked && v.driverType === 'police') {
      activeCopCars++;
      if (dist(v.x, v.z, player.x, player.z) < sightRadius) {
        seen = true;
      }
      // Pull-up disembark: spawn 2 officers when cop car pulls up short of player on foot
      if (v.aiPulledUp && v.aiOccupants > 0 && player.inVehicleId === null) {
        for (let k = 0; k < v.aiOccupants; k++) {
          const side = k === 0 ? -1 : 1;
          peds.push({
            id: nextPedId(),
            role: 'cop',
            name: 'Officer',
            x: v.x + Math.cos(v.yaw) * side * 2.1,
            y: 0,
            z: v.z - Math.sin(v.yaw) * side * 2.1,
            vx: 0,
            vz: 0,
            yaw: v.yaw,
            hp: 55,
            maxHp: 55,
            alive: true,
            pose: 'idle',
            knockedTimer: 0,
            fleeTimer: 0,
            fleeFromX: 0,
            fleeFromZ: 0,
            walkPhase: 0,
            shirtColor: '#1f324f',
            pantsColor: '#162030',
            skinColor: k === 0 ? '#e0b594' : '#946243',
            hairColor: '#241e1a',
            hatColor: '#152236',
            loopBlockIndex: 0,
            loopCorner: 0,
            loopDir: 1,
            speed: 4.5,
            shootCooldown: 0.7 + k * 0.3,
            punchCooldown: 0.5,
            hitFlash: 0,
          });
        }
        v.aiOccupants = 0;
        v.driverType = 'none';
      }
    }
  }

  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (p.role === 'cop' && p.alive && p.pose !== 'knocked') {
      activeCopPeds++;
      if (dist(p.x, p.z, player.x, player.z) < 42) {
        seen = true;
      }
    }
  }

  wanted.hasLineOfSight = seen;
  wanted.evadeRequired = BRAND.gameplay.evadeTimeBase + (wanted.stars - 1) * 3.5;

  if (seen) {
    wanted.evading = false;
    wanted.evadeTimer = 0;
    wanted.flashing = false;
    wanted.lastSeenX = player.x;
    wanted.lastSeenZ = player.z;
  } else {
    wanted.evading = true;
    wanted.evadeTimer += dt;
    wanted.flashing = wanted.evadeTimer >= Math.max(2, wanted.evadeRequired - BRAND.gameplay.evadeFlashLead);
    if (wanted.evadeTimer >= wanted.evadeRequired) {
      clearWanted(wanted);
      return;
    }
  }

  // Spawn police cars up to cap based on wanted stars
  const desiredCopCars = Math.min(1 + wanted.stars, 5);
  wanted.spawnTimer -= dt;
  if (wanted.spawnTimer <= 0 && activeCopCars < desiredCopCars && activeCopPeds < 8) {
    wanted.spawnTimer = Math.max(3.5, 9.0 - wanted.stars * 1.1);
    const spawn = findPoliceSpawn(player.x, player.z, rng);
    const yaw = Math.atan2(player.x - spawn.x, player.z - spawn.z);
    vehicles.push({
      id: nextVehicleId(),
      kind: 'sentry_cruiser',
      x: spawn.x,
      y: 0,
      z: spawn.z,
      yaw,
      speed: 8,
      vx: Math.sin(yaw) * 8,
      vz: Math.cos(yaw) * 8,
      steerAngle: 0,
      wheelSpin: 0,
      bodyRoll: 0,
      bodyPitch: 0,
      color: '#1e2530',
      hp: 190,
      maxHp: 190,
      wrecked: false,
      sirenOn: true,
      hornOn: false,
      driverType: 'police',
      parked: false,
      lockedMission: null,
      aiPath: [],
      aiTargetNode: 0,
      aiLaneOffset: 0,
      aiWaitTimer: 0,
      aiStuckTimer: 0,
      aiOvertakeSide: 0,
      aiOvertakeTimer: 0,
      aiSirenPhase: rng() * Math.PI * 2,
      aiOccupants: 2,
      aiPulledUp: false,
      hitFlash: 0,
    });
  }
}

function findPoliceSpawn(px: number, pz: number, rng: () => number): { x: number; z: number } {
  for (let tries = 0; tries < 24; tries++) {
    const roadIdx = Math.floor(rng() * ROAD_COORDS.length);
    const isHorizontal = rng() < 0.5;
    const x = isHorizontal ? CITY_CAR_BOUNDS.minX + 20 + rng() * (CITY_CAR_BOUNDS.maxX - CITY_CAR_BOUNDS.minX - 40) : ROAD_COORDS[roadIdx];
    const z = isHorizontal ? ROAD_COORDS[roadIdx] : CITY_CAR_BOUNDS.minZ + 20 + rng() * (CITY_CAR_BOUNDS.maxZ - CITY_CAR_BOUNDS.minZ - 40);
    const d = dist(px, pz, x, z);
    if (d > 82 && d < 175) return { x, z };
  }
  return {
    x: clamp(px + 95, CITY_CAR_BOUNDS.minX + 12, CITY_CAR_BOUNDS.maxX - 12),
    z: ROAD_COORDS[Math.floor(rng() * ROAD_COORDS.length)],
  };
}
