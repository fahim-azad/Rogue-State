import { BRAND, type MenuTab } from './brand';
import {
  PLAYER_START,
  SPECIAL_LOTS,
  getDistrictNameAt,
  getNearestStreetName,
  getSpecialLot,
} from './data/city';
import { MISSIONS, getMissionDef } from './data/missions';
import { PLAYER_APPEARANCE } from './data/people';
import { RESPRAY_COLORS, VEHICLE_SPECS } from './data/vehicles';
import { getOutfitDef, WEAPON_ORDER, WEAPON_SPECS } from './data/wardrobe';
import { stepPedestrian } from './entities/pedestrian';
import { dragOutDriver, findNearestEnterableVehicle, resolvePlayerCollisions, stepPlayerOnFoot } from './entities/player';
import { computePoliceCarInput, computeTrafficInput } from './entities/traffic';
import { repairAndResprayVehicle, resolveVehicleCollisions, stepVehiclePhysics } from './entities/vehicle';
import { createRng, dist, formatTimeMMSS, pick } from './math';
import { updateCamera } from './systems/camera';
import {
  checkVehiclePedHits,
  performPlayerAttack,
  stepCopCombat,
  updateSoftLockOn,
  type CombatContext,
} from './systems/combat';
import { computeDemoBotInput, createDemoBotState, type DemoBotState } from './systems/demoBot';
import { failMission, stepMissions, type MissionContext } from './systems/missions';
import { clearWanted, hasNearbyWitness, raiseWanted, stepWantedSystem } from './systems/wanted';
import type {
  CameraState,
  GameEvent,
  GamePhase,
  HudSnapshot,
  InputState,
  MissionRuntime,
  MoneyDelta,
  PedState,
  PickupState,
  PlayerState,
  RadarBlip,
  SaveData,
  SettingsState,
  SparkEffect,
  StatsState,
  TracerEffect,
  Vec2,
  VehicleState,
  WantedState,
  WeaponId,
} from './types';
import { buildCityLayout, type CityLayout } from './world/cityLayout';
import { getGroundHeight } from './world/noise';
import { createRoadGraph, type RoadGraph } from './world/roadGraph';

export interface EngineOptions {
  demoMode?: boolean;
  startHour?: number;
  initialMenuTab?: MenuTab | null;
  saved?: SaveData | null;
}

import {stops,stationAt} from './data/railLine';
import {Access} from './access';
export class GameEngine {
  access:Access;
  private pendingDoor=false;
  private pendingUse=false;
  readonly layout: CityLayout;
  readonly roadGraph: RoadGraph;
  readonly rng: () => number;

  phase: GamePhase = 'playing';
  menuTab: MenuTab = 'MAP';
  timeOfDayHours: number = BRAND.gameplay.startHour;
  dayCount = 1;
  simTime = 0;

  money: number = BRAND.economy.startMoney;
  moneyDelta: MoneyDelta | null = null;

  player: PlayerState;
  vehicles: VehicleState[] = [];
  peds: PedState[] = [];
  pickups: PickupState[] = [];
  tracers: TracerEffect[] = [];
  sparks: SparkEffect[] = [];
  wanted: WantedState;
  mission: MissionRuntime;
  camera: CameraState;
  settings: SettingsState;
  stats: StatsState;

  helpTimer: number = BRAND.gameplay.helpBoxDuration;
  vehicleLabelTimer = 0;
  lastVehicleName: string | null = null;
  wastedBustedTimer = 0;
  resprayFlash = 0;
  resprayCooldown = 0;
  fuelCooldown = 0;
  serviceNotice: string | null = null;
  serviceNoticeTimer = 0;
  hitVignette = 0;
  private smokeAccum = 0;
  waypoint: Vec2 | null = null;
  gpsRoute: Vec2[] = [];
  gpsColor: string = BRAND.colors.hudGold;
  gpsTimer = 0;

  demoMode = false;
  demoBot: DemoBotState;

  private events: GameEvent[] = [];
  private nextVehId = 1;
  private nextPedId = 1;
  private nextPickId = 1;
  private nextFxId = 1;
  private nextDeltaId = 1;
  private accumulator = 0;

  // ---- Render interpolation state (prev fixed-step snapshot + alpha) ----
  // Sim runs at fixed 60Hz; displays at 120/144Hz (or uneven frame times) would otherwise
  // redraw the same state then jump -- classic judder. Renderer lerps prev -> curr by renderAlpha.
  renderAlpha = 0;
  stepsLastAdvance = 0;
  prevPlayer = { x: 0, y: 0, z: 0, yaw: 0, walkPhase: 0 };
  prevCamera = { x: 0, y: 0, z: 0, lookX: 0, lookY: 0, lookZ: 0, fov: 58 };
  prevVehicles = new Map<number, { x: number; y: number; z: number; yaw: number }>();
  prevPeds = new Map<number, { x: number; y: number; z: number; yaw: number; walkPhase: number }>();
  private wantRenderSnap = false;

