import type { DistrictId, SpecialLotId, Vec2 } from '../types';

export const GRID_BLOCKS = 8;
export const BLOCK_SIZE = 70;
export const ROAD_WIDTH = 14;
export const PITCH = BLOCK_SIZE + ROAD_WIDTH; // 84 m
export const SIDEWALK_WIDTH = 4;
export const CURB_HEIGHT = 0.18;
export const CITY_HALF = (GRID_BLOCKS * BLOCK_SIZE + (GRID_BLOCKS + 1) * ROAD_WIDTH) / 2; // 343 m
export const LANE_OFFSET = 3.5; // right-hand traffic lane center offset from road center

/** Road center coordinates for road index 0..8 */
export const ROAD_COORDS: number[] = Array.from(
  { length: GRID_BLOCKS + 1 },
  (_, i) => -CITY_HALF + ROAD_WIDTH / 2 + i * PITCH,
);

/** Block center coordinates for block index 0..7 */
export const BLOCK_COORDS: number[] = Array.from(
  { length: GRID_BLOCKS },
  (_, i) => -CITY_HALF + ROAD_WIDTH + BLOCK_SIZE / 2 + i * PITCH,
);

export const DISTRICT_NAMES: Record<DistrictId, string> = {
  vista_hills: 'Vista Hills',
  downtown: 'Downtown',
  mercado: 'Mercado',
  palm_beach: 'Palm Beach',
  harbor: 'Harbor',
};

export const EW_STREETS = [
  'Ridgeview Rd',
  'Hillside Ave',
  'Cypress Blvd',
  'Grand Ave',
  'Palmera Pkwy',
  'Sunset Blvd',
  'Marina Way',
  'Ocean Ave',
  'Boardwalk Dr',
] as const;

export const NS_STREETS = [
  'Harbor Quay',
  'Dockside St',
  'Westgate Ave',
  'Central Ave',
  'Parkside Blvd',
  'Mercado St',
  'Citrus Ave',
  'Sunrise Dr',
  'Eastcliff Rd',
] as const;

/** 8x8 district matrix indexed by [bz][bx], bz=0 is North, bz=7 is South, bx=0 is West */
const DISTRICT_GRID: DistrictId[][] = [
  ['vista_hills', 'vista_hills', 'vista_hills', 'vista_hills', 'vista_hills', 'vista_hills', 'vista_hills', 'vista_hills'],
  ['vista_hills', 'vista_hills', 'vista_hills', 'vista_hills', 'vista_hills', 'vista_hills', 'mercado', 'mercado'],
  ['harbor', 'harbor', 'downtown', 'downtown', 'downtown', 'downtown', 'mercado', 'mercado'],
  ['harbor', 'harbor', 'downtown', 'downtown', 'downtown', 'downtown', 'mercado', 'mercado'],
  ['harbor', 'harbor', 'downtown', 'downtown', 'downtown', 'mercado', 'mercado', 'mercado'],
  ['harbor', 'harbor', 'downtown', 'downtown', 'downtown', 'mercado', 'mercado', 'mercado'],
  ['harbor', 'harbor', 'palm_beach', 'palm_beach', 'palm_beach', 'palm_beach', 'palm_beach', 'palm_beach'],
  ['palm_beach', 'palm_beach', 'palm_beach', 'palm_beach', 'palm_beach', 'palm_beach', 'palm_beach', 'palm_beach'],
];

export interface SpecialLotConfig {
  id: SpecialLotId;
  bx: number;
  bz: number;
  name: string;
  shortSign: string;
  blipLetter?: string;
  blipColor?: string;
  spawnPos: Vec2;
  /** Area reserved for driving into (e.g. Respray bay, Rico delivery bay) */
  zoneCenter: Vec2;
  zoneRadius: number;
}

export const SPECIAL_LOTS: SpecialLotConfig[] = [
  {
    id: 'park',
    bx: 3,
    bz: 4,
    name: 'Palmera Park',
    shortSign: 'PALMERA PARK',
    spawnPos: { x: BLOCK_COORDS[3] + 18, z: BLOCK_COORDS[4] + 32 },
    zoneCenter: { x: BLOCK_COORDS[3], z: BLOCK_COORDS[4] },
    zoneRadius: 12,
  },
  {
    id: 'hospital',
    bx: 4,
    bz: 4,
    name: 'Palmera General',
    shortSign: 'PALMERA GENERAL',
    blipLetter: 'H',
    blipColor: '#5ec96f',
    spawnPos: { x: BLOCK_COORDS[4], z: BLOCK_COORDS[4] + 33 },
    zoneCenter: { x: BLOCK_COORDS[4], z: BLOCK_COORDS[4] + 22 },
    zoneRadius: 8,
  },
  {
    id: 'police',
    bx: 2,
    bz: 3,
    name: 'PCPD Station',
    shortSign: 'PCPD',
    blipLetter: 'P',
    blipColor: '#5aa9e6',
    spawnPos: { x: BLOCK_COORDS[2], z: BLOCK_COORDS[3] + 33 },
    zoneCenter: { x: BLOCK_COORDS[2], z: BLOCK_COORDS[3] + 22 },
    zoneRadius: 8,
  },
  {
    id: 'rico_garage',
    bx: 5,
    bz: 4,
    name: "Rico's Garage",
    shortSign: "RICO'S GARAGE",
    spawnPos: { x: BLOCK_COORDS[5], z: BLOCK_COORDS[4] + 30 },
    zoneCenter: { x: BLOCK_COORDS[5], z: BLOCK_COORDS[4] + 18 },
    zoneRadius: 8.5,
  },
  {
    id: 'respray',
    bx: 5,
    bz: 2,
    name: 'Respray',
    shortSign: 'RESPRAY',
    blipLetter: 'S',
    blipColor: '#f0c850',
    spawnPos: { x: BLOCK_COORDS[5], z: BLOCK_COORDS[2] + 31 },
    zoneCenter: { x: BLOCK_COORDS[5], z: BLOCK_COORDS[2] + 18 },
    zoneRadius: 8.0,
  },
  {
    id: 'gas_station',
    bx: 3,
    bz: 6,
    name: 'Palmera Fuel',
    shortSign: 'FUEL STOP',
    spawnPos: { x: BLOCK_COORDS[3], z: BLOCK_COORDS[6] + 29 },
    zoneCenter: { x: BLOCK_COORDS[3], z: BLOCK_COORDS[6] + 14 },
    zoneRadius: 8,
  },
];

