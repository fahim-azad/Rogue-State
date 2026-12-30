import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VEHICLE_SPECS } from '../game/data/vehicles';
import type { VehicleKind, VehicleState } from '../game/types';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createRadialGlowTexture } from './textures';

export {
  createHumanMesh,
  isGarmentGlbReady,
  isHairGlbReady,
  isHumanGlbReady,
  isWeaponGlbReady,
  loadHumanAndWeaponGlbs,
  needsHumanRebuild,
  poseHumanMesh,
  type HumanAnimParams,
  type HumanAppearance,
  type HumanMesh,
} from './humanRenderer';

const ALL_VEHICLE_KINDS: VehicleKind[] = [
  'corvo_stallion',
  'lumen_coupe',
  'imperio_sentra',
  'imperio_cab',
  'kessler_bruiser',
  'ridgeback_hauler',
  'sentry_cruiser',
  'palmera_bus',
  'gt500',
  'frontier',
  'hemi_cuda',
  'corvette',
];

const VEHICLE_GLB_FILE: Partial<Record<VehicleKind, string>> = {
  gt500: 'gt500_v4.glb',
  frontier: 'frontier_v4.glb',
  hemi_cuda: 'hemi_cuda_v4.glb',
  corvette: 'corvette_v4.glb',
};

const MULTI_MAT_V4_VEHICLES = new Set<VehicleKind>(['gt500', 'frontier', 'hemi_cuda', 'corvette']);

const vehicleTemplates = new Map<VehicleKind, THREE.Group>();
let fleetLoadStarted = false;

/** Asynchronously load ALL 12 vehicle GLBs (8 V3 + 4 V4 GTA hero cars, uncompressed, zero external decoders) */
export function loadVehicleFleetGlbs(onLoaded?: () => void): void {
  if (fleetLoadStarted) return;
  fleetLoadStarted = true;
  const loader = new GLTFLoader();
  for (const kind of ALL_VEHICLE_KINDS) {
    const fname = VEHICLE_GLB_FILE[kind] ?? `${kind}.glb`;
    loader.load(
      `./models/${fname}`,
      (gltf) => {
        vehicleTemplates.set(kind, gltf.scene);
        onLoaded?.();
      },
      undefined,
      (err) => {
        console.warn(`Failed to load ./models/${fname}:`, err);
      },
    );
  }
}

export function isVehicleGlbReady(kind: VehicleKind): boolean {
  return vehicleTemplates.has(kind);
}

/** Door hinge pivots export with identity rest rotation and panels extending rearward (-Z).
 * Swinging outward needs +angle when the pivot sits on -X and -angle on +X — a single
 * hardcoded sign sent +X-side doors swinging into the body. */
export function doorSwingSign(pivotX: number): number {
  return pivotX >= 0 ? -1 : 1;
}

export interface VehicleMesh {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  paintMat: THREE.MeshStandardMaterial;
  wheels: THREE.Object3D[];
  frontWheelPivots: THREE.Group[];
  doorPivotL?: THREE.Object3D;
  doorPivotR?: THREE.Object3D;
  doorRestRotL?: THREE.Euler;
  doorRestRotR?: THREE.Euler;
  doorSignL?: number;
  doorSignR?: number;
  headlightMat: THREE.MeshStandardMaterial;
  taillightMat: THREE.MeshStandardMaterial;
  headBeamMat: THREE.MeshBasicMaterial;
  tailPoolMat: THREE.MeshBasicMaterial;
  blobShadow: THREE.Mesh;
  isGlb: boolean;
  isBus?: boolean;
  sirenRed?: THREE.MeshBasicMaterial;
  sirenBlue?: THREE.MeshBasicMaterial;
}

