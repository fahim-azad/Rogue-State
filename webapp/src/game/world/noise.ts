import {
  CITY_HALF,
  CURB_HEIGHT,
  WATER_EDGES,
  getSpecialLot,
} from '../data/city';
import { clamp } from '../math';

export type SurfaceKind = 'road' | 'sidewalk' | 'park' | 'sand' | 'grass';

/** Fast deterministic 2D hash in [0, 1) */
export function hash2D(ix: number, iz: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Smooth 2D value noise in [-1, 1] */
export function noise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);

  const a = hash2D(ix, iz);
  const b = hash2D(ix + 1, iz);
  const c = hash2D(ix, iz + 1);
  const d = hash2D(ix + 1, iz + 1);

  const v = a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  return v * 2 - 1;
}

/** Multi-octave fractional Brownian motion in roughly [-1, 1] */
export function fbm2D(x: number, z: number, octaves = 4, lacunarity = 2.02, gain = 0.5): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += noise2D(x * freq, z * freq) * amp;
    norm += amp;
    freq *= lacunarity;
    amp *= gain;
  }
  return norm > 0 ? sum / norm : 0;
}

/** Ridged multifractal noise in [0, 1] for jagged foothills & mountain crests */
export function ridged2D(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(noise2D(x * freq, z * freq));
    sum += n * n * amp;
    norm += amp;
    freq *= 2.1;
    amp *= 0.48;
  }
  return norm > 0 ? sum / norm : 0;
}

/** Simple 3D hash-based vertex displacement helper for organic low-poly props (trees, boulders) */
export function displace3D(x: number, y: number, z: number, seed = 0): number {
  const n1 = noise2D(x * 1.7 + seed * 3.1, z * 1.7 + y * 1.3 - seed * 1.9);
  const n2 = noise2D(y * 2.3 - seed * 2.7, x * 2.1 - z * 1.9 + seed);
  return (n1 * 0.65 + n2 * 0.35);
}

/** Animated multi-octave ocean/harbor wave displacement */
export function sampleWaterWave(x: number, z: number, time: number): number {
  const swell1 = Math.sin(x * 0.032 + z * 0.045 + time * 1.35) * 0.24;
  const swell2 = Math.sin(x * 0.058 - z * 0.038 + time * 1.05) * 0.14;
  const chop = fbm2D(x * 0.045 + time * 0.22, z * 0.045 - time * 0.17, 2) * 0.34;
  return swell1 + swell2 + chop;
}

/** Classify ground surface for physics grip, drag, and suspension vibration */
export function getSurfaceKind(x: number, z: number): SurfaceKind {
  // South beach strip
  if (z > WATER_EDGES.beachStartZ && x >= WATER_EDGES.harborEdgeX) {
    return 'sand';
  }
  // North / east foothills & grassy outskirts
  if (z < -CITY_HALF || x > CITY_HALF) {
    return 'grass';
  }
  // Palmera Park interior lawn (skip cross paths and central fountain plaza)
  const park = getSpecialLot('park');
  const dx = Math.abs(x - park.zoneCenter.x);
  const dz = Math.abs(z - park.zoneCenter.z);
  if (dx < 31 && dz < 31 && dx > 3.2 && dz > 3.2 && Math.hypot(dx, dz) > 8.2) {
    return 'park';
  }
  return 'road';
}

/**
 * Shared deterministic terrain heightfield used by BOTH physics and Three.js meshes.
 * City asphalt stays at y = 0; beach dunes, park knolls, and surrounding hills are displaced by fBm noise.
 */