export function getSpecialLot(id: SpecialLotId): SpecialLotConfig {
  return SPECIAL_LOTS.find((l) => l.id === id)!;
}

export function getSpecialLotAt(bx: number, bz: number): SpecialLotConfig | undefined {
  return SPECIAL_LOTS.find((l) => l.bx === bx && l.bz === bz);
}

export function getDistrictAtBlock(bx: number, bz: number): DistrictId {
  if (bz < 0) return 'vista_hills';
  if (bz >= GRID_BLOCKS) return 'palm_beach';
  if (bx < 0) return 'harbor';
  if (bx >= GRID_BLOCKS) return 'mercado';
  return DISTRICT_GRID[bz][bx];
}

export function getDistrictAt(x: number, z: number): DistrictId {
  if (z > CITY_HALF) return 'palm_beach';
  if (x < -CITY_HALF) return 'harbor';
  const bx = Math.floor((x + CITY_HALF) / PITCH);
  const bz = Math.floor((z + CITY_HALF) / PITCH);
  return getDistrictAtBlock(bx, bz);
}

export function getDistrictNameAt(x: number, z: number): string {
  return DISTRICT_NAMES[getDistrictAt(x, z)];
}

export function getNearestStreetName(x: number, z: number): string {
  let bestEw = 0;
  let bestEwD = Infinity;
  for (let i = 0; i < ROAD_COORDS.length; i++) {
    const d = Math.abs(z - ROAD_COORDS[i]);
    if (d < bestEwD) {
      bestEwD = d;
      bestEw = i;
    }
  }
  let bestNs = 0;
  let bestNsD = Infinity;
  for (let i = 0; i < ROAD_COORDS.length; i++) {
    const d = Math.abs(x - ROAD_COORDS[i]);
    if (d < bestNsD) {
      bestNsD = d;
      bestNs = i;
    }
  }
  if (bestEwD <= bestNsD) {
    return EW_STREETS[bestEw];
  }
  return NS_STREETS[bestNs];
}

export function getBlockBounds(bx: number, bz: number) {
  const cx = BLOCK_COORDS[bx];
  const cz = BLOCK_COORDS[bz];
  const half = BLOCK_SIZE / 2;
  return {
    cx,
    cz,
    minX: cx - half,
    maxX: cx + half,
    minZ: cz - half,
    maxZ: cz + half,
  };
}

export function isOnRoad(x: number, z: number, margin = 0): boolean {
  if (x < -CITY_HALF - margin || x > CITY_HALF + margin) return false;
  if (z < -CITY_HALF - margin || z > CITY_HALF + margin) return false;
  for (let i = 0; i < ROAD_COORDS.length; i++) {
    if (Math.abs(x - ROAD_COORDS[i]) <= ROAD_WIDTH / 2 + margin) return true;
    if (Math.abs(z - ROAD_COORDS[i]) <= ROAD_WIDTH / 2 + margin) return true;
  }
  return false;
}

/** Check if position is in the sea (south) or harbor water (west) */
export function isInWater(x: number, z: number): boolean {
  // South beach ends around Z = 408; sea beyond
  if (z > CITY_HALF + 66) return true;
  // West harbor water starts at X = -355 (concrete quay edge)
  if (x < -CITY_HALF - 16) return true;
  return false;
}

/** Player spawns on the south-east sidewalk by Palmera Park facing west-northwest toward the park & downtown */
export const PLAYER_START = {
  x: BLOCK_COORDS[3] + 22,
  z: BLOCK_COORDS[4] + 33, // right on south sidewalk along Sunset Blvd? Let's check: block 4 center = 42, +33 = 75, road 5 = 84
  yaw: Math.PI * 1.18,
};

/** World playable clamp bounds (allows beach & quay edge, keeps away from deep ocean/hills) */
export const WORLD_BOUNDS = {
  minX: -CITY_HALF - 13,
  maxX: CITY_HALF + 45,
  minZ: -CITY_HALF - 45,
  maxZ: CITY_HALF + 62,
};

/** Road boundary used by cars so traffic stays on city streets */
export const CITY_CAR_BOUNDS = {
  minX: -CITY_HALF + 1,
  maxX: CITY_HALF - 1,
  minZ: -CITY_HALF + 1,
  maxZ: CITY_HALF - 1,
};

/** Water edges for rendering */
export const WATER_EDGES = {
  seaStartZ: CITY_HALF + 66,
  beachStartZ: CITY_HALF,
  harborEdgeX: -CITY_HALF - 14,
};
