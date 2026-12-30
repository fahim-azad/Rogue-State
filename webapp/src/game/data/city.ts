import { vistaRoad } from './vista';
import { downtownName } from './downtown';
import { onMarina, onHarborDeck, quayName, quayStreet, quayRoad } from './harbor';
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
  east_ridge: 'East Ridge',
  north_gate: 'Northgate Airfield',
  hill_track: 'Palmera Hill Track',
  rail_yards: 'Union Rail Yards',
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
    blipLetter: 'F',
    blipColor: '#e88b2e',
    spawnPos: { x: BLOCK_COORDS[3], z: BLOCK_COORDS[6] + 29 },
    zoneCenter: { x: BLOCK_COORDS[3], z: BLOCK_COORDS[6] + 14 },
    zoneRadius: 9.5,
  },
  {
    id: 'bus_station',
    bx: 3,
    bz: 5,
    name: 'Palmera Central Station',
    shortSign: 'BUS STATION',
    blipLetter: 'B',
    blipColor: '#2ea8cc',
    spawnPos: { x: BLOCK_COORDS[3], z: BLOCK_COORDS[5] + 28 },
    zoneCenter: { x: BLOCK_COORDS[3], z: BLOCK_COORDS[5] + 14 },
    zoneRadius: 12.0,
  },
  // ---- Map expansion districts (off-grid: sentinel bx/bz = -1 never matches a city block) ----
  {
    id: 'airport',
    bx: -1,
    bz: -1,
    name: 'Northgate International Airport',
    shortSign: 'NORTHGATE INTL',
    blipLetter: 'A',
    blipColor: '#5aa9e6',
    spawnPos: { x: -30, z: -452 },
    zoneCenter: { x: -30, z: -490 },
    zoneRadius: 30,
  },
  {
    id: 'railway_station',
    bx: -1,
    bz: -1,
    name: 'Union Rail Station',
    shortSign: 'UNION RAIL',
    blipLetter: 'R',
    blipColor: '#b26ef0',
    spawnPos: { x: 500, z: 100 },
    zoneCenter: { x: 515, z: 120 },
    zoneRadius: 18,
  },
  {
    id: 'hospital_beach',
    bx: -1,
    bz: -1,
    name: 'Palm Beach Medical Center',
    shortSign: 'BEACH MEDICAL',
    blipLetter: 'H',
    blipColor: '#5ec96f',
    spawnPos: { x: -160, z: 356 },
    zoneCenter: { x: -160, z: 372 },
    zoneRadius: 10,
  },
  {
    id: 'parking_airport',
    bx: -1,
    bz: -1,
    name: 'Northgate Long-Term Parking',
    shortSign: 'PARKING',
    blipLetter: 'K',
    blipColor: '#f0c850',
    spawnPos: { x: -240, z: -481 },
    zoneCenter: { x: -240, z: -490 },
    zoneRadius: 14,
  },
  {
    id: 'parking_rail',
    bx: -1,
    bz: -1,
    name: 'Union Station Parking',
    shortSign: 'PARKING',
    spawnPos: { x: 477, z: 88 },
    zoneCenter: { x: 477, z: 110 },
    zoneRadius: 12,
  },
  {
    id: 'bus_interchange',
    bx: -1,
    bz: -1,
    name: 'Palm Beach Bus Interchange',
    shortSign: 'BUS INTERCHANGE',
    blipLetter: 'B',
    blipColor: '#7fc9e8',
    spawnPos: { x: 268, z: 350 },
    zoneCenter: { x: 268, z: 368 },
    zoneRadius: 14,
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
  if (x>=-336 && x<168 && z>-252 && z<-168) return 'downtown';
  // Map expansion districts (checked before the city-grid fallbacks)
  if (z < -430 && x > -360 && x < 345) return 'north_gate';
  if (x >= 430 && x < 676 && Math.abs(z+438)<104) return 'east_ridge';
  if (x > 415 && x < 730 && z > -610 && z < -130) return 'hill_track';
  if (x > 425 && x < 737 && z >= -130 && z < 225) return 'rail_yards';
  if (x>=465 && x<=669 && z>=225 && z<409) return 'palm_beach';
  if (x > CITY_HALF + 32) return 'east_ridge';
  if (z > CITY_HALF) return 'palm_beach';
  if (x < -CITY_HALF) return 'harbor';
  const bx = Math.floor((x + CITY_HALF) / PITCH);
  const bz = Math.floor((z + CITY_HALF) / PITCH);
  return getDistrictAtBlock(bx, bz);
}

