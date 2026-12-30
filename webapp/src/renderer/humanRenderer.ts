import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import {
  type GarmentGlbId,
  type Gender,
  type HairStyleId,
  getOutfitDef,
  WEAPON_SPECS,
} from '../game/data/wardrobe';
import type { PedState, PlayerState, WeaponId } from '../game/types';

const ALL_GENDERS: Gender[] = ['male', 'female'];
const ALL_V4_HEROES: Array<{ gender: Gender; path: string }> = [
  { gender: 'male', path: './models/player_male_v4.glb' },
  { gender: 'female', path: './models/player_female_v4.glb' },
];
const ALL_V4_NPCS = [
  'npc_saturno',
  'npc_yago',
  'npc_realistic_man',
  'npc_rani',
  'npc_ben',
  'npc_m011',
] as const;
const ALL_HAIRS: HairStyleId[] = [
  'hair_short_crop',
  'hair_quiff',
  'hair_bob',
  'hair_ponytail',
  'hair_long_waves',
  'hair_bun',
  'hair_hijab',
];
const ALL_GARMENTS: GarmentGlbId[] = [
  'garment_male_suit',
  'garment_skirt_pleated',
  'garment_dress_maxi',
  'garment_trench_coat',
  'garment_cape',
  'garment_sari_drape',
];
const ALL_WEAPON_GLBS: Array<{ id: WeaponId; path: string }> = Object.values(WEAPON_SPECS)
  .filter((w): w is typeof w & { glb: string } => Boolean(w.glb))
  .map((w) => ({ id: w.id, path: w.glb }));

const bodyTemplates = new Map<Gender, THREE.Group>();
const v4HeroTemplates = new Map<Gender, { scene: THREE.Group; clips: THREE.AnimationClip[] }>();
const v4NpcTemplates = new Map<string, { scene: THREE.Group; clips: THREE.AnimationClip[] }>();
const hairTemplates = new Map<HairStyleId, THREE.Group>();
const garmentTemplates = new Map<GarmentGlbId, THREE.Group>();
const weaponTemplates = new Map<WeaponId, THREE.Group>();

let loadStarted = false;
const listeners = new Set<() => void>();

/** StrictMode-safe async loader for V3 modular + V4 human+model.rar heroes + 6 GTA rigged NPCs + weapons */
export function loadHumanAndWeaponGlbs(onLoaded?: () => void): () => void {
  if (onLoaded) listeners.add(onLoaded);
  if (!loadStarted) {
    loadStarted = true;
    const loader = new GLTFLoader();
    const notify = () => {
      for (const cb of listeners) cb();
    };
    for (const h of ALL_V4_HEROES) {
      loader.load(
        h.path,
        (gltf) => {
          v4HeroTemplates.set(h.gender, { scene: gltf.scene, clips: gltf.animations ?? [] });
          notify();
        },
        undefined,
        (err) => console.warn(`Failed to load ${h.path}:`, err),
      );
    }
    for (const npcId of ALL_V4_NPCS) {
      loader.load(
        `./models/${npcId}.glb`,
        (gltf) => {
          v4NpcTemplates.set(npcId, { scene: gltf.scene, clips: gltf.animations ?? [] });
          notify();
        },
        undefined,
        (err) => console.warn(`Failed to load ${npcId}.glb:`, err),
      );
    }
    for (const g of ALL_GENDERS) {
      loader.load(
        `./models/human_${g}.glb`,
        (gltf) => {
          bodyTemplates.set(g, gltf.scene);
          notify();
        },
        undefined,
        (err) => console.warn(`Failed to load human_${g}.glb:`, err),
      );
    }
    for (const h of ALL_HAIRS) {
      loader.load(
        `./models/${h}.glb`,
        (gltf) => {
          hairTemplates.set(h, gltf.scene);
          notify();
        },
        undefined,
        (err) => console.warn(`Failed to load ${h}.glb:`, err),
      );
    }
    for (const gm of ALL_GARMENTS) {
      loader.load(
        `./models/${gm}.glb`,
        (gltf) => {
          garmentTemplates.set(gm, gltf.scene);
          notify();
        },
        undefined,
        (err) => console.warn(`Failed to load ${gm}.glb:`, err),
      );
    }
    for (const w of ALL_WEAPON_GLBS) {
      loader.load(
        w.path,
        (gltf) => {
          weaponTemplates.set(w.id, gltf.scene);
          notify();
        },
        undefined,
        (err) => console.warn(`Failed to load ${w.path}:`, err),
      );
    }
  }
  return () => {
    if (onLoaded) listeners.delete(onLoaded);
  };
}

export function isHumanGlbReady(gender: Gender): boolean {
  return bodyTemplates.has(gender);
}

export function isHairGlbReady(hair: HairStyleId): boolean {
  return hairTemplates.has(hair);
}

export function isGarmentGlbReady(garment: GarmentGlbId): boolean {
  return garmentTemplates.has(garment);
}

export function isWeaponGlbReady(weapon: WeaponId): boolean {
  return weapon === 'fists' || weaponTemplates.has(weapon);
}

function cleanNodeName(name: string): string {
  // Three.js GLTFLoader sanitizes dots out of Blender node names
  // (e.g. "HAIR_Anchor.001" -> "HAIR_Anchor001", "HAIR_Flow_1.002" -> "HAIR_Flow_1002").
  return name.replace(/\.?\d{3,}$/, '');
}

interface RigEntry {
  node: THREE.Object3D;
  restRot: THREE.Euler;
  restQuat: THREE.Quaternion;
  restPos: THREE.Vector3;
}

export interface HumanAppearance {
  gender: Gender;
  hairStyle: HairStyleId;
  outfitId: string;
  isHero?: boolean;
  npcModelId?: string;
  topColor: string;
  bottomColor: string;
  garmentColor?: string;
  shoeColor: string;
  skinColor: string;
  hairColor: string;
  irisColor?: string;
  hatColor?: string;
}

export interface HumanMesh {
  root: THREE.Group;
  bodyRoot: THREE.Group;
  isGlb: boolean;
  isSkinnedV4?: boolean;
  isNpcV4?: boolean;
  v4ArmRestDrop?: number;
  v4ArmRestDropL?: number;
  v4ArmRestDropR?: number;
  locoActions?: {
    idle?: THREE.AnimationAction;
    walk?: THREE.AnimationAction;
    run?: THREE.AnimationAction;
    current?: THREE.AnimationAction;
  };
  v4Key?: string;
  mixer?: THREE.AnimationMixer;
  appearanceKey: string;
  gender: Gender;
  activeHairId: HairStyleId | null;
  activeGarmentId: GarmentGlbId | null;
  activeWeaponId: WeaponId;
  rig: Record<string, RigEntry>;
  hairFlowNodes: RigEntry[];
  hairAnchor: THREE.Object3D | null;
  garmentAnchor: THREE.Object3D | null;
  weaponMount: THREE.Object3D | null;
  weaponInstance: THREE.Object3D | null;
  muzzleFlash: THREE.Mesh;
  shadow: THREE.Mesh;
  // Spring state for dynamic hair flow & subtle biomechanical secondary motion (m·ẍ + c·ẋ + k·x = F)
  hairPitch: number;
  hairPitchVel: number;
  hairRoll: number;
  hairRollVel: number;
  bustY: number;
  bustYVel: number;
  bustX: number;
  bustXVel: number;
  gluteY: number;
  gluteYVel: number;
  gluteSway: number;
  gluteSwayVel: number;
  lastYaw: number;
  lastSpeed: number;
  lastVy: number;
  // Material handles for instant live wardrobe tinting
  mats: {
    skin: THREE.MeshStandardMaterial;
    hair: THREE.MeshStandardMaterial;
    top: THREE.MeshStandardMaterial;
    bottom: THREE.MeshStandardMaterial;
    shoe: THREE.MeshStandardMaterial;
    garment: THREE.MeshStandardMaterial;
    iris: THREE.MeshStandardMaterial;
    lips: THREE.MeshStandardMaterial;
    brow: THREE.MeshStandardMaterial;
  };
}

function buildAppearanceKey(a: HumanAppearance): string {
  return `${a.npcModelId ?? ''}|${a.isHero ? 'H' : 'P'}|${a.gender}|${a.outfitId}|${a.hairStyle}|${a.topColor}|${a.bottomColor}|${a.garmentColor ?? ''}|${a.skinColor}|${a.hairColor}|${a.shoeColor}|${a.hatColor ?? ''}`;
}