export function getGroundHeight(x: number, z: number): number {
  let h = 0;

  // 1. South beach sand dunes (smoothly blend from city edge into dunes, then slope below sea)
  if (z > WATER_EDGES.beachStartZ && x >= WATER_EDGES.harborEdgeX - 4) {
    const dFromCity = z - WATER_EDGES.beachStartZ;
    const entry = smoothstep(0, 12, dFromCity);
    const seaSlope = smoothstep(WATER_EDGES.seaStartZ - 14, WATER_EDGES.seaStartZ + 18, z);
    const duneNoise = fbm2D(x * 0.028 + 11.4, z * 0.036 - 5.2, 3);
    const ripples = noise2D(x * 0.11, z * 0.16) * 0.18;
    const duneH = entry * (1.15 + duneNoise * 1.15 + ripples);
    const westFade = smoothstep(WATER_EDGES.harborEdgeX - 4, WATER_EDGES.harborEdgeX + 14, x);
    // Keep slightly under curb at z=343, rise to dunes, then drop underwater past seaStartZ
    const base = duneH * westFade * (1 - seaSlope) - seaSlope * 1.9;
    return base - 0.02;
  }

  // 2. Palmera Park rolling lawn mounds in the four corner quadrants
  const park = getSpecialLot('park');
  const pdx = Math.abs(x - park.zoneCenter.x);
  const pdz = Math.abs(z - park.zoneCenter.z);
  if (pdx < 31 && pdz < 31) {
    const edgeFade = smoothstep(31, 24, pdx) * smoothstep(31, 24, pdz);
    const pathFadeX = smoothstep(3.0, 7.5, pdx);
    const pathFadeZ = smoothstep(3.0, 7.5, pdz);
    const fountainFade = smoothstep(7.2, 12.5, Math.hypot(pdx, pdz));
    const mask = edgeFade * pathFadeX * pathFadeZ * fountainFade;
    const knoll = mask > 0.001 ? fbm2D(x * 0.075 + 2.3, z * 0.075 - 4.1, 3) : 0;
    return CURB_HEIGHT + mask * Math.max(0, 0.42 + knoll * 0.65);
  }

  // 3. Surrounding North & East displaced foothills / low-poly mountain range
  const northDist = Math.max(0, -CITY_HALF - z);
  const eastDist = Math.max(0, x - CITY_HALF);
  const outDist = Math.hypot(northDist, eastDist);
  if (outDist > 0) {
    const gentleRamp = smoothstep(0, 42, outDist);
    const mountainRamp = smoothstep(46, 210, outDist);
    const rolling = fbm2D(x * 0.016 - 3.7, z * 0.016 + 8.2, 3);
    const ridge = ridged2D(x * 0.0085 + 1.9, z * 0.0085 - 2.4, 4);
    const micro = noise2D(x * 0.065, z * 0.065) * 0.35;
    h = gentleRamp * (1.8 + rolling * 2.2 + micro) + mountainRamp * (18 + ridge * 78);
    // Fade toward harbor water on the far north-west edge
    if (x < WATER_EDGES.harborEdgeX + 20) {
      const hwFade = smoothstep(WATER_EDGES.harborEdgeX - 8, WATER_EDGES.harborEdgeX + 20, x);
      h *= hwFade;
    }
    return h - 0.04;
  }

  return 0;
}

/** Finite-difference surface normal for ground slope alignment */
export function sampleGroundNormal(x: number, z: number, step = 1.2): { nx: number; ny: number; nz: number } {
  const hL = getGroundHeight(x - step, z);
  const hR = getGroundHeight(x + step, z);
  const hD = getGroundHeight(x, z - step);
  const hU = getGroundHeight(x, z + step);
  const nx = hL - hR;
  const ny = 2 * step;
  const nz = hD - hU;
  const len = Math.hypot(nx, ny, nz) || 1;
  return { nx: nx / len, ny: ny / len, nz: nz / len };
}

/** Small high-frequency road/terrain noise bump for vehicle suspension feel */
export function sampleSuspensionBump(x: number, z: number, surface: SurfaceKind): number {
  if (surface === 'sand') {
    return noise2D(x * 0.42, z * 0.42) * 0.075 + noise2D(x * 1.1, z * 1.1) * 0.025;
  }
  if (surface === 'grass' || surface === 'park') {
    return noise2D(x * 0.35, z * 0.35) * 0.06 + noise2D(x * 0.95, z * 0.95) * 0.02;
  }
  // Subtle micro-asphalt road texture so fast driving feels alive
  return noise2D(x * 0.55, z * 0.55) * 0.012;
}
