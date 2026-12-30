
import { signalColor } from '../game/data/downtown';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BRAND } from '../game/brand';
import {
  BLOCK_COORDS,
  BLOCK_SIZE,
  BRIDGE_ZS,
  CITY_HALF,
  CURB_HEIGHT,
  GRID_BLOCKS,
  RIVER_HALF_WIDTH,
  ROAD_COORDS,
  ROAD_WIDTH,
  WATER_EDGES,
  getBlockBounds,
  getDistrictAtBlock,
  getRiverCenterX,
  getSpecialLotAt,
} from '../game/data/city';
import type { BuildingDef, PropDef } from '../game/types';
import type { CityLayout } from '../game/world/cityLayout';
import { displace3D, getGroundHeight, getTerrainMeshHeight } from '../game/world/noise';
import {
  createAsphaltRoughnessTexture,
  createAsphaltTexture,
  createFootpathTexture,
  createNoiseBumpTexture,
  createRadialGlowTexture,
  createSignTexture,
} from './textures';

export interface CityMeshBundle {
  group: THREE.Group;
  asphaltMat: THREE.MeshStandardMaterial;
  windowLitMats: THREE.MeshStandardMaterial[];
  signMaterials: THREE.MeshStandardMaterial[];
  lampBulbMaterial: THREE.MeshStandardMaterial;
  lampPoolMaterial: THREE.MeshBasicMaterial;
  redrawSigns: () => void;
  cleanup: () => void;
  seaMesh: THREE.Mesh;
  updateSignals: (time: number) => void;
  updateWater: (time: number, sunDir: { x: number; y: number; z: number }, skyColor: string, seaColor: string, fogColor: string) => void;
}

const ARCH_GLBS = [
  'lantern_point',
  'grand_avenue',
  'downtown_core',
  'mercado',
  'vista_hills',
  'northgate',
  'eastlink',
  'summit',
  'union',
  'palm_beach',
  'marina',
  'merritt',
  'point',
  'north_market',
  'cypress',
  'spire',
  'meridian',
  'grandeast',
  'bldg_tower',
  'bldg_shop',
  'bldg_house',
  'bldg_warehouse',
  'bldg_landmark',
  'prop_bridge_arch',
  'prop_streetlamp',
  'tree_oak',
  'tree_palm',
  'tree_pine',
  'tree_jacaranda',
  'tree_cypress',
  'prop_bus_stop',
  'bldg_bus_station',
  'prop_foot_overbridge',
  'prop_underpass',
  'crowd_family_01',
  'crowd_family_03',
  'crowd_woman_63',
] as const;

const archCache = new Map<string, THREE.Group>();
const archListeners: Array<(models: Map<string, THREE.Group>) => void> = [];
let archLoadStarted = false;
let archLoadDone = false;

export function loadCityArchGlbs(onAllReady: (models: Map<string, THREE.Group>) => void): () => void {
  if (archLoadDone) {
    onAllReady(archCache);
    return () => {};
  }
  archListeners.push(onAllReady);
  if (!archLoadStarted) {
    archLoadStarted = true;
    const loader = new GLTFLoader();
    let remaining = ARCH_GLBS.length;
    const finishOne = () => {
      remaining--;
      if (remaining === 0) {
        archLoadDone = true;
        const cbs = archListeners.splice(0, archListeners.length);
        for (const cb of cbs) cb(archCache);
      }
    };
    for (const name of ARCH_GLBS) {
      loader.load(
        `./models/${name}.glb`,
        (gltf) => {
          archCache.set(name, gltf.scene);
          finishOne();
        },
        undefined,
        (err) => {
          console.warn(`Failed to load ./models/${name}.glb:`, err);
          finishOne();
        },
      );
    }
  }
  return () => {
    const idx = archListeners.indexOf(onAllReady);
    if (idx >= 0) archListeners.splice(idx, 1);
  };
}