function shouldUseV4Hero(a: HumanAppearance): boolean {
  return Boolean(a.isHero && (a.outfitId === 'm_hero_v4' || a.outfitId === 'f_hero_v4'));
}

// Reusable scratch math objects for world-space bone rotations (zero per-frame allocations!)
const _wqParent = new THREE.Quaternion();
const _wqCur = new THREE.Quaternion();
const _wqRootInv = new THREE.Quaternion();
const _qParentInRoot = new THREE.Quaternion();
const _qCurInRoot = new THREE.Quaternion();
const _qDelta = new THREE.Quaternion();
const _axX = new THREE.Vector3(1, 0, 0);
const _axZ = new THREE.Vector3(0, 0, 1);
const _vBoneA = new THREE.Vector3();
const _vBoneB = new THREE.Vector3();

function rotateBoneInRootAxis(bodyRoot: THREE.Object3D, entry: RigEntry | undefined, axis: THREE.Vector3, angle: number): void {
  if (!entry || !entry.node.parent || Math.abs(angle) < 1e-4) return;
  bodyRoot.getWorldQuaternion(_wqRootInv).invert();
  entry.node.parent.getWorldQuaternion(_wqParent);
  _qParentInRoot.copy(_wqRootInv).multiply(_wqParent);
  entry.node.getWorldQuaternion(_wqCur);
  _qCurInRoot.copy(_wqRootInv).multiply(_wqCur);
  _qDelta.setFromAxisAngle(axis, angle);
  entry.node.quaternion.copy(_qParentInRoot.invert()).multiply(_qDelta).multiply(_qCurInRoot);
  entry.node.updateMatrixWorld(true);
}

function resetRig(rig: Record<string, RigEntry>): void {
  for (const key in rig) {
    const e = rig[key];
    e.node.quaternion.copy(e.restQuat);
    e.node.position.copy(e.restPos);
  }
}

function mapCanonicalBoneName(raw: string): string | null {
  const cn = cleanNodeName(raw);
  if (cn.startsWith('RIG_')) return cn;
  let ln = cn.toLowerCase();
  ln = ln.replace(/^cc_base_/, '');
  // Reject helper/twist/muscle/dexterity bones that must never claim a canonical slot.
  // (Rigify "*_stretch" limb bones are KEPT: in npc_realistic_man they ARE the deform bones.)
  if (/(twist|muscle|offset|sharebone|ctrl|pole|finger|thumb|index|pinky|toe|ball|eye|brow|cheek|jaw|glute|breast|buttock)/.test(ln)) return null;
  if (ln.includes('ring') && ln.includes('hand')) return null;

  const toks = ln.split(/[^a-z0-9]+/).filter(Boolean);
  const flat = toks.join('');
  const isL = toks.includes('l') || toks.includes('left') || ln.includes('left');
  const isR = toks.includes('r') || toks.includes('right') || ln.includes('right');
  const S = (part: string) => (isL && !isR ? `${part}_L` : isR && !isL ? `${part}_R` : null);

  // Torso (side-agnostic)
  if (flat.includes('pelvis') || toks.includes('hips') || flat === 'hips' || flat.endsWith('hip') || toks[0] === 'root') return 'RIG_Hips';
  if (/spine_?0?[2-5]|upperchest|chest/.test(ln)) return 'RIG_Chest';
  if (/spine/.test(ln) || toks.includes('waist')) return 'RIG_Spine';
  if (flat.includes('neck')) return 'RIG_Neck';
  if (toks.includes('head') || flat.endsWith('head')) return 'RIG_Head';

  // Arms (forearm before upperarm: "forearm" contains "arm")
  if (flat.includes('forearm') || flat.includes('lowerarm') || flat.includes('radius') || flat.includes('ulna')) return S('RIG_Forearm');
  if (flat.includes('upperarm') || flat.includes('humerus') || (toks.includes('arm') && toks.includes('stretch')) || (flat.endsWith('arm') && !flat.includes('forearm'))) return S('RIG_UpperArm');
  if (flat.includes('wrist') || ((toks.includes('hand') || flat.endsWith('hand')) && !flat.includes('finger'))) return S('RIG_Hand');

  // Legs (thigh before shin: "upperleg" contains "leg")
  if (flat.includes('upleg') || flat.includes('upperleg') || flat.includes('femur') || flat.includes('thigh')) return S('RIG_Thigh');
  if (flat.includes('foot') || flat.includes('ankle')) return S('RIG_Foot');
  if (
    flat.includes('tibia') || flat.includes('shin') || flat.includes('calf') || flat.includes('lowerleg') ||
    (toks.includes('leg') && toks.includes('stretch')) ||
    (flat.endsWith('leg') && !flat.includes('upleg') && !flat.includes('upperleg'))
  ) return S('RIG_Shin');
  return null;
}

