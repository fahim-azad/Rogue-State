import { vistaHeight, vistaRoad } from '../data/vista';
import { harbor, onMarina, onHarborDeck, quayRoad } from '../data/harbor';
import {
  BRIDGE_ZS,
  CITY_HALF,
  CURB_HEIGHT,
  FOOT_OVERBRIDGES,
  ROAD_COORDS,
  ROAD_WIDTH,
  RIVER_HALF_WIDTH,
  UNDERPASSES,
  WATER_EDGES,
  getRiverCenterX,
  getSpecialLot,
  isOnBridge,
} from '../data/city';
import { AIRPORT, BEACH, HILL_TRACK, RAIL, type PadDef, type RoadDef } from '../data/expansion';
import { clamp } from '../math';

export type SurfaceKind = 'road' | 'sidewalk' | 'park' | 'sand' | 'grass' | 'river' | 'bridge';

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
  return (a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz) * 2 - 1;
}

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

export function displace3D(x: number, y: number, z: number, seed = 0): number {
  const n1 = noise2D(x * 1.7 + seed * 3.1, z * 1.7 + y * 1.3 - seed * 1.9);
  const n2 = noise2D(y * 2.3 - seed * 2.7, x * 2.1 - z * 1.9 + seed);
  return n1 * 0.65 + n2 * 0.35;
}

// ---- Map expansion terrain helpers (pads, roads, hill track) ----

/** 1 inside the pad rect, smoothstepping to 0 at `blend` metres outside its edges. */
function padMask(x: number, z: number, pad: PadDef): number {
  const dx = Math.max(pad.minX - x, 0, x - pad.maxX);
  const dz = Math.max(pad.minZ - z, 0, z - pad.maxZ);
  if (dx === 0 && dz === 0) return 1;
  return 1 - smoothstep(0, pad.blend, Math.hypot(dx, dz));
}

/** Blend ground height toward a pad's target height. */
function applyPad(h: number, x: number, z: number, pad: PadDef): number {
  const m = padMask(x, z, pad);
  return m > 0 ? h + (pad.height - h) * m : h;
}

/** Distance to a polyline plus the normalized arc position (0..1) of the closest point. */
function roadSample(x: number, z: number, points: Array<{ x: number; z: number }>): { d: number; t: number } {
  let total = 0;
  const cum: number[] = [0];
  for (let i = 0; i < points.length - 1; i++) {
    total += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].z - points[i].z);
    cum.push(total);
  }
  let bestD = Infinity;
  let bestT = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const ax = points[i].x;
    const az = points[i].z;
    const ex = points[i + 1].x - ax;
    const ez = points[i + 1].z - az;
    const len2 = ex * ex + ez * ez || 1e-6;
    const s = clamp(((x - ax) * ex + (z - az) * ez) / len2, 0, 1);
    const px = ax + ex * s;
    const pz = az + ez * s;
    const d = Math.hypot(x - px, z - pz);
    if (d < bestD) {
      bestD = d;
      bestT = (cum[i] + Math.sqrt(len2) * s) / (total || 1);
    }
  }
  return { d: bestD, t: bestT };
}

/** Blend ground height toward a road ribbon's profile (constant or arc-position-based). */
function applyRoad(h: number, x: number, z: number, road: RoadDef): number {
  const half = road.width / 2;
  const { d, t } = roadSample(x, z, road.points);
  if (d > half + road.blend) return h;
  const m = 1 - smoothstep(half, half + road.blend, d);
  const rh = typeof road.height === 'function' ? road.height(t) : road.height;
  return h + (rh - h) * m;
}

/** The Palmera Hill Track climb: startHeight -> topHeight along the switchback polyline. */
const HILL_TRACK_ROAD: RoadDef = {
  points: HILL_TRACK.points,
  width: HILL_TRACK.width,
  blend: HILL_TRACK.blend,
  height: (t: number) =>
    HILL_TRACK.startHeight + (HILL_TRACK.topHeight - HILL_TRACK.startHeight) * smoothstep(.045, .97, t),
};

