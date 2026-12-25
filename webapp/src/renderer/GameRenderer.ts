import * as THREE from 'three';
import { CITY_HALF, CURB_HEIGHT, getSpecialLot, isOnRoad } from '../game/data/city';
import { MISSIONS } from '../game/data/missions';
import type { GameEngine } from '../game/engine';
import { getSurfaceKind } from '../game/world/noise';
import { sampleSky } from '../game/world/sky';
import { buildCityMeshes, type CityMeshBundle } from './cityMesh';
import {
  createCharacterMesh,
  createVehicleMesh,
  poseCharacterMesh,
  syncVehicleMesh,
  type CharacterMesh,
  type VehicleMesh,
} from './entityMesh';
import { createSkyRig, type SkyRig } from './skyMesh';

export class GameRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  private skyRig: SkyRig;
  private cityBundle: CityMeshBundle;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private ambientLight: THREE.AmbientLight;
  private playerMesh: CharacterMesh;
  private vehicleMeshes = new Map<number, VehicleMesh>();
  private pedMeshes = new Map<number, CharacterMesh>();
  private missionMarkers: THREE.Mesh[] = [];
  private targetChevron: THREE.Group;
  private checkpointRing: THREE.Mesh;
  private cashBagMesh: THREE.Mesh;
  private tracerLines = new Map<number, THREE.Line>();
  private sparkMeshes = new Map<number, THREE.Mesh>();
  private resprayRing: THREE.Mesh;
  private ricoRing: THREE.Mesh;
  private resizeHandler: () => void;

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
    this.scene.fog = new THREE.Fog('#c9e2f2', 110, 560);

    this.camera = new THREE.PerspectiveCamera(
      58,
      (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight),
      0.4,
      1400,
    );

    // Sky & lights
    this.skyRig = createSkyRig();
    this.scene.add(this.skyRig.group);

    this.hemiLight = new THREE.HemisphereLight('#a8d4f7', '#b59d78', 1.0);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight('#ffffff', 0.22);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight('#fff5dd', 2.3);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 20;
    this.sunLight.shadow.camera.far = 280;
    const d = 90;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0006;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // World city meshes
    this.cityBundle = buildCityMeshes(engine.layout, true);
    this.scene.add(this.cityBundle.group);

    // Player mesh
    this.playerMesh = createCharacterMesh({
      shirt: engine.player.shirtColor,
      pants: engine.player.pantsColor,
      skin: engine.player.skinColor,
      hair: engine.player.hairColor,
    });
    this.scene.add(this.playerMesh.root);

    // Yellow mission start cylinder markers
    const cylGeo = new THREE.CylinderGeometry(2.1, 2.1, 3.6, 20, 1, true);
    for (const m of MISSIONS) {
      const mat = new THREE.MeshBasicMaterial({
        color: m.markerColor,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(cylGeo, mat);
      mesh.position.set(m.markerPos.x, 1.9, m.markerPos.z);
      this.scene.add(mesh);
      this.missionMarkers.push(mesh);
    }

    // Subtle bay indicators for Respray & Rico's Garage
    const bayGeo = new THREE.RingGeometry(4.6, 5.2, 24);
    bayGeo.rotateX(-Math.PI / 2);
    this.resprayRing = new THREE.Mesh(
      bayGeo,
      new THREE.MeshBasicMaterial({ color: '#f0c850', transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
    );
    const rs = getSpecialLot('respray').zoneCenter;
    this.resprayRing.position.set(rs.x, 0.23, rs.z);
    this.scene.add(this.resprayRing);

    this.ricoRing = new THREE.Mesh(
      bayGeo,
      new THREE.MeshBasicMaterial({ color: '#5ec96f', transparent: true, opacity: 0.45, side: THREE.DoubleSide }),
    );
    const rg = getSpecialLot('rico_garage').zoneCenter;
    this.ricoRing.position.set(rg.x, 0.23, rg.z);
    this.scene.add(this.ricoRing);

    // Floating target chevron arrow
    this.targetChevron = new THREE.Group();
    const chev = new THREE.Mesh(
      new THREE.ConeGeometry(0.95, 1.9, 4),
      new THREE.MeshBasicMaterial({ color: '#f0c850' }),
    );
    chev.rotation.x = Math.PI;
    this.targetChevron.add(chev);
    this.targetChevron.visible = false;
    this.scene.add(this.targetChevron);

    // Rush Hour checkpoint cylinder
    this.checkpointRing = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 6.8, 9.0, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#f0c850',
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    this.checkpointRing.visible = false;
    this.scene.add(this.checkpointRing);

    // Cash bag pickup
    this.cashBagMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.6, 0.6),
      new THREE.MeshStandardMaterial({
        color: '#5ec96f',
        emissive: new THREE.Color('#2fa34b'),
        emissiveIntensity: 0.5,
      }),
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
    const t = engine.simTime;

    // Animate noise-displaced sea & harbor waves
    this.cityBundle.updateWater(t);

    // Update shadow toggle dynamically
    if (this.renderer.shadowMap.enabled !== engine.settings.shadows) {
      this.renderer.shadowMap.enabled = engine.settings.shadows;
      this.sunLight.castShadow = engine.settings.shadows;
      this.renderer.shadowMap.needsUpdate = true;
    }

    // Camera sync
    const cam = engine.camera;
    this.camera.position.set(cam.x, cam.y, cam.z);
    this.camera.lookAt(cam.lookX, cam.lookY, cam.lookZ);
    if (Math.abs(this.camera.fov - cam.fov) > 0.05) {
      this.camera.fov = cam.fov;
      this.camera.updateProjectionMatrix();
    }

    // Sky & lighting from time-of-day clock
    const sky = sampleSky(engine.timeOfDayHours, engine.settings.timePreset);
    this.skyRig.update(sky, this.camera.position);
    (this.scene.fog as THREE.Fog).color.set(sky.fogColor);
    this.sunLight.color.set(sky.sunColor);
    this.sunLight.intensity = sky.sunIntensity;
    this.sunLight.position.set(
      engine.player.x + sky.sunDir.x * 110,
      sky.sunDir.y * 110,
      engine.player.z + sky.sunDir.z * 110,
    );
    this.sunLight.target.position.set(engine.player.x, 0, engine.player.z);
    this.hemiLight.color.set(sky.hemiSky);
    this.hemiLight.groundColor.set(sky.hemiGround);
    this.hemiLight.intensity = sky.hemiIntensity;
    this.ambientLight.intensity = sky.ambient;

    // Night emissive windows & glowing street lamps
    const winGlow = Math.max(0, (sky.nightFactor - 0.15) * 1.35);
    for (const mat of this.cityBundle.facadeMaterials) {
      mat.emissiveIntensity = winGlow;
    }
    this.cityBundle.lampBulbMaterial.emissiveIntensity = sky.nightFactor > 0.2 ? sky.nightFactor * 2.8 : 0;

    const getCharacterVisualY = (x: number, z: number, simY: number): number => {
      if (Math.abs(x) < CITY_HALF && Math.abs(z) < CITY_HALF && !isOnRoad(x, z)) {
        const surf = getSurfaceKind(x, z);
        if (surf !== 'park') {
          return simY + CURB_HEIGHT;
        }
      }
      return simY;
    };

    // Player mesh
    const showPlayerOnFoot = engine.player.inVehicleId === null;
    this.playerMesh.root.visible = showPlayerOnFoot;
    if (showPlayerOnFoot) {
      this.playerMesh.root.position.set(
        engine.player.x,
        getCharacterVisualY(engine.player.x, engine.player.z, engine.player.y),
        engine.player.z,
      );
      this.playerMesh.root.rotation.y = engine.player.yaw;
      poseCharacterMesh(
        this.playerMesh,
        engine.player.pose,
        engine.player.walkPhase,
        engine.player.weapon === 'pistol',
        engine.player.muzzleFlashTimer > 0,
      );
    }

    // Sync vehicles
    const activeVehIds = new Set<number>();
    for (const v of engine.vehicles) {
      activeVehIds.add(v.id);
      let mesh = this.vehicleMeshes.get(v.id);
      if (!mesh) {
        mesh = createVehicleMesh(v.kind, v.color);
        this.scene.add(mesh.root);
        this.vehicleMeshes.set(v.id, mesh);
      }
      syncVehicleMesh(mesh, v, sky.nightFactor, t);
    }
    for (const [id, mesh] of this.vehicleMeshes.entries()) {
      if (!activeVehIds.has(id)) {
        this.scene.remove(mesh.root);
        this.vehicleMeshes.delete(id);
      }
    }

    // Sync pedestrians
    const activePedIds = new Set<number>();
    for (const p of engine.peds) {
      activePedIds.add(p.id);
      let mesh = this.pedMeshes.get(p.id);
      if (!mesh) {
        mesh = createCharacterMesh({
          shirt: p.shirtColor,
          pants: p.pantsColor,
          skin: p.skinColor,
          hair: p.hairColor,
          hat: p.hatColor,
        });
        this.scene.add(mesh.root);
        this.pedMeshes.set(p.id, mesh);
      }
      mesh.root.position.set(p.x, getCharacterVisualY(p.x, p.z, p.y), p.z);
      mesh.root.rotation.y = p.yaw;
      poseCharacterMesh(mesh, p.pose, p.walkPhase, p.role === 'cop' && engine.wanted.stars >= 2, false);
    }
    for (const [id, mesh] of this.pedMeshes.entries()) {
      if (!activePedIds.has(id)) {
        this.scene.remove(mesh.root);
        this.pedMeshes.delete(id);
      }
    }

    // Mission start markers
    const showStartMarkers = !engine.mission.activeId;
    for (let i = 0; i < this.missionMarkers.length; i++) {
      const mk = this.missionMarkers[i];
      mk.visible = showStartMarkers;
      if (showStartMarkers) {
        const pulse = 0.3 + Math.sin(t * 3.5 + i) * 0.14;
        (mk.material as THREE.MeshBasicMaterial).opacity = pulse;
      }
    }

    // Active mission target chevron & checkpoint ring
    if (engine.mission.activeId && engine.mission.targetPos) {
      const tp = engine.mission.targetPos;
      this.targetChevron.visible = true;
      this.targetChevron.position.set(tp.x, 4.6 + Math.sin(t * 5) * 0.5, tp.z);
      this.targetChevron.rotation.y = t * 2.2;
      const colorHex =
        engine.mission.targetColor === 'blue'
          ? '#5aa9e6'
          : engine.mission.targetColor === 'red'
            ? '#c8262e'
            : engine.mission.targetColor === 'green'
              ? '#5ec96f'
              : '#f0c850';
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

    // Cash bag pickup mesh
    const bag = engine.pickups.find((p) => p.kind === 'cash_bag' && p.active);
    if (bag) {
      this.cashBagMesh.visible = true;
      this.cashBagMesh.position.set(bag.x, 0.7 + Math.sin(t * 4) * 0.16, bag.z);
      this.cashBagMesh.rotation.y = t * 2.5;
    } else {
      this.cashBagMesh.visible = false;
    }

    // Tracers
    const activeTracers = new Set<number>();
    for (const tr of engine.tracers) {
      activeTracers.add(tr.id);
      if (!this.tracerLines.has(tr.id)) {
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(tr.x1, tr.y1, tr.z1),
          new THREE.Vector3(tr.x2, tr.y2, tr.z2),
        ]);
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: tr.color }));
        this.scene.add(line);
        this.tracerLines.set(tr.id, line);
      }
    }
    for (const [id, line] of this.tracerLines.entries()) {
      if (!activeTracers.has(id)) {
        this.scene.remove(line);
        line.geometry.dispose();
        this.tracerLines.delete(id);
      }
    }

    // Sparks
    const activeSparks = new Set<number>();
    for (const sp of engine.sparks) {
      activeSparks.add(sp.id);
      let m = this.sparkMeshes.get(sp.id);
      if (!m) {
        m = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.18, 0.18),
          new THREE.MeshBasicMaterial({ color: sp.color }),
        );
        this.scene.add(m);
        this.sparkMeshes.set(sp.id, m);
      }
      m.position.set(sp.x, sp.y, sp.z);
    }
    for (const [id, m] of this.sparkMeshes.entries()) {
      if (!activeSparks.has(id)) {
        this.scene.remove(m);
        this.sparkMeshes.delete(id);
      }
    }

    // Subtle bay ring pulse
    this.resprayRing.visible = engine.wanted.stars > 0 || engine.player.inVehicleId !== null;
    this.ricoRing.visible = engine.mission.activeId === 'hot_wheels' && engine.mission.stage === 1;

    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    window.removeEventListener('resize', this.resizeHandler);
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