  constructor(opts: EngineOptions = {}) {
    this.rng = createRng(987654);
    this.layout = buildCityLayout(202604);
    this.access=new Access(this.layout.colliders);
    this.roadGraph = createRoadGraph();
    this.demoMode = Boolean(opts.demoMode);
    this.demoBot = createDemoBotState();

    const saved = opts.saved ?? null;
    this.settings = saved?.settings
      ? { ...saved.settings }
      : {
          timePreset: 'auto',
          mouseSensitivity: 1.0,
          invertLook: false,
          volume: 0.7,
          shadows: true,
          rotateRadar: true,
        };

    this.stats = saved?.stats
      ? { ...saved.stats }
      : {
          timePlayedSec: 0,
          distanceMeters: 0,
          carsStolen: 0,
          peopleKnockedDown: 0,
          shotsFired: 0,
          maxStars: 0,
          timesWasted: 0,
          timesBusted: 0,
          respraysUsed: 0,
        };

    this.money = saved?.money ?? BRAND.economy.startMoney;
    if (saved?.dayCount !== undefined) this.dayCount = saved.dayCount;
    if (opts.startHour !== undefined && Number.isFinite(opts.startHour)) {
      this.timeOfDayHours = ((opts.startHour % 24) + 24) % 24;
    } else if (saved?.timeOfDayHours !== undefined && Number.isFinite(saved.timeOfDayHours)) {
      this.timeOfDayHours = ((saved.timeOfDayHours % 24) + 24) % 24;
    }

    const initWeapon: WeaponId = saved?.weapon && WEAPON_SPECS[saved.weapon] ? saved.weapon : 'pistol';
    const initMag = WEAPON_SPECS[initWeapon].magSize || 21;
    const initAmmo =
      saved?.ammo !== undefined && WEAPON_SPECS[initWeapon].isGun
        ? Math.max(0, Math.min(initMag, saved.ammo))
        : initMag;

    this.player = {
      x: PLAYER_START.x,
      y: 0,
      z: PLAYER_START.z,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: PLAYER_START.yaw,
      onGround: true,
      health: saved?.health !== undefined ? Math.max(20, Math.min(BRAND.gameplay.healthMax, saved.health)) : BRAND.gameplay.healthMax,
      maxHealth: BRAND.gameplay.healthMax,
      armour: saved?.armour !== undefined ? Math.max(0, Math.min(BRAND.gameplay.armourMax, saved.armour)) : 50,
      maxArmour: BRAND.gameplay.armourMax,
      weapon: initWeapon,
      ammo: initAmmo,
      maxAmmo: initMag,
      reloadTimer: 0,
      inVehicleId: null,
      enteringVehicleId: null,
      enterTimer: 0,
      exitingTimer: 0,
      pose: 'idle',
      walkPhase: 0,
      actionTimer: 0,
      fireCooldown: 0,
      knockedTimer: 0,
      lastDamageTime: -10,
      lockTargetId: null,
      lockTargetIsCop: false,
      gender: saved?.gender ?? PLAYER_APPEARANCE.gender,
      hairStyle: saved?.hairStyle ?? PLAYER_APPEARANCE.hairStyle,
      outfitId: saved?.outfitId ?? PLAYER_APPEARANCE.outfitId,
      shirtColor: saved?.shirtColor ?? PLAYER_APPEARANCE.shirtColor,
      pantsColor: saved?.pantsColor ?? PLAYER_APPEARANCE.pantsColor,
      garmentColor: saved?.garmentColor ?? PLAYER_APPEARANCE.garmentColor,
      shoeColor: PLAYER_APPEARANCE.shoeColor,
      skinColor: saved?.skinColor ?? PLAYER_APPEARANCE.skinColor,
      hairColor: saved?.hairColor ?? PLAYER_APPEARANCE.hairColor,
      irisColor: PLAYER_APPEARANCE.irisColor,
      muzzleFlashTimer: 0,
      talkTimer: 0,
      blinkPhase: 0.4,
      comboStep: 0,
      comboCount: 0,
      comboTimer: 0,
      comboResetTimer: 0,
      comboBanner: null,
      hitstopTimer: 0,
      blocking: false,
      dodgeTimer: 0,
      dodgeCooldown: 0,
      dodgeDirX: 0,
      dodgeDirZ: 1,
      weaponAmmo: {
        pistol: WEAPON_SPECS.pistol.magSize,
        smg: WEAPON_SPECS.smg.magSize,
        shotgun: WEAPON_SPECS.shotgun.magSize,
        rifle: WEAPON_SPECS.rifle.magSize,
        [initWeapon]: initAmmo,
      },
    };

    this.wanted = {
      stars: 0,
      heat: 0,
      evading: false,
      evadeTimer: 0,
      evadeRequired: BRAND.gameplay.evadeTimeBase,
      flashing: false,
      lastSeenX: this.player.x,
      lastSeenZ: this.player.z,
      hasLineOfSight: false,
      spawnTimer: 1.5,
    };

    this.mission = {
      activeId: null,
      stage: 0,
      timer: 0,
      timeLimit: null,
      titleCardTimer: 0,
      titleCardText: '',
      titleCardSub: '',
      subtitle: [],
      targetPos: null,
      targetColor: 'yellow',
      targetVehicleId: null,
      targetPedId: null,
      checkpoints: [],
      checkpointIndex: 0,
      completedIds: saved?.completedIds ? [...saved.completedIds] : [],
      outcome: null,
    };

    this.camera = {
      x: this.player.x + 5.2,
      y: 2.5,
      z: this.player.z + 4.8,
      lookX: this.player.x,
      lookY: 1.5,
      lookZ: this.player.z,
      yaw: 0.72,
      pitch: 0.16,
      fov: 58,
      distanceMode: 1,
      shake: 0,
    };

    if (opts.initialMenuTab) {
      this.phase = 'paused';
      this.menuTab = opts.initialMenuTab;
    }

    this.populateWorld();
    this.snapshotPrevState();
  }

  /** Copy current sim state into prev-step snapshots for render interpolation (pooled, no per-frame allocation). */
  private snapshotPrevState(): void {
    const pp = this.prevPlayer;
    pp.x = this.player.x;
    pp.y = this.player.y;
    pp.z = this.player.z;
    pp.yaw = this.player.yaw;
    pp.walkPhase = this.player.walkPhase;
    const pc = this.prevCamera;
    pc.x = this.camera.x;
    pc.y = this.camera.y;
    pc.z = this.camera.z;
    pc.lookX = this.camera.lookX;
    pc.lookY = this.camera.lookY;
    pc.lookZ = this.camera.lookZ;
    pc.fov = this.camera.fov;

    const pv = this.prevVehicles;
    if (pv.size > this.vehicles.length + 32) {
      const alive = new Set(this.vehicles.map((v) => v.id));
      for (const id of pv.keys()) if (!alive.has(id)) pv.delete(id);
    }
    for (const v of this.vehicles) {
      let e = pv.get(v.id);
      if (!e) {
        e = { x: 0, y: 0, z: 0, yaw: 0 };
        pv.set(v.id, e);
      }
      e.x = v.x;
      e.y = v.y;
      e.z = v.z;
      e.yaw = v.yaw;
    }

    const ppd = this.prevPeds;
    if (ppd.size > this.peds.length + 32) {
      const alive = new Set(this.peds.map((p) => p.id));
      for (const id of ppd.keys()) if (!alive.has(id)) ppd.delete(id);
    }
    for (const p of this.peds) {
      let e = ppd.get(p.id);
      if (!e) {
        e = { x: 0, y: 0, z: 0, yaw: 0, walkPhase: 0 };
        ppd.set(p.id, e);
      }
      e.x = p.x;
      e.y = p.y;
      e.z = p.z;
      e.yaw = p.yaw;
      e.walkPhase = p.walkPhase;
    }
  }

  private nextVehicleId = () => this.nextVehId++;
  private nextPedIdFn = () => this.nextPedId++;
  private nextPickupIdFn = () => this.nextPickId++;
  private nextFxIdFn = () => this.nextFxId++;

  private emit = (e: GameEvent) => {
    this.events.push(e);
  };

  drainEvents(): GameEvent[] {
    if (this.events.length === 0) return [];
    const copy = this.events;
    this.events = [];
    return copy;
  }