/** Flat summit viewpoint disk at the hill track's end. */
function applyViewpoint(h: number, x: number, z: number): number {
  const vp = HILL_TRACK.viewpoint;
  const d = Math.hypot(x - vp.x, z - vp.z);
  if (d > vp.radius + 10) return h;
  const m = 1 - smoothstep(vp.radius, vp.radius + 10, d);
  return h + (HILL_TRACK.topHeight - h) * m;
}

/** True when (x,z) sits on any expansion district's paved/graded surface. */
function isExpansionSurface(x: number, z: number): boolean {
  const inRect = (r: { minX: number; maxX: number; minZ: number; maxZ: number }) =>
    x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
  if (inRect(AIRPORT.pad)) return true;
  if (inRect(RAIL.stationPad) || inRect(RAIL.corridor)) return true;
  if (inRect(BEACH.hospitalPad) || inRect(BEACH.parkingLot) || inRect(BEACH.interchange.pad)) return true;
  if (inRect(BEACH.boardwalk) || inRect(BEACH.pierWalk)) return true;
  if (Math.hypot(x - HILL_TRACK.viewpoint.x, z - HILL_TRACK.viewpoint.z) < HILL_TRACK.viewpoint.radius) return true;
  if (x>450 && z<-125 && roadSample(x, z, HILL_TRACK.points).d < 5) return true;
  if (roadSample(x, z, AIRPORT.accessRoad.points).d < AIRPORT.accessRoad.width / 2 + 1.5) return true;
  if (roadSample(x, z, RAIL.accessRoad.points).d < RAIL.accessRoad.width / 2 + 1.5) return true;
  if (roadSample(x, z, BEACH.hospitalRoad.points).d < BEACH.hospitalRoad.width / 2 + 1.5) return true;
  return false;
}

export function sampleWaterWave(x: number, z: number, time: number): number {
  const swell1 = Math.sin(x * 0.032 + z * 0.045 + time * 1.35) * 0.24;
  const swell2 = Math.sin(x * 0.058 - z * 0.038 + time * 1.05) * 0.14;
  const chop = fbm2D(x * 0.045 + time * 0.22, z * 0.045 - time * 0.17, 2) * 0.34;
  return swell1 + swell2 + chop;
}

/** Smooth curb-distance factor: 0 on road asphalt, 1 on city block sidewalks/lots */
function getSidewalkFactor(x: number, z: number): number {
  if (Math.abs(x) >= CITY_HALF || Math.abs(z) >= CITY_HALF) return 0;
  let minRoadDist = Infinity;
  for (let i = 0; i < ROAD_COORDS.length; i++) {
    const dx = Math.abs(x - ROAD_COORDS[i]);
    const dz = Math.abs(z - ROAD_COORDS[i]);
    if (dx < minRoadDist) minRoadDist = dx;
    if (dz < minRoadDist) minRoadDist = dz;
  }
  return smoothstep(ROAD_WIDTH * 0.5 - 0.15, ROAD_WIDTH * 0.5 + 0.55, minRoadDist);
}