const WATER_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uFlowDir;
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying float vWaveH;

  float waveAt(vec2 p, float t) {
    vec2 pf = p - vec2(0.0, t * uFlowDir * 4.5);
    float s1 = sin(pf.x * 0.042 + pf.y * 0.045 + t * 1.35) * 0.22;
    float s2 = sin(pf.x * 0.074 - pf.y * 0.051 + t * 1.15) * 0.13;
    float s3 = sin(pf.x * 0.13 + pf.y * 0.11 - t * 2.0) * 0.06;
    return s1 + s2 + s3;
  }

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    float h = waveAt(wp.xz, uTime);
    float eps = 0.6;
    float hx = waveAt(wp.xz + vec2(eps, 0.0), uTime);
    float hz = waveAt(wp.xz + vec2(0.0, eps), uTime);
    vec3 n = normalize(vec3(h - hx, eps, h - hz));
    wp.y += h;
    vWorldPos = wp.xyz;
    vNormalW = n;
    vWaveH = h;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */ `
  uniform vec3 uSunDir;
  uniform vec3 uSkyColor;
  uniform vec3 uSeaColor;
  uniform vec3 uDeepColor;
  uniform vec3 uFogColor;
  uniform float uSeaStartZ;
  uniform float uHarborEdgeX;
  uniform float uTime;

  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying float vWaveH;

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 N = normalize(vNormalW);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.3);
    float depthT = clamp((vWorldPos.z - uSeaStartZ) * 0.008, 0.0, 1.0);
    vec3 waterCol = mix(uSeaColor, uDeepColor, depthT);
    vec3 col = mix(waterCol, uSkyColor, fresnel * 0.6);

    vec3 H = normalize(normalize(uSunDir) + V);
    float spec = pow(max(dot(N, H), 0.0), 96.0);
    col += vec3(1.0, 0.92, 0.78) * spec * 0.85;

    float beachDist = abs(vWorldPos.z - (uSeaStartZ - 1.5));
    float quayDist = abs(vWorldPos.x - (uHarborEdgeX + 1.0));
    float shore = min(beachDist, quayDist);
    float foamBand = smoothstep(8.5, 0.4, shore + sin(vWorldPos.x * 0.14 + uTime * 2.1) * 1.4);
    float crestFoam = smoothstep(0.28, 0.44, vWaveH) * 0.25;
    col = mix(col, vec3(0.92, 0.96, 0.98), clamp(foamBand * 0.58 + crestFoam, 0.0, 0.85));

    float d = length(cameraPosition - vWorldPos);
    float fogF = smoothstep(140.0, 720.0, d);
    col = mix(col, uFogColor, fogF);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function buildCityMeshes(layout: CityLayout, shadows: boolean): CityMeshBundle {
  const group = new THREE.Group();
  const windowLitMats: THREE.MeshStandardMaterial[] = [];
  const signMaterials: THREE.MeshStandardMaterial[] = [];
  const signRedrawers: Array<() => void> = [];
  const C = BRAND.colors;

  // Shared Blender-matched building GLB container (swapped in cleanly once GLBs resolve!)
  const archGroup = new THREE.Group();
  const placeholderBuildingsGroup = new THREE.Group();
  const placeholderTreesGroup = new THREE.Group();
  const bridgeGroup = new THREE.Group();
  const glbLampsGroup = new THREE.Group();
  const glbTreesGroup = new THREE.Group();
  const glbTransitGroup = new THREE.Group();
  group.add(placeholderBuildingsGroup, placeholderTreesGroup, archGroup, bridgeGroup, glbLampsGroup, glbTreesGroup, glbTransitGroup);

  // Base asphalt city slab with wet puddle roughness map (#503!)
  const asphaltTex = createAsphaltTexture();
  const asphaltBump = createNoiseBumpTexture('asphalt', 0.14, 3, 44);
  const asphaltRough = createAsphaltRoughnessTexture();
  const cityGeo = new THREE.PlaneGeometry(CITY_HALF * 2, CITY_HALF * 2);
  cityGeo.rotateX(-Math.PI / 2);
  const asphaltMat = new THREE.MeshStandardMaterial({
    map: asphaltTex,
    bumpMap: asphaltBump,
    bumpScale: 0.055,
    roughnessMap: asphaltRough,
    roughness: 0.92,
    metalness: 0.08,
  });
  const cityMesh = new THREE.Mesh(cityGeo, asphaltMat);
  cityMesh.receiveShadow = shadows;
  group.add(cityMesh);

  // East Ridge approach roads linking bridges cleanly into the hills
  for (const bz of BRIDGE_ZS) {
    const rx = getRiverCenterX(bz);
    const end=bz===-168 ? 422 : bz===0 ? 449 : 454;
    const start=rx+31.9;
    const approach = new THREE.Mesh(new THREE.PlaneGeometry(end-start, ROAD_WIDTH), asphaltMat);
    approach.rotation.x = -Math.PI / 2;
    approach.position.set((end+start)/2, 0.04, bz);
    approach.receiveShadow = shadows;
    group.add(approach);

    const westApproach = new THREE.Mesh(new THREE.PlaneGeometry(rx - 32 - CITY_HALF, ROAD_WIDTH), asphaltMat);
    westApproach.rotation.x = -Math.PI / 2;
    westApproach.position.set(CITY_HALF + (rx - 32 - CITY_HALF) * 0.5, 0.03, bz);
    westApproach.receiveShadow = shadows;
    group.add(westApproach);
  }

  // Instanced road lines & crosswalk stripes
  const yellowMat = new THREE.MeshBasicMaterial({ color: C.laneYellow });
  const lineH = 0.035;
  const dummy = new THREE.Object3D();

  const segLen = BLOCK_SIZE - 2;
  const hLineGeo = new THREE.PlaneGeometry(segLen, 0.16);
  hLineGeo.rotateX(-Math.PI / 2);
  const hCount = ROAD_COORDS.length * GRID_BLOCKS * 2;
  const hLines = new THREE.InstancedMesh(hLineGeo, yellowMat, hCount);
  const vLineGeo = new THREE.PlaneGeometry(0.16, segLen);
  vLineGeo.rotateX(-Math.PI / 2);
  const vLines = new THREE.InstancedMesh(vLineGeo, yellowMat, hCount);

  let idx = 0;
  for (let r = 0; r < ROAD_COORDS.length; r++) {
    const coord = ROAD_COORDS[r];
    for (let s = 0; s < GRID_BLOCKS; s++) {
      const b = getBlockBounds(s, s);
      // End both center lines before the district stop bars.
      for (const off of [-0.22, 0.22]) {
        dummy.position.set(b.cx, lineH, coord + off);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set((segLen-10)/segLen, 1, 1);
        dummy.updateMatrix();
        hLines.setMatrixAt(idx, dummy.matrix);
        dummy.position.set(coord + off, lineH, b.cz);
        dummy.scale.set(1, 1, (segLen-10)/segLen);
        dummy.updateMatrix();
        vLines.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
  }
  hLines.instanceMatrix.needsUpdate = true;
  vLines.instanceMatrix.needsUpdate = true;
  group.add(hLines, vLines);

  // Raised sidewalks & lot pads with patterned concrete paving slabs!
  const footpathTex = createFootpathTexture();
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: footpathTex, roughness: 0.88 });
  const tactileMat = new THREE.MeshStandardMaterial({ color: '#e5b93a', roughness: 0.82 });
  const grassBump = createNoiseBumpTexture('grass', 0.12, 3, 8);
  const grassMat = new THREE.MeshStandardMaterial({ color: C.grass, bumpMap: grassBump, bumpScale: 0.09, roughness: 0.95 });
  const parkPathMat = new THREE.MeshStandardMaterial({ color: C.parkPath, roughness: 0.9 });
  const concreteLotMat = new THREE.MeshStandardMaterial({ color: '#b7b3aa', roughness: 0.9 });
  const blockGeo = new THREE.BoxGeometry(BLOCK_SIZE, CURB_HEIGHT, BLOCK_SIZE);

  const sidewalkMatrices: THREE.Matrix4[] = [];
  const tactileMatrices: THREE.Matrix4[] = [];
  const _swPos = new THREE.Vector3();
  const _swQuat = new THREE.Quaternion();
  const _swScale = new THREE.Vector3(1, 1, 1);
  for (let bz = 0; bz < GRID_BLOCKS; bz++) {
    for (let bx = 0; bx < GRID_BLOCKS; bx++) {
      const { cx, cz } = getBlockBounds(bx, bz);
      // Instanced sidewalk slab (was 1 Mesh per block)
      sidewalkMatrices.push(
        new THREE.Matrix4().compose(_swPos.set(cx, CURB_HEIGHT * 0.5, cz), _swQuat, _swScale),
      );
      // Tactile yellow pedestrian curb warning strips near intersection corners (instanced below)
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          tactileMatrices.push(
            new THREE.Matrix4().compose(_swPos.set(cx + sx * 30.5, CURB_HEIGHT + 0.014, cz + sz * 34.4), _swQuat, _swScale),
          );
        }
      }

      const lot = getSpecialLotAt(bx, bz);
      const distId = getDistrictAtBlock(bx, bz);
      if (lot?.id === 'park') {
        const parkGeo = new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8, 28, 28);
        parkGeo.rotateX(-Math.PI / 2);
        const pos = parkGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const wx = cx + pos.getX(i);
          const wz = cz + pos.getZ(i);
          pos.setY(i, getGroundHeight(wx, wz) + 0.015);
        }
        parkGeo.computeVertexNormals();
        const inner = new THREE.Mesh(parkGeo, new THREE.MeshStandardMaterial({ color: C.grass, bumpMap: grassBump, bumpScale: 0.1, roughness: 0.94, flatShading: true }));
        inner.position.set(cx, 0, cz);
        inner.receiveShadow = shadows;
        group.add(inner);

        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, 5.5), parkPathMat);
        p1.rotation.x = -Math.PI / 2; p1.position.set(cx, CURB_HEIGHT + 0.025, cz); group.add(p1);
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(5.5, BLOCK_SIZE - 8), parkPathMat);
        p2.rotation.x = -Math.PI / 2; p2.position.set(cx, CURB_HEIGHT + 0.025, cz); group.add(p2);
      } else if (distId === 'vista_hills') {
        const inner = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8), grassMat);
        inner.rotation.x = -Math.PI / 2; inner.position.set(cx, CURB_HEIGHT + 0.015, cz); inner.receiveShadow = shadows; group.add(inner);
      } else if (lot?.id === 'respray' || lot?.id === 'rico_garage' || lot?.id === 'gas_station') {
        const pad = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK_SIZE - 8, BLOCK_SIZE - 8), concreteLotMat);
        pad.rotation.x = -Math.PI / 2; pad.position.set(cx, CURB_HEIGHT + 0.015, cz); pad.receiveShadow = shadows; group.add(pad);
      }
    }
  }
  // Flush instanced sidewalk slabs & tactile strips (64 + 256 draws -> 2)
  {
    const swInst = new THREE.InstancedMesh(blockGeo, sidewalkMat, sidewalkMatrices.length);
    sidewalkMatrices.forEach((m, i) => swInst.setMatrixAt(i, m));
    swInst.instanceMatrix.needsUpdate = true;
    swInst.receiveShadow = shadows;
    swInst.frustumCulled = false;
    group.add(swInst);
    const stripGeo = new THREE.BoxGeometry(2.8, 0.025, 0.55);
    const stripInst = new THREE.InstancedMesh(stripGeo, tactileMat, tactileMatrices.length);
    tactileMatrices.forEach((m, i) => stripInst.setMatrixAt(i, m));
    stripInst.instanceMatrix.needsUpdate = true;
    stripInst.frustumCulled = false;
    group.add(stripInst);
  }

  // Faceted Low-Poly Mountain/River/Dune Terrain (#601: emerald meadow -> scrub -> granite -> sunlit snow peak!)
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
      const wy = getTerrainMeshHeight(wx, wz);
      pos.setY(i, wy);
      const col = colorFn(wx, wy, wz);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    // Leave the mouths of the two covered rail alignments open.
    if(minX===CITY_HALF && geo.index){
      const indices:number[]=[];
      for(let i=0;i<geo.index.count;i+=3){
        const a=geo.index.getX(i),b=geo.index.getX(i+1),c=geo.index.getX(i+2);
        const x=cx+(pos.getX(a)+pos.getX(b)+pos.getX(c))/3;
        const z=cz+(pos.getZ(a)+pos.getZ(b)+pos.getZ(c))/3;
        if(Math.min(Math.abs(x-556),Math.abs(x-574))<3 &&
           (Math.abs(z+118)<2 || Math.abs(z+296)<2))continue;
        indices.push(a,b,c);
      }
      geo.setIndex(indices);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, bumpMap, bumpScale, roughness: 0.94, flatShading: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, 0, cz);
    mesh.receiveShadow = shadows;
    return mesh;
  };

  const sandBump = createNoiseBumpTexture('sand', 0.11, 3, 18);
  const drySand = new THREE.Color(C.sand);
  const riverBed = new THREE.Color('#4a5b58');
  const grassLow = new THREE.Color('#6c9e52');
  const grassMid = new THREE.Color('#5a804f');
  const scrub = new THREE.Color('#9c9364');
  const rock = new THREE.Color('#77736e');
  const snow = new THREE.Color('#e8edf2');

  const landscapeColor = (wx: number, wy: number, wz: number) => {
    const dRiver = Math.abs(wx - getRiverCenterX(wz));
    if (wy < -0.5) return riverBed.clone();
    if (dRiver < RIVER_HALF_WIDTH + 9 && wz < WATER_EDGES.seaStartZ) return drySand.clone().lerp(grassLow, THREE.MathUtils.clamp((dRiver - RIVER_HALF_WIDTH) / 9, 0, 1));
    if (wy < 9) return grassLow.clone().lerp(grassMid, THREE.MathUtils.clamp(wy / 9, 0, 1));
    if (wy < 28) return grassMid.clone().lerp(scrub, THREE.MathUtils.clamp((wy - 9) / 19, 0, 1));
    if (wy < 60) return scrub.clone().lerp(rock, THREE.MathUtils.clamp((wy - 28) / 32, 0, 1));
    return rock.clone().lerp(snow, THREE.MathUtils.clamp((wy - 60) / 16, 0, 1));
  };

  // South beach (stops west of river channel carve automatically)
  group.add(
    buildDisplacedField(-CITY_HALF - 14, CITY_HALF + 460, WATER_EDGES.beachStartZ, WATER_EDGES.seaStartZ + 38, 290, 52, landscapeColor, sandBump, 0.1),
  );
  // Expanded East Ridge (carves Palmera River + climbs up to 90m snow-capped Mount Palmera peaks!)
  group.add(
    buildDisplacedField(CITY_HALF, CITY_HALF + 520, -CITY_HALF - 260, WATER_EDGES.beachStartZ + 1, 260, 474, landscapeColor, grassBump, 0.16),
  );
  // Expanded North Vista Hills Mountain Range
  group.add(
    buildDisplacedField(-359, 344, -763, -430, 95, 52, landscapeColor, grassBump, 0.16),
    buildDisplacedField(-359, -12, -430, -343, 174, 29, landscapeColor, grassBump, 0.16),
    buildDisplacedField(-12, 276, -430, -343, 288, 87, landscapeColor, grassBump, 0.16),
    buildDisplacedField(276, 344, -430, -343, 24, 29, landscapeColor, grassBump, 0.16),
  );

  // Concrete harbor quay wall
  const quayMesh = new THREE.Mesh(
    new THREE.BoxGeometry(16, 1.4, CITY_HALF * 2 + 20),
    new THREE.MeshStandardMaterial({ color: '#9c9b97', roughness: 0.9 }),
  );
  quayMesh.position.set(-CITY_HALF - 8, -0.52, 0);
  group.add(quayMesh);

  // GPU Shader Ocean, Harbor & Flowing Palmera River!
  const waterUniforms = {
    uTime: { value: 0 },
    uFlowDir: { value: 0.0 },
    uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.3) },
    uSkyColor: { value: new THREE.Color('#c9e4f5') },
    uSeaColor: { value: new THREE.Color(C.sea) },
    uDeepColor: { value: new THREE.Color(C.seaDeep) },
    uFogColor: { value: new THREE.Color('#c9e2f2') },
    uSeaStartZ: { value: WATER_EDGES.seaStartZ },
    uHarborEdgeX: { value: WATER_EDGES.harborEdgeX },
  };
  const seaMat = new THREE.ShaderMaterial({ uniforms: waterUniforms, vertexShader: WATER_VERT, fragmentShader: WATER_FRAG });
  const riverUniforms = { ...waterUniforms, uFlowDir: { value: 1.0 }, uSeaColor: { value: new THREE.Color('#288fb0') } };
  const riverMat = new THREE.ShaderMaterial({ uniforms: riverUniforms, vertexShader: WATER_VERT, fragmentShader: WATER_FRAG });

  const seaMesh = new THREE.Mesh(new THREE.PlaneGeometry(2400, 720, 96, 36).rotateX(-Math.PI / 2), seaMat);
  seaMesh.position.set(80, -0.82, WATER_EDGES.seaStartZ + 335);
  group.add(seaMesh);

  const harborMesh = new THREE.Mesh(new THREE.PlaneGeometry(620, 1400, 32, 64).rotateX(-Math.PI / 2), seaMat);
  harborMesh.position.set(WATER_EDGES.harborEdgeX - 300, -0.82, 0);
  group.add(harborMesh);

  // Ribbon mesh following the meandering Palmera River centerline cleanly from north canyon to ocean!
  const riverSegsZ = 64;
  const rGeo = new THREE.PlaneGeometry(RIVER_HALF_WIDTH * 2.5, 1020, 8, riverSegsZ);
  rGeo.rotateX(-Math.PI / 2);
  const rPos = rGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < rPos.count; i++) {
    const wz = rPos.getZ(i) - 65; // spans [-575, +445]
    rPos.setZ(i, wz);
    rPos.setX(i, getRiverCenterX(wz) + rPos.getX(i));
  }
  rGeo.computeVertexNormals();
  const riverMesh = new THREE.Mesh(rGeo, riverMat);
  riverMesh.position.y = WATER_EDGES.riverWaterY;
  group.add(riverMesh);

  const updateWater = (
    time: number,
    sunDir: { x: number; y: number; z: number },
    skyColor: string,
    seaColor: string,
    fogColor: string,
  ) => {
    waterUniforms.uTime.value = time;
    waterUniforms.uSunDir.value.set(sunDir.x, sunDir.y, sunDir.z);
    waterUniforms.uSkyColor.value.set(skyColor);
    waterUniforms.uSeaColor.value.set(seaColor);
    waterUniforms.uFogColor.value.set(fogColor);
    riverUniforms.uTime.value = time;
    riverUniforms.uSunDir.value.set(sunDir.x, sunDir.y, sunDir.z);
    riverUniforms.uSkyColor.value.set(skyColor);
    riverUniforms.uFogColor.value.set(fogColor);
  };

  // Shared emissive night material for windows across ALL Blender buildings
  const sharedWindowLitMat = new THREE.MeshStandardMaterial({
    color: '#ffe0a3',
    emissive: new THREE.Color('#ffd37a'),
    emissiveIntensity: 0,
    roughness: 0.25,
  });
  windowLitMats.push(sharedWindowLitMat);

  // Build instant minimal box placeholders & signs, then swap to Blender architectural GLBs once loaded!
  const buildingSigns: BuildingDef[] = [];
  for (const b of layout.buildings) {
    const ph = new THREE.Mesh(
      new THREE.BoxGeometry(b.w, b.h, b.d),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.85 }),
    );
    ph.position.set(b.x, CURB_HEIGHT + b.h * 0.5, b.z);
    ph.castShadow = shadows;
    ph.receiveShadow = shadows;
    placeholderBuildingsGroup.add(ph);

    if (b.signText && b.signBg && b.signColor) {
      buildingSigns.push(b);
      const { tex, redraw } = createSignTexture(b.signText, b.signBg, b.signColor);
      signRedrawers.push(redraw);
      const signW = Math.min(b.w * 0.9, 14);
      const signH = signW * 0.25;
      const smat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.08,
        roughness: 0.55,
      });
      signMaterials.push(smat);
      const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(signW, signH), smat);
      const signY = b.style === 'monument' ? CURB_HEIGHT + b.h * 0.52 : CURB_HEIGHT + Math.min(b.h - 1.2, 6.2);
      signMesh.position.set(b.x, signY, b.z + b.d * 0.5 + 0.35);
      group.add(signMesh);
    }
  }

  // Lamp bulb + sodium ground pool materials
  const lampBulbMaterial = new THREE.MeshStandardMaterial({
    color: '#fff0c4',
    emissive: new THREE.Color('#ffaa44'),
    emissiveIntensity: 0,
    roughness: 0.2,
  });
  const lampPoolTex = createRadialGlowTexture('sodium_pool', 'rgba(255,180,78,0.72)', 'rgba(255,142,42,0.28)');
  const lampPoolMaterial = new THREE.MeshBasicMaterial({
    map: lampPoolTex,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // Collect streetlamps, detailed Blender trees, transit infrastructure & static props
  const lampEntries: Array<{ x: number; z: number; yaw: number }> = [];
  const treeEntries: Array<{ kind: 'tree_oak' | 'tree_palm' | 'tree_pine' | 'tree_jacaranda' | 'tree_cypress'; x: number; y: number; z: number; scale: number; yaw: number }> = [];
  const transitEntries: Array<{ kind: 'bus_stop' | 'bus_station' | 'foot_overbridge' | 'underpass'; x: number; y: number; z: number; yaw: number }> = [];
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6e5038', roughness: 0.95 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#4d8a42', roughness: 0.9, flatShading: true });
  const poleMat = new THREE.MeshStandardMaterial({ color: '#3b424c', roughness: 0.5, metalness: 0.5 });
  const hedgeGeo = new THREE.BoxGeometry(6.5, 1.3, 1.3);

  const addProp = (p: PropDef) => {
    const s = p.scale ?? 1;
    const isOffCity = p.z > WATER_EDGES.beachStartZ || p.z < -CITY_HALF || p.x > CITY_HALF;
    const baseGroundY = isOffCity ? getGroundHeight(p.x, p.z) : Math.max(CURB_HEIGHT, getGroundHeight(p.x, p.z));
    if (p.kind === 'lamp') {
      lampEntries.push({ x: p.x, z: p.z, yaw: p.yaw ?? 0 });
    } else if (
      p.kind === 'tree_round' ||
      p.kind === 'tree_oak' ||
      p.kind === 'tree_palm' ||
      p.kind === 'tree_pine' ||
      p.kind === 'tree_jacaranda' ||
      p.kind === 'tree_cypress'
    ) {
      const mapped = p.kind === 'tree_round' ? 'tree_oak' : p.kind;
      treeEntries.push({ kind: mapped, x: p.x, y: baseGroundY, z: p.z, scale: s, yaw: p.yaw ?? (p.id * 1.13) % (Math.PI * 2) });
      // Tiny fallback shown only during the ~10ms before Blender tree GLBs arrive
      const ph = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * s, 0.35 * s, 2.2 * s, 6), trunkMat);
      ph.position.set(p.x, baseGroundY + 1.1 * s, p.z);
      placeholderTreesGroup.add(ph);
      void displace3D;
    } else if (p.kind === 'bus_stop' || p.kind === 'bus_station' || p.kind === 'foot_overbridge' || p.kind === 'underpass') {
      const ty = p.kind === 'foot_overbridge' ? 0.0 : CURB_HEIGHT;
      transitEntries.push({ kind: p.kind, x: p.x, y: ty, z: p.z, yaw: p.yaw ?? 0 });
    } else if (p.kind === 'fountain') {
      const g = new THREE.Group();
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.7, 0.85, 16), new THREE.MeshStandardMaterial({ color: '#ddd6c7', roughness: 0.8 }));
      rim.position.y = 0.42; rim.castShadow = shadows; g.add(rim);
      const water = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 0.65, 16), new THREE.MeshStandardMaterial({ color: C.waterFountain, roughness: 0.18, metalness: 0.25 }));
      water.position.y = 0.5; g.add(water);
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.9, 2.5, 10), new THREE.MeshStandardMaterial({ color: '#e6dfd1', roughness: 0.8 }));
      spire.position.y = 1.6; spire.castShadow = shadows; g.add(spire);
      g.position.set(p.x, CURB_HEIGHT, p.z); group.add(g);
    } else if (p.kind === 'bench') {
      const g = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 0.7), trunkMat); seat.position.y = 0.52; seat.castShadow = shadows; g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55, 0.12), trunkMat); back.position.set(0, 0.85, -0.3); back.castShadow = shadows; g.add(back);
      g.rotation.y = p.yaw ?? 0; g.position.set(p.x, CURB_HEIGHT, p.z); group.add(g);
    } else if (p.kind === 'hedge') {
      const m = new THREE.Mesh(hedgeGeo, foliageMat);
      m.position.set(p.x, baseGroundY + 0.65, p.z); m.rotation.y = p.yaw ?? 0; m.castShadow = shadows; group.add(m);
    } else if (p.kind === 'canopy') {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(26, 0.85, 14), new THREE.MeshStandardMaterial({ color: p.color ?? '#c8262e', roughness: 0.55 }));
      roof.position.set(p.x, CURB_HEIGHT + 5.1, p.z); roof.castShadow = shadows; group.add(roof);
    } else if (p.kind === 'pump') {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.0, 0.7), new THREE.MeshStandardMaterial({ color: '#f0ece1', roughness: 0.6 }));
      m.position.set(p.x, CURB_HEIGHT + 1.0, p.z); m.castShadow = shadows; group.add(m);
    } else if (p.kind === 'pole') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 5.0, 8), poleMat);
      m.position.set(p.x, CURB_HEIGHT + 2.5, p.z); m.castShadow = shadows; group.add(m);
    }
  };
  for (const p of layout.props) addProp(p);

  // Scatter lush multi-species trees (pine, oak, jacaranda, palm, cypress) on East Ridge & Mount Palmera!
  const hillKinds: PropDef['kind'][] = ['tree_pine', 'tree_oak', 'tree_palm', 'tree_jacaranda', 'tree_cypress'];
  for (let i = 0; i < 58; i++) {
    const tx = CITY_HALF + 102 + (i % 8) * 30 + Math.sin(i * 1.9) * 10;
    const tz = -260 + Math.floor(i / 8) * 84 + Math.cos(i * 2.3) * 18;
    if (BRIDGE_ZS.some((bz) => Math.abs(tz - bz) < 16)) continue;
    if (tz < 345 && tx > 437) continue;
    const ty = getGroundHeight(tx, tz);
    if (ty > 0.5 && ty < 28) {
      addProp({
        id: 9000 + i,
        kind: ty > 14 ? 'tree_pine' : hillKinds[i % hillKinds.length],
        x: tx,
        z: tz,
        scale: 1.0 + (i % 4) * 0.22,
      });
    }
  }

  // Instanced sodium-vapor ground light pools
  if (lampEntries.length > 0) {
    const poolGeo = new THREE.PlaneGeometry(25, 25);
    poolGeo.rotateX(-Math.PI / 2);
    const poolInst = new THREE.InstancedMesh(poolGeo, lampPoolMaterial, lampEntries.length);
    lampEntries.forEach((pos, i) => {
      dummy.position.set(pos.x + Math.cos(pos.yaw) * 1.8, 0.055, pos.z - Math.sin(pos.yaw) * 1.8);
      dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      poolInst.setMatrixAt(i, dummy.matrix);
    });
    poolInst.instanceMatrix.needsUpdate = true;
    group.add(poolInst);
  }

  const signals: { mat: THREE.MeshStandardMaterial; axis: string; color: string }[] = [];
  const updateSignals = (time: number) => {
    for (const {mat,axis,color} of signals) {
      mat.emissiveIntensity = signalColor(time,axis) === color ? 3 : 0;
    }
  };

  // Clear listener safely if unmounted before load completes
  const disposeArchListener = loadCityArchGlbs((models) => {
    // Waterfront meshes are authored in city coordinates with their own materials.
    for (const key of ['lantern_point', 'grand_avenue', 'downtown_core', 'mercado', 'vista_hills', 'northgate', 'eastlink', 'summit', 'union', 'palm_beach', 'marina', 'merritt', 'point', 'north_market', 'cypress', 'spire', 'meridian', 'grandeast']) {
      const district = models.get(key)?.clone(true);
      if (!district) continue;
      district.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.castShadow = shadows;
          obj.receiveShadow = true;
          const mat = obj.material;
          if ((key === 'downtown_core' || key === 'mercado') && mat instanceof THREE.MeshStandardMaterial) {
            if (mat.name.startsWith('DT_') && mat.emissiveMap && !windowLitMats.includes(mat)) {
              mat.emissive.setRGB(1,1,1);
              windowLitMats.push(mat);
            }
            if (mat.name.startsWith('Signal_')) {
              const [,axis,color] = mat.name.split('_');
              const lens = mat.clone();
              obj.material = lens;
              lens.emissive.copy(mat.color);
              lens.color.multiplyScalar(.08);
              signals.push({mat: lens,axis,color});
            }
          }
        }
      });
      if (key === 'mercado' || key === 'vista_hills' || key === 'northgate' || key === 'eastlink' || key === 'summit' || key === 'union' || key === 'palm_beach' || key === 'marina' || key === 'merritt' || key === 'point' || key === 'north_market' || key === 'cypress' || key === 'spire' || key === 'meridian' || key === 'grandeast') {
        // Blender linked duplicates share geometry. Batch them before drawing.
        district.updateMatrixWorld(true);
        const batches = new Map<THREE.BufferGeometry, THREE.Mesh[]>();
        district.traverse(o => {
          if (!(o instanceof THREE.Mesh)) return;
          const batch = batches.get(o.geometry) ?? [];
          batch.push(o);
          batches.set(o.geometry,batch);
        });
        for (const [geometry, meshes] of batches) {
          const batch = new THREE.InstancedMesh(geometry,meshes[0].material,meshes.length);
          meshes.forEach((o,i)=>batch.setMatrixAt(i,o.matrixWorld));
          batch.castShadow=shadows;
          batch.receiveShadow=true;
          batch.name=meshes[0].name;
          group.add(batch);
        }
      } else group.add(district);
    }
    const pickArchKey = (b: BuildingDef): string | null => {
      if (b.style === 'monument') return null; // Keep plain stone monument!
      if (b.style === 'tower' || b.style === 'tower_setback') return 'bldg_tower';
      if (b.style === 'house') return 'bldg_house';
      if (b.style === 'warehouse' || b.style === 'container') return 'bldg_warehouse';
      if (b.style === 'special') return 'bldg_landmark';
      return 'bldg_shop';
    };

    // Keep box placeholders only for monuments/containers without dedicated GLB
    const newWallMatCache = new Map<string, THREE.MeshStandardMaterial>();
    const getTintedMat = (prefix: string, hex: string, roughness = 0.8) => {
      const k = `${prefix}_${hex}`;
      let m = newWallMatCache.get(k);
      if (!m) {
        m = new THREE.MeshStandardMaterial({ color: hex, roughness, metalness: 0.06 });
        newWallMatCache.set(k, m);
      }
      return m;
    };

    const rawSizes = new Map<string, THREE.Vector3>();
    const rawMinY = new Map<string, number>();
    for (const [key, grp] of models.entries()) {
      const box = new THREE.Box3().setFromObject(grp);
      const sz = new THREE.Vector3();
      box.getSize(sz);
      rawSizes.set(key, sz);
      rawMinY.set(key, box.min.y);
    }

    // ---- Instanced static GLB placement: 1 draw call per template part instead of 1 clone per building/tree/lamp ----
    // (Was ~3,900 building + ~640 lamp + ~2,500 tree meshes, each frustum-tested & shadow-rendered every frame.)
    type InstPart = { geo: THREE.BufferGeometry; rel: THREE.Matrix4; mat: THREE.Material; matName: string; origColor: string };
    type InstDef = { matrix: THREE.Matrix4; data: unknown };
    type SlotDef = { key: string; material: THREE.Material; colorOf?: (inst: InstDef) => string | null };
    const _tmpM = new THREE.Matrix4();
    const _tmpC = new THREE.Color();
    const _identityQ = new THREE.Quaternion();
    const _yawQ = new THREE.Quaternion();
    const _up = new THREE.Vector3(0, 1, 0);
    const collectParts = (tpl: THREE.Group): InstPart[] => {
      tpl.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(tpl.matrixWorld).invert();
      const parts: InstPart[] = [];
      tpl.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (!m.isMesh) return;
        const mat = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.Material;
        const col = (mat as THREE.MeshStandardMaterial)?.color;
        parts.push({
          geo: m.geometry,
          rel: new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld),
          mat,
          matName: mat?.name ?? '',
          origColor: col ? `#${col.getHexString()}` : '#ffffff',
        });
      });
      return parts;
    };
    const buildInstanced = (
      parts: InstPart[],
      instances: InstDef[],
      resolve: (part: InstPart) => SlotDef,
      group: THREE.Group,
      cast: boolean,
      receive: boolean,
    ): void => {
      if (instances.length === 0) return;
      const byKey = new Map<string, { def: SlotDef; parts: InstPart[] }>();
      for (const p of parts) {
        const def = resolve(p);
        let e = byKey.get(def.key);
        if (!e) {
          e = { def, parts: [] };
          byKey.set(def.key, e);
        }
        e.parts.push(p);
      }
      for (const { def, parts: slotParts } of byKey.values()) {
        for (const part of slotParts) {
          const im = new THREE.InstancedMesh(part.geo, def.material, instances.length);
          im.castShadow = cast;
          im.receiveShadow = receive;
          im.frustumCulled = false;
          for (let i = 0; i < instances.length; i++) {
            _tmpM.multiplyMatrices(instances[i].matrix, part.rel);
            im.setMatrixAt(i, _tmpM);
            if (def.colorOf) im.setColorAt(i, _tmpC.set(def.colorOf(instances[i]) ?? '#ffffff'));
          }
          im.instanceMatrix.needsUpdate = true;
          if (im.instanceColor) im.instanceColor.needsUpdate = true;
          group.add(im);
        }
      }
    };
    const wallInstMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82, metalness: 0.06 });
    const wallTowerInstMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.52, metalness: 0.06 });
    const awningInstMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.72, metalness: 0.06 });
    const roofInstMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.86, metalness: 0.06 });

    // Clear boxy placeholders for buildings that get real Blender GLBs
    placeholderBuildingsGroup.clear();
    {
      const byKey = new Map<string, BuildingDef[]>();
      for (const b of layout.buildings) {
        if (models.has('vista_hills') && b.style === 'house' && b.x > 0 && b.z < -252) continue;
        const key = pickArchKey(b);
        if (!key || !models.has(key)) {
          const plain = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), getTintedMat('plain', b.color, 0.88));
          plain.position.set(b.x, CURB_HEIGHT + b.h * 0.5, b.z);
          plain.castShadow = shadows;
          plain.receiveShadow = shadows;
          placeholderBuildingsGroup.add(plain);
          continue;
        }
        const list = byKey.get(key) ?? [];
        list.push(b);
        byKey.set(key, list);
      }
      for (const [key, blist] of byKey) {
        const tpl = models.get(key)!;
        const sz = rawSizes.get(key)!;
        const minY = rawMinY.get(key) ?? 0;
        const parts = collectParts(tpl);
        const instances: InstDef[] = blist.map((b) => {
          const sx = b.w / Math.max(1, sz.x);
          const sy = (b.h + (b.setbackH ?? 0)) / Math.max(1, sz.y);
          const szScale = b.d / Math.max(1, sz.z);
          return {
            matrix: new THREE.Matrix4().compose(
              new THREE.Vector3(b.x, CURB_HEIGHT - minY * sy, b.z),
              _identityQ,
              new THREE.Vector3(sx, sy, szScale),
            ),
            data: b,
          };
        });
        buildInstanced(
          parts,
          instances,
          (part) => {
            const mn = part.matName;
            if (mn.startsWith('MAT_Wall'))
              return { key: 'wall', material: key === 'bldg_tower' ? wallTowerInstMat : wallInstMat, colorOf: (inst) => (inst.data as BuildingDef).color };
            if (mn.startsWith('MAT_Awning'))
              return { key: 'awning', material: awningInstMat, colorOf: (inst) => (inst.data as BuildingDef).awningColor ?? part.origColor };
            if (mn.startsWith('MAT_Roof'))
              return { key: 'roof', material: roofInstMat, colorOf: (inst) => (inst.data as BuildingDef).roofColor ?? part.origColor };
            if (mn.startsWith('MAT_WindowLit')) return { key: 'windowlit', material: sharedWindowLitMat };
            return { key: `orig_${part.mat.uuid}`, material: part.mat };
          },
          archGroup,
          shadows,
          shadows,
        );
      }
    }

    // Place 3 sculpted Twin-Arch Steel Bridges across the Palmera River! (instanced)
    const bridgeTpl = models.get('prop_bridge_arch');
    if (bridgeTpl) {
      const parts = collectParts(bridgeTpl);
      const instances: InstDef[] = BRIDGE_ZS.map((bz) => ({
        matrix: new THREE.Matrix4().compose(
          new THREE.Vector3(getRiverCenterX(bz), 0.0, bz),
          _identityQ,
          new THREE.Vector3(1, 1, 1),
        ),
        data: bz,
      }));
      buildInstanced(parts, instances, (part) => ({ key: `orig_${part.mat.uuid}`, material: part.mat }), bridgeGroup, shadows, shadows);
    }

    // Place sculpted coastal swan-neck streetlamps! (128 lamps -> 5 instanced draws)
    const lampTpl = models.get('prop_streetlamp');
    if (lampTpl) {
      const parts = collectParts(lampTpl);
      const instances: InstDef[] = lampEntries.map((lp) => ({
        matrix: new THREE.Matrix4().compose(
          new THREE.Vector3(lp.x, CURB_HEIGHT, lp.z),
          _yawQ.setFromAxisAngle(_up, lp.yaw),
          new THREE.Vector3(1, 1, 1),
        ),
        data: lp,
      }));
      buildInstanced(
        parts,
        instances,
        (part) =>
          part.matName.startsWith('MAT_LampBulb')
            ? { key: 'bulb', material: lampBulbMaterial }
            : { key: `orig_${part.mat.uuid}`, material: part.mat },
        glbLampsGroup,
        shadows,
        false,
      );
    }

    // Place ALL 5 detailed Blender tree variants (Oak, Palm, Pine, Jacaranda, Cypress)! (instanced per kind)
    placeholderTreesGroup.clear();
    {
      const byKind = new Map<string, typeof treeEntries>();
      for (const tr of treeEntries) {
        const l = byKind.get(tr.kind) ?? [];
        l.push(tr);
        byKind.set(tr.kind, l);
      }
      for (const [kind, list] of byKind) {
        const tpl = models.get(kind);
        if (!tpl) continue;
        const parts = collectParts(tpl);
        const instances: InstDef[] = list.map((tr) => ({
          matrix: new THREE.Matrix4().compose(
            new THREE.Vector3(tr.x, tr.y, tr.z),
            _yawQ.setFromAxisAngle(_up, tr.yaw),
            new THREE.Vector3(tr.scale, tr.scale, tr.scale),
          ),
          data: tr,
        }));
        buildInstanced(parts, instances, (part) => ({ key: `orig_${part.mat.uuid}`, material: part.mat }), glbTreesGroup, shadows, shadows);
      }
    }

    // Place Bus Stops, Central Bus Station, Foot Overbridges, and Pedestrian Underpass Portals! (instanced)
    const transitKeyMap: Record<string, string> = {
      bus_stop: 'prop_bus_stop',
      bus_station: 'bldg_bus_station',
      foot_overbridge: 'prop_foot_overbridge',
      underpass: 'prop_underpass',
    };
    {
      const byKind = new Map<string, typeof transitEntries>();
      for (const tr of transitEntries) {
        const l = byKind.get(tr.kind) ?? [];
        l.push(tr);
        byKind.set(tr.kind, l);
      }
      for (const [kind, list] of byKind) {
        const tpl = models.get(transitKeyMap[kind]);
        if (!tpl) continue;
        const parts = collectParts(tpl);
        const instances: InstDef[] = list.map((tr) => ({
          matrix: new THREE.Matrix4().compose(
            new THREE.Vector3(tr.x, tr.y, tr.z),
            _yawQ.setFromAxisAngle(_up, tr.yaw),
            new THREE.Vector3(1, 1, 1),
          ),
          data: tr,
        }));
        buildInstanced(parts, instances, (part) => ({ key: `orig_${part.mat.uuid}`, material: part.mat }), glbTransitGroup, shadows, shadows);
      }
    }

    // Place V4 Photoscanned Crowd Groups in Palmera Park, Bus Station plaza!
    const crowdPlacements: Array<{ key: string; x: number; z: number; yaw: number; targetH: number }> = [
      { key: 'crowd_family_01', x: BLOCK_COORDS[4] - 8, z: BLOCK_COORDS[4] + 10, yaw: 0.4, targetH: 1.74 },
      { key: 'crowd_family_03', x: BLOCK_COORDS[4] + 11, z: BLOCK_COORDS[4] - 9, yaw: -1.1, targetH: 1.72 },
      { key: 'crowd_woman_63', x: BLOCK_COORDS[4] + 4, z: BLOCK_COORDS[4] + 14, yaw: 2.3, targetH: 1.66 },
      { key: 'crowd_woman_63', x: ROAD_COORDS[4] + 24, z: ROAD_COORDS[5] + 14, yaw: -0.5, targetH: 1.66 },
      { key: 'crowd_family_01', x: BLOCK_COORDS[3] - 6, z: ROAD_COORDS[5] + 16, yaw: 1.2, targetH: 1.74 },
    ];
    for (const cp of crowdPlacements) {
      const tpl = models.get(cp.key);
      if (!tpl) continue;
      const inst = tpl.clone(true);
      const box = new THREE.Box3().setFromObject(inst);
      const rawH = Math.max(0.1, box.max.y - box.min.y);
      const sc = cp.targetH / rawH;
      inst.scale.setScalar(sc);
      const baseY = cp.z > WATER_EDGES.beachStartZ ? getGroundHeight(cp.x, cp.z) : CURB_HEIGHT;
      inst.position.set(cp.x, baseY - box.min.y * sc, cp.z);
      inst.rotation.y = cp.yaw;
      inst.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.castShadow = shadows;
          m.receiveShadow = shadows;
        }
      });
      glbTransitGroup.add(inst);
    }
  });

  // Crosswalks are supplied by the district models.
  void buildingSigns;

  return {
    group,
    asphaltMat,
    facadeMaterials: windowLitMats,
    windowLitMats,
    signMaterials,
    lampBulbMaterial,
    lampPoolMaterial,
    redrawSigns: () => {
      for (const fn of signRedrawers) fn();
    },
    cleanup: () => {
      disposeArchListener();
      for (const {mat} of signals) mat.dispose();
    },
    seaMesh,
    updateSignals,
    updateWater,
  } as CityMeshBundle;
}
