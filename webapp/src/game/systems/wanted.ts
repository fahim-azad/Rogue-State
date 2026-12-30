import { BRAND } from '../brand';
import { clamp, dist, hasLineOfSight2D } from '../math';
import type { AABB, PedState, PlayerState, StatsState, VehicleState, WantedState } from '../types';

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
  colliders: AABB[],
  dt: number,
  _nextVehicleId: () => number,
  _nextPedId: () => number,
  _rng: () => number,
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

  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (v.kind === 'sentry_cruiser' && !v.wrecked && v.driverType === 'police') {
      if (
        dist(v.x, v.z, player.x, player.z) < sightRadius &&
        hasLineOfSight2D(v.x, v.z, player.x, player.z, colliders)
      ) {
        seen = true;
      }
      // Officer disembark removed together with all NPCs/vehicles.
    }
  }

  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (p.role === 'cop' && p.alive && p.pose !== 'knocked') {
      if (
        dist(p.x, p.z, player.x, player.z) < 42 &&
        hasLineOfSight2D(p.x, p.z, player.x, player.z, colliders)
      ) {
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

  // Police car spawns removed: the wanted system no longer spawns any vehicles
  // or officers (all NPCs and vehicles were removed from the game).
}