/** True surface classification for drag, grip, buoyancy, and suspension */
export function getSurfaceKind(x: number, z: number): SurfaceKind {
  const ridgeX=Math.abs(x-546), ridgeZ=Math.abs(z+438);
  if (x>=42 && x<=651 && ridgeZ<=10) return x>=352 && x<=640 ? 'bridge' : 'road';
  if (ridgeX<111 && ridgeZ<105) {
    const u=Math.max(0,Math.min(1,(102-ridgeX)/92));
    if ((ridgeX<=102 && Math.abs(ridgeZ-9.6-25.4*u*u*(3-2*u))<3.45) ||
        (ridgeX<5.5 && ridgeZ<76) || Math.hypot(ridgeX,ridgeZ-35)<13 ||
        (ridgeX<91 && Math.abs(ridgeZ-76)<4.5) || Math.hypot(ridgeX-91,ridgeZ-76)<9) return 'road';
  }
  if (Math.hypot(x-660,ridgeZ)<15) return 'road';
  if(z>=-362 && z<=-45 && Math.abs(x-riverRoadX(z))<5.6) return 'road';
  if (z>=-175 && z<=-161 && x>=420 && x<=446) return 'road';
  if (Math.abs(z)<6 && x>=448 && x<=490) return 'road';
  if (x>=50 && x<=70 && z>=392 && z<=500) return 'bridge';
  if (z>=349 && z<=363 && x>=-230 && x<=330) return 'sidewalk';
  if (x>=450 && x<=656 && z>=215 && z<=343 &&
      (Math.abs(z-252)<7 || Math.abs(z-336)<7 || Math.abs(x-490)<5.5 ||
       Math.abs(x-649)<5.5 || (z>=252 && Math.abs(x-569)<5.5))) return 'road';
  if (vistaRoad(x,z) || quayRoad(x,z)) return 'road';
  if (onHarborDeck(x, z)) return 'sidewalk';
  if (isOnBridge(x, z)) return 'bridge';
  if (x>=CITY_HALF && x<=454 && BRIDGE_ZS.some(b=>Math.abs(z-b)<=7 && x<=(b===-168?446:454))) return 'road';

  const rx = getRiverCenterX(z);
  const dRiver = Math.abs(x - rx);
  if (dRiver < RIVER_HALF_WIDTH - 2 && z < WATER_EDGES.seaStartZ && z > -550) {
    return 'river';
  }
  if (dRiver < RIVER_HALF_WIDTH + 8 && z < WATER_EDGES.seaStartZ && z > -550) {
    return 'sand';
  }

  if (z > WATER_EDGES.beachStartZ && x >= WATER_EDGES.harborEdgeX) {
    // Expansion pads inside the beach strip win over raw sand
    if (isExpansionSurface(x, z)) return 'road';
    return 'sand';
  }
  // Airport / rail / hill-track districts read as paved ground
  if (isExpansionSurface(x, z)) return 'road';
  if (z < -CITY_HALF || x > CITY_HALF) {
    return 'grass';
  }
  const park = getSpecialLot('park');
  const dx = Math.abs(x - park.zoneCenter.x);
  const dz = Math.abs(z - park.zoneCenter.z);
  if (dx < 31 && dz < 31 && dx > 3.2 && dz > 3.2 && Math.hypot(dx, dz) > 8.2) {
    return 'park';
  }
  if (getSidewalkFactor(x, z) > 0.5) return 'sidewalk';
  return 'road';
}

/**
 * Shared terrain heightfield for BOTH physics and Three.js meshes!
 * Now includes:
 *  - Smooth CURB_HEIGHT (0.18 m) on sidewalks/driveways/garages so parked car tyres NEVER sink under pavement!
 *  - Winding Palmera River carved down to -3.8 m with sandy banks
 *  - 3 flush steel-arch bridge decks spanning the river at Y = 0.00 m
 *  - Extended drivable East Ridge foothills & Mount Palmera range (up to ~88 m peaks!)
 */
