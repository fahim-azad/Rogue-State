import market from './market.json';
import point from './point.json';
import freight from './freight.json';
import marinaSolids from './marinaSolids.json';
import palmSolids from './palmSolids.json';
import unionSolids from './unionSolids.json';
import summitSolids from './summitSolids.json';
import summitRoute from './summitRoute.json';
import eastSolids from './eastSolids.json';
import airportSolids from './airportSolids.json';
import harborSolids from './harborSolids.json';
/**
 * Map expansion layout — the single source of truth for every new district:
 *  - Northgate International Airport (flattened north valley, runway + terminal + hangars)
 *  - Palmera Hill Track (switchback mountain road up to a 58 m viewpoint)
 *  - Union Rail Yards (station pad, passenger tracks, platforms, freight sidings)
 *  - Palm Beach strip (boardwalk, sea pier, beach hospital, parking, bus interchange)
 *
 * World reference (data/city.ts): CITY_HALF = 343, roads at ROAD_COORDS (pitch 84),
 * river bridges at z = -168 / 0 / 252, beach starts z = 343, sea starts z = 409.
 * Terrain mesh coverage: north field z [-763, -343], east field x [343, 863] z [-603, 344],
 * beach field z [343, 447] — every pad below sits inside existing mesh coverage.
 */
import type { AABB, Vec2 } from '../types';

/** Flat rectangular pad carved/blended into the terrain heightfield. */
export interface PadDef {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  /** Target ground height inside the pad (m). */
  height: number;
  /** Smooth blend width outside the pad edges (m). */
  blend: number;
}

/** Drivable ribbon (access road, hill track) carved into the terrain along a polyline. */
export interface RoadDef {
  points: Vec2[];
  /** Asphalt width (m). */
  width: number;
  /** Target road height: constant, or a function of normalized arc position t (0..1). */
  height: number | ((t: number) => number);
  /** Shoulder blend width outside the asphalt (m). */
  blend: number;
}

// ---------------------------------------------------------------------------
// NORTHGATE INTERNATIONAL AIRPORT — flattened valley north of the city
// ---------------------------------------------------------------------------
export const AIRPORT = {
  /** Whole-airfield grading pad (runway, apron, parking all sit at ~0 m). */
  pad: { minX: -350, maxX: 330, minZ: -662, maxZ: -425, height: 0, blend: 45 } satisfies PadDef,
  /** Main runway 09/27 — east-west, 600 x 42 m. */
  runway: { cx: -20, cz: -600, length: 600, width: 42 },
  /** Taxiway linking runway to the apron. */
  taxiway: { x: -30, width: 18, minZ: -579, maxZ: -520 },
  /** Concrete apron in front of the terminal. */
  apron: { minX: -150, maxX: 90, minZ: -520, maxZ: -482 },
  /** Terminal building placement (front faces the runway, -Z). */
  terminal: { x: -30, z: -464, yaw: Math.PI },
  /** Control tower placement. */
  tower: { x: 60, z: -470, yaw: 0.4 },
  /** Two arched hangars east of the apron (doors face the runway, -Z). */
  hangars: [
    { x: 165, z: -515, yaw: Math.PI },
    { x: 240, z: -515, yaw: Math.PI },
  ],
  /** Surface long-term parking lot (west of terminal). */
  parkingLot: { minX: -310, maxX: -170, minZ: -515, maxZ: -465 },
  /** Multi-storey parking garage beside the lot. */
  parkingGarage: { x: -240, z: -455, yaw: 0 },
  /** Mountain access road from the city's north edge (Ridgeview-area road z=-336) to the apron. */
  accessRoad: {
    points: [
      { x: -30, z: -343 },
      { x: -30, z: -437 },
    ],
    width: 22,
    height: 0,
    blend: 10,
  } satisfies RoadDef,
  /** Windsock beside the runway west threshold. */
  windsock: { x: -332, z: -566 },
};