  addMoney = (amount: number) => {
    const rounded = Math.round(amount);
    this.money = Math.max(0, this.money + rounded);
    this.moneyDelta = { id: this.nextDeltaId++, amount: rounded, ttl: 2.6 };
    this.emit({ type: 'money', amount: rounded });
  };

  private populateWorld(): void {
    // NPCs, the main character and all vehicles removed on purpose: the world
    // now spawns no pedestrians, mission givers, parked cars or traffic.
    // The city loads empty; the invisible player anchor is the only entity.
  }

  /** Advance simulation by variable real frame dt (uses fixed 60 Hz internal steps) */
  advance(realDt: number, input: InputState): void {
    const clampedDt = Math.min(realDt, 0.05);
    this.accumulator += clampedDt;
    if(this.phase==='playing'){
      this.pendingUse ||= !!input.useDoor;
      this.pendingDoor ||= !!input.buildingDoor;
    }
    input={...input,useDoor:this.pendingUse,buildingDoor:this.pendingDoor};
    const fixed = BRAND.gameplay.fixedDt;

    // Handle pause & map toggle immediately (once per press)
    if (input.pausePressed && (this.phase === 'playing' || this.phase === 'paused')) {
      this.phase = this.phase === 'paused' ? 'playing' : 'paused';
    }
    if (input.mapPressed && (this.phase === 'playing' || this.phase === 'paused')) {
      if (this.phase === 'paused' && this.menuTab === 'MAP') {
        this.phase = 'playing';
      } else {
        this.phase = 'paused';
        this.menuTab = 'MAP';
      }
    }

    let firstStep = true;
    let stepsRan = 0;
    while (this.accumulator >= fixed) {
      const stepInput: InputState = firstStep
        ? input
        : {
            ...input,
            interactPressed: false,
            attackPressed: false,
            switchWeaponPressed: false,
            cameraCyclePressed: false,
            mapPressed: false,
            doorTogglePressed: false, useDoor:false, buildingDoor:false,
            reloadPressed: false,
            dodgePressed: false,
            lookYawDelta: 0,
            lookPitchDelta: 0,
          };
      this.snapshotPrevState();
      this.fixedStep(fixed, stepInput);
      this.pendingUse=this.pendingDoor=false;
      if (this.wantRenderSnap) {
        // Teleport/root reset happened inside the step: prev := curr so renderer doesn't swoop across the map.
        this.snapshotPrevState();
        this.wantRenderSnap = false;
      }
      this.accumulator -= fixed;
      firstStep = false;
      stepsRan++;
    }
    this.stepsLastAdvance = stepsRan;
    this.renderAlpha = this.phase === 'paused' ? 1 : Math.min(1, Math.max(0, this.accumulator / fixed));
  }

  private fixedStep(rawDt: number, rawInput: InputState): void {
    if (this.phase === 'paused') return;

    const dt = this.phase === 'wasted' ? rawDt * 0.25 : rawDt;
    this.simTime += dt;

    // Day/night clock: 1 game minute per real second (1/60 hour per sec)
    if (this.settings.timePreset === 'auto') {
      this.timeOfDayHours += rawDt / 60;
      if (this.timeOfDayHours >= 24) {
        this.timeOfDayHours -= 24;
        this.dayCount++;
      }
    }

    if (this.helpTimer > 0) this.helpTimer = Math.max(0, this.helpTimer - rawDt);
    if (this.vehicleLabelTimer > 0) this.vehicleLabelTimer = Math.max(0, this.vehicleLabelTimer - rawDt);
    if (this.resprayFlash > 0) this.resprayFlash = Math.max(0, this.resprayFlash - rawDt * 1.4);
    if (this.resprayCooldown > 0) this.resprayCooldown = Math.max(0, this.resprayCooldown - rawDt);
    if (this.fuelCooldown > 0) this.fuelCooldown = Math.max(0, this.fuelCooldown - rawDt);
    if (this.serviceNoticeTimer > 0) {
      this.serviceNoticeTimer = Math.max(0, this.serviceNoticeTimer - rawDt);
      if (this.serviceNoticeTimer <= 0) this.serviceNotice = null;
    }
    if (this.hitVignette > 0) this.hitVignette = Math.max(0, this.hitVignette - rawDt * 2.5);
    if (this.moneyDelta) {
      this.moneyDelta.ttl -= rawDt;
      if (this.moneyDelta.ttl <= 0) this.moneyDelta = null;
    }

    // WASTED / BUSTED countdown & slow-mo living world (no mid-air freeze!)
    if (this.phase === 'wasted' || this.phase === 'busted') {
      this.wastedBustedTimer -= rawDt;
      for (let i = 0; i < this.vehicles.length; i++) {
        const v = this.vehicles[i];
        stepVehiclePhysics(v, { throttle: 0, steer: 0, handbrake: true, horn: false }, dt, this.layout.colliders, this.emit, false);
      }
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;
        s.vy -= 9.8 * dt;
        s.ttl -= dt;
        if (s.ttl <= 0) this.sparks.splice(i, 1);
      }
      updateCamera(this.camera, this.player, null, this.phase, 0, 0, this.settings.invertLook, rawDt, this.layout.colliders);
      if (this.wastedBustedTimer <= 0) {
        this.respawnAfterDown();
      }
      return;
    }

    this.stats.timePlayedSec += rawDt;

    const currentVehicle =
      this.player.inVehicleId !== null
        ? this.vehicles.find((v) => v.id === this.player.inVehicleId) ?? null
        : null;

    // Select manual input or ?demo=1 autonomous bot input
    const input = this.demoMode
      ? computeDemoBotInput(
          this.demoBot,
          this.player,
          currentVehicle,
          this.mission,
          this.wanted,
          this.roadGraph,
          this.camera.yaw,
          dt,
        )
      : rawInput;

    const station=stationAt(this.player.x,this.player.z);
    if(!currentVehicle && !this.access.inside && station>=0 && (input.useDoor||input.buildingDoor)){
      const dest=stops[(station+(input.useDoor?1:2))%3];
      const dx=dest.x-this.player.x,dz=dest.z-this.player.z,dy=dest.y-this.player.y;
      Object.assign(this.player,{x:dest.x,z:dest.z,y:dest.y,vx:0,vz:0,vy:0,onGround:true});
      this.camera.x+=dx;this.camera.z+=dz;this.camera.y+=dy;
      this.camera.lookX+=dx;this.camera.lookZ+=dz;this.camera.lookY+=dy;
      this.wantRenderSnap=true;
      return;
    }
    if(!currentVehicle && this.player.enteringVehicleId===null && this.access.step(this.player,input,dt))return;
    // Cycle camera distance
    if (input.cameraCyclePressed) {
      this.camera.distanceMode = (this.camera.distanceMode + 1) % 3;
    }