function riverRoadX(z:number) {
  return 446+44*smoothstep(-110,-45,z);
}
export function getGroundHeight(x: number, z: number): number {
  if(onMarina(x,z)) return z<=397 ? .18 : .282-.452*clamp((z-397)/14,0,1);
  if (x < -CITY_HALF && Math.abs(z) <= CITY_HALF) return harbor.height;
  // 1. Bridge decks over the Palmera River stay flat & driveable at Y = 0.0 m
  if (isOnBridge(x, z)) {
    return 0.0;
  }

  // 2. Winding Palmera River channel (south sea through Mercado/East Ridge up into north canyon)
  const rx = getRiverCenterX(z);
  const dRiver = Math.abs(x - rx);
  const nearBridgeRoad = BRIDGE_ZS.some((bz) => Math.abs(z - bz) < 10 && Math.abs(x - rx) < 48);
  const riverCut =
    !nearBridgeRoad && z < WATER_EDGES.seaStartZ + 22 && x > CITY_HALF + 8
      ? smoothstep(RIVER_HALF_WIDTH + 14, RIVER_HALF_WIDTH - 10, dRiver)
      : 0;

  // 3. South beach sand dunes
  if (z > WATER_EDGES.beachStartZ && x >= WATER_EDGES.harborEdgeX - 4) {
    const dFromCity = z - WATER_EDGES.beachStartZ;
    const entry = smoothstep(0, 12, dFromCity);
    const seaSlope = smoothstep(WATER_EDGES.seaStartZ - 14, WATER_EDGES.seaStartZ + 18, z);
    const duneNoise = fbm2D(x * 0.028 + 11.4, z * 0.036 - 5.2, 3);
    const ripples = noise2D(x * 0.11, z * 0.16) * 0.18;
    const duneH = entry * (1.1 + duneNoise * 1.05 + ripples);
    const westFade = smoothstep(WATER_EDGES.harborEdgeX - 4, WATER_EDGES.harborEdgeX + 14, x);
    let h = duneH * westFade * (1 - seaSlope) - seaSlope * 2.2;
    // Beach expansion pads: boardwalk, medical center, parking & bus interchange
    h = applyPad(h, x, z, BEACH.boardwalkPad);
    h = applyPad(h, x, z, BEACH.hospitalPad);
    h = applyPad(h, x, z, BEACH.parkingLot);
    h = applyPad(h, x, z, BEACH.interchange.pad);
    h = applyRoad(h, x, z, BEACH.hospitalRoad);
    if (x>=-277 && x<=340) {
      const beach=1.15*clamp((z-343)/6,0,1);
      const influence=(1-smoothstep(396,411,z))*smoothstep(-277,-270,x)*smoothstep(340,336,x);
      h+=(beach-h)*influence;
    }
    if(x>=453 && x<=700) h+=(1.6-h)*smoothstep(453,486,x)*smoothstep(700,666,x)*(1-smoothstep(345,370,z));
    if (x < -230 && z<=405) {
      const strand=.18+.97*clamp((x+278)/48,0,1);
      const grade=.18+.97*clamp((x+275)/5,0,1);
      const land=strand+(grade-strand)*smoothstep(365,376,z);
      h+=(land-h)*smoothstep(343,349,z)*(1-smoothstep(396,405,z));
    }
    if (riverCut > 0) h = h * (1 - riverCut) + (-3.4) * riverCut;
    return h;
  }

  // 4. Inside city grid: road asphalt = 0.0 m, sidewalks & lots = +CURB_HEIGHT (0.18 m), park mounds rise smoothly!
  if (x >= -CITY_HALF && x <= CITY_HALF && z >= -CITY_HALF && z <= CITY_HALF) {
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
      return CURB_HEIGHT + mask * Math.max(0, 0.48 + knoll * 0.72);
    }
    // Check flat garage/respray/fuel concrete pads (+0.015 visual layer)
    const sw = getSidewalkFactor(x, z);
    return sw * CURB_HEIGHT;
  }

  // 5. Riverbank approach ramps + East Ridge & North Mount Palmera mountain ranges
  let h = 0;
  const northDist = Math.max(0, -CITY_HALF - z);
  const eastDist = Math.max(0, x - (CITY_HALF + 88)); // East Ridge starts beyond the river east bank!
  const outDist = Math.hypot(northDist, eastDist);

  if (outDist > 0) {
    const gentleRamp = smoothstep(0, 48, outDist);
    const mountainRamp = smoothstep(55, 250, outDist);
    const rolling = fbm2D(x * 0.014 - 3.7, z * 0.014 + 8.2, 3);
    const ridge = ridged2D(x * 0.0075 + 1.9, z * 0.0075 - 2.4, 4);
    const micro = noise2D(x * 0.055, z * 0.055) * 0.35;
    h = gentleRamp * (2.6 + rolling * 3.0 + micro) + mountainRamp * (22 + ridge * 68);
    // Keep gentle valley apron right around bridge exits so driving across feels seamless!
    if (x > CITY_HALF + 88 && x < CITY_HALF + 145) {
      const roadFlat = BRIDGE_ZS.reduce((acc, bz) => Math.max(acc, smoothstep(22, 6, Math.abs(z - bz))), 0);
      h *= 1 - roadFlat * 0.85;
    }
    if (x < WATER_EDGES.harborEdgeX + 20) {
      const hwFade = smoothstep(WATER_EDGES.harborEdgeX - 8, WATER_EDGES.harborEdgeX + 20, x);
      h *= hwFade;
    }
  }

  // ---- Map expansion grading (Northgate Airport, Hill Track, Union Rail Yards) ----
  // Ease the original mountain field into the two lower hairpins and ridge crest.
  if (x>416 && x<812 && z>-575 && z<-72) {
    const edge=Math.min(x-416,812-x,z+575,-72-z);
    const south=29*smoothstep(-321,-139,z);
    const crest=55*smoothstep(643,736,x)*smoothstep(-131,-365,z);
    const foothill=4+south+crest+5*noise2D(x*.031,z*.031);
    h += (foothill-h)*smoothstep(0,52,edge)*.94;
  }
  h = applyPad(h, x, z, AIRPORT.pad);
  h = applyRoad(h, x, z, AIRPORT.accessRoad);

  h = applyPad(h, x, z, RAIL.stationPad);
  h = applyPad(h, x, z, RAIL.corridor);
  h = applyRoad(h, x, z, RAIL.accessRoad);

  h = applyPad(h,x,z,{minX:312,maxX:650,minZ:-463,maxZ:-415,height:0,blend:23});
  h = applyPad(h,x,z,{minX:437,maxX:653,minZ:-548,maxZ:-328,height:0,blend:37});
  h = applyPad(h,x,z,{minX:640,maxX:681,minZ:-459,maxZ:-417,height:0,blend:12});
  if (x>439 && x<750 && z>-501 && z<-113) {
    h = applyRoad(h, x, z, HILL_TRACK_ROAD);
    h = applyViewpoint(h, x, z);
  }
  if (x>410 && x<506 && z>=-362 && z<=-40) {
    const distance=Math.abs(x-riverRoadX(z));
    const y=1.6*clamp((z+110)/65,0,1);
    h+=(y-h)*(1-smoothstep(9,17,distance));
    if(x<446) h*=smoothstep(8,16,Math.abs(z+168));
  }
  if(x>=449 && x<=482 && Math.abs(z)<19) {
    const y=1.6*clamp((x-452)/27,0,1);
    h+=(y-h)*(1-smoothstep(8,19,Math.abs(z)));
  }
  if(x>=450 && z>=222) h*=1-smoothstep(225,343,z);
  if(x>=450 && x<=729 && z>=210) {
    const plateau=1.6*clamp((x-454)/32,0,1);
    h+=(plateau-h)*smoothstep(210,242,z)*smoothstep(729,663,x);
  }
  if (riverCut > 0) {
    h = h * (1 - riverCut) + (-3.8) * riverCut;
  }

  return vistaHeight(x,z,h);
}