export function createHumanMesh(app: HumanAppearance): HumanMesh {
  const root = new THREE.Group();
  const bodyRoot = new THREE.Group();
  root.add(bodyRoot);

  const outfit = getOutfitDef(app.outfitId);
  const resolvedHair: HairStyleId = outfit.hairOverride ?? app.hairStyle;
  const resolvedGarment: GarmentGlbId | undefined = outfit.garmentGlb;
  const garmentColor = app.garmentColor ?? outfit.garmentColor ?? app.topColor;
  const bottomTint = outfit.seamlessBottom ? garmentColor : app.bottomColor;

  const mats = {
    skin: new THREE.MeshStandardMaterial({ color: app.skinColor, roughness: 0.62, metalness: 0.02 }),
    hair: new THREE.MeshStandardMaterial({ color: app.hairColor, roughness: 0.72, metalness: 0.08 }),
    top: new THREE.MeshStandardMaterial({
      color: app.topColor,
      roughness: outfit.roughness ?? 0.76,
      metalness: outfit.metalness ?? 0.04,
    }),
    bottom: new THREE.MeshStandardMaterial({
      color: bottomTint,
      roughness: outfit.roughness ?? 0.8,
      metalness: outfit.metalness ?? 0.04,
    }),
    shoe: new THREE.MeshStandardMaterial({ color: app.shoeColor, roughness: 0.48, metalness: 0.14 }),
    garment: new THREE.MeshStandardMaterial({
      color: garmentColor,
      roughness: outfit.roughness ?? 0.62,
      metalness: outfit.metalness ?? 0.08,
      side: THREE.DoubleSide,
    }),
    iris: new THREE.MeshStandardMaterial({ color: app.irisColor ?? '#4a3525', roughness: 0.18, metalness: 0.05 }),
    lips: new THREE.MeshStandardMaterial({ color: '#b86c68', roughness: 0.45 }),
    brow: new THREE.MeshStandardMaterial({ color: app.hairColor, roughness: 0.85 }),
  };

  const muzzleFlash = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#ffe57f' }),
  );
  muzzleFlash.visible = false;

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 16),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  const rig: Record<string, RigEntry> = {};
  // Measure a rig's bind-pose arm angle so procedural posing can rotate T-pose/A-pose arms
  // down to hang vertically (minus a small natural flare). Hardcoding ~1.15 rad left
  // T-pose rigs with arms raised ~25deg (zombie walk).
  const measureArmDrop = (upperKey: string, foreKey: string): number => {
    const u = rig[upperKey];
    const f = rig[foreKey];
    if (!u || !f) return 0;
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    u.node.getWorldPosition(a);
    f.node.getWorldPosition(b);
    b.sub(a);
    const len = b.length();
    if (len < 1e-5) return 0;
    const ang = Math.acos(THREE.MathUtils.clamp(-(b.y / len), -1, 1));
    return Math.max(0, ang - 0.1);
  };
  let hairAnchor: THREE.Object3D | null = null;
  let garmentAnchor: THREE.Object3D | null = null;
  let weaponMount: THREE.Object3D | null = null;
  const hairFlowNodes: RigEntry[] = [];

  // ---- V4 PATH A: Main Hero from human+model.rar (SkeletonUtils-cloned 17-bone skinned rig!) ----
  if (shouldUseV4Hero(app)) {
    const hPack = v4HeroTemplates.get(app.gender);
    if (hPack) {
      const cloned = SkeletonUtils.clone(hPack.scene) as THREE.Group;
      let handBoneR: THREE.Object3D | null = null;
      cloned.traverse((obj) => {
        const cn = cleanNodeName(obj.name);
        if (cn.startsWith('RIG_')) {
          rig[cn] = {
            node: obj,
            restRot: obj.rotation.clone(),
            restQuat: obj.quaternion.clone(),
            restPos: obj.position.clone(),
          };
          if (cn === 'RIG_Hand_R') handBoneR = obj;
        }
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.castShadow = true;
          m.receiveShadow = true;
          m.frustumCulled = false;
        }
      });
      cloned.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(cloned);
      const rawH = Math.max(0.1, box.max.y - box.min.y);
      const targetH = app.gender === 'female' ? 1.69 : 1.82;
      const sc = targetH / rawH;
      cloned.scale.setScalar(sc);
      cloned.updateMatrixWorld(true);
      const box2 = new THREE.Box3().setFromObject(cloned);
      if (Number.isFinite(box2.min.y)) cloned.position.y -= box2.min.y;
      bodyRoot.add(cloned);

      if (handBoneR) {
        const wm = new THREE.Group();
        wm.position.set(0, 0.06, 0);
        (handBoneR as THREE.Object3D).add(wm);
        wm.add(muzzleFlash);
        weaponMount = wm;
      } else {
        bodyRoot.add(muzzleFlash);
      }

      const heroDropL = measureArmDrop('RIG_UpperArm_L', 'RIG_Forearm_L');
      const heroDropR = measureArmDrop('RIG_UpperArm_R', 'RIG_Forearm_R');
      // Authored locomotion clips (Blender): when present they own idle/walk/run;
      // procedural posing remains fallback (e.g. female hero pre-clips) + combat overlays.
      let heroMixer: THREE.AnimationMixer | undefined;
      let heroLoco: HumanMesh['locoActions'];
      const idleClip = hPack.clips.find((c) => /idle/i.test(c.name));
      const walkClip = hPack.clips.find((c) => /walk/i.test(c.name));
      const runClip = hPack.clips.find((c) => /run|sprint/i.test(c.name));
      if (idleClip && walkClip) {
        heroMixer = new THREE.AnimationMixer(cloned);
        const idleA = heroMixer.clipAction(idleClip);
        const walkA = heroMixer.clipAction(walkClip);
        const runA = runClip ? heroMixer.clipAction(runClip) : undefined;
        for (const a of [idleA, walkA, runA]) {
          if (a) {
            a.setLoop(THREE.LoopRepeat, Infinity);
            a.enabled = false;
          }
        }
        idleA.enabled = true;
        idleA.play();
        heroLoco = { idle: idleA, walk: walkA, run: runA, current: idleA };
      }
      return {
        root,
        bodyRoot,
        isGlb: true,
        isSkinnedV4: true,
        isNpcV4: false,
        v4ArmRestDrop: (heroDropL + heroDropR) / 2,
        v4ArmRestDropL: heroDropL,
        v4ArmRestDropR: heroDropR,
        mixer: heroMixer,
        locoActions: heroLoco,
        v4Key: `hero_${app.gender}`,
        appearanceKey: buildAppearanceKey(app),
        gender: app.gender,
        activeHairId: app.hairStyle,
        activeGarmentId: null,
        activeWeaponId: 'fists',
        rig,
        hairFlowNodes,
        hairAnchor: null,
        garmentAnchor: null,
        weaponMount,
        weaponInstance: null,
        muzzleFlash,
        shadow,
        hairPitch: 0, hairPitchVel: 0, hairRoll: 0, hairRollVel: 0,
        bustY: 0, bustYVel: 0, bustX: 0, bustXVel: 0,
        gluteY: 0, gluteYVel: 0, gluteSway: 0, gluteSwayVel: 0,
        lastYaw: 0, lastSpeed: 0, lastVy: 0,
        mats,
      };
    }
  }

  // ---- V4 PATH B: GTA GLB Rigged NPC Archetype (Saturno, Yago, Realistic Man, Rani, Ben, M011) ----
  if (app.npcModelId) {
    const nPack = v4NpcTemplates.get(app.npcModelId);
    if (nPack) {
      const cloned = SkeletonUtils.clone(nPack.scene) as THREE.Group;
      cloned.traverse((obj) => {
        const mapped = mapCanonicalBoneName(obj.name);
        if (mapped && !rig[mapped]) {
          rig[mapped] = {
            node: obj,
            restRot: obj.rotation.clone(),
            restQuat: obj.quaternion.clone(),
            restPos: obj.position.clone(),
          };
        }
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.castShadow = true;
          m.receiveShadow = true;
          m.frustumCulled = false;
        }
      });
      cloned.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(cloned);
      const rawH = Math.max(0.01, box.max.y - box.min.y);
      const targetH = app.npcModelId === 'npc_rani' ? 1.68 : 1.80;
      const sc = targetH / rawH;
      cloned.scale.setScalar(sc);
      cloned.updateMatrixWorld(true);
      const box2 = new THREE.Box3().setFromObject(cloned);
      if (Number.isFinite(box2.min.y)) cloned.position.y -= box2.min.y;
      bodyRoot.add(cloned);
      bodyRoot.add(muzzleFlash);

      let mixer: THREE.AnimationMixer | undefined;
      const idleClip = nPack.clips.find((c) => /idle/i.test(c.name)) ?? nPack.clips[0];
      if (idleClip) {
        mixer = new THREE.AnimationMixer(cloned);
        mixer.clipAction(idleClip).play();
      }

      const npcDropL = measureArmDrop('RIG_UpperArm_L', 'RIG_Forearm_L');
      const npcDropR = measureArmDrop('RIG_UpperArm_R', 'RIG_Forearm_R');
      return {
        root,
        bodyRoot,
        isGlb: true,
        isSkinnedV4: true,
        isNpcV4: true,
        v4ArmRestDrop: !idleClip ? (npcDropL + npcDropR) / 2 : 0.0,
        v4ArmRestDropL: npcDropL,
        v4ArmRestDropR: npcDropR,
        v4Key: app.npcModelId,
        mixer,
        appearanceKey: buildAppearanceKey(app),
        gender: app.gender,
        activeHairId: app.hairStyle,
        activeGarmentId: null,
        activeWeaponId: 'fists',
        rig,
        hairFlowNodes,
        hairAnchor: null,
        garmentAnchor: null,
        weaponMount: null,
        weaponInstance: null,
        muzzleFlash,
        shadow,
        hairPitch: 0, hairPitchVel: 0, hairRoll: 0, hairRollVel: 0,
        bustY: 0, bustYVel: 0, bustX: 0, bustXVel: 0,
        gluteY: 0, gluteYVel: 0, gluteSway: 0, gluteSwayVel: 0,
        lastYaw: 0, lastSpeed: 0, lastVy: 0,
        mats,
      };
    }
  }

  const tpl = bodyTemplates.get(app.gender);

  if (tpl) {
    const cloned = tpl.clone(true);
    cloned.traverse((obj) => {
      const cn = cleanNodeName(obj.name);
      if (
        cn.startsWith('RIG_') ||
        cn.startsWith('EYE_') ||
        cn.startsWith('LID_') ||
        cn === 'JAW_Mouth'
      ) {
        rig[cn] = { node: obj, restRot: obj.rotation.clone(), restQuat: obj.quaternion.clone(), restPos: obj.position.clone() };
      }
      if (cn === 'HAIR_Anchor') hairAnchor = obj;
      if (cn === 'RIG_Hips') garmentAnchor = obj;
      if (cn === 'WEAPON_Mount') weaponMount = obj;

      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        const mat = Array.isArray(m.material) ? m.material[0] : m.material;
        const mn = mat?.name ?? '';
        // Micro parts (eyes/lids/brows/lips/stubble) cast no visible shadow -- skip them in the shadow pass.
        const isMicroPart =
          cn.startsWith('EYE_') || cn.startsWith('LID_') || mn.startsWith('MAT_Brow') || mn.startsWith('MAT_Lips') || mn.startsWith('MAT_Stubble') || mn.startsWith('MAT_Iris') || mn.startsWith('MAT_Sclera');
        m.castShadow = !isMicroPart;
        m.receiveShadow = true;
        const oid = app.outfitId;
        const isBareMidriff =
          oid === 'f_bikini' ||
          oid === 'f_tankini' ||
          oid === 'f_bra' ||
          oid === 'f_panties' ||
          oid === 'f_crop_top' ||
          oid === 'f_camisole_int' ||
          oid === 'm_beach_costume' ||
          oid === 'm_underwear';
        const isBareChest = oid === 'm_beach_costume' || oid === 'm_underwear';
        const isBareLegs =
          oid === 'f_bikini' ||
          oid === 'f_swimsuit' ||
          oid === 'f_tankini' ||
          oid === 'f_bra' ||
          oid === 'f_panties' ||
          oid === 'f_shorts' ||
          oid === 'f_bermuda_shorts' ||
          oid === 'f_mini_skirt' ||
          oid === 'f_mini_dress' ||
          oid === 'f_romper' ||
          oid === 'f_playsuit' ||
          oid === 'f_camisole_int' ||
          oid === 'm_underwear';
        const isBareCalves = isBareLegs || oid === 'm_beach_costume';
        const isSleevelessArm =
          (outfit.sleeveMode === 'sleeveless' || isBareChest) &&
          (cn === 'SM_UpperArm_L' || cn === 'SM_UpperArm_R' || cn === 'SM_Deltoid_L' || cn === 'SM_Deltoid_R');

        if (
          isSleevelessArm ||
          (isBareChest && cn === 'SM_Chest') ||
          (isBareMidriff && cn === 'SM_Waist') ||
          (isBareLegs && cn === 'SM_Thigh_L') ||
          (isBareLegs && cn === 'SM_Thigh_R') ||
          (isBareCalves && (cn === 'SM_Knee_L' || cn === 'SM_Knee_R' || cn === 'SM_Shin_L' || cn === 'SM_Shin_R'))
        ) {
          m.material = mats.skin;
        } else if (mn.startsWith('MAT_Skin')) {
          m.material = mats.skin;
        } else if (mn.startsWith('MAT_Hair')) {
          m.material = mats.hair;
        } else if (mn.startsWith('MAT_Top')) {
          m.material = mats.top;
        } else if (mn.startsWith('MAT_Bottom')) {
          m.material = mats.bottom;
        } else if (mn.startsWith('MAT_Shoe')) {
          m.material = mats.shoe;
        } else if (mn.startsWith('MAT_Iris')) {
          m.material = mats.iris;
        } else if (mn.startsWith('MAT_LipsMale')) {
          m.material = new THREE.MeshStandardMaterial({ color: app.skinColor, roughness: 0.62 }).clone();
          (m.material as THREE.MeshStandardMaterial).color.multiplyScalar(0.84);
        } else if (mn.startsWith('MAT_Stubble')) {
          const stMat = new THREE.MeshStandardMaterial({ color: app.skinColor, roughness: 0.88 });
          stMat.color.lerp(new THREE.Color(app.hairColor), 0.36);
          m.material = stMat;
        } else if (mn.startsWith('MAT_Lips')) {
          m.material = mats.lips;
        } else if (mn.startsWith('MAT_Brow')) {
          m.material = mats.brow;
        }
      }
    });

    // Ground the character EXACTLY so shoes kiss Y=0.000
    cloned.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(cloned);
    if (Number.isFinite(box.min.y)) {
      cloned.position.y -= box.min.y;
    }
    bodyRoot.add(cloned);

    // Mount modular hair GLB onto HAIR_Anchor
    let activeHairId: HairStyleId | null = null;
    const hTpl = hairTemplates.get(resolvedHair);
    if (hairAnchor && hTpl) {
      const hClone = hTpl.clone(true);
      hClone.traverse((o) => {
        const cn = cleanNodeName(o.name);
        if (cn.startsWith('HAIR_Flow_')) {
          hairFlowNodes.push({ node: o, restRot: o.rotation.clone(), restQuat: o.quaternion.clone(), restPos: o.position.clone() });
        }
        if ((o as THREE.Mesh).isMesh) {
          const hm = o as THREE.Mesh;
          hm.castShadow = true;
          hm.material = resolvedHair === 'hair_hijab' ? mats.garment : mats.hair;
        }
      });
      (hairAnchor as THREE.Object3D).add(hClone);
      activeHairId = resolvedHair;
    }

    // Optional police visor cap on cops!
    if (app.hatColor && hairAnchor) {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.115, 0.125, 0.08, 14),
        new THREE.MeshStandardMaterial({ color: app.hatColor, roughness: 0.55 }),
      );
      cap.position.set(0, 0.075, 0.0);
      const brim = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.015, 0.11),
        new THREE.MeshStandardMaterial({ color: '#111419', roughness: 0.35 }),
      );
      brim.position.set(0, 0.04, 0.095);
      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(0.032, 0.036, 0.01),
        new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.85, roughness: 0.25 }),
      );
      badge.position.set(0, 0.085, 0.118);
      (hairAnchor as THREE.Object3D).add(cap, brim, badge);
    }

    // Mount modular garment silhouette GLB (skirt, maxi dress, trench coat, cape, sari drape)
    let activeGarmentId: GarmentGlbId | null = null;
    if (resolvedGarment && garmentAnchor) {
      const gTpl = garmentTemplates.get(resolvedGarment);
      if (gTpl) {
        const gClone = gTpl.clone(true);
        if (outfit.garmentScale) {
          gClone.scale.set(outfit.garmentScale[0], outfit.garmentScale[1], outfit.garmentScale[2]);
        }
        gClone.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) {
            const gm = o as THREE.Mesh;
            gm.castShadow = true;
            gm.receiveShadow = true;
            const orig = Array.isArray(gm.material) ? gm.material[0] : gm.material;
            const mn = orig?.name ?? '';
            // Preserve crisp white shirt & dark tie accents inside tailored male suit blazer!
            if (mn.startsWith('MAT_SuitShirt') || mn.startsWith('MAT_SuitTie')) {
              return;
            }
            gm.material = mats.garment;
          }
        });
        (garmentAnchor as THREE.Object3D).add(gClone);
        activeGarmentId = resolvedGarment;
      }
    }

    if (weaponMount) {
      (weaponMount as THREE.Object3D).add(muzzleFlash);
    } else {
      bodyRoot.add(muzzleFlash);
    }

    return {
      root,
      bodyRoot,
      isGlb: true,
      appearanceKey: buildAppearanceKey(app),
      gender: app.gender,
      activeHairId,
      activeGarmentId,
      activeWeaponId: 'fists',
      rig,
      hairFlowNodes,
      hairAnchor,
      garmentAnchor,
      weaponMount,
      weaponInstance: null,
      muzzleFlash,
      shadow,
      hairPitch: 0,
      hairPitchVel: 0,
      hairRoll: 0,
      hairRollVel: 0,
      bustY: 0,
      bustYVel: 0,
      bustX: 0,
      bustXVel: 0,
      gluteY: 0,
      gluteYVel: 0,
      gluteSway: 0,
      gluteSwayVel: 0,
      lastYaw: 0,
      lastSpeed: 0,
      lastVy: 0,
      mats,
    };
  }

  // Smooth rounded human silhouette placeholder while GLB finishes downloading (~10 ms)
  const ph = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 1.15, 6, 12), mats.top);
  ph.position.y = 0.85;
  ph.castShadow = true;
  bodyRoot.add(ph);
  const phHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), mats.skin);
  phHead.position.y = 1.56;
  bodyRoot.add(phHead);
  bodyRoot.add(muzzleFlash);

  return {
    root,
    bodyRoot,
    isGlb: false,
    appearanceKey: buildAppearanceKey(app),
    gender: app.gender,
    activeHairId: null,
    activeGarmentId: null,
    activeWeaponId: 'fists',
    rig,
    hairFlowNodes,
    hairAnchor: null,
    garmentAnchor: null,
    weaponMount: null,
    weaponInstance: null,
    muzzleFlash,
    shadow,
    hairPitch: 0,
    hairPitchVel: 0,
    hairRoll: 0,
    hairRollVel: 0,
    bustY: 0,
    bustYVel: 0,
    bustX: 0,
    bustXVel: 0,
    gluteY: 0,
    gluteYVel: 0,
    gluteSway: 0,
    gluteSwayVel: 0,
    lastYaw: 0,
    lastSpeed: 0,
    lastVy: 0,
    mats,
  };
}