    // Select weapon directly (keys 1-8) or cycle (Q)
    if (this.player.inVehicleId === null) {
      if (input.selectWeaponSlot && input.selectWeaponSlot >= 1 && input.selectWeaponSlot <= WEAPON_ORDER.length) {
        this.equipWeapon(WEAPON_ORDER[input.selectWeaponSlot - 1]);
      } else if (input.switchWeaponPressed) {
        const curIdx = WEAPON_ORDER.indexOf(this.player.weapon);
        const nextIdx = (curIdx + 1) % WEAPON_ORDER.length;
        this.equipWeapon(WEAPON_ORDER[nextIdx]);
      }
    }

    // Manual reload (R) for any gun
    const curWspec = WEAPON_SPECS[this.player.weapon];
    if (
      input.reloadPressed &&
      this.player.inVehicleId === null &&
      curWspec.isGun &&
      this.player.reloadTimer <= 0 &&
      this.player.ammo < this.player.maxAmmo
    ) {
      this.player.reloadTimer = curWspec.reloadSec;
      this.emit({ type: 'reload' });
    }

    // Enter / exit vehicle (safe multi-side collider check on exit!)
    if (input.interactPressed) {
      if (currentVehicle) {
        const spec = VEHICLE_SPECS[currentVehicle.kind];
        const spd = Math.hypot(currentVehicle.vx, currentVehicle.vz);
        const sideDist = spec.width * 0.72 + 0.85;
        const backDist = spec.length * 0.65 + 0.9;
        const sinY = Math.sin(currentVehicle.yaw);
        const cosY = Math.cos(currentVehicle.yaw);
        const candidates = [
          { x: currentVehicle.x - cosY * sideDist, z: currentVehicle.z + sinY * sideDist }, // left door
          { x: currentVehicle.x + cosY * sideDist, z: currentVehicle.z - sinY * sideDist }, // right door
          { x: currentVehicle.x - sinY * backDist, z: currentVehicle.z - cosY * backDist }, // rear
          { x: currentVehicle.x + sinY * backDist, z: currentVehicle.z + cosY * backDist }, // front
        ];
        let exitPos = candidates[0];
        for (const cand of candidates) {
          let blocked = false;
          for (const c of this.layout.colliders) {
            if (cand.x > c.minX - 0.5 && cand.x < c.maxX + 0.5 && cand.z > c.minZ - 0.5 && cand.z < c.maxZ + 0.5) {
              blocked = true;
              break;
            }
          }
          if (!blocked) {
            exitPos = cand;
            break;
          }
        }
        this.player.inVehicleId = null;
        this.player.x = exitPos.x;
        this.player.z = exitPos.z;
        resolvePlayerCollisions(this.player, this.layout.colliders);
        this.player.y = getGroundHeight(this.player.x, this.player.z);
        currentVehicle.driverType = 'none';
        currentVehicle.hornOn = false;
        currentVehicle.doorTargetL = 1;
        currentVehicle.doorHoldTimerL = 1.6;
        this.emit({ type: 'door' });
        if (spd > 9.5) {
          this.player.pose = 'tumble';
          this.player.knockedTimer = 1.0;
          this.player.vx = currentVehicle.vx * 0.55;
          this.player.vz = currentVehicle.vz * 0.55;
          this.damagePlayer(8, 'car');
        } else {
          this.player.pose = 'idle';
          this.player.vx = 0;
          this.player.vz = 0;
        }
      } else if (this.player.enteringVehicleId === null) {
        const near = findNearestEnterableVehicle(this.player, this.vehicles, 5.8);
        if (near) {
          const wasCop = near.kind === 'sentry_cruiser' || near.driverType === 'police';
          const hadCivilian = near.driverType === 'civilian';
          if (near.driverType === 'civilian' || near.driverType === 'police') {
            dragOutDriver(near, this.peds, this.nextPedIdFn);
          }
          near.driverType = 'player';
          near.parked = false;
          near.doorTargetL = 1; // GTA-style driver door swings open as Nico approaches!
          near.doorHoldTimerL = 1.2;
          this.player.enteringVehicleId = near.id;
          this.player.enterTimer = 0;
          this.stats.carsStolen++;
          this.lastVehicleName = VEHICLE_SPECS[near.kind].name;
          this.vehicleLabelTimer = 3.2;

          if (wasCop) {
            raiseWanted(this.wanted, this.stats, Math.max(this.wanted.stars, 2), this.player.x, this.player.z);
          } else if (hadCivilian && hasNearbyWitness(this.player.x, this.player.z, this.peds, this.vehicles, 45)) {
            raiseWanted(this.wanted, this.stats, 1, this.player.x, this.player.z);
          }
        }
      }
    }

    // Step player or vehicle
    const activeVeh =
      this.player.inVehicleId !== null
        ? this.vehicles.find((v) => v.id === this.player.inVehicleId) ?? null
        : null;

    if (activeVeh) {
      if (input.hornHeld) {
        if (!activeVeh.hornOn) this.emit({ type: 'horn' });
      }
      const moved = stepVehiclePhysics(
        activeVeh,
        {
          throttle: input.forward,
          steer: input.right,
          handbrake: input.jumpOrBrake,
          horn: input.hornHeld,
        },
        dt,
        this.layout.colliders,
        this.emit,
        true,
      );
      this.stats.distanceMeters += moved;
      this.player.x = activeVeh.x;
      this.player.y = activeVeh.y;
      this.player.z = activeVeh.z;
      this.player.yaw = activeVeh.yaw;
      this.player.pose = 'drive';

      // Respray & Palmera Fuel drive-in checks
      this.checkRespray(activeVeh);
      this.checkFuelStation(activeVeh);
    } else {
      const moved = stepPlayerOnFoot(
        this.player,
        input,
        this.camera.yaw,
        dt,
        this.layout.colliders,
        this.vehicles,
        this.emit,
        this.simTime,
      );
      this.stats.distanceMeters += moved;
    }

    // Manual GTA-style vehicle door toggle (K key) when in or near any car/bus!
    if (input.doorTogglePressed) {
      const targetV = currentVehicle ?? findNearestEnterableVehicle(this.player, this.vehicles, 5.5);
      if (targetV) {
        const nextOpen = (targetV.doorTargetL ?? 0) > 0.5 ? 0 : 1;
        targetV.doorTargetL = nextOpen;
        targetV.doorTargetR = nextOpen;
        targetV.doorHoldTimerL = nextOpen ? 999 : 0;
        targetV.doorHoldTimerR = nextOpen ? 999 : 0;
        this.emit({ type: 'door' });
      }
    }

