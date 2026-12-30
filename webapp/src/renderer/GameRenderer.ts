import * as THREE from 'three';
import { CITY_HALF, CURB_HEIGHT, getSpecialLot, isOnRoad } from '../game/data/city';
import { MISSIONS } from '../game/data/missions';
import type { GameEngine } from '../game/engine';
import { lerp, lerpAngle } from '../game/math';
import { getSurfaceKind } from '../game/world/noise';
import { sampleSky } from '../game/world/sky';
import { buildCityMeshes, type CityMeshBundle } from './cityMesh';
import {
  createHumanMesh,
  createVehicleMesh,
  isVehicleGlbReady,
  needsHumanRebuild,
  poseHumanMesh,
  syncVehicleMesh,
  type HumanAppearance,
  type HumanMesh,
  type VehicleMesh,
} from './entityMesh';
import { createSkyRig, type SkyRig } from './skyMesh';

import {AccessView} from './AccessView';
export class GameRenderer {
  private accessView=new AccessView();
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  private skyRig: SkyRig;
  private cityBundle: CityMeshBundle;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private ambientLight: THREE.AmbientLight;
  private carHeadSpot: THREE.SpotLight;
  private pedVisualY = new Map<number, number>();
  private vehicleMeshes = new Map<number, VehicleMesh>();
  private pedMeshes = new Map<number, HumanMesh>();
  private unsubHumans: (() => void) | null = null;
  private missionMarkers: THREE.Mesh[] = [];
  private targetChevron: THREE.Group;
  private checkpointRing: THREE.Mesh;
  private cashBagMesh: THREE.Mesh;
  private tracerLines = new Map<number, THREE.Line>();
  private sparkMeshes = new Map<number, THREE.Mesh>();
  private resprayRing: THREE.Mesh;
  private ricoRing: THREE.Mesh;
  private fuelRing: THREE.Mesh;
  private resizeHandler: () => void;
  private lastRenderWallMs = 0;
  private _vehPose = { x: 0, y: 0, z: 0, yaw: 0 };
  // Reused per-frame collections (was: 4 new Sets + ~95 appearance objects allocated every frame)
  private _activeVehIds = new Set<number>();
  private _activePedIds = new Set<number>();
  private _activeTracers = new Set<number>();
  private _activeSparks = new Set<number>();
  private _pedAppCache = new Map<number, HumanAppearance>();

  constructor(container: HTMLElement, engine: GameEngine) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = engine.settings.shadows;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog('#c9e2f2', 140, 720);

    this.camera = new THREE.PerspectiveCamera(
      58,
      (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight),
      0.4,
      1600,
    );

    this.skyRig = createSkyRig();
    this.scene.add(this.skyRig.group);

    this.hemiLight = new THREE.HemisphereLight('#a8d4f7', '#b59d78', 1.0);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight('#ffffff', 0.24);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight('#fff5dd', 2.3);
    this.sunLight.castShadow = engine.settings.shadows;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 20;
    this.sunLight.shadow.camera.far = 320;
    const d = 100;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0006;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.carHeadSpot = new THREE.SpotLight('#fff4d8', 0, 56, Math.PI / 5, 0.55, 1.25);
    this.carHeadSpot.castShadow = false;
    this.scene.add(this.carHeadSpot);
    this.scene.add(this.carHeadSpot.target);