/** Check if an existing HumanMesh needs rebuilding because GLB assets just finished loading or outfit changed */
export function needsHumanRebuild(mesh: HumanMesh, app: HumanAppearance): boolean {
  if (app.npcModelId && !mesh.isNpcV4 && v4NpcTemplates.has(app.npcModelId)) return true;
  if (shouldUseV4Hero(app) && mesh.v4Key !== `hero_${app.gender}` && v4HeroTemplates.has(app.gender)) return true;
  const outfit = getOutfitDef(app.outfitId);
  const desiredHair: HairStyleId = outfit.hairOverride ?? app.hairStyle;
  if (!mesh.isGlb && isHumanGlbReady(app.gender)) return true;
  if (mesh.isGlb && !mesh.isSkinnedV4 && mesh.activeHairId !== desiredHair && isHairGlbReady(desiredHair)) return true;
  if (mesh.isGlb && !mesh.isSkinnedV4 && outfit.garmentGlb && mesh.activeGarmentId !== outfit.garmentGlb && isGarmentGlbReady(outfit.garmentGlb)) {
    return true;
  }
  return mesh.appearanceKey !== buildAppearanceKey(app);
}

function attachWeaponToMesh(mesh: HumanMesh, weapon: WeaponId): void {
  if (mesh.activeWeaponId === weapon && (weapon === 'fists' || mesh.weaponInstance)) return;
  if (mesh.weaponInstance && mesh.weaponInstance.parent) {
    mesh.weaponInstance.parent.remove(mesh.weaponInstance);
    mesh.weaponInstance = null;
  }
  mesh.activeWeaponId = weapon;
  if (weapon === 'fists' || !mesh.weaponMount) return;
  const tpl = weaponTemplates.get(weapon);
  if (!tpl) {
    // Retry next frame once GLB finishes loading
    mesh.activeWeaponId = 'fists';
    return;
  }
  const cloned = tpl.clone(true);
  cloned.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = true;
    }
  });
  mesh.weaponMount.add(cloned);
  mesh.weaponInstance = cloned;
  const spec = WEAPON_SPECS[weapon];
  mesh.muzzleFlash.position.set(0, 0.04, Math.max(0.22, spec.muzzleOffset * 0.55));
}