function attachLightPools(
  root: THREE.Group,
  length: number,
): { headBeamMat: THREE.MeshBasicMaterial; tailPoolMat: THREE.MeshBasicMaterial } {
  const beamTex = createRadialGlowTexture('car_beam', 'rgba(255,244,205,0.62)', 'rgba(255,232,175,0.22)');
  const headBeamMat = new THREE.MeshBasicMaterial({
    map: beamTex,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const beamGeo = new THREE.PlaneGeometry(5.6, 13.5);
  beamGeo.rotateX(-Math.PI / 2);
  const beamMesh = new THREE.Mesh(beamGeo, headBeamMat);
  beamMesh.position.set(0, 0.08, length * 0.5 + 6.2);
  root.add(beamMesh);

  const tailTex = createRadialGlowTexture('car_tail', 'rgba(255,48,58,0.52)', 'rgba(255,32,48,0.16)');
  const tailPoolMat = new THREE.MeshBasicMaterial({
    map: tailTex,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const tailGeo = new THREE.PlaneGeometry(4.2, 5.2);
  tailGeo.rotateX(-Math.PI / 2);
  const tailMesh = new THREE.Mesh(tailGeo, tailPoolMat);
  tailMesh.position.set(0, 0.075, -length * 0.5 - 1.8);
  root.add(tailMesh);

  return { headBeamMat, tailPoolMat };
}

/** Instantiate ANY of the 7 Blender 5.3.1 GLB vehicles with auto-grounding & live paint/light/wheel rigging! */
function createVehicleFromGlb(kind: VehicleKind, color: string): VehicleMesh {
  const template = vehicleTemplates.get(kind)!;
  const spec = VEHICLE_SPECS[kind];
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const cloned = template.clone(true);
  const isV4MultiMat = MULTI_MAT_V4_VEHICLES.has(kind);
  const paintMat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: spec.isVan ? 0.32 : spec.isSports ? 0.16 : 0.22,
    metalness: spec.isVan ? 0.25 : spec.isSports ? 0.68 : 0.56,
    clearcoat: spec.isVan ? 0.55 : 0.94,
    clearcoatRoughness: spec.isVan ? 0.16 : 0.06,
  });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: '#fff6d4',
    emissive: new THREE.Color('#fff1b5'),
    emissiveIntensity: 0.3,
  });
  const taillightMat = new THREE.MeshStandardMaterial({
    color: '#a81e24',
    emissive: new THREE.Color('#ff2b34'),
    emissiveIntensity: 0.3,
  });
  const sirenRed = spec.isPolice ? new THREE.MeshBasicMaterial({ color: '#c8262e' }) : undefined;
  const sirenBlue = spec.isPolice ? new THREE.MeshBasicMaterial({ color: '#2b7de9' }) : undefined;

  const wheels: THREE.Object3D[] = [];
  const frontWheelPivots: THREE.Group[] = [];
  const wheelObjs: THREE.Object3D[] = [];
  let doorPivotL: THREE.Object3D | undefined;
  let doorPivotR: THREE.Object3D | undefined;

  cloned.traverse((obj) => {
    const clean = obj.name.replace(/\.?\d{3,}$/, '');
    if (clean === 'SM_Door_FL' || clean === 'SM_Door_L') doorPivotL = obj;
    if (clean === 'SM_Door_FR' || clean === 'SM_Door_R') doorPivotR = obj;
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      m.castShadow = true;
      m.receiveShadow = true;
      const matsArr = Array.isArray(m.material) ? m.material : [m.material];
      const nextMats = matsArr.map((mat) => {
        const matName = mat?.name ?? '';
        if (matName.startsWith('MAT_Paint')) return paintMat;
        if (matName.startsWith('MAT_Headlight')) return headlightMat;
        if (matName.startsWith('MAT_Taillight')) return taillightMat;
        if (sirenRed && matName.startsWith('MAT_SirenRed')) return sirenRed;
        if (sirenBlue && matName.startsWith('MAT_SirenBlue')) return sirenBlue;
        // Preserve authentic V4 hero multi-material paints/stripes while upgrading paint finishes to glossy clearcoat!
        if (
          isV4MultiMat &&
          mat instanceof THREE.MeshStandardMaterial &&
          /carpaint|car_paint_main|body1|material_116/i.test(matName)
        ) {
          const phys = new THREE.MeshPhysicalMaterial({
            color: mat.color.clone(),
            map: mat.map,
            normalMap: mat.normalMap,
            roughnessMap: mat.roughnessMap,
            metalnessMap: mat.metalnessMap,
            roughness: 0.19,
            metalness: 0.65,
            clearcoat: 0.96,
            clearcoatRoughness: 0.05,
          });
          return phys;
        }
        return mat;
      });
      m.material = Array.isArray(m.material) ? nextMats : nextMats[0];
    }
    if (/^SM_Wheel_(FL|FR|RL|RR)$/.test(clean)) {
      wheelObjs.push(obj);
    }
  });

  cloned.updateMatrixWorld(true);
  const fullBox = new THREE.Box3().setFromObject(cloned);
  const groundOffset = Number.isFinite(fullBox.min.y) ? -fullBox.min.y : 0;
  cloned.position.y += groundOffset;
  cloned.updateMatrixWorld(true);

  for (const w of wheelObjs) {
    const wp = new THREE.Vector3();
    w.getWorldPosition(wp);
    w.parent?.remove(w);
    w.position.set(0, 0, 0);
    w.updateMatrixWorld(true);
    // Auto-recenter wheels whose Blender geometry had an offset origin (e.g. frontier_v4.glb)
    // so the wheel sits flush inside its arch node and spins concentrically around its hub!
    const wBox = new THREE.Box3().setFromObject(w);
    const localCenter = new THREE.Vector3();
    if (!wBox.isEmpty()) {
      wBox.getCenter(localCenter);
    }
    const holder = new THREE.Group();
    holder.position.copy(wp);
    const spinPivot = new THREE.Group();
    if (localCenter.length() > 0.15) {
      w.position.set(-localCenter.x, -localCenter.y, -localCenter.z);
    }
    spinPivot.add(w);
    holder.add(spinPivot);
    root.add(holder);
    const wClean = w.name.replace(/\.?\d{3,}$/, '');
    if (wClean === 'SM_Wheel_FL' || wClean === 'SM_Wheel_FR') {
      frontWheelPivots.push(holder);
    }
    wheels.push(spinPivot);
  }

  // Merge static bodywork into 1 mesh per material (was ~50 meshes/car => ~50 draw calls x57 cars).
  // Door pivots (they animate) and multi-material hero-car meshes are kept untouched.
  {
    cloned.updateMatrixWorld(true);
    const invCloned = new THREE.Matrix4().copy(cloned.matrixWorld).invert();
    const isInDoor = (o: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = o;
      while (cur) {
        if (cur === doorPivotL || cur === doorPivotR) return true;
        cur = cur.parent;
      }
      return false;
    };
    const byMat = new Map<string, { mat: THREE.Material; geoms: THREE.BufferGeometry[] }>();
    const toRemove: THREE.Mesh[] = [];
    cloned.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!m.isMesh || isInDoor(m)) return;
      if (Array.isArray(m.material) || !m.material) return;
      const mat = m.material;
      const g = m.geometry.clone();
      const rel = new THREE.Matrix4().multiplyMatrices(invCloned, m.matrixWorld);
      g.applyMatrix4(rel);
      const key = mat.uuid;
      let e = byMat.get(key);
      if (!e) {
        e = { mat, geoms: [] };
        byMat.set(key, e);
      }
      e.geoms.push(g);
      toRemove.push(m);
    });
    for (const m of toRemove) m.parent?.remove(m);
    for (const { mat, geoms } of byMat.values()) {
      if (geoms.length > 1) {
        const merged = mergeGeometries(geoms, false);
        if (merged) {
          const mm = new THREE.Mesh(merged, mat);
          mm.castShadow = true;
          mm.receiveShadow = true;
          cloned.add(mm);
          for (const g of geoms) g.dispose();
          continue;
        }
      }
      for (const g of geoms) {
        const mm = new THREE.Mesh(g, mat);
        mm.castShadow = true;
        mm.receiveShadow = true;
        cloned.add(mm);
      }
    }
  }

  // Flush-fit door assemblies: door skins sit ~4cm proud of the body side plane in the
  // Blender builds (and GT500's door is buried inside the shell), reading as panels
  // stuck onto the outside. Measure outer face vs body side at the door region and
  // shift the hinge pivot so the closed door sits flush with the bodywork.
  if (doorPivotL || doorPivotR) {
    cloned.updateMatrixWorld(true);
    const invCloned2 = new THREE.Matrix4().copy(cloned.matrixWorld).invert();
    const inAnyDoor = (o: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = o;
      while (cur) {
        if (cur === doorPivotL || cur === doorPivotR) return true;
        cur = cur.parent;
      }
      return false;
    };
    const measureDoorShift = (pivot: THREE.Object3D): number => {
      const doorBox = new THREE.Box3().setFromObject(pivot);
      const outer = Math.max(Math.abs(doorBox.min.x), Math.abs(doorBox.max.x));
      let bodySide = 0;
      const v = new THREE.Vector3();
      cloned.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (!m.isMesh || inAnyDoor(m)) return;
        const pos = m.geometry.attributes.position;
        if (!pos) return;
        const rel = new THREE.Matrix4().multiplyMatrices(invCloned2, m.matrixWorld);
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(rel);
          if (v.z < doorBox.min.z - 0.05 || v.z > doorBox.max.z + 0.05) continue;
          if (v.y < doorBox.min.y - 0.05 || v.y > doorBox.max.y + 0.05) continue;
          const ax = Math.abs(v.x);
          if (ax > bodySide) bodySide = ax;
        }
      });
      return outer - bodySide;
    };
    for (const pivot of [doorPivotL, doorPivotR]) {
      if (!pivot) continue;
      const rawShift = measureDoorShift(pivot);
      const shift = rawShift > 0 ? Math.min(rawShift, 0.08) : Math.max(rawShift, -0.05);
      if (Math.abs(shift) > 0.004) {
        pivot.position.x -= Math.sign(pivot.position.x || 1) * shift;
      }
    }
  }

  bodyGroup.add(cloned);
  // Real-world contoured doors & compound A-pillar tilted hinges are now modeled directly in Blender on ALL 8 vehicle GLBs!
  const doorRestRotL = doorPivotL ? doorPivotL.rotation.clone() : undefined;
  const doorRestRotR = doorPivotR ? doorPivotR.rotation.clone() : undefined;

  const { headBeamMat, tailPoolMat } = attachLightPools(root, spec.length);

  const blobShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.width * 1.15, spec.length * 1.08),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.3, depthWrite: false }),
  );
  blobShadow.rotation.x = -Math.PI / 2;
  blobShadow.position.y = 0.03;
  root.add(blobShadow);

  return {
    root,
    bodyGroup,
    paintMat,
    wheels,
    frontWheelPivots,
    doorPivotL,
    doorPivotR,
    doorRestRotL,
    doorRestRotR,
    doorSignL: doorPivotL ? doorSwingSign(doorPivotL.position.x) : 1,
    doorSignR: doorPivotR ? doorSwingSign(doorPivotR.position.x) : 1,
    headlightMat,
    taillightMat,
    headBeamMat,
    tailPoolMat,
    blobShadow,
    isGlb: true,
    isBus: Boolean(spec.isBus),
    sirenRed,
    sirenBlue,
  };
}