export function getDistrictNameAt(x: number, z: number): string {
  if (x>=84 && x<168 && z>-168 && z<-84) return 'Meridian Court';
  if (x>=84 && x<168 && z>-252 && z<=-168) return 'Laurel Exchange';
  if (x>=-336 && x<84 && z>-252 && z<-168) return x<-168 ? 'Market East' : x<0 ? 'Cypress Court' : 'Broadway';
  if (z < -343 && z > -430 && x >= -6 && x <= 258) return 'Vista Hills';
  if (x >= -336 && x < 0 && z > -168 && z < 0) {
    if (x < -252) return 'Wharf Quarter';
    if (x < -168) return 'Arts Row';
    if (x >= -84 || z <= -84) return 'Exchange District';
  }
  if (getDistrictAt(x,z)==='mercado' && x<=CITY_HALF && z>=-252 && z<168) {
    if (z < -168 || (x >= 252 && z >= 0)) return 'Citrus Gardens';
    if (z >= 84) return 'Mercado South';
    return 'Mercado Central';
  }
  const core = downtownName(Math.floor((x+CITY_HALF)/PITCH), Math.floor((z+CITY_HALF)/PITCH));
  if (core) return core;
  if(x<=-439 && z<-126 && z>=-300 && onHarborDeck(x,z))return 'North Market';
  if(x<=-439 && z>=40 && z<210 && onHarborDeck(x,z))return 'Merritt Harbor';
  if (onMarina(x,z) || (x>=-357 && x<-230 && z>=349 && z<398)) return 'Solana Marina';
  const neighborhood = quayName(x,z);
  if (neighborhood) return neighborhood;
  if (onHarborDeck(x, z)) return 'Lantern Point';
  return DISTRICT_NAMES[getDistrictAt(x, z)];
}