// ---------------------------------------------------------------------------
// PALMERA HILL TRACK — switchback scenic drive up the north-east mountains
// ---------------------------------------------------------------------------
export const HILL_TRACK = {
  /** Mesa Street to the East Ridge overlook. */
  points: summitRoute,
  width: 14,
  blend: 20,
  /** Summit height (m) — the viewpoint pad flattens to this. */
  topHeight: 58,
  /** Height at the city-side start (m). */
  startHeight: 0,
  /** Summit viewpoint platform. */
  viewpoint: { x: 720, z: -470, radius: 17 },
};

// ---------------------------------------------------------------------------
// UNION RAIL YARDS — station pad, passenger and freight tracks (east flats)
// ---------------------------------------------------------------------------
export const RAIL = {
  /** Station plaza pad (west of the tracks, includes the parking apron). */
  stationPad: { minX: 468, maxX: 734, minZ: -103, maxZ: 221, height: 1.6, blend: 62 } satisfies PadDef,
  /** Ballast corridor with the two tracks (terminus north of the hill-track level). */
  corridor: { minX: 540, maxX: 592, minZ: -120, maxZ: 205, height: 1.6, blend: 30 } satisfies PadDef,
  /** Track centre lines (two tracks). */
  tracksX: [556, 574],
  trackMinZ: -99,
  trackMaxZ: 198,
  /** Rail top surface height (ballast 1.68 + rail 0.2). */
  railY: 1.953,
  /** Station house west of the tracks, front facing east (+X) toward the platforms. */
  station: { x: 515, z: 120, yaw: Math.PI / 2 },
  /** Platforms flank the tracks (walkable slabs at pad + 0.12). */
  platformW: { minX: 537, maxX: 551, minZ: 40, maxZ: 180, y: 1.72 },
  platformE: { minX: 579, maxX: 593, minZ: 40, maxZ: 180, y: 1.72 },
  /** Parked train consist on the west track, nose pointing north (-Z). */
  train: { x: 556, z: 95, y: 1.95 },
  /** Station surface parking (west edge of the pad). */
  parkingLot: { minX: 469, maxX: 484, minZ: 71, maxZ: 163 },
  /** Multi-storey garage at the pad's south-west corner. */
  parkingGarage: { x: 462, z: 30, yaw: 0 },
  /** Access road from the Palmera Pkwy bridge exit (z=0) into the station plaza. */
  accessRoad: {
    points: [
      { x: 479, z: 0 },
      { x: 490, z: 0 },
      { x: 490, z: 174 },
    ],
    width: 9,
    height: 1.6,
    blend: 13,
  } satisfies RoadDef,
};