export function createVehicleMesh(kind: VehicleKind, color: string): VehicleMesh {
  if (vehicleTemplates.has(kind)) {
    return createVehicleFromGlb(kind, color);
  }

  const spec = VEHICLE_SPECS[kind];
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  const paintMat = new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.25 });
  const headlightMat = new THREE.MeshStandardMaterial({ color: '#fff6d4', emissive: new THREE.Color('#fff1b5'), emissiveIntensity: 0.15 });
  const taillightMat = new THREE.MeshStandardMaterial({ color: '#a81e24', emissive: new THREE.Color('#ff2b34'), emissiveIntensity: 0.18 });
  const baseH = spec.isVan ? spec.height * 0.78 : 0.62;
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(spec.width, baseH, spec.length), paintMat);
  chassis.position.y = spec.wheelRadius + baseH * 0.5;
  chassis.castShadow = true;
  bodyGroup.add(chassis);
  const wheels: THREE.Object3D[] = [];
  const frontWheelPivots: THREE.Group[] = [];
  const wheelGeo = new THREE.CylinderGeometry(spec.wheelRadius, spec.wheelRadius, 0.28, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#1f2228', roughness: 0.9 });
  for (const [wx, wz, isFront] of [
    [-spec.width * 0.48, spec.length * 0.32, true],
    [spec.width * 0.48, spec.length * 0.32, true],
    [-spec.width * 0.48, -spec.length * 0.32, false],
    [spec.width * 0.48, -spec.length * 0.32, false],
  ] as Array<[number, number, boolean]>) {
    const wMesh = new THREE.Mesh(wheelGeo, wheelMat);
    if (isFront) {
      const pivot = new THREE.Group();
      pivot.position.set(wx, spec.wheelRadius, wz);
      pivot.add(wMesh);
      root.add(pivot);
      frontWheelPivots.push(pivot);
    } else {
      wMesh.position.set(wx, spec.wheelRadius, wz);
      root.add(wMesh);
    }
    wheels.push(wMesh);
  }
  const { headBeamMat, tailPoolMat } = attachLightPools(root, spec.length);
  const blobShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.width * 1.15, spec.length * 1.08),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.3, depthWrite: false }),
  );
  blobShadow.rotation.x = -Math.PI / 2;
  blobShadow.position.y = 0.03;
  root.add(blobShadow);

  return { root, bodyGroup, paintMat, wheels, frontWheelPivots, headlightMat, taillightMat, headBeamMat, tailPoolMat, blobShadow, isGlb: false };
}

