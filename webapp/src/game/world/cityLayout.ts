import { BRAND } from '../brand';
import {
  BLOCK_COORDS,
  GRID_BLOCKS,
  ROAD_COORDS,
  ROAD_WIDTH,
  SIDEWALK_WIDTH,
  getBlockBounds,
  getDistrictAtBlock,
  getSpecialLotAt,
} from '../data/city';
import { createRng, pick } from '../math';
import type { AABB, BuildingDef, PropDef } from '../types';

export interface CityLayout {
  buildings: BuildingDef[];
  props: PropDef[];
  colliders: AABB[];
  parkBlock: { bx: number; bz: number; cx: number; cz: number };
  lampPositions: Array<{ x: number; z: number }>;
  vistaHouseDriveway: { x: number; z: number };
}

export function buildCityLayout(seed = 202604): CityLayout {
  const rng = createRng(seed);
  const buildings: BuildingDef[] = [];
  const props: PropDef[] = [];
  const colliders: AABB[] = [];
  const lampPositions: Array<{ x: number; z: number }> = [];

  let bId = 1;
  let pId = 1;

  const pushBuilding = (b: Omit<BuildingDef, 'id'>, solid = true) => {
    const def: BuildingDef = { id: bId++, ...b };
    buildings.push(def);
    if (solid) {
      colliders.push({
        minX: b.x - b.w / 2,
        maxX: b.x + b.w / 2,
        minZ: b.z - b.d / 2,
        maxZ: b.z + b.d / 2,
        height: b.h + (b.setbackH ?? 0),
        kind: b.style === 'container' ? 'container' : 'building',
      });
    }
  };

  const pushProp = (p: Omit<PropDef, 'id'>, colliderHalf?: number, colliderH = 3) => {
    props.push({ id: pId++, ...p });
    if (colliderHalf && colliderHalf > 0) {
      colliders.push({
        minX: p.x - colliderHalf,
        maxX: p.x + colliderHalf,
        minZ: p.z - colliderHalf,
        maxZ: p.z + colliderHalf,
        height: colliderH,
        kind: 'prop',
      });
    }
  };

  const C = BRAND.colors;
  const downtownPalette = [
    C.buildingGlassBlue,
    C.buildingGlassDark,
    C.buildingConcrete,
    C.buildingCream,
    '#7aa3bd',
    '#4d7391',
    '#d9d3c7',
  ];
  const mercadoPalette = [
    C.buildingTerracotta,
    C.buildingPeach,
    C.buildingTeal,
    C.buildingSand,
    C.buildingPink,
    '#f2c14e',
    '#e88d67',
  ];
  const palmBeachPalette = [
    C.buildingCream,
    C.buildingPink,
    C.buildingPeach,
    '#9ed3d6',
    '#f5e0b8',
    '#f2c7cf',
  ];
  const vistaPalette = [
    C.buildingCream,
    C.buildingSand,
    '#e6dfd1',
    '#e8c9ad',
    '#cfd9ce',
    '#e6cfc8',
  ];
  const awningPalette = ['#d13b3b', '#2c7cc4', '#2e9e6d', '#e88b2e', '#d95b8f', '#f0be2e'];
  const containerPalette = ['#c94537', '#2f6da3', '#3b8c60', '#d98f2b', '#4d5d6e', '#a8523e'];
  const roofPalette = ['#8c4b39', '#6e5245', '#525b66', '#9e5d44', '#6d4c41'];

  const parkBlock = { bx: 3, bz: 4, cx: BLOCK_COORDS[3], cz: BLOCK_COORDS[4] };
  const vistaHouseDriveway = { x: BLOCK_COORDS[2] + 6, z: BLOCK_COORDS[1] + 29 };

  for (let bz = 0; bz < GRID_BLOCKS; bz++) {
    for (let bx = 0; bx < GRID_BLOCKS; bx++) {
      const { cx, cz, minX, maxX, minZ, maxZ } = getBlockBounds(bx, bz);
      const lot = getSpecialLotAt(bx, bz);
      const district = getDistrictAtBlock(bx, bz);

      // Street lamps at two corners of every block (on sidewalk edge)
      const lampInset = 2.0;
      const lx1 = minX + lampInset;
      const lz1 = minZ + lampInset;
      const lx2 = maxX - lampInset;
      const lz2 = maxZ - lampInset;
      if ((bx + bz) % 2 === 0) {
        lampPositions.push({ x: lx1, z: lz1 }, { x: lx2, z: lz2 });
        pushProp({ kind: 'lamp', x: lx1, z: lz1, yaw: Math.PI * 0.25 });
        pushProp({ kind: 'lamp', x: lx2, z: lz2, yaw: Math.PI * 1.25 });
      } else {
        lampPositions.push({ x: lx2, z: lz1 }, { x: lx1, z: lz2 });
        pushProp({ kind: 'lamp', x: lx2, z: lz1, yaw: Math.PI * 0.75 });
        pushProp({ kind: 'lamp', x: lx1, z: lz2, yaw: Math.PI * 1.75 });
      }

      if (lot) {
        if (lot.id === 'park') {
          // Palmera Park: central fountain, benches, trees, park sign
          pushProp({ kind: 'fountain', x: cx, z: cz, scale: 1.0 }, 4.2, 2.5);
          // Benches facing fountain
          const bd = 9.5;
          pushProp({ kind: 'bench', x: cx - bd, z: cz, yaw: Math.PI / 2 }, 0.8, 0.9);
          pushProp({ kind: 'bench', x: cx + bd, z: cz, yaw: -Math.PI / 2 }, 0.8, 0.9);
          pushProp({ kind: 'bench', x: cx, z: cz - bd, yaw: 0 }, 0.8, 0.9);
          pushProp({ kind: 'bench', x: cx, z: cz + bd, yaw: Math.PI }, 0.8, 0.9);
          // Trees around perimeter of lawn
          const ring: Array<[number, number, 'tree_round' | 'tree_palm']> = [
            [-21, -21, 'tree_round'], [-10, -24, 'tree_palm'], [10, -24, 'tree_palm'], [21, -21, 'tree_round'],
            [-24, -10, 'tree_round'], [24, -10, 'tree_round'],
            [-24, 10, 'tree_round'], [24, 10, 'tree_round'],
            [-21, 21, 'tree_round'], [-10, 23, 'tree_palm'], [12, 22, 'tree_palm'], [21, 21, 'tree_round'],
          ];
          for (const [ox, oz, kind] of ring) {
            pushProp({ kind, x: cx + ox, z: cz + oz, scale: 0.9 + rng() * 0.35 }, 0.55, 5);
          }
          // Park sign monument on south edge
          pushBuilding({
            x: cx + 2,
            z: cz + 27,
            w: 7,
            d: 1.2,
            h: 2.6,
            district,
            color: '#e6dfd1',
            style: 'special',
            windowSeed: 901,
            specialLot: 'park',
            signText: lot.shortSign,
            signBg: '#2e6b3e',
            signColor: '#f6f2e8',
            signFacing: 'south',
          });
        } else if (lot.id === 'hospital') {
          // Palmera General Hospital
          pushBuilding({
            x: cx,
            z: cz - 6,
            w: 44,
            d: 32,
            h: 22,
            setbackW: 26,
            setbackD: 18,
            setbackH: 10,
            district,
            color: '#f2f0eb',
            style: 'special',
            windowSeed: 902,
            specialLot: 'hospital',
            signText: lot.shortSign,
            signBg: '#c8262e',
            signColor: '#ffffff',
            signFacing: 'south',
          });
          pushProp({ kind: 'tree_palm', x: cx - 23, z: cz + 22, scale: 1.1 }, 0.5, 6);
          pushProp({ kind: 'tree_palm', x: cx + 23, z: cz + 22, scale: 1.1 }, 0.5, 6);
        } else if (lot.id === 'police') {
          // PCPD Station
          pushBuilding({
            x: cx,
            z: cz - 7,
            w: 42,
            d: 28,
            h: 15,
            district,
            color: '#6b7e96',
            style: 'special',
            windowSeed: 903,
            specialLot: 'police',
            signText: lot.shortSign,
            signBg: '#1c3659',
            signColor: '#f2f6ff',
            signFacing: 'south',
          });
          pushProp({ kind: 'tree_round', x: cx - 24, z: cz + 20, scale: 1.0 }, 0.5, 4);
          pushProp({ kind: 'tree_round', x: cx + 24, z: cz + 20, scale: 1.0 }, 0.5, 4);
        } else if (lot.id === 'rico_garage') {
          // Rico's Garage: building on north half, open concrete delivery apron on south
          pushBuilding({
            x: cx,
            z: cz - 14,
            w: 44,
            d: 22,
            h: 8.5,
            district,
            color: '#d98a4a',
            style: 'special',
            windowSeed: 904,
            specialLot: 'rico_garage',
            signText: lot.shortSign,
            signBg: '#23272e',
            signColor: '#f0c850',
            signFacing: 'south',
          });
          pushBuilding({
            x: cx - 22,
            z: cz + 6,
            w: 6,
            d: 18,
            h: 4.5,
            district,
            color: '#b8b2a6',
            style: 'warehouse',
            windowSeed: 905,
          });
          pushProp({ kind: 'tree_palm', x: cx + 24, z: cz + 22, scale: 1.05 }, 0.5, 6);
        } else if (lot.id === 'respray') {
          // Respray Shop: open drive-in bay on south side
          pushBuilding({
            x: cx,
            z: cz - 14,
            w: 38,
            d: 20,
            h: 8.0,
            district,
            color: '#4f85a6',
            style: 'special',
            windowSeed: 906,
            specialLot: 'respray',
            signText: lot.shortSign,
            signBg: '#f0c850',
            signColor: '#1a1d24',
            signFacing: 'south',
          });
          // Side pillar walls framing bay
          pushBuilding({
            x: cx - 15,
            z: cz + 6,
            w: 4,
            d: 16,
            h: 5.5,
            district,
            color: '#e6e2d8',
            style: 'warehouse',
            windowSeed: 907,
          });
          pushBuilding({
            x: cx + 15,
            z: cz + 6,
            w: 4,
            d: 16,
            h: 5.5,
            district,
            color: '#e6e2d8',
            style: 'warehouse',
            windowSeed: 908,
          });
        } else if (lot.id === 'gas_station') {
          // Gas Station: convenience shop + open pump canopy
          pushBuilding({
            x: cx,
            z: cz - 16,
            w: 30,
            d: 14,
            h: 5.5,
            district,
            color: '#f0ece1',
            style: 'special',
            windowSeed: 909,
            specialLot: 'gas_station',
            signText: lot.shortSign,
            signBg: '#c8262e',
            signColor: '#f5d442',
            signFacing: 'south',
          });
          // Canopy roof (non-solid visual prop, posts have small colliders)
          pushProp({ kind: 'canopy', x: cx, z: cz + 10, color: '#e64242' });
          pushProp({ kind: 'pump', x: cx - 6, z: cz + 10 }, 0.7, 2.0);
          pushProp({ kind: 'pump', x: cx + 6, z: cz + 10 }, 0.7, 2.0);
          pushProp({ kind: 'pole', x: cx - 11, z: cz + 5 }, 0.4, 5.0);
          pushProp({ kind: 'pole', x: cx + 11, z: cz + 5 }, 0.4, 5.0);
          pushProp({ kind: 'pole', x: cx - 11, z: cz + 15 }, 0.4, 5.0);
          pushProp({ kind: 'pole', x: cx + 11, z: cz + 15 }, 0.4, 5.0);
        }
        continue;
      }

      // Regular blocks per district
      const innerHalf = 35 - SIDEWALK_WIDTH; // 31 m usable inner lot half

      if (district === 'downtown') {
        // Glass and office towers 30-110 m, some with set-back tops
        const count = rng() < 0.45 ? 1 : 2;
        if (count === 1) {
          const w = 32 + rng() * 18;
          const d = 32 + rng() * 18;
          const h = 42 + rng() * 68;
          const setback = rng() < 0.65;
          pushBuilding({
            x: cx,
            z: cz,
            w,
            d,
            h,
            setbackW: setback ? w * (0.58 + rng() * 0.16) : undefined,
            setbackD: setback ? d * (0.58 + rng() * 0.16) : undefined,
            setbackH: setback ? 12 + rng() * 20 : undefined,
            district,
            color: pick(rng, downtownPalette),
            style: setback ? 'tower_setback' : 'tower',
            windowSeed: Math.floor(rng() * 10000),
          });
        } else {
          const splitX = rng() < 0.5;
          for (let s = 0; s < 2; s++) {
            const sign = s === 0 ? -1 : 1;
            const w = splitX ? 22 + rng() * 4 : 36 + rng() * 12;
            const d = splitX ? 36 + rng() * 12 : 22 + rng() * 4;
            const h = 30 + rng() * 58;
            const setback = rng() < 0.5;
            pushBuilding({
              x: cx + (splitX ? sign * 15 : 0),
              z: cz + (splitX ? 0 : sign * 15),
              w,
              d,
              h,
              setbackW: setback ? w * 0.65 : undefined,
              setbackD: setback ? d * 0.65 : undefined,
              setbackH: setback ? 8 + rng() * 14 : undefined,
              district,
              color: pick(rng, downtownPalette),
              style: setback ? 'tower_setback' : 'tower',
              windowSeed: Math.floor(rng() * 10000),
            });
          }
        }
        // Corner palms/trees on downtown plazas
        pushProp({ kind: 'tree_palm', x: cx - 26, z: cz - 26, scale: 0.9 }, 0.45, 5);
        pushProp({ kind: 'tree_palm', x: cx + 26, z: cz + 26, scale: 0.9 }, 0.45, 5);
      } else if (district === 'mercado') {
        // Colourful shop rows with awnings
        const rowZ = [cz - 14, cz + 14];
        for (const rz of rowZ) {
          const shops = 3;
          const shopW = 16;
          for (let s = 0; s < shops; s++) {
            const sx = cx + (s - 1) * 18;
            const h = 7 + rng() * 9;
            pushBuilding({
              x: sx,
              z: rz,
              w: shopW,
              d: 18,
              h,
              district,
              color: pick(rng, mercadoPalette),
              awningColor: pick(rng, awningPalette),
              style: 'shop',
              windowSeed: Math.floor(rng() * 10000),
            });
          }
        }
        pushProp({ kind: 'tree_round', x: cx, z: cz, scale: 0.85 }, 0.45, 4);
      } else if (district === 'palm_beach') {
        // Pastel stucco blocks and palms
        const cols = 2;
        const rows = 2;
        for (let rz = 0; rz < rows; rz++) {
          for (let rx = 0; rx < cols; rx++) {
            const px = cx + (rx === 0 ? -14 : 14);
            const pz = cz + (rz === 0 ? -14 : 14);
            const h = 8 + rng() * 16;
            pushBuilding({
              x: px,
              z: pz,
              w: 19 + rng() * 4,
              d: 18 + rng() * 4,
              h,
              district,
              color: pick(rng, palmBeachPalette),
              style: 'stucco',
              awningColor: rng() < 0.6 ? pick(rng, awningPalette) : undefined,
              windowSeed: Math.floor(rng() * 10000),
            });
          }
        }
        pushProp({ kind: 'tree_palm', x: cx, z: cz - 24, scale: 1.05 + rng() * 0.25 }, 0.45, 6);
        pushProp({ kind: 'tree_palm', x: cx, z: cz + 24, scale: 1.0 + rng() * 0.25 }, 0.45, 6);
        pushProp({ kind: 'tree_palm', x: cx - 25, z: cz, scale: 0.95 + rng() * 0.25 }, 0.45, 6);
        pushProp({ kind: 'tree_palm', x: cx + 25, z: cz, scale: 0.95 + rng() * 0.25 }, 0.45, 6);
      } else if (district === 'vista_hills') {
        // Houses with gable roofs, lawns, hedges and trees
        // Leave south-east apron open on block (2,1) for Hot Wheels yellow Corvo Stallion!
        const isMissionHouse = bx === 2 && bz === 1;
        const houseCoords: Array<[number, number]> = [
          [-15, -14],
          [15, -14],
          [-15, 14],
          [15, 14],
        ];
        for (let i = 0; i < houseCoords.length; i++) {
          const [ox, oz] = houseCoords[i];
          if (isMissionHouse && i === 3) {
            // Open driveway lot for Hot Wheels Corvo Stallion + smaller house further back
            pushBuilding({
              x: cx + 12,
              z: cz + 6,
              w: 14,
              d: 12,
              h: 5.5,
              district,
              color: '#efe6d5',
              roofColor: '#8c4b39',
              style: 'house',
              windowSeed: 4040,
            });
            pushProp({ kind: 'hedge', x: cx + 24, z: cz + 14, yaw: Math.PI / 2 }, 0.6, 1.3);
            continue;
          }
          const hw = 14 + rng() * 3;
          const hd = 12 + rng() * 3;
          const hh = 5.2 + rng() * 2.2;
          pushBuilding({
            x: cx + ox,
            z: cz + oz,
            w: hw,
            d: hd,
            h: hh,
            district,
            color: pick(rng, vistaPalette),
            roofColor: pick(rng, roofPalette),
            style: 'house',
            windowSeed: Math.floor(rng() * 10000),
          });
          // Lawn tree + hedge
          pushProp(
            { kind: 'tree_round', x: cx + ox + (ox < 0 ? -9 : 9), z: cz + oz + (oz < 0 ? 8 : -8), scale: 0.8 + rng() * 0.3 },
            0.45,
            4,
          );
          pushProp(
            { kind: 'hedge', x: cx + ox, z: cz + oz + (oz < 0 ? -11 : 11) },
            0.6,
            1.2,
          );
        }
        pushProp({ kind: 'tree_round', x: cx, z: cz, scale: 1.0 }, 0.45, 4);
      } else if (district === 'harbor') {
        // Warehouses and stacked shipping containers
        const isMarcoYard = bx === 0 && bz === 4;
        if (isMarcoYard) {
          // Leave open chase yard in Harbor for Debt Collector target Marco
          pushBuilding({
            x: cx - 10,
            z: cz - 14,
            w: 32,
            d: 18,
            h: 9.5,
            district,
            color: C.warehouseGrey,
            style: 'warehouse',
            windowSeed: 7001,
          });
          pushBuilding({
            x: cx + 18,
            z: cz + 6,
            w: 6,
            d: 14,
            h: 5.5,
            district,
            color: '#c94537',
            style: 'container',
            windowSeed: 7002,
          });
          pushBuilding({
            x: cx - 18,
            z: cz + 18,
            w: 14,
            d: 6,
            h: 3.0,
            district,
            color: '#2f6da3',
            style: 'container',
            windowSeed: 7003,
          });
        } else {
          const wCount = rng() < 0.55 ? 1 : 2;
          if (wCount === 1) {
            pushBuilding({
              x: cx - 4,
              z: cz - 8,
              w: 40 + rng() * 8,
              d: 24 + rng() * 6,
              h: 9 + rng() * 4,
              district,
              color: pick(rng, ['#8b9096', '#9ea3a8', '#788087', '#a39789']),
              style: 'warehouse',
              windowSeed: Math.floor(rng() * 10000),
            });
            // Stacked containers along south side of lot
            for (let c = 0; c < 3; c++) {
              const stacked = rng() < 0.6;
              pushBuilding({
                x: cx - 16 + c * 15,
                z: cz + 18,
                w: 12,
                d: 5.2,
                h: stacked ? 6.0 : 3.0,
                district,
                color: pick(rng, containerPalette),
                style: 'container',
                windowSeed: Math.floor(rng() * 10000),
              });
            }
          } else {
            // Container depot block
            for (let r = 0; r < 3; r++) {
              for (let c = 0; c < 3; c++) {
                if (rng() < 0.2) continue;
                const stacked = rng() < 0.65;
                pushBuilding({
                  x: cx - 17 + c * 17,
                  z: cz - 16 + r * 16,
                  w: 13,
                  d: 5.5,
                  h: stacked ? 6.0 : 3.0,
                  district,
                  color: pick(rng, containerPalette),
                  style: 'container',
                  windowSeed: Math.floor(rng() * 10000),
                });
              }
            }
          }
        }
      }

      // Silence unused var lint
      void innerHalf;
      void ROAD_COORDS;
      void ROAD_WIDTH;
    }
  }

  // Beach palms along south sand strip
  for (let x = -300; x <= 300; x += 55) {
    pushProp({
      kind: 'tree_palm',
      x: x + (rng() - 0.5) * 16,
      z: 362 + rng() * 18,
      scale: 1.05 + rng() * 0.35,
    }, 0.45, 6);
  }

  return { buildings, props, colliders, parkBlock, lampPositions, vistaHouseDriveway };
}