    // Step AI vehicles (traffic + police pursuit) + smooth GTA door open/close animation!
    for (let i = 0; i < this.vehicles.length; i++) {
      const v = this.vehicles[i];
      if ((v.doorHoldTimerL ?? 0) > 0 && (v.doorHoldTimerL ?? 0) < 500) {
        v.doorHoldTimerL = Math.max(0, (v.doorHoldTimerL ?? 0) - dt);
        if (v.doorHoldTimerL <= 0 && this.player.enteringVehicleId !== v.id) {
          v.doorTargetL = 0;
        }
      }
      if ((v.doorHoldTimerR ?? 0) > 0 && (v.doorHoldTimerR ?? 0) < 500) {
        v.doorHoldTimerR = Math.max(0, (v.doorHoldTimerR ?? 0) - dt);
        if (v.doorHoldTimerR <= 0) {
          v.doorTargetR = 0;
        }
      }
      if (v.driverType === 'player' && Math.abs(v.speed) > 4.0 && (v.doorHoldTimerL ?? 0) < 500) {
        v.doorTargetL = 0;
        v.doorTargetR = 0;
      }
      const dStep = dt * 6.5;
      const curL = v.doorOpenL ?? 0;
      const curR = v.doorOpenR ?? 0;
      v.doorOpenL = curL + ((v.doorTargetL ?? 0) - curL) * Math.min(1, dStep);
      v.doorOpenR = curR + ((v.doorTargetR ?? 0) - curR) * Math.min(1, dStep);

      if (activeVeh && v.id === activeVeh.id) continue;
      if (v.driverType === 'police' && this.wanted.stars > 0 && !v.wrecked) {
        const ai = computePoliceCarInput(v, this.player, this.player.x, this.player.z, this.wanted.stars, dt);
        stepVehiclePhysics(v, ai, dt, this.layout.colliders, this.emit, false);
      } else if (v.driverType === 'civilian' || (v.driverType === 'police' && this.wanted.stars === 0)) {
        v.sirenOn = false;
        const ai = computeTrafficInput(v, this.vehicles, this.player, this.roadGraph, dt, this.rng);
        stepVehiclePhysics(v, ai, dt, this.layout.colliders, this.emit, false);
      } else {
        // Unoccupied / parked car gently coasts to halt
        stepVehiclePhysics(v, { throttle: 0, steer: 0, handbrake: true, horn: false }, dt, this.layout.colliders, this.emit, false);
      }
    }

    // Vehicle-to-vehicle collisions
    const impact = resolveVehicleCollisions(this.vehicles, activeVeh?.id ?? null, this.emit);
    if (impact > 7) {
      this.camera.shake = Math.min(1, impact / 22);
    }

    // Pedestrians + clean permanent despawn of defeated non-mission NPCs after 18 s (never revives!)
    for (let i = this.peds.length - 1; i >= 0; i--) {
      const p = this.peds[i];
      stepPedestrian(p, this.player, dt, this.layout.colliders);
      if (!p.alive && p.role !== 'marco' && (p.deadTimer ?? 0) > 18) {
        this.peds.splice(i, 1);
      }
    }

    // Vehicle vs Pedestrian hits
    checkVehiclePedHits(this.vehicles, this.peds, activeVeh?.id ?? null, this.wanted, this.stats, this.player, this.emit);

    // Combat (true 3D camera-reticle raycast aiming!)
    updateSoftLockOn(this.player, this.peds, this.camera, this.layout.colliders);
    const combatCtx: CombatContext = {
      player: this.player,
      peds: this.peds,
      vehicles: this.vehicles,
      wanted: this.wanted,
      stats: this.stats,
      tracers: this.tracers,
      sparks: this.sparks,
      colliders: this.layout.colliders,
      timeNow: this.simTime,
      nextFxId: this.nextFxIdFn,
      emit: this.emit,
      onDamagePlayer: (amt, src) => this.damagePlayer(amt, src),
      onBusted: () => this.triggerBusted(),
    };
    if (input.attackPressed || (input.attackHeld && WEAPON_SPECS[this.player.weapon].isAutomatic)) {
      performPlayerAttack(combatCtx, this.camera);
    }
    stepCopCombat(combatCtx, dt);

    // Wanted stars & police spawns (now with real building LOS occlusion!)
    stepWantedSystem(
      this.wanted,
      this.player,
      this.vehicles,
      this.peds,
      this.layout.colliders,
      dt,
      this.nextVehicleId,
      this.nextPedIdFn,
      this.rng,
    );

    // Story Missions
    const missionCtx: MissionContext = {
      mission: this.mission,
      player: this.player,
      vehicles: this.vehicles,
      peds: this.peds,
      pickups: this.pickups,
      wanted: this.wanted,
      stats: this.stats,
      addMoney: this.addMoney,
      nextVehicleId: this.nextVehicleId,
      nextPedId: this.nextPedIdFn,
      nextPickupId: this.nextPickupIdFn,
      emit: this.emit,
    };
    stepMissions(missionCtx, dt);

    // Emit smoke/ember particles on wrecked or drifting vehicles
    this.smokeAccum += dt;
    if (this.smokeAccum >= 0.08) {
      this.smokeAccum = 0;
      for (let i = 0; i < this.vehicles.length; i++) {
        const v = this.vehicles[i];
        if (v.wrecked) {
          this.sparks.push({
            id: this.nextFxIdFn(),
            x: v.x + Math.sin(v.yaw) * 1.1 + (this.rng() - 0.5) * 0.4,
            y: v.y + 1.0,
            z: v.z + Math.cos(v.yaw) * 1.1 + (this.rng() - 0.5) * 0.4,
            vx: (this.rng() - 0.5) * 1.1,
            vy: 3.2 + this.rng() * 1.8,
            vz: (this.rng() - 0.5) * 1.1,
            ttl: 0.9,
            color: this.rng() < 0.25 ? '#ff7a29' : '#2d3036',
          });
        } else if (activeVeh && v.id === activeVeh.id && Math.abs(v.speed) > 6 && (input.jumpOrBrake || Math.abs(v.vx * Math.cos(v.yaw) - v.vz * Math.sin(v.yaw)) > 3.2)) {
          for (const sx of [-0.78, 0.78]) {
            const wx = v.x - Math.sin(v.yaw) * 1.35 + Math.cos(v.yaw) * sx;
            const wz = v.z - Math.cos(v.yaw) * 1.35 - Math.sin(v.yaw) * sx;
            this.sparks.push({
              id: this.nextFxIdFn(),
              x: wx,
              y: v.y + 0.16,
              z: wz,
              vx: (this.rng() - 0.5) * 0.8,
              vy: 1.2 + this.rng() * 0.7,
              vz: (this.rng() - 0.5) * 0.8,
              ttl: 0.38,
              color: '#d8dbe0',
            });
          }
        }
      }
    }