export function syncVehicleMesh(
  mesh: VehicleMesh,
  v: VehicleState,
  nightFactor: number,
  timeNow: number,
  shadowsEnabled: boolean,
  pose?: { x: number; y: number; z: number; yaw: number },
): void {
  mesh.root.position.set(pose ? pose.x : v.x, pose ? pose.y : v.y, pose ? pose.z : v.z);
  mesh.root.rotation.y = pose ? pose.yaw : v.yaw;
  mesh.bodyGroup.rotation.z = v.bodyRoll;
  mesh.bodyGroup.rotation.x = v.bodyPitch;
  mesh.blobShadow.visible = !shadowsEnabled;

  if (v.wrecked) {
    mesh.paintMat.color.set('#2b2c30');
    mesh.headlightMat.emissiveIntensity = 0;
    mesh.taillightMat.emissiveIntensity = 0;
    mesh.headBeamMat.opacity = 0;
    mesh.tailPoolMat.opacity = 0;
  } else {
    mesh.paintMat.color.set(v.color);
    const activeLights = v.driverType !== 'none';
    mesh.headlightMat.emissiveIntensity = activeLights ? 0.35 + nightFactor * 2.8 : nightFactor * 0.45;
    mesh.taillightMat.emissiveIntensity = activeLights ? 0.4 + nightFactor * 2.1 : nightFactor * 0.4;
    mesh.headBeamMat.opacity = activeLights ? Math.max(0, (nightFactor - 0.1) * 0.96) : Math.max(0, (nightFactor - 0.25) * 0.22);
    mesh.tailPoolMat.opacity = activeLights ? Math.max(0, (nightFactor - 0.12) * 0.72) : Math.max(0, (nightFactor - 0.25) * 0.28);
  }

  for (const w of mesh.wheels) w.rotation.x = v.wheelSpin;
  for (const p of mesh.frontWheelPivots) p.rotation.y = v.steerAngle;

  // Real-world automotive door swing relative to compound A-pillar tilted rest rotation!
  // Max detent angle: 68 deg (1.187 rad) on cars/vans/trucks/cruisers, 82 deg (1.43 rad) on transit bus.
  const openL = v.doorOpenL ?? 0;
  const openR = v.doorOpenR ?? 0;
  const easedL = openL * openL * (3 - 2 * openL);
  const easedR = openR * openR * (3 - 2 * openR);
  const maxAng = mesh.isBus ? 1.43 : 1.187;
  if (mesh.doorPivotL && mesh.doorRestRotL) {
    mesh.doorPivotL.rotation.set(mesh.doorRestRotL.x, mesh.doorRestRotL.y + (mesh.doorSignL ?? 1) * easedL * maxAng, mesh.doorRestRotL.z);
  }
  if (mesh.doorPivotR && mesh.doorRestRotR) {
    mesh.doorPivotR.rotation.set(mesh.doorRestRotR.x, mesh.doorRestRotR.y + (mesh.doorSignR ?? -1) * easedR * maxAng, mesh.doorRestRotR.z);
  }

  if (mesh.sirenRed && mesh.sirenBlue) {
    if (v.sirenOn && !v.wrecked) {
      const flash = Math.sin(timeNow * 14 + v.aiSirenPhase) > 0;
      mesh.sirenRed.color.set(flash ? '#ff2430' : '#4a1216');
      mesh.sirenBlue.color.set(flash ? '#12294a' : '#2ea0ff');
    } else {
      mesh.sirenRed.color.set('#7a1c22');
      mesh.sirenBlue.color.set('#1f4b82');
    }
  }
}
