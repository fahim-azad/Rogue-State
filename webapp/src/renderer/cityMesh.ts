import * as THREE from 'three';
import { BRAND } from '../game/brand';
import {
  BLOCK_SIZE,
  CITY_HALF,
  CURB_HEIGHT,
  GRID_BLOCKS,
  ROAD_COORDS,
  ROAD_WIDTH,
  WATER_EDGES,
  getBlockBounds,
  getDistrictAtBlock,
  getSpecialLotAt,
} from '../game/data/city';
import type { BuildingDef, PropDef } from '../game/types';
import type { CityLayout } from '../game/world/cityLayout';
import { createAsphaltTexture, createSignTexture, getFacadeTextures } from './textures';

export interface CityMeshBundle {
  group: THREE.Group;
  facadeMaterials: THREE.MeshStandardMaterial[];
  lampBulbMaterial: THREE.MeshStandardMaterial;
  seaMesh: THREE.Mesh;
}

export function buildCityMeshes(layout: CityLayout, shadows: boolean): CityMeshBundle {
  const group = new THREE.Group();
  const facadeMaterials: THREE.MeshStandardMaterial[] = [];
  const C = BRAND.colors;

  // Base asphalt city slab
  const asphaltTex = createAsphaltTexture();
  const cityGeo = new THREE.PlaneGeometry(CITY_HALF * 2, CITY_HALF * 2);
  cityGeo.rotateX(-Math.PI / 2);
  const cityMesh = new THREE.Mesh(
    cityGeo,
    new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.92, metalness: 0.04 }),
  );
  cityMesh.receiveShadow = shadows;
  group.add(cityMesh);

  // Double yellow centre lines & zebra crossings on roads
  const yellowMat = new THREE.MeshBasicMaterial({ color: C.laneYellow });
  const whiteMat = new THREE.MeshBasicMaterial({ color: C.crosswalk });
  const lineH = 0.03;

  for (let r = 0; r < ROAD_COORDS.length; r++) {
    const coord = ROAD_COORDS[r];
    for (let s = 0; s < GRID_BLOCKS; s++) {
      const b = getBlockBounds(s, s);
      const segLen = BLOCK_SIZE - 2;
      // Horizontal double yellow line
      for (const off of [-0.22, 0.22]) {
        const g = new THREE.PlaneGeometry(segLen, 0.16);
        g.rotateX(-Math.PI / 2);
        const m = new THREE.Mesh(g, yellowMat);
        m.position.set(b.cx, lineH, coord + off);
        group.add(m);
      }
      // Vertical double yellow line
      for (const off of [-0.22, 0.22]) {
        const g = new THREE.PlaneGeometry(0.16, segLen);
        g.rotateX(-Math.PI / 2);
        const m = new THREE.Mesh(g, yellowMat);
        m.position.set(coord + off, lineH, b.cz);
        group.add(m);
      }
    }
  }

  // Zebra crossings near intersections
  const stripeGeoH = new THREE.PlaneGeometry(2.6, 0.65);
  stripeGeoH.rotateX(-Math.PI / 2);
  const stripeGeoV = new THREE.PlaneGeometry(0.65, 2.6);
  stripeGeoV.rotateX(-Math.PI / 2);
  for (let iz = 0; iz < ROAD_COORDS.length; iz++) {
    for (let ix = 0; ix < ROAD_COORDS.length; ix++) {
      const rx = ROAD_COORDS[ix];
      const rz = ROAD_COORDS[iz];
      for (let st = -4; st <= 4; st += 2) {
        if (ix < GRID_BLOCKS) {
          const m = new THREE.Mesh(stripeGeoH, whiteMat);
          m.position.set(rx + ROAD_WIDTH * 0.5 + 1.8, lineH, rz + st * 1.1);
          group.add(m);
        }
        if (iz < GRID_BLOCKS) {
          const m = new THREE.Mesh(stripeGeoV, whiteMat);
          m.position.set(rx + st * 1.1, lineH, rz + ROAD_WIDTH * 0.5 + 1.8);
          group.add(m);
        }
      }
    }
  }

  // Raised sidewalks & lot ground pads per block
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: C.sidewalk, roughness: 0.9 });
  const grassMat = new THREE.MeshStandardMaterial({ color: C.grass, roughness: 0.95 });
  const parkPathMat = new THREE.MeshStandardMaterial({ color: C.parkPath, roughness: 0.9 });
  const concreteLotMat = new THREE.MeshStandardMaterial({ color: '#b7b3aa', roughness: 0.9 });

  const blockGeo = new THREE.BoxGeometry(BLOCK_SIZE, CURB_HEIGHT, BLOCK_SIZE);
  for (let bz = 0; bz < GRID_BLOCKS; bz++) {
    for (let bx = 0; bx < GRID_BLOCKS; bx++) {
      const { cx, cz } = getBlockBounds(bx, bz);
      const sw = new THREE.Mesh(blockGeo, sidewalkMat);
      sw.position.set(cx, CURB_HEIGHT * 0.5, cz);
      sw.receiveShadow = shadows;
      group.add(sw);

      const lot = getSpecialLotAt(bx, bz);
      const distId = getDistrictAtBlock(bx, bz);
      if (lot?.id === 'park' || distId === 'vista_hills') {
        const inner = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8), grassMat);
        inner.rotation.x = -Math.PI / 2;
        inner.position.set(cx, CURB_HEIGHT + 0.015, cz);
        inner.receiveShadow = shadows;
        group.add(inner);
        if (lot?.id === 'park') {
          // Cross paths inside Palmera Park
          const p1 = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, 5.5), parkPathMat);
          p1.rotation.x = -Math.PI / 2;
          p1.position.set(cx, CURB_HEIGHT + 0.025, cz);
          group.add(p1);
          const p2 = new THREE.Mesh(new THREE.PlaneGeometry(5.5, BLOCK_SIZE - 8), parkPathMat);
          p2.rotation.x = -Math.PI / 2;
          p2.position.set(cx, CURB_HEIGHT + 0.025, cz);
          group.add(p2);
        }
      } else if (lot?.id === 'respray' || lot?.id === 'rico_garage' || lot?.id === 'gas_station') {
        const pad = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8), concreteLotMat);
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(cx, CURB_HEIGHT + 0.015, cz);
        pad.receiveShadow = shadows;
        group.add(pad);
      }
    }
  }

  // Surrounding terrain: Beach & Sea (south), Harbor Water (west), Low-poly Hills (north & east)
  const sandGeo = new THREE.PlaneGeometry(1100, 74);
  sandGeo.rotateX(-Math.PI / 2);
  const sandMesh = new THREE.Mesh(sandGeo, new THREE.MeshStandardMaterial({ color: C.sand, roughness: 0.96 }));
  sandMesh.position.set(0, -0.05, WATER_EDGES.beachStartZ + 33);
  sandMesh.receiveShadow = shadows;
  group.add(sandMesh);

  // Harbor concrete quay apron along west edge
  const quayGeo = new THREE.BoxGeometry(16, 1.4, CITY_HALF * 2 + 20);
  const quayMesh = new THREE.Mesh(quayGeo, new THREE.MeshStandardMaterial({ color: '#9c9b97', roughness: 0.9 }));
  quayMesh.position.set(-CITY_HALF - 8, -0.52, 0);
  group.add(quayMesh);

  // Sea & Harbor water plane
  const waterMat = new THREE.MeshStandardMaterial({
    color: C.sea,
    roughness: 0.25,
    metalness: 0.22,
  });
  const seaGeo = new THREE.PlaneGeometry(2400, 800);
  seaGeo.rotateX(-Math.PI / 2);
  const seaMesh = new THREE.Mesh(seaGeo, waterMat);
  seaMesh.position.set(-80, -0.9, WATER_EDGES.seaStartZ + 395);
  group.add(seaMesh);

  const harborGeo = new THREE.PlaneGeometry(800, 1400);
  harborGeo.rotateX(-Math.PI / 2);
  const harborMesh = new THREE.Mesh(harborGeo, waterMat);
  harborMesh.position.set(WATER_EDGES.harborEdgeX - 400, -0.9, 60);
  group.add(harborMesh);

  // East & North land ground + low-poly hills
  const landMat = new THREE.MeshStandardMaterial({ color: C.grassHill, roughness: 0.96, flatShading: true });
  const eastGround = new THREE.Mesh(new THREE.PlaneGeometry(600, 900), landMat);
  eastGround.rotation.x = -Math.PI / 2;
  eastGround.position.set(CITY_HALF + 300, -0.06, -40);
  group.add(eastGround);

  const northGround = new THREE.Mesh(new THREE.PlaneGeometry(1400, 600), landMat);
  northGround.rotation.x = -Math.PI / 2;
  northGround.position.set(100, -0.06, -CITY_HALF - 300);
  group.add(northGround);

  const hillMatA = new THREE.MeshStandardMaterial({ color: C.grassHill, roughness: 0.92, flatShading: true });
  const hillMatB = new THREE.MeshStandardMaterial({ color: C.grassHillFar, roughness: 0.92, flatShading: true });
  const hills: Array<[number, number, number, number, boolean]> = [
    [-260, -450, 110, 58, true],
    [-80, -470, 130, 74, false],
    [130, -460, 140, 82, true],
    [340, -450, 125, 68, false],
    [480, -240, 110, 56, true],
    [495, -20, 135, 72, false],
    [485, 190, 115, 52, true],
  ];
  for (const [hx, hz, rad, h, alt] of hills) {
    const hGeo = new THREE.ConeGeometry(rad, h, 7);
    const hm = new THREE.Mesh(hGeo, alt ? hillMatA : hillMatB);
    hm.position.set(hx, h * 0.45 - 2, hz);
    group.add(hm);
  }

  // Buildings
  const roofCapMat = new THREE.MeshStandardMaterial({ color: '#787b80', roughness: 0.88 });
  const createdMatMap = new Map<string, THREE.MeshStandardMaterial>();

  const getBuildingMat = (b: BuildingDef, texStyle: 'tower' | 'shop' | 'stucco' | 'house' | 'warehouse' | 'container' | 'special') => {
    const key = `${texStyle}_${b.color}_${b.windowSeed % 5}`;
    let m = createdMatMap.get(key);
    if (!m) {
      const { map, emissiveMap } = getFacadeTextures(b.color, texStyle, b.windowSeed);
      m = new THREE.MeshStandardMaterial({
        map,
        emissive: new THREE.Color('#ffdca3'),
        emissiveMap,
        emissiveIntensity: 0,
        roughness: texStyle === 'tower' ? 0.35 : 0.78,
        metalness: texStyle === 'tower' ? 0.25 : 0.05,
      });
      createdMatMap.set(key, m);
      facadeMaterials.push(m);
    }
    return m;
  };

  for (const b of layout.buildings) {
    const texStyle = b.style === 'tower_setback' ? 'tower' : b.style;
    const mat = getBuildingMat(b, texStyle);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), mat);
    mesh.position.set(b.x, CURB_HEIGHT + b.h * 0.5, b.z);
    mesh.castShadow = shadows;
    mesh.receiveShadow = shadows;
    group.add(mesh);

    // Setback top on tall downtown towers / hospital
    if (b.setbackW && b.setbackD && b.setbackH) {
      const top = new THREE.Mesh(new THREE.BoxGeometry(b.setbackW, b.setbackH, b.setbackD), mat);
      top.position.set(b.x, CURB_HEIGHT + b.h + b.setbackH * 0.5, b.z);
      top.castShadow = shadows;
      top.receiveShadow = shadows;
      group.add(top);
    } else if (b.style === 'house') {
      // Gable roof prism
      const roofShape = new THREE.ConeGeometry(Math.max(b.w, b.d) * 0.76, 3.6, 4);
      roofShape.rotateY(Math.PI / 4);
      const roof = new THREE.Mesh(
        roofShape,
        new THREE.MeshStandardMaterial({ color: b.roofColor ?? '#8c4b39', roughness: 0.9, flatShading: true }),
      );
      roof.position.set(b.x, CURB_HEIGHT + b.h + 1.8, b.z);
      roof.scale.set(b.w / Math.max(b.w, b.d), 1, b.d / Math.max(b.w, b.d));
      roof.castShadow = shadows;
      group.add(roof);
    } else if (b.style === 'tower' || b.style === 'tower_setback') {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.5, 0.5, b.d + 0.5), roofCapMat);
      cap.position.set(b.x, CURB_HEIGHT + b.h + 0.25, b.z);
      group.add(cap);
    }

    // Colourful awning on Mercado shops / Palm Beach cafes
    if (b.awningColor) {
      const aw = new THREE.Mesh(
        new THREE.BoxGeometry(b.w * 0.92, 0.35, 2.2),
        new THREE.MeshStandardMaterial({ color: b.awningColor, roughness: 0.75 }),
      );
      aw.position.set(b.x, CURB_HEIGHT + 3.2, b.z + b.d * 0.5 + 1.0);
      aw.rotation.x = 0.25;
      group.add(aw);
    }

    // Special lot sign
    if (b.signText && b.signBg && b.signColor) {
      const stex = createSignTexture(b.signText, b.signBg, b.signColor);
      const signW = Math.min(b.w * 0.9, 14);
      const signH = signW * 0.25;
      const signMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(signW, signH),
        new THREE.MeshBasicMaterial({ map: stex }),
      );
      signMesh.position.set(b.x, CURB_HEIGHT + Math.min(b.h - 1.2, 6.2), b.z + b.d * 0.5 + 0.2);
      group.add(signMesh);
    }
  }

  // Props (trees, palms, hedges, lamps, benches, fountain, gas canopy/pumps)
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6e5038', roughness: 0.95 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#4d8a42', roughness: 0.9, flatShading: true });
  const palmLeafMat = new THREE.MeshStandardMaterial({ color: '#5fa34c', roughness: 0.85, flatShading: true });
  const poleMat = new THREE.MeshStandardMaterial({ color: '#3b424c', roughness: 0.5, metalness: 0.5 });
  const lampBulbMaterial = new THREE.MeshStandardMaterial({
    color: '#fff6d6',
    emissive: new THREE.Color('#ffd37a'),
    emissiveIntensity: 0,
    roughness: 0.2,
  });

  const addProp = (p: PropDef) => {
    const s = p.scale ?? 1;
    if (p.kind === 'tree_round') {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.4 * s, 2.8 * s, 6), trunkMat);
      trunk.position.y = 1.4 * s;
      trunk.castShadow = shadows;
      g.add(trunk);
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1 * s, 0), foliageMat);
      crown.position.y = 3.8 * s;
      crown.castShadow = shadows;
      g.add(crown);
      g.position.set(p.x, CURB_HEIGHT, p.z);
      group.add(g);
    } else if (p.kind === 'tree_palm') {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * s, 0.36 * s, 7.6 * s, 6), trunkMat);
      trunk.position.y = 3.8 * s;
      trunk.rotation.z = 0.08;
      trunk.castShadow = shadows;
      g.add(trunk);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const frond = new THREE.Mesh(new THREE.BoxGeometry(3.4 * s, 0.16 * s, 0.85 * s), palmLeafMat);
        frond.position.set(Math.cos(ang) * 1.4 * s - 0.2, 7.4 * s, Math.sin(ang) * 1.4 * s);
        frond.rotation.y = -ang;
        frond.rotation.z = -0.35;
        g.add(frond);
      }
      g.position.set(p.x, CURB_HEIGHT, p.z);
      group.add(g);
    } else if (p.kind === 'hedge') {
      const m = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.3, 1.3), foliageMat);
      m.position.set(p.x, CURB_HEIGHT + 0.65, p.z);
      m.rotation.y = p.yaw ?? 0;
      m.castShadow = shadows;
      group.add(m);
    } else if (p.kind === 'lamp') {
      const g = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 6.2, 6), poleMat);
      pole.position.y = 3.1;
      g.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.14), poleMat);
      arm.position.set(0.7, 6.1, 0);
      g.add(arm);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.35), lampBulbMaterial);
      bulb.position.set(1.25, 5.98, 0);
      g.add(bulb);
      g.rotation.y = p.yaw ?? 0;
      g.position.set(p.x, CURB_HEIGHT, p.z);
      group.add(g);
    } else if (p.kind === 'bench') {
      const g = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 0.7), trunkMat);
      seat.position.y = 0.52;
      g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55, 0.12), trunkMat);
      back.position.set(0, 0.85, -0.3);
      g.add(back);
      g.rotation.y = p.yaw ?? 0;
      g.position.set(p.x, CURB_HEIGHT, p.z);
      group.add(g);
    } else if (p.kind === 'fountain') {
      const g = new THREE.Group();
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(4.4, 4.7, 0.85, 16),
        new THREE.MeshStandardMaterial({ color: '#ddd6c7', roughness: 0.8 }),
      );
      rim.position.y = 0.42;
      g.add(rim);
      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(3.8, 3.8, 0.65, 16),
        new THREE.MeshStandardMaterial({ color: C.waterFountain, roughness: 0.18, metalness: 0.25 }),
      );
      water.position.y = 0.5;
      g.add(water);
      const spire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.9, 2.5, 10),
        new THREE.MeshStandardMaterial({ color: '#e6dfd1', roughness: 0.8 }),
      );
      spire.position.y = 1.6;
      g.add(spire);
      g.position.set(p.x, CURB_HEIGHT, p.z);
      group.add(g);
    } else if (p.kind === 'canopy') {
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(26, 0.85, 14),
        new THREE.MeshStandardMaterial({ color: p.color ?? '#c8262e', roughness: 0.55 }),
      );
      roof.position.set(p.x, CURB_HEIGHT + 5.1, p.z);
      roof.castShadow = shadows;
      group.add(roof);
    } else if (p.kind === 'pump') {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 2.0, 0.7),
        new THREE.MeshStandardMaterial({ color: '#f0ece1', roughness: 0.6 }),
      );
      m.position.set(p.x, CURB_HEIGHT + 1.0, p.z);
      group.add(m);
    } else if (p.kind === 'pole') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 5.0, 8), poleMat);
      m.position.set(p.x, CURB_HEIGHT + 2.5, p.z);
      group.add(m);
    }
  };

  for (const p of layout.props) addProp(p);

  return { group, facadeMaterials, lampBulbMaterial, seaMesh };
}
