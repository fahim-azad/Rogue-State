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
import { displace3D, fbm2D, getGroundHeight, sampleWaterWave } from '../game/world/noise';
import { createAsphaltTexture, createNoiseBumpTexture, createSignTexture, getFacadeTextures } from './textures';

export interface CityMeshBundle {
  group: THREE.Group;
  facadeMaterials: THREE.MeshStandardMaterial[];
  lampBulbMaterial: THREE.MeshStandardMaterial;
  seaMesh: THREE.Mesh;
  updateWater: (time: number) => void;
}

export function buildCityMeshes(layout: CityLayout, shadows: boolean): CityMeshBundle {
  const group = new THREE.Group();
  const facadeMaterials: THREE.MeshStandardMaterial[] = [];
  const C = BRAND.colors;

  // Base asphalt city slab with noise bump relief
  const asphaltTex = createAsphaltTexture();
  const asphaltBump = createNoiseBumpTexture('asphalt', 0.14, 3, 44);
  const cityGeo = new THREE.PlaneGeometry(CITY_HALF * 2, CITY_HALF * 2);
  cityGeo.rotateX(-Math.PI / 2);
  const cityMesh = new THREE.Mesh(
    cityGeo,
    new THREE.MeshStandardMaterial({
      map: asphaltTex,
      bumpMap: asphaltBump,
      bumpScale: 0.06,
      roughness: 0.9,
      metalness: 0.04,
    }),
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
  const grassBump = createNoiseBumpTexture('grass', 0.12, 3, 8);
  const grassMat = new THREE.MeshStandardMaterial({
    color: C.grass,
    bumpMap: grassBump,
    bumpScale: 0.09,
    roughness: 0.95,
  });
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
      if (lot?.id === 'park') {
        // Subdivided noise-displaced Palmera Park lawn matching physics getGroundHeight
        const parkGeo = new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8, 28, 28);
        parkGeo.rotateX(-Math.PI / 2);
        const pos = parkGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const wx = cx + pos.getX(i);
          const wz = cz + pos.getZ(i);
          pos.setY(i, getGroundHeight(wx, wz) + 0.015);
        }
        parkGeo.computeVertexNormals();
        const inner = new THREE.Mesh(
          parkGeo,
          new THREE.MeshStandardMaterial({
            color: C.grass,
            bumpMap: grassBump,
            bumpScale: 0.1,
            roughness: 0.94,
            flatShading: true,
          }),
        );
        inner.position.set(cx, 0, cz);
        inner.receiveShadow = shadows;
        group.add(inner);

        // Cross paths inside Palmera Park
        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, 5.5), parkPathMat);
        p1.rotation.x = -Math.PI / 2;
        p1.position.set(cx, CURB_HEIGHT + 0.025, cz);
        group.add(p1);
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(5.5, BLOCK_SIZE - 8), parkPathMat);
        p2.rotation.x = -Math.PI / 2;
        p2.position.set(cx, CURB_HEIGHT + 0.025, cz);
        group.add(p2);
      } else if (distId === 'vista_hills') {
        const inner = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8), grassMat);
        inner.rotation.x = -Math.PI / 2;
        inner.position.set(cx, CURB_HEIGHT + 0.015, cz);
        inner.receiveShadow = shadows;
        group.add(inner);
      } else if (lot?.id === 'respray' || lot?.id === 'rico_garage' || lot?.id === 'gas_station') {
        const pad = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8), concreteLotMat);
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(cx, CURB_HEIGHT + 0.015, cz);
        pad.receiveShadow = shadows;
        group.add(pad);
      }
    }
  }

  // Helper to build vertex-colored fBm-displaced heightfield meshes matching getGroundHeight()
  const buildDisplacedField = (
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number,
    segX: number,
    segZ: number,
    colorFn: (x: number, y: number, z: number) => THREE.Color,
    bumpMap?: THREE.CanvasTexture,
    bumpScale = 0.12,
  ) => {
    const w = maxX - minX;
    const d = maxZ - minZ;
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const geo = new THREE.PlaneGeometry(w, d, segX, segZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const wx = cx + pos.getX(i);
      const wz = cz + pos.getZ(i);
      const wy = getGroundHeight(wx, wz);
      pos.setY(i, wy);
      const col = colorFn(wx, wy, wz);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      bumpMap,
      bumpScale,
      roughness: 0.94,
      flatShading: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, 0, cz);
    mesh.receiveShadow = shadows;
    return mesh;
  };

  // Surrounding terrain: noise-displaced Beach Dunes (south)
  const sandBump = createNoiseBumpTexture('sand', 0.11, 3, 18);
  const drySand = new THREE.Color(C.sand);
  const warmDune = new THREE.Color('#f2dfae');
  const wetSand = new THREE.Color('#bfa578');
  const sandMesh = buildDisplacedField(
    -CITY_HALF - 14,
    CITY_HALF + 420,
    WATER_EDGES.beachStartZ,
    WATER_EDGES.seaStartZ + 38,
    110,
    24,
    (_wx, wy, wz) => {
      const wet = THREE.MathUtils.clamp((wz - (WATER_EDGES.seaStartZ - 16)) / 24, 0, 1);
      const crest = THREE.MathUtils.clamp(wy / 2.2, 0, 1);
      return drySand.clone().lerp(warmDune, crest * 0.65).lerp(wetSand, wet * 0.85);
    },
    sandBump,
    0.1,
  );
  group.add(sandMesh);

  // Harbor concrete quay apron along west edge
  const quayGeo = new THREE.BoxGeometry(16, 1.4, CITY_HALF * 2 + 20);
  const quayMesh = new THREE.Mesh(quayGeo, new THREE.MeshStandardMaterial({ color: '#9c9b97', roughness: 0.9 }));
  quayMesh.position.set(-CITY_HALF - 8, -0.52, 0);
  group.add(quayMesh);

  // Animated noise-displaced Sea & Harbor water meshes
  const waterBump = createNoiseBumpTexture('water', 0.09, 2, 16);
  const waterMat = new THREE.MeshStandardMaterial({
    color: C.sea,
    bumpMap: waterBump,
    bumpScale: 0.14,
    roughness: 0.22,
    metalness: 0.24,
    flatShading: true,
  });

  const makeAnimatedWater = (cx: number, cz: number, w: number, d: number, segX: number, segZ: number) => {
    const geo = new THREE.PlaneGeometry(w, d, segX, segZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const worldXZ = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      worldXZ[i * 2] = cx + pos.getX(i);
      worldXZ[i * 2 + 1] = cz + pos.getZ(i);
    }
    const mesh = new THREE.Mesh(geo, waterMat);
    mesh.position.set(cx, -0.82, cz);
    group.add(mesh);
    return { mesh, geo, worldXZ };
  };

  const seaWater = makeAnimatedWater(-80, WATER_EDGES.seaStartZ + 320, 2200, 680, 72, 26);
  const seaMesh = seaWater.mesh;
  const harborWater = makeAnimatedWater(WATER_EDGES.harborEdgeX - 300, 50, 620, 1200, 24, 48);

  let lastWaterNormalTime = -1;
  const updateWater = (time: number) => {
    waterBump.offset.set(time * 0.025, -time * 0.018);
    // Update vertex displacement every frame (~3k verts total, very fast)
    for (const w of [seaWater, harborWater]) {
      const pos = w.geo.attributes.position as THREE.BufferAttribute;
      const arr = w.worldXZ;
      for (let i = 0; i < pos.count; i++) {
        pos.setY(i, sampleWaterWave(arr[i * 2], arr[i * 2 + 1], time));
      }
      pos.needsUpdate = true;
      if (time - lastWaterNormalTime > 0.04 || lastWaterNormalTime < 0) {
        w.geo.computeVertexNormals();
      }
    }
    if (time - lastWaterNormalTime > 0.04 || lastWaterNormalTime < 0) {
      lastWaterNormalTime = time;
    }
  };
  updateWater(0);

  // East & North noise-displaced terrain & mountain ridges (zero-overlap partition)
  const grassLow = new THREE.Color(C.grassHill);
  const grassMid = new THREE.Color(C.grassHillFar);
  const scrub = new THREE.Color('#9c9668');
  const rock = new THREE.Color('#7f7a73');
  const hillColor = (_wx: number, wy: number, _wz: number) => {
    if (wy < 10) return grassLow.clone().lerp(grassMid, THREE.MathUtils.clamp(wy / 10, 0, 1));
    if (wy < 30) return grassMid.clone().lerp(scrub, THREE.MathUtils.clamp((wy - 10) / 20, 0, 1));
    return scrub.clone().lerp(rock, THREE.MathUtils.clamp((wy - 30) / 36, 0, 1));
  };

  const eastTerrain = buildDisplacedField(
    CITY_HALF,
    CITY_HALF + 420,
    -CITY_HALF,
    WATER_EDGES.beachStartZ + 0.5,
    48,
    72,
    hillColor,
    grassBump,
    0.16,
  );
  group.add(eastTerrain);

  const northTerrain = buildDisplacedField(
    -CITY_HALF - 16,
    CITY_HALF + 420,
    -CITY_HALF - 420,
    -CITY_HALF,
    88,
    46,
    hillColor,
    grassBump,
    0.16,
  );
  group.add(northTerrain);

  // Noise-displaced coastal boulders along the shoreline
  const rockMat = new THREE.MeshStandardMaterial({ color: '#7d7a72', roughness: 0.92, flatShading: true });
  for (let i = 0; i < 16; i++) {
    const bx = -290 + i * 42 + fbm2D(i * 1.7, 3.1, 2) * 14;
    const bz = WATER_EDGES.seaStartZ - 14 + fbm2D(i * 2.3, -1.9, 2) * 10;
    const r = 1.6 + Math.abs(fbm2D(i * 0.9, 4.7, 2)) * 2.6;
    const bGeo = new THREE.IcosahedronGeometry(r, 1);
    const bp = bGeo.attributes.position as THREE.BufferAttribute;
    for (let v = 0; v < bp.count; v++) {
      const vx = bp.getX(v);
      const vy = bp.getY(v);
      const vz = bp.getZ(v);
      const disp = 1 + displace3D(vx * 0.6, vy * 0.6, vz * 0.6, i * 1.7) * 0.36;
      bp.setXYZ(v, vx * disp * 1.15, vy * disp * 0.72, vz * disp);
    }
    bGeo.computeVertexNormals();
    const rockMesh = new THREE.Mesh(bGeo, rockMat);
    rockMesh.position.set(bx, getGroundHeight(bx, bz) + r * 0.25, bz);
    rockMesh.castShadow = shadows;
    rockMesh.receiveShadow = shadows;
    group.add(rockMesh);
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
    // Ground props cleanly onto noise-displaced dunes/park mounds (or curb height on city blocks)
    const isOffCity = p.z > WATER_EDGES.beachStartZ || p.z < -CITY_HALF || p.x > CITY_HALF;
    const baseGroundY = isOffCity ? getGroundHeight(p.x, p.z) : Math.max(CURB_HEIGHT, getGroundHeight(p.x, p.z));
    if (p.kind === 'tree_round') {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.4 * s, 2.8 * s, 6), trunkMat);
      trunk.position.y = 1.4 * s;
      trunk.castShadow = shadows;
      g.add(trunk);
      // Noise-displaced organic low-poly canopy unique per tree position
      const crownGeo = new THREE.IcosahedronGeometry(2.15 * s, 1);
      const cp = crownGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < cp.count; i++) {
        const vx = cp.getX(i);
        const vy = cp.getY(i);
        const vz = cp.getZ(i);
        const disp = 1 + displace3D(vx * 0.55, vy * 0.55, vz * 0.55, p.id * 0.73) * 0.28;
        cp.setXYZ(i, vx * disp, vy * disp * 0.92, vz * disp);
      }
      crownGeo.computeVertexNormals();
      const crown = new THREE.Mesh(crownGeo, foliageMat);
      crown.position.y = 3.8 * s;
      crown.castShadow = shadows;
      g.add(crown);
      g.position.set(p.x, baseGroundY, p.z);
      group.add(g);
    } else if (p.kind === 'tree_palm') {
      const g = new THREE.Group();
      const lean = 0.06 + displace3D(p.x * 0.05, 0, p.z * 0.05, p.id) * 0.09;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * s, 0.36 * s, 7.6 * s, 6), trunkMat);
      trunk.position.y = 3.8 * s;
      trunk.rotation.z = lean;
      trunk.castShadow = shadows;
      g.add(trunk);
      const topX = -Math.sin(lean) * 3.8 * s;
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + p.id * 0.3;
        const frondGeo = new THREE.BoxGeometry(3.4 * s, 0.16 * s, 0.88 * s, 4, 1, 1);
        const fp = frondGeo.attributes.position as THREE.BufferAttribute;
        for (let k = 0; k < fp.count; k++) {
          const fx = fp.getX(k);
          const normX = (fx / (1.7 * s) + 1) * 0.5;
          fp.setY(k, fp.getY(k) - normX * normX * 0.55 * s + displace3D(fx, 0, fp.getZ(k), i + p.id) * 0.08 * s);
        }
        frondGeo.computeVertexNormals();
        const frond = new THREE.Mesh(frondGeo, palmLeafMat);
        frond.position.set(topX + Math.cos(ang) * 1.45 * s, 7.45 * s, Math.sin(ang) * 1.45 * s);
        frond.rotation.y = -ang;
        frond.rotation.z = -0.22;
        g.add(frond);
      }
      g.position.set(p.x, baseGroundY - 0.12, p.z);
      group.add(g);
    } else if (p.kind === 'hedge') {
      const hGeo = new THREE.BoxGeometry(6.5, 1.3, 1.3, 6, 2, 2);
      const hp = hGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < hp.count; i++) {
        const vx = hp.getX(i);
        const vy = hp.getY(i);
        const vz = hp.getZ(i);
        if (vy > -0.5) {
          const d = displace3D(vx * 0.45, vy * 0.8, vz * 0.7, p.id * 1.1) * 0.18;
          hp.setXYZ(i, vx, vy + Math.abs(d), vz + d * 0.65);
        }
      }
      hGeo.computeVertexNormals();
      const m = new THREE.Mesh(hGeo, foliageMat);
      m.position.set(p.x, baseGroundY + 0.65, p.z);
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

  return { group, facadeMaterials, lampBulbMaterial, seaMesh, updateWater };
}