export function getNearestStreetName(x: number, z: number): string {
  if(x<=-439 && z<-126 && z>=-300 && onHarborDeck(x,z)){
    if(x<-614)return 'Cargo Way';
    if(Math.abs(z+252)<8)return 'Market Street';
    if(x>-491)return x>-474?'Market Square':'Wharf Road';
    if(z<-264)return 'Orchard Terrace';
    if(z<-175)return 'Produce Arcade';
    return 'Cannery Row';
  }
  if(x<=-469 && z>=-126 && z<40 && onHarborDeck(x,z)){
    if(x>=-532) return z<-20 ? (z<-90?'Pier 03':z<-60?'Pier 04':'Pier 05') : 'Signal Passage';
    if(z<-94)return 'Fog Bell Street';
    return x<-615?'Cargo Way':z<-13?'Beacon Terrace':'Point Road';
  }
  if(x<=-439 && z>=40 && z<210 && onHarborDeck(x,z)){
    if(x<-650)return z<100?'Berth 1':'Berth 2';
    if(x>-456)return 'Tidewalk';
    if(z<70 || z>180 && x<-490)return 'Merritt Avenue';
    return x<-600?'Cargo Way':x<-520?'Shed Street':'Wharf Road';
  }
  if (x<=-230 && z>=336 && z<=474) {
    if(z>398 && onMarina(x,z))return x<-456?'Dock A':x<-404?'Dock B':'Dock C';
    if(z>=365)return x>-358?'Seabreeze Court':'Sailcloth Row';
    return z>=356?'West Strand':'Marina Drive';
  }
  if (x>=50 && x<=70 && z>=363 && z<=500) return 'Palm Beach Pier';
  if (z>=349 && z<=363 && x>=-230 && x<=330) return 'The Strand';
  if (z>=327 && z<=345 && x>=343 && x<=454) return 'Cove Bridge';
  if (x>=465 && x<=669 && z>=225 && z<=343) return z<260?'Ocean Avenue':z>325?'Cove Drive':'Dune Gardens';
  if (x>=437 && x<=458 && z>=-354 && z<-104) return 'River Road';
  if (x>=469 && x<=737 && z>=-108 && z<=218) {
    if (z>201) return 'Foundry Way';
    if (x>=645) return z<0?'Orchard Street':'Foundry Avenue';
    if (x>535) return x<597?'Union Platforms':'Freight Yard';
    return z<0?'Mill Street':'Station Drive';
  }
  if (x>698 && z<-448 && z>-490) return 'Palmera Overlook';
  if ((x>700 && z>-449 && z<-130) || (x>454 && x<722 && z>-326 && z<-127)) return 'Summit Drive';
  if (x>=42 && x<=675 && Math.abs(z+438)<10) return 'Eastlink Highway';
  if (x>440 && x<650 && Math.abs(z+438)<103)
    return Math.abs(z+438)<56 ? 'Exit 4 • Ridge Avenue' : z<-438 ? 'Alta Street' : 'Mesa Street';
  if (z < -430 && z >= -655 && x >= -350 && x <= 330)
    return z < -575 ? 'Runway 09/27' : z < -539 ? 'Taxiway A' : z < -477 ? 'Northgate Apron' : 'Terminal Drive';
  if (z < -343 && Math.abs(x+30)<10) return 'Airport Parkway';
  if (z < -343 && z > -430 && x >= -6 && x <= 258) return 'Laurel Crest Drive';
  if (quayName(x,z)) return quayStreet(x,z);
  if (onHarborDeck(x, z)) return x >= -389 ? 'West Esplanade' : Math.abs(z) < 12 ? 'Signal Pier' : 'Harbor Terrace';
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
  if (vistaRoad(x,z) || quayRoad(x,z,margin)) return true;
  if (x < -CITY_HALF - margin || x > CITY_HALF + margin) return false;
  if (z < -CITY_HALF - margin || z > CITY_HALF + margin) return false;
  for (let i = 0; i < ROAD_COORDS.length; i++) {
    if (Math.abs(x - ROAD_COORDS[i]) <= ROAD_WIDTH / 2 + margin) return true;
    if (Math.abs(z - ROAD_COORDS[i]) <= ROAD_WIDTH / 2 + margin) return true;
  }
  return false;
}

/** Winding Palmera River centerline X coordinate & bridges crossing East Ridge */
export const RIVER_HALF_WIDTH = 26;
export const BRIDGE_ZS: readonly number[] = [ROAD_COORDS[2], ROAD_COORDS[4], ROAD_COORDS[7]]; // Cypress Blvd, Palmera Pkwy, Ocean Ave

export function getRiverCenterX(z: number): number {
  return CITY_HALF + 56 + Math.sin(z * 0.0085) * 20 + Math.cos(z * 0.0042) * 10;
}

export function isOnBridge(x: number, z: number): boolean {
  if (x>=343 && x<=454 && Math.abs(z-336)<=9) return true;
  if (x>=350 && x<=454 && Math.abs(z+438)<=10) return true;
  const rx = getRiverCenterX(z);
  if (Math.abs(x - rx) > 40) return false;
  for (let i = 0; i < BRIDGE_ZS.length; i++) {
    if (Math.abs(z - BRIDGE_ZS[i]) <= 8.5) return true;
  }
  return false;
}