/** Raw terrain mesh height (excludes curb bevel since city blocks are raised boxes!) */
export function getTerrainMeshHeight(x: number, z: number): number {
  const rx = getRiverCenterX(z);
  const dRiver = Math.abs(x - rx);
  const riverCut =
    z < WATER_EDGES.seaStartZ + 22 && x > CITY_HALF + 8
      ? smoothstep(RIVER_HALF_WIDTH + 14, RIVER_HALF_WIDTH - 10, dRiver)
      : 0;
  // Keep the channel beneath Eastlink separate from its walkable deck.
  if (x>=350 && x<=454 && Math.abs(z+438)<=10) return -3.8*riverCut;
  if (x>=343 && x<=454 && Math.abs(z-336)<=9) return -3.8*riverCut;
  let h = getGroundHeight(x, z);
  // Keep the river channel below the arch spans.
  if(BRIDGE_ZS.some(b=>Math.abs(z-b)<=9 && Math.abs(x-getRiverCenterX(b))<29)) return -3.8*riverCut;
  if(z<=-118 && z>=-296 && Math.min(Math.abs(x-556),Math.abs(x-574))<4.5)
    h=Math.max(h,9.08+(-114-z)*.04);
  // Under the city grid edges, keep base outer ground flush at 0 so no lip pokes up
  if (x >= CITY_HALF && x <= CITY_HALF + 8 && riverCut === 0) return -0.04;
  return h;
}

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

export function sampleSuspensionBump(x: number, z: number, surface: SurfaceKind): number {
  if (surface === 'sand') {
    return noise2D(x * 0.42, z * 0.42) * 0.08 + noise2D(x * 1.1, z * 1.1) * 0.028;
  }
  if (surface === 'grass' || surface === 'park') {
    return noise2D(x * 0.35, z * 0.35) * 0.065 + noise2D(x * 0.95, z * 0.95) * 0.022;
  }
  if (surface === 'river') {
    return Math.sin(x * 0.25 + z * 0.25) * 0.04;
  }
  return noise2D(x * 0.55, z * 0.55) * 0.01;
}