// ---------------------------------------------------------------------------
// PALM BEACH STRIP — boardwalk, sea pier, hospital, parking & bus interchange
// ---------------------------------------------------------------------------
export const BEACH = {
  /** Wooden boardwalk promenade deck (parallel to the shore). */
  boardwalk: { minX: -230, maxX: 330, minZ: 349, maxZ: 363, y: 1.28 },
  /** Shallow grading under the boardwalk so dunes never swallow the deck. */
  boardwalkPad: { minX: -236, maxX: 336, minZ: 345, maxZ: 367, height: 1.15, blend: 12 } satisfies PadDef,
  /** Sea pier: shore-end origin, deck extends over the water toward +Z (yaw PI flips the asset). */
  pier: { x: 60, z: 392, yaw: Math.PI, deckY: 2.6 },
  /** Walkable pier deck footprint (getWalkHeight + water-clamp exception). */
  pierWalk: { minX: 50, maxX: 70, minZ: 392, maxZ: 500 },
  /** Palm Beach Medical Center pad + building (front faces the z=336 road, -Z). */
  hospitalPad: { minX: -215, maxX: -105, minZ: 348, maxZ: 402, height: 0.9, blend: 30 } satisfies PadDef,
  hospital: { x: -160, z: 374, yaw: Math.PI },
  hospitalRoad: {
    points: [
      { x: -160, z: 336 },
      { x: -160, z: 352 },
    ],
    width: 9,
    height: 0.9,
    blend: 13,
  } satisfies RoadDef,
  /** Beach surface parking (east of the pier). */
  parkingLot: { minX: 95, maxX: 215, minZ: 350, maxZ: 398, height: 1.0, blend: 26 } satisfies PadDef,
  /** Palm Beach bus interchange: reuses the bldg_bus_station GLB + procedural shelters. */
  interchange: {
    pad: { minX: 228, maxX: 312, minZ: 348, maxZ: 396, height: 1.0, blend: 26 } satisfies PadDef,
    busStation: { x: 268, z: 375, yaw: Math.PI },
    /** Shelter canopies along the north (road-side) edge of the pad. */
    shelters: [
      { x: 244, z: 353 },
      { x: 268, z: 353 },
      { x: 292, z: 353 },
    ],
  },
  /** Lifeguard tower positions on the sand. */
  lifeguardTowers: [
    { x: -262, z: 390 },
    { x: 12, z: 394 },
    { x: 326, z: 388 },
  ],
  /** Sand bands (x ranges, z 368..402) where beach umbrellas scatter. */
  umbrellaZones: [
    { minX: -330, maxX: -232 },
    { minX: -96, maxX: 40 },
    { minX: 76, maxX: 90 },
    { minX: 218, maxX: 226 },
    { minX: 314, maxX: 338 },
  ],
};

// ---------------------------------------------------------------------------
// Static colliders for the new solid landmarks (merged into CityLayout.colliders)
// Footprints follow the asset contract; adjust after measuring delivered GLBs.
// ---------------------------------------------------------------------------
export function getExpansionColliders(): AABB[] {
  const box = (cx: number, cz: number, w: number, d: number, h: number, kind: AABB['kind'] = 'building'): AABB => ({
    minX: cx - w / 2,
    maxX: cx + w / 2,
    minZ: cz - d / 2,
    maxZ: cz + d / 2,
    height: h,
    kind,
  });
  const cols: AABB[] = [
    ...harborSolids.map(([x, z, w, d, h]) => box(x, z, w, d, h, w>=7 && d>=7 && h>=3 ? 'building':'prop')),
    ...summitSolids.map(([x,z,w,d,h])=>box(x,z,w,d,h,'prop')),
    ...eastSolids.map(([x,z,w,d,h]) => {
      const c=box(x,z,w,d,h,w>=10 && d>=8?'building':'prop');
      if (Math.abs(z+438) <= 9) c.topY=h-.6; // Support piers stop below the deck.
      return c;
    }),
    ...airportSolids.map(([x,z,w,d,h]) => box(x,z,w,d,h,w>=12 && d>=10?'building':'prop')),
    ...unionSolids.map(([x,z,w,d,h])=>box(x,z,w,d,h,w>10 && d>7?'building':'prop')),
    ...market.solids.map(([x,z,w,d,h])=>box(x,z,w,d,h,w>9 && d>7?'building':'prop')),
    ...point.solids.map(([x,z,w,d,h])=>box(x,z,w,d,h,w>7 && d>7?'building':'prop')),
    ...freight.solids.map(([x,z,w,d,h])=>box(x,z,w,d,h,w>=8 && d>7?'building':'prop')),
    ...marinaSolids.map(([x,z,w,d,h])=>box(x,z,w,d,h,w>10 && d>7?'building':'prop')),
    ...palmSolids.map(([x,z,w,d,h])=>box(x,z,w,d,h,w>10 && d>7?'building':'prop')),
  ];
  for (const t of BEACH.lifeguardTowers) {
    cols.push(box(t.x, t.z, 4.4, 4.4, 5, 'prop'));
  }
  return cols;
}