    this.cityBundle = buildCityMeshes(engine.layout, true);
    this.scene.add(this.cityBundle.group);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => this.cityBundle.redrawSigns());
    }

    // Vehicle fleet, human and weapon GLB loading removed together with all
    // NPCs, the main character mesh and every vehicle.

    const cylGeo = new THREE.CylinderGeometry(2.1, 2.1, 3.6, 20, 1, true);
    for (const m of MISSIONS) {
      const mat = new THREE.MeshBasicMaterial({ color: m.markerColor, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false });
      const mesh = new THREE.Mesh(cylGeo, mat);
      mesh.position.set(m.markerPos.x, 1.9, m.markerPos.z);
      this.scene.add(mesh);
      this.missionMarkers.push(mesh);
    }

    const bayGeo = new THREE.RingGeometry(4.6, 5.2, 24).rotateX(-Math.PI / 2);
    this.resprayRing = new THREE.Mesh(bayGeo, new THREE.MeshBasicMaterial({ color: '#f0c850', transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
    const rs = getSpecialLot('respray').zoneCenter;
    this.resprayRing.position.set(rs.x, 0.23, rs.z);
    this.scene.add(this.resprayRing);

    this.ricoRing = new THREE.Mesh(bayGeo, new THREE.MeshBasicMaterial({ color: '#5ec96f', transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
    const rg = getSpecialLot('rico_garage').zoneCenter;
    this.ricoRing.position.set(rg.x, 0.23, rg.z);
    this.scene.add(this.ricoRing);

    this.fuelRing = new THREE.Mesh(bayGeo, new THREE.MeshBasicMaterial({ color: '#e88b2e', transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
    const fg = getSpecialLot('gas_station').zoneCenter;
    this.fuelRing.position.set(fg.x, 0.23, fg.z);
    this.scene.add(this.fuelRing);

    this.targetChevron = new THREE.Group();
    const chev = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.9, 4), new THREE.MeshBasicMaterial({ color: '#f0c850' }));
    chev.rotation.x = Math.PI;
    this.targetChevron.add(chev);
    this.targetChevron.visible = false;
    this.scene.add(this.targetChevron);

    this.checkpointRing = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 6.8, 9.0, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: '#f0c850', transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }),
    );
    this.checkpointRing.visible = false;
    this.scene.add(this.checkpointRing);

    this.cashBagMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.6, 0.6),
      new THREE.MeshStandardMaterial({ color: '#5ec96f', emissive: new THREE.Color('#2fa34b'), emissiveIntensity: 0.5 }),
    );
    this.cashBagMesh.visible = false;
    this.scene.add(this.cashBagMesh);

    this.resizeHandler = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = Math.max(1, container.clientHeight || window.innerHeight);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };
    window.addEventListener('resize', this.resizeHandler);
  }

  render(engine: GameEngine): void {
    if(this.accessView.render(engine.access,this.scene,this.renderer,this.camera.aspect,engine.player.x,engine.player.z))return;
    const t = engine.simTime;
    // Wall-clock render dt for pose springs/mixers: sim-time dt is 0 on interpolation-only
    // frames (120Hz+) which made hair springs & NPC mixers advance in bursts (visible judder).
    const nowWall = performance.now();
    const wallDt = this.lastRenderWallMs ? Math.min(0.05, Math.max(0.001, (nowWall - this.lastRenderWallMs) / 1000)) : 0.016;
    this.lastRenderWallMs = nowWall;
    const alpha = engine.renderAlpha;
    const shadowsEnabled = engine.settings.shadows;

    if (this.renderer.shadowMap.enabled !== shadowsEnabled) {
      this.renderer.shadowMap.enabled = shadowsEnabled;
      this.sunLight.castShadow = shadowsEnabled;
      this.renderer.shadowMap.needsUpdate = true;
    }

    const cam = engine.camera;
    const pc = engine.prevCamera;
    const camFov = lerp(pc.fov, cam.fov, alpha);
    this.camera.position.set(lerp(pc.x, cam.x, alpha), lerp(pc.y, cam.y, alpha), lerp(pc.z, cam.z, alpha));
    this.camera.lookAt(lerp(pc.lookX, cam.lookX, alpha), lerp(pc.lookY, cam.lookY, alpha), lerp(pc.lookZ, cam.lookZ, alpha));
    if (Math.abs(this.camera.fov - camFov) > 0.05) {
      this.camera.fov = camFov;
      this.camera.updateProjectionMatrix();
    }

    const sky = sampleSky(engine.timeOfDayHours, engine.settings.timePreset);
    this.skyRig.update(sky, this.camera.position);
    this.cityBundle.updateSignals(t);
    this.cityBundle.updateWater(t, sky.sunDir, sky.horizonColor, sky.nightFactor > 0.6 ? '#1c4460' : '#2f9fc2', sky.fogColor);

    (this.scene.fog as THREE.Fog).color.set(sky.fogColor);
    this.sunLight.color.set(sky.sunColor);
    this.sunLight.intensity = sky.sunIntensity;
    this.sunLight.position.set(engine.player.x + sky.sunDir.x * 110, sky.sunDir.y * 110, engine.player.z + sky.sunDir.z * 110);
    this.sunLight.target.position.set(engine.player.x, engine.player.y, engine.player.z);
    this.hemiLight.color.set(sky.hemiSky);
    this.hemiLight.groundColor.set(sky.hemiGround);
    this.hemiLight.intensity = sky.hemiIntensity;
    this.ambientLight.intensity = sky.ambient;

    this.cityBundle.asphaltMat.roughness = lerp(0.92, 0.34, sky.nightFactor);
    this.cityBundle.asphaltMat.metalness = lerp(0.05, 0.24, sky.nightFactor);

    const winGlow = Math.max(0, (sky.nightFactor - 0.1) * 1.65);
    for (const mat of this.cityBundle.windowLitMats) {
      mat.emissiveIntensity = winGlow;
    }
    for (const smat of this.cityBundle.signMaterials) {
      smat.emissiveIntensity = 0.08 + sky.nightFactor * 0.55;
    }
    this.cityBundle.lampBulbMaterial.emissiveIntensity = sky.nightFactor > 0.15 ? sky.nightFactor * 3.0 : 0;
    this.cityBundle.lampPoolMaterial.opacity = Math.max(0, (sky.nightFactor - 0.12) * 0.88);

    const getCharacterTargetY = (x: number, z: number, simY: number): number => {
      // Allow true multi-level Foot Overbridge elevation (>0.4m) & Underpass tunnels (<-0.2m)!
      if (simY > 0.35 || simY < -0.15) return simY;
      if (Math.abs(x) < CITY_HALF && Math.abs(z) < CITY_HALF && !isOnRoad(x, z)) {
        const surf = getSurfaceKind(x, z);
        if (surf !== 'park' && simY < CURB_HEIGHT * 0.5) return CURB_HEIGHT;
      }
      return simY;
    };

    // Main character rendering removed: no player mesh is created or posed.

    // Sync ALL vehicle types & auto-upgrade each one when its Blender GLB loads!
    // Distance-culled (>450m hidden: ~half the fleet is across the city) and GLB swaps
    // staggered to max 2/frame so a fleet-wide GLB arrival can't hitch the frame.
    const activeVehIds = this._activeVehIds;
    activeVehIds.clear();
    let vehSwapsThisFrame = 0;
    for (const v of engine.vehicles) {
      activeVehIds.add(v.id);
      const dxv = v.x - this.camera.position.x;
      const dzv = v.z - this.camera.position.z;
      if (dxv * dxv + dzv * dzv > 450 * 450) {
        const existing = this.vehicleMeshes.get(v.id);
        if (existing) existing.root.visible = false;
        continue;
      }
      let mesh = this.vehicleMeshes.get(v.id);
      if (mesh && !mesh.isGlb && isVehicleGlbReady(v.kind) && vehSwapsThisFrame < 2) {
        vehSwapsThisFrame++;
        this.scene.remove(mesh.root);
        mesh = undefined;
      }
      if (!mesh) {
        mesh = createVehicleMesh(v.kind, v.color);
        this.scene.add(mesh.root);
        this.vehicleMeshes.set(v.id, mesh);
      }
      mesh.root.visible = true;
      const pv = engine.prevVehicles.get(v.id);
      if (pv) {
        this._vehPose.x = lerp(pv.x, v.x, alpha);
        this._vehPose.y = lerp(pv.y, v.y, alpha);
        this._vehPose.z = lerp(pv.z, v.z, alpha);
        this._vehPose.yaw = lerpAngle(pv.yaw, v.yaw, alpha);
        syncVehicleMesh(mesh, v, sky.nightFactor, t, shadowsEnabled, this._vehPose);
      } else {
        syncVehicleMesh(mesh, v, sky.nightFactor, t, shadowsEnabled);
      }
    }
    for (const [id, mesh] of this.vehicleMeshes.entries()) {
      if (!activeVehIds.has(id)) {
        this.scene.remove(mesh.root);
        this.vehicleMeshes.delete(id);
      }
    }

    const activeVeh = engine.player.inVehicleId !== null ? engine.vehicles.find((v) => v.id === engine.player.inVehicleId) ?? null : null;
    if (activeVeh && !activeVeh.wrecked && sky.nightFactor > 0.12) {
      const sinY = Math.sin(activeVeh.yaw);
      const cosY = Math.cos(activeVeh.yaw);
      this.carHeadSpot.intensity = sky.nightFactor * 60;
      this.carHeadSpot.position.set(activeVeh.x + sinY * 2.0, activeVeh.y + 0.9, activeVeh.z + cosY * 2.0);
      this.carHeadSpot.target.position.set(activeVeh.x + sinY * 28, activeVeh.y, activeVeh.z + cosY * 28);
    } else {
      this.carHeadSpot.intensity = 0;
    }

    const activePedIds = this._activePedIds;
    activePedIds.clear();
    // Peds beyond 150m (fog starts at 140m) or behind the camera are hidden & not posed
    // (95 peds citywide, only a handful are ever on screen; skinned NPC meshes are
    // frustumCulled=false so this manual cull is what stops them rendering everywhere).
    // GLB rebuilds staggered to max 3/frame so mass GLB arrival can't hitch the frame.
    let pedSwapsThisFrame = 0;
    const cfx0 = engine.camera.lookX - this.camera.position.x;
    const cfz0 = engine.camera.lookZ - this.camera.position.z;
    const cflen = Math.hypot(cfx0, cfz0) || 1;
    const cfx = cfx0 / cflen;
    const cfz = cfz0 / cflen;
    for (const p of engine.peds) {
      activePedIds.add(p.id);
      const dxp = p.x - this.camera.position.x;
      const dzp = p.z - this.camera.position.z;
      const pDistSq = dxp * dxp + dzp * dzp;
      if (pDistSq > 150 * 150 || (pDistSq > 100 && dxp * cfx + dzp * cfz < 0)) {
        const existing = this.pedMeshes.get(p.id);
        if (existing) existing.root.visible = false;
        continue;
      }
      let pedApp = this._pedAppCache.get(p.id);
      if (!pedApp) {
        pedApp = {
          gender: p.gender ?? 'male',
          hairStyle: p.hairStyle ?? 'hair_short_crop',
          outfitId: 'm_tshirt',
          topColor: '#888888',
          bottomColor: '#555555',
          shoeColor: '#1f2228',
          skinColor: '#c9a186',
          hairColor: '#2b2119',
        };
        this._pedAppCache.set(p.id, pedApp);
      }
      pedApp.gender = p.gender ?? 'male';
      pedApp.hairStyle = p.hairStyle ?? (p.gender === 'female' ? 'hair_ponytail' : 'hair_short_crop');
      pedApp.outfitId = p.outfitId ?? (p.role === 'cop' ? 'm_shirt' : p.gender === 'female' ? 'f_tshirt' : 'm_tshirt');
      pedApp.npcModelId = p.npcModelId;
      pedApp.topColor = p.shirtColor;
      pedApp.bottomColor = p.pantsColor;
      pedApp.garmentColor = p.garmentColor;
      pedApp.shoeColor = p.shoeColor ?? '#1f2228';
      pedApp.skinColor = p.skinColor;
      pedApp.hairColor = p.hairColor;
      pedApp.irisColor = p.irisColor ?? '#4a3525';
      pedApp.hatColor = p.hatColor;
      let mesh = this.pedMeshes.get(p.id);
      if (mesh && needsHumanRebuild(mesh, pedApp) && pedSwapsThisFrame < 3) {
        pedSwapsThisFrame++;
        this.scene.remove(mesh.root);
        mesh = undefined;
      }
      if (!mesh && (pedSwapsThisFrame < 3 || !this.pedMeshes.has(p.id))) {
        pedSwapsThisFrame++;
        mesh = createHumanMesh(pedApp);
        this.scene.add(mesh.root);
        this.pedMeshes.set(p.id, mesh);
        this.pedVisualY.set(p.id, getCharacterTargetY(p.x, p.z, p.y));
      }
      if (!mesh) continue;
      mesh.root.visible = true;
      const pped = engine.prevPeds.get(p.id);
      const ix = pped ? lerp(pped.x, p.x, alpha) : p.x;
      const iz = pped ? lerp(pped.z, p.z, alpha) : p.z;
      const iyaw = pped ? lerpAngle(pped.yaw, p.yaw, alpha) : p.yaw;
      const iWalk = pped && pped.walkPhase <= p.walkPhase ? lerp(pped.walkPhase, p.walkPhase, alpha) : p.walkPhase;
      const targetY = getCharacterTargetY(ix, iz, pped ? lerp(pped.y, p.y, alpha) : p.y);
      const prevY = this.pedVisualY.get(p.id) ?? targetY;
      const nextY = Math.abs(targetY - prevY) > 3 ? targetY : lerp(prevY, targetY, 1 - Math.exp(-wallDt * 14));
      this.pedVisualY.set(p.id, nextY);
      mesh.root.position.set(ix, nextY, iz);
      mesh.root.rotation.y = iyaw;
      const nearTalk =
        (p.role === 'giver' && Math.hypot(p.x - engine.player.x, p.z - engine.player.z) < 12) ||
        (p.talkTimer ?? 0) > 0 ||
        (p.role === 'civilian' && Math.hypot(p.x - engine.player.x, p.z - engine.player.z) < 7 && Math.sin(t * 0.7 + p.id) > 0.65);
      poseHumanMesh(mesh, {
        pose: p.pose,
        walkPhase: iWalk,
        weapon: p.role === 'cop' && engine.wanted.stars >= 2 ? 'pistol' : 'fists',
        muzzleFlash: false,
        shadowsEnabled,
        timeNow: t,
        dt: wallDt,
        yaw: iyaw,
        vx: p.vx,
        vy: 0,
        vz: p.vz,
        blinkPhase: p.blinkPhase ?? (p.id * 1.13) % 3.8,
        talking: nearTalk,
        actionTimer: p.hitFlash * 0.4,
      });
    }
    for (const [id, mesh] of this.pedMeshes.entries()) {
      if (!activePedIds.has(id)) {
        this.scene.remove(mesh.root);
        this.pedMeshes.delete(id);
        this.pedVisualY.delete(id);
        this._pedAppCache.delete(id);
      }
    }

    const showStartMarkers = !engine.mission.activeId;
    for (let i = 0; i < this.missionMarkers.length; i++) {
      const mk = this.missionMarkers[i];
      mk.visible = showStartMarkers;
      if (showStartMarkers) {
        (mk.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(t * 3.5 + i) * 0.14;
      }
    }

    if (engine.mission.activeId && engine.mission.targetPos) {
      const tp = engine.mission.targetPos;
      this.targetChevron.visible = true;
      this.targetChevron.position.set(tp.x, 4.6 + Math.sin(t * 5) * 0.5, tp.z);
      this.targetChevron.rotation.y = t * 2.2;
      const colorHex = engine.mission.targetColor === 'blue' ? '#5aa9e6' : engine.mission.targetColor === 'red' ? '#c8262e' : engine.mission.targetColor === 'green' ? '#5ec96f' : '#f0c850';
      ((this.targetChevron.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).color.set(colorHex);
      if (engine.mission.activeId === 'rush_hour' && engine.mission.stage === 1) {
        this.checkpointRing.visible = true;
        this.checkpointRing.position.set(tp.x, 4.5, tp.z);
      } else {
        this.checkpointRing.visible = false;
      }
    } else {
      this.targetChevron.visible = false;
      this.checkpointRing.visible = false;
    }

    const bag = engine.pickups.find((p) => p.kind === 'cash_bag' && p.active);
    if (bag) {
      this.cashBagMesh.visible = true;
      this.cashBagMesh.position.set(bag.x, 0.7 + Math.sin(t * 4) * 0.16, bag.z);
      this.cashBagMesh.rotation.y = t * 2.5;
    } else {
      this.cashBagMesh.visible = false;
    }

    const activeTracers = this._activeTracers;
    activeTracers.clear();
    for (const tr of engine.tracers) {
      activeTracers.add(tr.id);
      if (!this.tracerLines.has(tr.id)) {
        const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(tr.x1, tr.y1, tr.z1), new THREE.Vector3(tr.x2, tr.y2, tr.z2)]);
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: tr.color }));
        this.scene.add(line);
        this.tracerLines.set(tr.id, line);
      }
    }
    for (const [id, line] of this.tracerLines.entries()) {
      if (!activeTracers.has(id)) {
        this.scene.remove(line);
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
        this.tracerLines.delete(id);
      }
    }

    const activeSparks = this._activeSparks;
    activeSparks.clear();
    for (const sp of engine.sparks) {
      activeSparks.add(sp.id);
      let m = this.sparkMeshes.get(sp.id);
      if (!m) {
        const geo =
          sp.kind === 'shell'
            ? new THREE.CylinderGeometry(0.018, 0.018, 0.075, 6)
            : sp.kind === 'hitspark'
              ? new THREE.BoxGeometry(0.28, 0.08, 0.08)
              : new THREE.BoxGeometry(0.22, 0.22, 0.22);
        const mat =
          sp.kind === 'shell'
            ? new THREE.MeshStandardMaterial({ color: sp.color, metalness: 0.9, roughness: 0.25 })
            : new THREE.MeshBasicMaterial({ color: sp.color });
        m = new THREE.Mesh(geo, mat);
        this.scene.add(m);
        this.sparkMeshes.set(sp.id, m);
      }
      m.position.set(sp.x, sp.y, sp.z);
      if (sp.kind === 'shell') {
        m.rotation.set(sp.rot ?? 0, (sp.rot ?? 0) * 0.7, Math.PI * 0.4);
      }
    }
    for (const [id, m] of this.sparkMeshes.entries()) {
      if (!activeSparks.has(id)) {
        this.scene.remove(m);
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
        this.sparkMeshes.delete(id);
      }
    }

    this.resprayRing.visible = engine.wanted.stars > 0 || engine.player.inVehicleId !== null;
    this.ricoRing.visible = engine.mission.activeId === 'hot_wheels' && engine.mission.stage === 1;
    this.fuelRing.visible = engine.player.inVehicleId !== null;

    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.accessView.dispose();
    window.removeEventListener('resize', this.resizeHandler);
    this.unsubHumans?.();
    this.cityBundle.cleanup();
    // Dispose scene-owned geometries/materials cleanly WITHOUT destroying module-level shared texture caches
    // (preserves textures across React StrictMode dev remounts!)
    this.scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
    });
    this.renderer.dispose();
    // Release the GL context itself: dispose() alone leaks it, and repeated
    // HMR/StrictMode remounts exhaust Chromium's ~16-context limit (frozen canvas).
    this.renderer.forceContextLoss();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