export interface HumanAnimParams {
  pose: PedState['pose'] | PlayerState['pose'];
  walkPhase: number;
  weapon: WeaponId;
  muzzleFlash: boolean;
  shadowsEnabled: boolean;
  timeNow: number;
  dt: number;
  yaw: number;
  vx: number;
  vy: number;
  vz: number;
  blinkPhase: number;
  talking: boolean;
  actionTimer: number;
  comboStep?: number;
}

function setNodeRot(rig: Record<string, RigEntry>, key: string, rx = 0, ry = 0, rz = 0): void {
  const e = rig[key];
  if (!e) return;
  e.node.rotation.set(e.restRot.x + rx, e.restRot.y + ry, e.restRot.z + rz);
}

function setNodePosOffset(rig: Record<string, RigEntry>, key: string, ox = 0, oy = 0, oz = 0): void {
  const e = rig[key];
  if (!e) return;
  e.node.position.set(e.restPos.x + ox, e.restPos.y + oy, e.restPos.z + oz);
}

export function poseHumanMesh(mesh: HumanMesh, p: HumanAnimParams): void {
  mesh.shadow.visible = !p.shadowsEnabled;
  const speed = Math.hypot(p.vx, p.vz);
  const dt = Math.max(0.001, Math.min(0.05, p.dt));

  if (!mesh.isGlb) {
    mesh.bodyRoot.position.y = p.pose === 'walk' || p.pose === 'run' ? Math.abs(Math.sin(p.walkPhase)) * 0.05 : 0;
    mesh.muzzleFlash.visible = p.muzzleFlash;
    return;
  }

  // ---- V4 SKINNED RIGS (human+model.rar Heroes & GTA Rigged NPCs) ----
  if (mesh.isSkinnedV4) {
    attachWeaponToMesh(mesh, p.weapon);
    mesh.muzzleFlash.visible = p.muzzleFlash && WEAPON_SPECS[p.weapon].isGun;
    mesh.bodyRoot.rotation.set(0, 0, 0);
    mesh.bodyRoot.position.set(0, 0, 0);

    // Authored locomotion clips own idle/walk/run (crossfade on pose change);
    // combat poses below overlay procedurally on top of the base clip.
    if (mesh.locoActions) {
      const la = mesh.locoActions;
      // Combat/action poses keep translating (aim/block/dodge at speed): base clip follows
      // actual speed so limbs don't freeze into Idle while gliding. Knocked/dodge root
      // motion overrides the body anyway, so they stay on Idle.
      const movingBase = speed > 6.5 ? (la.run ?? la.walk ?? la.idle) : speed > 0.5 ? (la.walk ?? la.idle) : la.idle;
      const target =
        p.pose === 'walk'
          ? (la.walk ?? la.idle)
          : p.pose === 'run' || p.pose === 'flee'
            ? (la.run ?? la.walk ?? la.idle)
            : p.pose === 'knocked' || p.pose === 'tumble' || p.pose === 'dodge'
              ? la.idle
              : movingBase;
      if (target && la.current !== target) {
        if (la.current) la.current.fadeOut(0.15);
        target.reset().fadeIn(0.15).play();
        la.current = target;
      }
    }

    if (mesh.mixer) {
      mesh.mixer.update(dt);
    } else {
      resetRig(mesh.rig);
    }
    mesh.bodyRoot.updateMatrixWorld(true);

    const r = mesh.rig;
    const armDrop = mesh.v4ArmRestDrop ?? 0.65;
    // Only apply world-space rest drop on non-mixer procedural rigs (heroes & static-pose NPCs!)
    // Use dynamic child-bone direction so arms ALWAYS drop straight DOWN (-Y) regardless of bone sign!
    const dropArmToSide = (entry: RigEntry | undefined, defaultSign: number, angle: number) => {
      if (!entry || angle < 1e-4) return;
      const child = entry.node.children[0];
      let dirSign = defaultSign;
      if (child) {
        const bp = _vBoneA;
        const cp = _vBoneB;
        mesh.bodyRoot.getWorldQuaternion(_wqRootInv).invert();
        entry.node.getWorldPosition(bp);
        child.getWorldPosition(cp);
        cp.sub(bp).applyQuaternion(_wqRootInv);
        if (Math.abs(cp.x) > 0.02) dirSign = cp.x > 0 ? -1 : 1;
      }
      rotateBoneInRootAxis(mesh.bodyRoot, entry, _axZ, dirSign * angle);
    };
    if (!mesh.mixer) {
      dropArmToSide(r['RIG_UpperArm_L'], -1, mesh.v4ArmRestDropL ?? armDrop);
      dropArmToSide(r['RIG_UpperArm_R'], 1, mesh.v4ArmRestDropR ?? armDrop);
    }

    // Keep equipped weapon mounted upright pointing straight forward (+Z) relative to character body!
    if (mesh.weaponMount && mesh.weaponInstance && mesh.weaponMount.parent) {
      mesh.bodyRoot.getWorldQuaternion(_wqCur);
      mesh.weaponMount.parent.getWorldQuaternion(_wqParent);
      mesh.weaponMount.quaternion.copy(_wqParent.invert().multiply(_wqCur));
    }

    if ((p.pose === 'walk' || p.pose === 'run' || p.pose === 'flee') && !mesh.locoActions) {
      const isRun = p.pose === 'run' || p.pose === 'flee';
      const amp = isRun ? 0.72 : 0.42;
      const s = Math.sin(p.walkPhase) * amp;
      const kneeL = Math.max(0, -Math.sin(p.walkPhase + 0.5)) * (isRun ? 0.85 : 0.36);
      const kneeR = Math.max(0, Math.sin(p.walkPhase + 0.5)) * (isRun ? 0.85 : 0.36);
      // Forward stride bounce even on mixer-driven NPCs!
      mesh.bodyRoot.position.y = Math.abs(Math.cos(p.walkPhase)) * (isRun ? 0.055 : 0.025);
      mesh.bodyRoot.rotation.x = isRun ? 0.11 : 0.03;
      // Procedural stride swings apply on top of ANY mixer clip too: mixer NPCs only carry an
      // Idle/Default clip, so without this overlay their limbs froze in idle while gliding
      // forward (statue walk). Rotations are applied after mixer.update() in the same frame.
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Thigh_L'], _axX, s);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Thigh_R'], _axX, -s);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Shin_L'], _axX, kneeL);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Shin_R'], _axX, kneeR);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_L'], _axX, -s * 0.65);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_R'], _axX, s * 0.65);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Forearm_L'], _axX, isRun ? -0.75 : -0.25);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Forearm_R'], _axX, isRun ? -0.75 : -0.25);
      if (mesh.mixer) {
        // Extra stride sway blended over the Idle clip
        mesh.bodyRoot.rotation.z = Math.sin(p.walkPhase) * 0.04;
      }
    } else if (p.pose === 'knocked' || p.pose === 'tumble') {
      mesh.bodyRoot.rotation.x = Math.PI * 0.48;
      mesh.bodyRoot.position.y = 0.22;
    } else if (p.pose === 'jump') {
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Thigh_L'], _axX, -0.45);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Shin_L'], _axX, 0.72);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Thigh_R'], _axX, 0.22);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Shin_R'], _axX, 0.42);
    } else if (p.pose === 'pistol' || p.pose === 'gun_car' || p.pose === 'shoot') {
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_R'], _axX, -1.35);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_L'], _axX, -1.18);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Forearm_L'], _axX, -0.35);
    } else if (p.pose === 'punch' || p.pose === 'punch_jab' || p.pose === 'punch_cross' || p.pose === 'punch_upper' || p.pose === 'slash') {
      const snap = Math.min(1, p.actionTimer * 6);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_R'], _axX, -1.42 * snap);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_L'], _axX, -0.82);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Forearm_L'], _axX, -0.95);
    } else if (p.pose === 'kick_roundhouse') {
      const snap = Math.min(1, p.actionTimer * 5);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Thigh_R'], _axX, -1.4 * snap);
    } else if (p.pose === 'dodge') {
      const progress = 1 - Math.max(0, Math.min(1, p.actionTimer / 0.48));
      mesh.bodyRoot.position.y = Math.sin(progress * Math.PI) * 0.45 + 0.35;
      mesh.bodyRoot.rotation.x = progress * Math.PI * 2;
    } else if (p.pose === 'block') {
      // Tight high guard (mirrors the non-skinned block pose; was missing on skinned rigs)
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Chest'], _axX, -0.1);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_L'], _axX, -1.18);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_L'], _axZ, 0.24);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Forearm_L'], _axX, -1.45);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_R'], _axX, -1.24);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_R'], _axZ, -0.24);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Forearm_R'], _axX, -1.45);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Thigh_L'], _axX, -0.18);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Thigh_R'], _axX, -0.24);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Shin_L'], _axX, 0.18);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Shin_R'], _axX, 0.18);
    } else if (p.pose === 'hands_up') {
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_L'], _axX, -2.5);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_R'], _axX, -2.5);
    } else if (!mesh.mixer) {
      // Subtle alive breathing sway when standing idle
      const br = Math.sin(p.timeNow * 2.0 + p.blinkPhase);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_Chest'], _axX, br * 0.015);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_L'], _axZ, -br * 0.02);
      rotateBoneInRootAxis(mesh.bodyRoot, r['RIG_UpperArm_R'], _axZ, br * 0.02);
    }
    return;
  }

  attachWeaponToMesh(mesh, p.weapon);
  mesh.muzzleFlash.visible = p.muzzleFlash && WEAPON_SPECS[p.weapon].isGun;

  const r = mesh.rig;
  resetRig(r);
  mesh.bodyRoot.rotation.set(0, 0, 0);
  mesh.bodyRoot.position.set(0, 0, 0);

  // Garment-aware lateral arm flare so hands & forearms ALWAYS swing visibly OUTSIDE skirts, dresses, saris, abayas & coats!
  // Check right-hand Y-up axis: RIG_UpperArm_L sits at -X (viewer right) -> -rotation.z lifts arm OUTWARD to -X!
  // RIG_UpperArm_R sits at +X (viewer left) -> +rotation.z lifts arm OUTWARD to +X!
  const gId = mesh.activeGarmentId;
  const armFlare =
    gId === 'garment_dress_maxi' || gId === 'garment_sari_drape'
      ? 0.40
      : gId === 'garment_trench_coat' || gId === 'garment_skirt_pleated'
        ? 0.34
        : gId === 'garment_male_suit'
          ? 0.16
          : 0.14;
  // Note: confirm Blender -X (left in Blender) mapped to Three -X:
  // thumb +Z: (0, -1, 0) rotated by +θ around +Z -> (+sin θ, -cos θ, 0) -> swings toward +X!
  // Wait! In Three.js looking at +Z front: +X is on the RIGHT? No, UP×FWD = (0,1,0)×(0,0,1) = (+1,0,0) = LEFT!
  // So RIG_UpperArm_L is at +X (wait: check Blender printout: RIG_UpperArm_L loc = -0.184 -> Three X = -0.184!).
  // So RIG_UpperArm_L (at X = -0.184) needs NEGATIVE rotation.z (-armFlare) to swing outward toward -X!
  // And RIG_UpperArm_R (at X = +0.184) needs POSITIVE rotation.z (+armFlare) to swing outward toward +X!

  // Subtle breathing idle baseline with guaranteed outside-garment arm & hand clearance
  const breath = Math.sin(p.timeNow * 2.1 + p.blinkPhase);
  setNodePosOffset(r, 'RIG_Chest', 0, breath * 0.006, 0);
  setNodeRot(r, 'RIG_Chest', breath * 0.018, 0, 0);
  setNodeRot(r, 'RIG_UpperArm_L', -0.08, 0, -armFlare - breath * 0.015);
  setNodeRot(r, 'RIG_UpperArm_R', -0.08, 0, armFlare + breath * 0.015);
  setNodeRot(r, 'RIG_Forearm_L', -0.22, 0, 0);
  setNodeRot(r, 'RIG_Forearm_R', -0.22, 0, 0);

  // Keep weapon aligned forward cleanly when hand aims
  const isGun = WEAPON_SPECS[p.weapon].isGun;
  const isBlade = WEAPON_SPECS[p.weapon].isBlade;

  if (p.pose === 'walk' || p.pose === 'run' || p.pose === 'flee') {
    const isRun = p.pose === 'run' || p.pose === 'flee';
    const amp = isRun ? 0.88 : 0.46;
    const s = Math.sin(p.walkPhase) * amp;
    const c = Math.cos(p.walkPhase);
    const kneeL = Math.max(0, -Math.sin(p.walkPhase + 0.5)) * (isRun ? 0.95 : 0.42);
    const kneeR = Math.max(0, Math.sin(p.walkPhase + 0.5)) * (isRun ? 0.95 : 0.42);

    // Note: in Three.js glTF Y-up with +Z forward, -rotation.x swings hanging limb FORWARD!
    setNodeRot(r, 'RIG_Thigh_L', s, 0, 0);
    setNodeRot(r, 'RIG_Thigh_R', -s, 0, 0);
    setNodeRot(r, 'RIG_Shin_L', kneeL, 0, 0);
    setNodeRot(r, 'RIG_Shin_R', kneeR, 0, 0);
    setNodeRot(r, 'RIG_Foot_L', -kneeL * 0.35, 0, 0);
    setNodeRot(r, 'RIG_Foot_R', -kneeR * 0.35, 0, 0);

    // Opposite natural shoulder/hip counter-rotation + bobbing!
    setNodeRot(r, 'RIG_Hips', isRun ? 0.14 : 0.04, s * 0.14, c * 0.04);
    setNodeRot(r, 'RIG_Chest', isRun ? 0.1 : 0.03, -s * 0.18, -c * 0.03);
    setNodePosOffset(r, 'RIG_Hips', 0, Math.abs(c) * (isRun ? 0.065 : 0.03), 0);

    if (isGun) {
      // Tactical low-ready John Wick sprint / walk hold!
      setNodeRot(r, 'RIG_UpperArm_R', -0.95, -0.25, 0.22);
      setNodeRot(r, 'RIG_Forearm_R', -0.55, 0, 0);
      setNodeRot(r, 'RIG_UpperArm_L', -0.82, 0.45, -0.26);
      setNodeRot(r, 'RIG_Forearm_L', -0.78, 0, 0);
    } else {
      const swingFlare = armFlare + (isRun ? 0.08 : 0.04);
      setNodeRot(r, 'RIG_UpperArm_L', -s * 0.78 - 0.12, 0, -swingFlare);
      setNodeRot(r, 'RIG_UpperArm_R', s * 0.78 - 0.12, 0, swingFlare);
      setNodeRot(r, 'RIG_Forearm_L', isRun ? -0.95 : -0.32 - Math.max(0, -s) * 0.35, 0, 0);
      setNodeRot(r, 'RIG_Forearm_R', isRun ? -0.95 : -0.32 - Math.max(0, s) * 0.35, 0, 0);
    }
  } else if (p.pose === 'jump') {
    setNodeRot(r, 'RIG_Thigh_L', -0.55, 0, 0.08);
    setNodeRot(r, 'RIG_Shin_L', 0.85, 0, 0);
    setNodeRot(r, 'RIG_Thigh_R', 0.25, 0, -0.08);
    setNodeRot(r, 'RIG_Shin_R', 0.45, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -0.65, 0, 0.38);
    setNodeRot(r, 'RIG_UpperArm_R', -0.65, 0, -0.38);
    setNodeRot(r, 'RIG_Chest', 0.14, 0, 0);
  } else if (p.pose === 'punch' || p.pose === 'punch_jab') {
    // Street Fighter snappy left straight jab!
    const snap = Math.min(1, p.actionTimer * 6);
    setNodeRot(r, 'RIG_Hips', 0.06, -0.25 * snap, 0);
    setNodeRot(r, 'RIG_Chest', 0.08, -0.45 * snap, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -1.52 * snap, 0.1, 0.05);
    setNodeRot(r, 'RIG_Forearm_L', -0.1, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_R', -0.75, -0.3, -0.25);
    setNodeRot(r, 'RIG_Forearm_R', -1.35, 0, 0);
  } else if (p.pose === 'punch_cross') {
    // Street Fighter heavy right straight cross!
    const snap = Math.min(1, p.actionTimer * 5.5);
    setNodeRot(r, 'RIG_Hips', 0.08, 0.32 * snap, 0);
    setNodeRot(r, 'RIG_Chest', 0.12, 0.56 * snap, 0);
    setNodeRot(r, 'RIG_UpperArm_R', -1.58 * snap, -0.08, -0.05);
    setNodeRot(r, 'RIG_Forearm_R', -0.08, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -0.82, 0.25, 0.22);
    setNodeRot(r, 'RIG_Forearm_L', -1.42, 0, 0);
    setNodeRot(r, 'RIG_Thigh_R', 0.26, 0, 0);
    setNodeRot(r, 'RIG_Thigh_L', -0.28, 0, 0);
  } else if (p.pose === 'punch_upper') {
    // Street Fighter rising uppercut!
    const snap = Math.min(1, p.actionTimer * 5);
    setNodeRot(r, 'RIG_Hips', -0.08, 0.35 * snap, 0);
    setNodeRot(r, 'RIG_Chest', -0.14, 0.45 * snap, 0);
    setNodePosOffset(r, 'RIG_Hips', 0, 0.08 * snap, 0);
    setNodeRot(r, 'RIG_UpperArm_R', -2.1 * snap, -0.12, -0.1);
    setNodeRot(r, 'RIG_Forearm_R', -0.85, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -0.7, 0.25, 0.2);
    setNodeRot(r, 'RIG_Forearm_L', -1.3, 0, 0);
  } else if (p.pose === 'kick_roundhouse') {
    // Street Fighter pivoted Roundhouse Kick!
    const snap = Math.min(1, p.actionTimer * 4.8);
    setNodeRot(r, 'RIG_Hips', -0.18 * snap, -0.95 * snap, -0.45 * snap);
    setNodeRot(r, 'RIG_Chest', 0.1, 0.35 * snap, 0.3 * snap);
    setNodeRot(r, 'RIG_Thigh_R', -1.55 * snap, 0, -0.42 * snap);
    setNodeRot(r, 'RIG_Shin_R', 0.12, 0, 0);
    setNodeRot(r, 'RIG_Thigh_L', 0.18, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -0.85, 0.2, 0.35);
    setNodeRot(r, 'RIG_UpperArm_R', -0.55, -0.2, -0.48);
  } else if (p.pose === 'slash') {
    // Rapid blade slash (Karambit / Tanto / Machete)
    const swing = Math.sin(Math.min(1, p.actionTimer * 4.2) * Math.PI);
    const side = (p.comboStep ?? 0) % 2 === 0 ? 1 : -1;
    setNodeRot(r, 'RIG_Chest', 0.12, side * 0.65 * swing, 0);
    setNodeRot(r, 'RIG_UpperArm_R', -1.45, -side * 0.72 * swing, -0.35 * side);
    setNodeRot(r, 'RIG_Forearm_R', -0.35, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -0.78, 0.3, 0.28);
    setNodeRot(r, 'RIG_Forearm_L', -1.15, 0, 0);
    void isBlade;
  } else if (p.pose === 'block') {
    // Street Fighter tight high guard!
    setNodeRot(r, 'RIG_Hips', 0.08, -0.28, 0);
    setNodeRot(r, 'RIG_Chest', 0.14, 0.12, 0);
    setNodeRot(r, 'RIG_Head', -0.1, 0.16, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -1.18, 0.35, 0.24);
    setNodeRot(r, 'RIG_Forearm_L', -1.45, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_R', -1.24, -0.35, -0.24);
    setNodeRot(r, 'RIG_Forearm_R', -1.45, 0, 0);
    setNodeRot(r, 'RIG_Thigh_L', -0.18, 0, 0);
    setNodeRot(r, 'RIG_Thigh_R', 0.24, 0, 0);
  } else if (p.pose === 'dodge') {
    // John Wick 360° tactical combat dodge roll!
    const progress = 1 - Math.max(0, Math.min(1, p.actionTimer / 0.48));
    mesh.bodyRoot.position.y = Math.sin(progress * Math.PI) * 0.45 + 0.35;
    mesh.bodyRoot.rotation.x = progress * Math.PI * 2;
    setNodeRot(r, 'RIG_Thigh_L', -1.1, 0, 0);
    setNodeRot(r, 'RIG_Thigh_R', -1.1, 0, 0);
    setNodeRot(r, 'RIG_Shin_L', 1.5, 0, 0);
    setNodeRot(r, 'RIG_Shin_R', 1.5, 0, 0);
    setNodeRot(r, 'RIG_UpperArm_L', -0.9, 0.3, 0.2);
    setNodeRot(r, 'RIG_UpperArm_R', -0.9, -0.3, -0.2);
  } else if (p.pose === 'pistol' || p.pose === 'gun_car' || p.pose === 'shoot') {
    // John Wick Center Axis Relock (CAR) bladed high-retention shooting stance!
    const recoil = p.muzzleFlash ? 0.14 : 0;
    setNodeRot(r, 'RIG_Hips', 0.06, -0.32, 0);
    setNodeRot(r, 'RIG_Chest', 0.10, 0.28, 0);
    setNodeRot(r, 'RIG_Head', -0.05, 0.05, 0);
    setNodeRot(r, 'RIG_UpperArm_R', -1.42 - recoil, -0.14, -0.12);
    setNodeRot(r, 'RIG_Forearm_R', p.weapon === 'pistol' ? -0.38 : -0.18, 0, 0);
    // Support arm wrapped in tight isometric triangle toward grip/forend
    setNodeRot(r, 'RIG_UpperArm_L', -1.28 - recoil * 0.5, 0.56, 0.24);
    setNodeRot(r, 'RIG_Forearm_L', -0.58, 0, 0);
    setNodeRot(r, 'RIG_Thigh_L', -0.18, 0, 0);
    setNodeRot(r, 'RIG_Thigh_R', 0.20, 0, 0);
    setNodeRot(r, 'RIG_Shin_L', 0.18, 0, 0);
    setNodeRot(r, 'RIG_Shin_R', 0.18, 0, 0);
  } else if (p.pose === 'hands_up') {
    setNodeRot(r, 'RIG_UpperArm_L', -2.75, 0, 0.15);
    setNodeRot(r, 'RIG_UpperArm_R', -2.75, 0, -0.15);
    setNodeRot(r, 'RIG_Forearm_L', -0.25, 0, 0);
    setNodeRot(r, 'RIG_Forearm_R', -0.25, 0, 0);
  } else if (p.pose === 'knocked' || p.pose === 'tumble') {
    mesh.bodyRoot.rotation.x = Math.PI * 0.48;
    mesh.bodyRoot.position.y = 0.22;
    setNodeRot(r, 'RIG_UpperArm_L', -0.3, 0, 0.65);
    setNodeRot(r, 'RIG_UpperArm_R', -0.2, 0, -0.55);
  }

  // ---- EYE BLINKING & MICRO-SACCADE FLICKING ----
  const blinkCycle = (p.timeNow + p.blinkPhase) % 3.8;
  const blinkAmt = blinkCycle < 0.13 ? Math.sin((blinkCycle / 0.13) * Math.PI) : 0;
  setNodeRot(r, 'LID_L', blinkAmt * 0.55, 0, 0);
  setNodeRot(r, 'LID_R', blinkAmt * 0.55, 0, 0);
  const saccadeX = Math.sin(p.timeNow * 1.9 + p.blinkPhase * 3.1) > 0.72 ? 0.14 : Math.sin(p.timeNow * 1.3 + p.blinkPhase) < -0.78 ? -0.14 : 0;
  const saccadeY = Math.cos(p.timeNow * 2.4 + p.blinkPhase * 2.3) > 0.86 ? 0.08 : 0;
  setNodeRot(r, 'EYE_L', saccadeY, saccadeX, 0);
  setNodeRot(r, 'EYE_R', saccadeY, saccadeX, 0);

  // ---- MOUTH / JAW TALKING MOVEMENT ----
  if (p.talking) {
    const jawOpen = Math.max(0, Math.sin(p.timeNow * 16.5 + p.blinkPhase)) * 0.7 + 0.15;
    setNodeRot(r, 'JAW_Mouth', jawOpen * 0.32, 0, 0);
    setNodePosOffset(r, 'JAW_Mouth', 0, -jawOpen * 0.016, 0);
  }

  // ---- DYNAMIC FLOWING SPRING HAIR PHYSICS (Walk / Run / Jump / Turn!) ----
  let dYaw = p.yaw - mesh.lastYaw;
  while (dYaw > Math.PI) dYaw -= Math.PI * 2;
  while (dYaw < -Math.PI) dYaw += Math.PI * 2;
  const yawVel = Math.max(-8, Math.min(8, dYaw / dt));
  mesh.lastYaw = p.yaw;

  const targetPitch = Math.max(-0.35, Math.min(0.85, speed * 0.085 - p.vy * 0.045));
  const targetRoll = Math.max(-0.52, Math.min(0.52, -yawVel * 0.065));
  const stiffness = 36;
  const damping = 6.2;

  mesh.hairPitchVel += ((targetPitch - mesh.hairPitch) * stiffness - mesh.hairPitchVel * damping) * dt;
  mesh.hairRollVel += ((targetRoll - mesh.hairRoll) * stiffness - mesh.hairRollVel * damping) * dt;
  mesh.hairPitch += mesh.hairPitchVel * dt;
  mesh.hairRoll += mesh.hairRollVel * dt;
  mesh.lastSpeed = speed;

  // ---- SUBTLE SECOND-ORDER SPRING-DAMPER BIOMECHANICAL SECONDARY MOTION (Bust & Glutes) ----
  // Fixed clamped sub-step stability so frame spikes never explode spring displacement!
  const subDt = Math.min(0.033, dt);
  const vyAccel = (p.vy - mesh.lastVy) / Math.max(0.016, subDt);
  mesh.lastVy = p.vy;
  const isMoving = speed > 0.6;
  const isSprinting = speed > 6.2;
  const gaitBob = isMoving ? Math.sin(p.walkPhase * 2.0) : 0; // 2 footfalls per stride cycle!
  const gaitLat = isMoving ? Math.cos(p.walkPhase) : 0;
  const runAmp = isSprinting ? 1.0 : Math.min(0.65, speed / 5.5);

  // Target inertial deflection driven by gait bounce + jump/landing impulse + turning sway
  const bustTargetY = isMoving
    ? (-gaitBob * (isSprinting ? 0.018 : 0.008) * runAmp)
    : Math.max(-0.022, Math.min(0.022, -vyAccel * 0.0007));
  const bustTargetX = isMoving ? gaitLat * 0.006 * runAmp - yawVel * 0.002 : 0;

  // Slightly underdamped natural tissue spring (zeta ~ 0.68): k=120, c=15
  const bk = 120, bc = 15;
  mesh.bustYVel += ((bustTargetY - mesh.bustY) * bk - mesh.bustYVel * bc) * subDt;
  mesh.bustY = Math.max(-0.024, Math.min(0.024, mesh.bustY + mesh.bustYVel * subDt));
  mesh.bustXVel += ((bustTargetX - mesh.bustX) * bk - mesh.bustXVel * bc) * subDt;
  mesh.bustX = Math.max(-0.012, Math.min(0.012, mesh.bustX + mesh.bustXVel * subDt));

  // Gluteal spring with gait-phase stiffness modulation (stiffer on stance heel-strike, softer on swing!)
  const gluteTargetY = isMoving ? (-gaitBob * (isSprinting ? 0.014 : 0.007) * runAmp) : Math.max(-0.016, Math.min(0.016, -vyAccel * 0.0005));
  const gluteTargetSway = isMoving ? gaitLat * 0.008 * runAmp : 0;
  const gk = isMoving ? (Math.abs(gaitBob) > 0.7 ? 165 : 105) : 130;
  const gc = isMoving ? (Math.abs(gaitBob) > 0.7 ? 20 : 14) : 17;
  mesh.gluteYVel += ((gluteTargetY - mesh.gluteY) * gk - mesh.gluteYVel * gc) * subDt;
  mesh.gluteY = Math.max(-0.018, Math.min(0.018, mesh.gluteY + mesh.gluteYVel * subDt));
  mesh.gluteSwayVel += ((gluteTargetSway - mesh.gluteSway) * gk - mesh.gluteSwayVel * gc) * subDt;
  mesh.gluteSway = Math.max(-0.012, Math.min(0.012, mesh.gluteSway + mesh.gluteSwayVel * subDt));

  if (r['RIG_Bust_L'] || r['RIG_Bust_R']) {
    setNodePosOffset(r, 'RIG_Bust_L', mesh.bustX, mesh.bustY, 0);
    setNodePosOffset(r, 'RIG_Bust_R', mesh.bustX, mesh.bustY, 0);
    setNodeRot(r, 'RIG_Bust_L', -mesh.bustY * 6.5, 0, 0);
    setNodeRot(r, 'RIG_Bust_R', -mesh.bustY * 6.5, 0, 0);
  }
  if (r['RIG_Glute_L'] || r['RIG_Glute_R']) {
    setNodePosOffset(r, 'RIG_Glute_L', mesh.gluteSway, mesh.gluteY + Math.max(0, gaitLat) * 0.004 * runAmp, 0);
    setNodePosOffset(r, 'RIG_Glute_R', mesh.gluteSway, mesh.gluteY + Math.max(0, -gaitLat) * 0.004 * runAmp, 0);
    setNodeRot(r, 'RIG_Glute_L', -mesh.gluteY * 5.0, 0, 0);
    setNodeRot(r, 'RIG_Glute_R', -mesh.gluteY * 5.0, 0, 0);
  }

  const flutter = speed > 0.5 ? Math.sin(p.walkPhase * 2.0) * Math.min(0.14, speed * 0.018) : Math.sin(p.timeNow * 1.4 + p.blinkPhase) * 0.018;
  for (let i = 0; i < mesh.hairFlowNodes.length; i++) {
    const hn = mesh.hairFlowNodes[i];
    const mult = i === 0 ? 1.0 : 1.38;
    hn.node.rotation.set(
      hn.restRot.x + (mesh.hairPitch + flutter) * mult,
      hn.restRot.y,
      hn.restRot.z + mesh.hairRoll * mult,
    );
  }
}