/** Check if position is in deep sea (south), harbor water (west), or Palmera River (unless on a bridge!) */
export function isInWater(x: number, z: number): boolean {
  if (x>=50 && x<=70 && z>=392 && z<=500) return false;
  if (onMarina(x,z)) return false;
  if (z > CITY_HALF + 66) return true;
  if (x < -CITY_HALF - 16) return !onHarborDeck(x, z);
  if (!isOnBridge(x, z)) {
    const rx = getRiverCenterX(z);
    if (Math.abs(x - rx) < RIVER_HALF_WIDTH - 4 && z > -540 && z < CITY_HALF + 66) {
      return true;
    }
  }
  return false;
}

/** Foot Overbridges spanning major avenues (4.8m deck clearance lets the 3.08m bus pass cleanly beneath!) */
export interface FootOverbridgeDef {
  x: number;
  z: number;
  yaw: number; // 0 spans across an EW road along Z; PI/2 spans NS road along X
}
export const FOOT_OVERBRIDGES: FootOverbridgeDef[] = [
  { x: BLOCK_COORDS[3] - 20, z: ROAD_COORDS[5], yaw: 0 }, // Sunset Blvd west of PALMERA PARK sign -> Bus Station!
  { x: BLOCK_COORDS[4] - 4, z: ROAD_COORDS[4], yaw: 0 },  // Palmera Pkwy by Palmera General Hospital!
];

/** Pedestrian Underpass tunnel crossings (stairs go down to Y=-3.2m tunnel under road asphalt!) */
export interface UnderpassDef {
  x: number;
  z: number;
  axis: 'x' | 'z'; // axis the underground tunnel runs across the road
}
export const UNDERPASSES: UnderpassDef[] = [
  { x: ROAD_COORDS[4], z: BLOCK_COORDS[4] + 12, axis: 'x' }, // Under Parkside Blvd linking Palmera Park <-> Hospital
  { x: BLOCK_COORDS[4] + 12, z: ROAD_COORDS[5], axis: 'z' }, // Under Sunset Blvd south of Hospital
];

/** Roadside Bus Stop shelter locations (on sidewalks facing adjacent traffic lane) */
export const BUS_STOPS: Array<{ x: number; z: number; yaw: number }> = [
  { x: BLOCK_COORDS[3] - 18, z: ROAD_COORDS[4] + 9.2, yaw: Math.PI }, // Palmera Park North
  { x: BLOCK_COORDS[3] + 16, z: ROAD_COORDS[5] - 9.2, yaw: 0 },       // Palmera Park South
  { x: BLOCK_COORDS[4] + 14, z: ROAD_COORDS[4] + 9.2, yaw: Math.PI }, // Hospital North
  { x: BLOCK_COORDS[2] - 10, z: ROAD_COORDS[4] - 9.2, yaw: 0 },       // PCPD South
  { x: BLOCK_COORDS[5] - 12, z: ROAD_COORDS[4] + 9.2, yaw: Math.PI }, // Mercado West
  { x: BLOCK_COORDS[3] - 10, z: ROAD_COORDS[7] + 9.2, yaw: Math.PI }, // Ocean Ave / Beach Walk
  { x: BLOCK_COORDS[4] + 14, z: ROAD_COORDS[7] - 9.2, yaw: 0 },       // Palm Beach East
  { x: BLOCK_COORDS[3] + 20, z: ROAD_COORDS[5] + 9.2, yaw: Math.PI }, // Bus Station Curb
];

/** Player spawns on the south-east sidewalk by Palmera Park facing west-northwest toward the park & downtown */
export const PLAYER_START = {
  x: BLOCK_COORDS[3] + 22,
  z: BLOCK_COORDS[4] + 33,
  yaw: Math.PI * 1.18,
};

/** Extended playable open-world bounds (Vista Hills, Palmera River, East Ridge, Northgate Airport, Hill Track & the sea pier!) */
export const WORLD_BOUNDS = {
  minX: -CITY_HALF - 13,
  maxX: 740,
  minZ: -700,
  maxZ: 530,
};

/** Road boundary used by AI traffic so city cars stay on paved roads & bridges */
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
  riverWaterY: -1.15,
};