/**
 * Multi-level walkable height for pedestrians/player ONLY (keeps cars at Y=0 on road!):
 * - Climbs Foot Overbridge stairs (X = +1.9..+11.5 beside landing Z = ±8.6) up to 4.8m deck across traffic!
 * - Descends Underpass stairs down to -2.2m subterranean tunnel beneath traffic!
 */
export function getWalkHeight(x: number, z: number, currentY: number): number {
  if(x>=-508 && x<-230) {
    const t=clamp((x+278)/48,0,1);
    if(z>=355.9-6.6*t && z<=365-6.6*t) return .291+.989*t;
  }
  if(onMarina(x,z) && z>=387 && z<=397) return .28;
  if(x>=536 && x<=594 && z>=29.5 && z<=188.5) {
    if(Math.abs(z-32)<=2.5 || Math.abs(z-186)<=2.5) return 1.94;
    if((x>=537 && x<=551)||(x>=579 && x<=593)) return 1.725;
  }
  if (x>=42 && x<=651 && Math.abs(z+438)<=10) {
    const rise=Math.min(6.2,Math.max(0,(94-Math.abs(x-546))*.0775));
    if (rise<1 || currentY>=rise-1) return rise+.096;
    return 0;
  }
  // Check Foot Overbridges (span EW road along Z; deck top = 4.80m, top landing X=[1.8,4.4], stairs X=[4.4,13.2])
  for (let i = 0; i < FOOT_OVERBRIDGES.length; i++) {
    const fb = FOOT_OVERBRIDGES[i];
    const lx = x - fb.x;
    const lz = z - fb.z;
    // Flush square Top Landing Platforms on north (-8.2) and south (+8.2) sidewalks
    if (lx >= 1.6 && lx <= 4.5 && Math.abs(Math.abs(lz) - 8.2) <= 1.6) {
      if (currentY >= 2.2) return 4.80;
    }
    // Solid staircase flights running strictly parallel to curb (X = 4.36 -> 13.16, Z = 4.80 -> 0.18)
    if (lx >= 4.2 && lx <= 13.6 && Math.abs(Math.abs(lz) - 8.2) <= 1.6) {
      const t = clamp((lx - 4.36) / 8.80, 0, 1);
      const stairY = 4.80 * (1 - t) + CURB_HEIGHT * t;
      if (Math.abs(currentY - stairY) < 1.85 || currentY > 1.2 || t > 0.72) {
        return stairY;
      }
    }
    // Elevated bridge deck spanning Z in [-9.8, +9.8], width X in [-2.0, +2.0]
    if (Math.abs(lx) <= 2.0 && Math.abs(lz) <= 9.8) {
      if (currentY >= 2.2) {
        return 4.80;
      }
    }
  }

  // Check Pedestrian Underpasses (stairs plunge down to -2.2m subway corridor below asphalt!)
  for (let i = 0; i < UNDERPASSES.length; i++) {
    const up = UNDERPASSES[i];
    const along = up.axis === 'x' ? x - up.x : z - up.z;
    const across = up.axis === 'x' ? z - up.z : x - up.x;
    if (Math.abs(across) <= 2.0) {
      const absA = Math.abs(along);
      // Tunnel floor directly underneath road
      if (absA <= 7.8 && currentY < -0.5) {
        return -2.2;
      }
      // Stairwell ramp on both sidewalk edges (absA in [7.8, 13.8])
      if (absA > 7.8 && absA <= 13.8) {
        const t = clamp((13.8 - absA) / 6.0, 0, 1);
        return CURB_HEIGHT * (1 - t) + (-2.2) * t;
      }
    }
  }

  if (z>=349 && z<=363 && x>=-230 && x<=330) return 1.28;
  if (z>=363 && z<=392 && Math.abs(x-60)<=6.5) return 1.28+1.32*(z-363)/29;
  // Sea pier deck (Palm Beach): walkable planks 2.6 m above the sand/shallows
  const pw = BEACH.pierWalk;
  if (x >= pw.minX && x <= pw.maxX && z >= pw.minZ && z <= pw.maxZ) {
    return BEACH.pier.deckY;
  }

  return getGroundHeight(x, z);
}