    // FX lifetimes
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      this.tracers[i].ttl -= dt;
      if (this.tracers[i].ttl <= 0) this.tracers.splice(i, 1);
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      s.vy -= (s.kind === 'shell' ? 12.5 : 9.8) * dt;
      if (s.kind === 'shell') {
        s.rot = (s.rot ?? 0) + dt * 22;
        const gy = getGroundHeight(s.x, s.z) + 0.03;
        if (s.y < gy) {
          s.y = gy;
          s.vy = Math.abs(s.vy) * 0.35;
          s.vx *= 0.65;
          s.vz *= 0.65;
        }
      }
      s.ttl -= dt;
      if (s.ttl <= 0) this.sparks.splice(i, 1);
    }

    // Update GPS route periodically
    this.gpsTimer -= rawDt;
    if (this.gpsTimer <= 0) {
      this.gpsTimer = 0.45;
      this.refreshGpsRoute();
    }

    // Update camera
    updateCamera(
      this.camera,
      this.player,
      activeVeh,
      this.phase,
      input.lookYawDelta,
      input.lookPitchDelta,
      this.settings.invertLook,
      rawDt,
      this.layout.colliders,
    );
  }

  private checkRespray(v: VehicleState): void {
    if (this.resprayCooldown > 0) return;
    const lot = getSpecialLot('respray');
    if (dist(v.x, v.z, lot.zoneCenter.x, lot.zoneCenter.z) < lot.zoneRadius && Math.abs(v.speed) < 15) {
      if (this.wanted.stars > 0 || v.hp < v.maxHp * 0.98) {
        if (this.money < BRAND.economy.resprayCost) {
          this.serviceNotice = `Need $${BRAND.economy.resprayCost} for Respray.`;
          this.serviceNoticeTimer = 2.0;
          return;
        }
        const nextColors = RESPRAY_COLORS.filter((c) => c !== v.color);
        const newColor = pick(this.rng, nextColors.length ? nextColors : RESPRAY_COLORS);
        repairAndResprayVehicle(v, newColor);
        clearWanted(this.wanted);
        this.addMoney(-BRAND.economy.resprayCost);
        this.stats.respraysUsed++;
        this.resprayFlash = 1.0;
        this.resprayCooldown = 5.0;
        this.emit({ type: 'respray' });
      }
    }
  }

  private checkFuelStation(v: VehicleState): void {
    if (this.fuelCooldown > 0) return;
    const lot = getSpecialLot('gas_station');
    if (dist(v.x, v.z, lot.zoneCenter.x, lot.zoneCenter.z) < lot.zoneRadius && Math.abs(v.speed) < 10) {
      if (v.hp < v.maxHp * 0.98 || this.player.health < this.player.maxHealth) {
        if (this.money < BRAND.economy.fuelCost) {
          this.serviceNotice = `Need $${BRAND.economy.fuelCost} for Fuel & Service.`;
          this.serviceNoticeTimer = 2.0;
          return;
        }
        v.hp = v.maxHp;
        v.wrecked = false;
        this.player.health = this.player.maxHealth;
        this.addMoney(-BRAND.economy.fuelCost);
        this.resprayFlash = 0.4;
        this.fuelCooldown = 5.0;
        this.serviceNotice = 'Vehicle repaired & topped up!';
        this.serviceNoticeTimer = 2.2;
        this.emit({ type: 'refuel' });
      }
    }
  }

  private damagePlayer(amount: number, source: 'bullet' | 'punch' | 'car'): void {
    if (this.phase !== 'playing') return;
    // John Wick dodge roll brief i-frames against bullets/punches!
    if (this.player.dodgeTimer > 0.12 && source !== 'car') return;
    let rem = amount;
    if (this.player.blocking && source !== 'car') {
      rem *= 0.25; // Street Fighter guard reduces incoming damage by 75%!
      this.emit({ type: 'block' });
    }
    this.player.lastDamageTime = this.simTime;
    this.hitVignette = Math.min(1, this.hitVignette + (this.player.blocking ? 0.2 : 0.55));
    this.camera.shake = Math.min(1, this.camera.shake + (this.player.blocking ? 0.1 : 0.25));
    if (this.player.armour > 0) {
      const absorbed = Math.min(this.player.armour, rem * 0.7);
      this.player.armour -= absorbed;
      rem -= absorbed;
    }
    this.player.health = Math.max(0, this.player.health - rem);
    if (this.player.health <= 0) {
      this.triggerWasted();
    }
  }

  private triggerWasted(): void {
    this.phase = 'wasted';
    this.player.pose = 'knocked';
    this.player.inVehicleId = null;
    this.wastedBustedTimer = 3.8;
    this.stats.timesWasted++;
    if (this.mission.activeId) {
      failMission(this.makeMissionCtx(), 'You were wasted.');
    }
    this.emit({ type: 'wasted' });
  }

  private triggerBusted(): void {
    if (this.phase !== 'playing') return;
    this.phase = 'busted';
    this.player.pose = 'hands_up';
    this.player.inVehicleId = null;
    this.wastedBustedTimer = 3.2;
    this.stats.timesBusted++;
    if (this.mission.activeId) {
      failMission(this.makeMissionCtx(), 'You were busted.');
    }
    this.emit({ type: 'busted' });
  }

  private respawnAfterDown(): void {
    const wasWasted = this.phase === 'wasted';
    const dest = wasWasted ? getSpecialLot('hospital').spawnPos : getSpecialLot('police').spawnPos;
    const fee = wasWasted
      ? BRAND.economy.hospitalBill
      : BRAND.economy.bailCostBase * Math.max(1, this.wanted.stars);
    this.addMoney(-fee);
    clearWanted(this.wanted);
    this.player.x = dest.x;
    this.player.z = dest.z;
    this.player.y = getGroundHeight(dest.x, dest.z);
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.vz = 0;
    this.player.health = this.player.maxHealth;
    this.player.armour = wasWasted ? 0 : 25;
    this.player.pose = 'idle';
    this.player.inVehicleId = null;
    this.player.enteringVehicleId = null;
    this.phase = 'playing';
    this.wantRenderSnap = true;
  }

  private makeMissionCtx(): MissionContext {
    return {
      mission: this.mission,
      player: this.player,
      vehicles: this.vehicles,
      peds: this.peds,
      pickups: this.pickups,
      wanted: this.wanted,
      stats: this.stats,
      addMoney: this.addMoney,
      nextVehicleId: this.nextVehicleId,
      nextPedId: this.nextPedIdFn,
      nextPickupId: this.nextPickupIdFn,
      emit: this.emit,
    };
  }

  private refreshGpsRoute(): void {
    if (this.mission.activeId && this.mission.targetPos) {
      this.gpsRoute = this.roadGraph.findRoute(
        this.player.x,
        this.player.z,
        this.mission.targetPos.x,
        this.mission.targetPos.z,
      );
      this.gpsColor = BRAND.colors.hudGold;
    } else if (this.waypoint) {
      this.gpsRoute = this.roadGraph.findRoute(
        this.player.x,
        this.player.z,
        this.waypoint.x,
        this.waypoint.z,
      );
      this.gpsColor = BRAND.colors.hudPurple;
    } else {
      this.gpsRoute = [];
    }
  }

  setWaypoint(pos: Vec2 | null): void {
    this.waypoint = pos;
    this.refreshGpsRoute();
  }

  setMenuTab(tab: MenuTab): void {
    this.menuTab = tab;
  }

  setPaused(paused: boolean): void {
    if (this.phase === 'wasted' || this.phase === 'busted') return;
    this.phase = paused ? 'paused' : 'playing';
  }

  updateSettings(patch: Partial<SettingsState>): void {
    this.settings = { ...this.settings, ...patch };
  }

  resetNewGame(): void {
    this.access=new Access(this.layout.colliders);
    this.money = BRAND.economy.startMoney;
    this.mission.completedIds = [];
    this.mission.activeId = null;
    this.mission.outcome = null;
    this.mission.subtitle = [];
    this.mission.targetPos = null;
    this.stats = {
      timePlayedSec: 0,
      distanceMeters: 0,
      carsStolen: 0,
      peopleKnockedDown: 0,
      shotsFired: 0,
      maxStars: 0,
      timesWasted: 0,
      timesBusted: 0,
      respraysUsed: 0,
    };
    clearWanted(this.wanted);
    this.player.x = PLAYER_START.x;
    this.player.z = PLAYER_START.z;
    this.player.y = getGroundHeight(PLAYER_START.x, PLAYER_START.z);
    this.player.inVehicleId = null;
    this.player.health = this.player.maxHealth;
    this.player.armour = 50;
    this.player.ammo = this.player.maxAmmo;
    this.player.reloadTimer = 0;
    this.phase = 'playing';
    this.waypoint = null;
    this.gpsRoute = [];
    this.wantRenderSnap = true;
  }

  equipWeapon(w: WeaponId): void {
    if (this.player.weapon === w) return;
    this.player.weaponAmmo[this.player.weapon] = this.player.ammo;
    this.player.weapon = w;
    this.player.reloadTimer = 0;
    const spec = WEAPON_SPECS[w];
    this.player.maxAmmo = spec.magSize;
    this.player.ammo = spec.isGun ? (this.player.weaponAmmo[w] ?? spec.magSize) : 0;
    this.player.fireCooldown = 0.08;
    this.player.comboStep = 0;
  }

  updateAppearance(patch: Partial<Pick<PlayerState, 'gender' | 'hairStyle' | 'outfitId' | 'shirtColor' | 'pantsColor' | 'garmentColor' | 'skinColor' | 'hairColor' | 'shoeColor'>>): void {
    if (patch.gender !== undefined) this.player.gender = patch.gender;
    if (patch.hairStyle !== undefined) this.player.hairStyle = patch.hairStyle;
    if (patch.outfitId !== undefined) {
      this.player.outfitId = patch.outfitId;
      const odef = getOutfitDef(patch.outfitId);
      if (patch.shirtColor === undefined) this.player.shirtColor = odef.topColor;
      if (patch.pantsColor === undefined) this.player.pantsColor = odef.bottomColor;
      if (patch.garmentColor === undefined) this.player.garmentColor = odef.garmentColor ?? odef.topColor;
      if (patch.shoeColor === undefined) this.player.shoeColor = odef.shoeColor;
      if (odef.hairOverride) this.player.hairStyle = odef.hairOverride;
    }
    if (patch.shirtColor !== undefined) this.player.shirtColor = patch.shirtColor;
    if (patch.pantsColor !== undefined) this.player.pantsColor = patch.pantsColor;
    if (patch.garmentColor !== undefined) this.player.garmentColor = patch.garmentColor;
    if (patch.skinColor !== undefined) this.player.skinColor = patch.skinColor;
    if (patch.hairColor !== undefined) this.player.hairColor = patch.hairColor;
    if (patch.shoeColor !== undefined) this.player.shoeColor = patch.shoeColor;
  }

  getSaveData(): SaveData {
    return {
      money: this.money,
      completedIds: [...this.mission.completedIds],
      stats: { ...this.stats },
      settings: { ...this.settings },
      timeOfDayHours: this.timeOfDayHours,
      dayCount: this.dayCount,
      weapon: this.player.weapon,
      ammo: this.player.ammo,
      health: this.player.health,
      armour: this.player.armour,
      gender: this.player.gender,
      hairStyle: this.player.hairStyle,
      outfitId: this.player.outfitId,
      shirtColor: this.player.shirtColor,
      pantsColor: this.player.pantsColor,
      garmentColor: this.player.garmentColor,
      skinColor: this.player.skinColor,
      hairColor: this.player.hairColor,
    };
  }

  getHudSnapshot(): HudSnapshot {
    const activeVeh =
      this.player.inVehicleId !== null
        ? this.vehicles.find((v) => v.id === this.player.inVehicleId) ?? null
        : null;

    // Context prompt (includes Respray & Palmera Fuel prompts!)
    let contextPrompt: string | null = (!activeVeh && this.access.prompt) || this.serviceNotice;
    if (!contextPrompt && activeVeh && this.phase === 'playing') {
      const rsLot = getSpecialLot('respray');
      const fuelLot = getSpecialLot('gas_station');
      if (dist(activeVeh.x, activeVeh.z, rsLot.zoneCenter.x, rsLot.zoneCenter.z) < rsLot.zoneRadius * 2.2) {
        contextPrompt = BRAND.words.resprayPrompt;
      } else if (dist(activeVeh.x, activeVeh.z, fuelLot.zoneCenter.x, fuelLot.zoneCenter.z) < fuelLot.zoneRadius * 2.0) {
        contextPrompt = BRAND.words.fuelPrompt;
      }
    } else if (!contextPrompt && !activeVeh && this.phase === 'playing' && this.player.enteringVehicleId === null) {
      const near = findNearestEnterableVehicle(this.player, this.vehicles, 5.5);
      if (near) {
        contextPrompt = BRAND.words.pressEnterVehicle;
      } else {
        for (const m of MISSIONS) {
          if (!this.mission.activeId && dist(this.player.x, this.player.z, m.markerPos.x, m.markerPos.z) < 6) {
            contextPrompt = `Walk into marker to start ${m.title}`;
            break;
          }
        }
      }
    }

    const stop=stationAt(this.player.x,this.player.z);
    if(stop>=0&&!activeVeh&&!this.access.inside)contextPrompt=stops[stop].name+' · E to '+stops[(stop+1)%3].name+' · B to '+stops[(stop+2)%3].name;
    // Blips for radar & map
    const blips: RadarBlip[] = [];
    for (const lot of SPECIAL_LOTS) {
      if (lot.blipLetter) {
        blips.push({
          id: `lot_${lot.id}`,
          x: lot.zoneCenter.x,
          z: lot.zoneCenter.z,
          kind: lot.id === 'respray' ? 'respray' : lot.id === 'gas_station' ? 'fuel' : lot.id === 'hospital' ? 'hospital' : 'police',
          label: lot.blipLetter,
          color: lot.blipColor ?? '#ffffff',
        });
      }
    }
    if (!this.mission.activeId) {
      for (const m of MISSIONS) {
        blips.push({
          id: `mission_${m.id}`,
          x: m.markerPos.x,
          z: m.markerPos.z,
          kind: 'giver',
          label: m.giverLetter,
          color: this.mission.completedIds.includes(m.id) ? '#a6c7a8' : '#f0c850',
        });
      }
    }
    // Active cops flashing red/blue
    for (const v of this.vehicles) {
      if (v.kind === 'sentry_cruiser' && v.driverType === 'police' && this.wanted.stars > 0 && !v.wrecked) {
        blips.push({
          id: `copcar_${v.id}`,
          x: v.x,
          z: v.z,
          kind: 'cop',
          color: '#c8262e',
          flashing: true,
        });
      }
    }
    // Mission target
    if (this.mission.activeId && this.mission.targetPos) {
      const colorMap = {
        yellow: BRAND.colors.hudGold,
        blue: BRAND.colors.hudBlue,
        red: BRAND.colors.hudRed,
        green: BRAND.colors.hudGreen,
      };
      blips.push({
        id: 'mission_target',
        x: this.mission.targetPos.x,
        z: this.mission.targetPos.z,
        kind: this.mission.activeId === 'rush_hour' && this.mission.stage === 1 ? 'checkpoint' : 'target',
        color: colorMap[this.mission.targetColor],
      });
    }
    if (this.waypoint) {
      blips.push({
        id: 'waypoint',
        x: this.waypoint.x,
        z: this.waypoint.z,
        kind: 'waypoint',
        color: BRAND.colors.hudPurple,
      });
    }

    // Mission timer / progress rows
    let missionProgressRow: HudSnapshot['missionProgressRow'] = null;
    let missionTimeRow: HudSnapshot['missionTimeRow'] = null;
    if (this.mission.activeId === 'rush_hour' && this.mission.stage === 1) {
      missionProgressRow = {
        label: BRAND.words.checkpoint,
        value: `${this.mission.checkpointIndex}/${this.mission.checkpoints.length}`,
      };
      const rem = Math.max(0, (this.mission.timeLimit ?? 95) - this.mission.timer);
      missionTimeRow = {
        label: BRAND.words.time.toUpperCase(),
        value: formatTimeMMSS(rem),
        urgent: rem < 15,
      };
    }

    return {
      phase: this.phase,
      menuTab: this.menuTab,
      timeOfDayHours: this.timeOfDayHours,
      dayCount: this.dayCount,
      money: this.money,
      moneyDelta: this.moneyDelta ? { ...this.moneyDelta } : null,
      health: this.player.health,
      maxHealth: this.player.maxHealth,
      armour: this.player.armour,
      maxArmour: this.player.maxArmour,
      weapon: this.player.weapon,
      ammo: this.player.ammo,
      maxAmmo: this.player.maxAmmo,
      reloading: this.player.reloadTimer > 0,
      comboCount: this.player.comboCount,
      comboTimer: this.player.comboTimer,
      comboBanner: this.player.comboBanner,
      blocking: this.player.blocking,
      dodging: this.player.dodgeTimer > 0,
      gender: this.player.gender,
      hairStyle: this.player.hairStyle,
      outfitId: this.player.outfitId,
      shirtColor: this.player.shirtColor,
      pantsColor: this.player.pantsColor,
      garmentColor: this.player.garmentColor,
      skinColor: this.player.skinColor,
      hairColor: this.player.hairColor,
      stars: this.wanted.stars,
      starsFlashing: this.wanted.flashing,
      evading: this.wanted.evading,
      districtName: getDistrictNameAt(this.player.x, this.player.z),
      streetName: getNearestStreetName(this.player.x, this.player.z),
      vehicleName: activeVeh ? VEHICLE_SPECS[activeVeh.kind].name : this.lastVehicleName,
      vehicleLabelTimer: this.vehicleLabelTimer,
      vehicleSpeedKmh: activeVeh ? Math.round(Math.abs(activeVeh.speed) * 3.6) : 0,
      inVehicle: Boolean(activeVeh),
      playerX: this.player.x,
      playerZ: this.player.z,
      playerYaw: this.player.yaw,
      cameraYaw: this.camera.yaw,
      reticleVisible: !activeVeh && WEAPON_SPECS[this.player.weapon].isGun && this.phase === 'playing',
      reticleRed: this.player.lockTargetIsCop,
      reticleLocked: this.player.lockTargetId !== null,
      helpTimer: this.helpTimer,
      contextPrompt,
      subtitle: this.mission.subtitle,
      titleCard:
        this.mission.titleCardTimer > 0
          ? {
              title: this.mission.titleCardText,
              sub: this.mission.titleCardSub,
              timer: this.mission.titleCardTimer,
            }
          : null,
      missionOutcome: this.mission.outcome ? { ...this.mission.outcome } : null,
      activeMissionId: this.mission.activeId,
      missionTitle: this.mission.activeId ? getMissionDef(this.mission.activeId).title : null,
      missionProgressRow,
      missionTimeRow,
      wastedBustedTimer: this.wastedBustedTimer,
      blips,
      gpsRoute: this.gpsRoute,
      gpsColor: this.gpsColor,
      waypoint: this.waypoint,
      completedIds: [...this.mission.completedIds],
      stats: { ...this.stats },
      settings: { ...this.settings },
      demoMode: this.demoMode,
      demoLabel: this.demoBot.phaseLabel,
      resprayFlash: this.resprayFlash,
      hitVignette: this.hitVignette,
    };
  }
}
