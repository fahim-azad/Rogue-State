import { BRAND, type MenuTab } from './brand';
import {
  BLOCK_COORDS,
  LANE_OFFSET,
  PLAYER_START,
  ROAD_COORDS,
  SPECIAL_LOTS,
  getDistrictNameAt,
  getNearestStreetName,
  getSpecialLot,
} from './data/city';
import { MISSIONS, getMissionDef } from './data/missions';
import { CIVILIAN_PALETTES, MISSION_GIVERS, PLAYER_APPEARANCE } from './data/people';
import { RESPRAY_COLORS, TRAFFIC_KINDS, VEHICLE_SPECS } from './data/vehicles';
import { getSidewalkCorner, stepPedestrian } from './entities/pedestrian';
import { dragOutDriver, findNearestEnterableVehicle, stepPlayerOnFoot } from './entities/player';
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
  VehicleKind,
  VehicleState,
  WantedState,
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

export class GameEngine {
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
  hitVignette = 0;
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

  constructor(opts: EngineOptions = {}) {
    this.rng = createRng(987654);
    this.layout = buildCityLayout(202604);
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
    if (opts.startHour !== undefined && Number.isFinite(opts.startHour)) {
      this.timeOfDayHours = ((opts.startHour % 24) + 24) % 24;
    }

    this.player = {
      x: PLAYER_START.x,
      y: 0,
      z: PLAYER_START.z,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: PLAYER_START.yaw,
      onGround: true,
      health: BRAND.gameplay.healthMax,
      maxHealth: BRAND.gameplay.healthMax,
      armour: 50,
      maxArmour: BRAND.gameplay.armourMax,
      weapon: 'fists',
      ammo: 48,
      maxAmmo: 48,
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
      shirtColor: PLAYER_APPEARANCE.shirtColor,
      pantsColor: PLAYER_APPEARANCE.pantsColor,
      skinColor: PLAYER_APPEARANCE.skinColor,
      hairColor: PLAYER_APPEARANCE.hairColor,
      muzzleFlashTimer: 0,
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
    // 3 Mission givers standing at their yellow markers
    const giverDefs = [
      { key: 'rico' as const, mission: getMissionDef('hot_wheels') },
      { key: 'dee' as const, mission: getMissionDef('rush_hour') },
      { key: 'vince' as const, mission: getMissionDef('debt_collector') },
    ];
    for (const g of giverDefs) {
      const app = MISSION_GIVERS[g.key];
      this.peds.push({
        id: this.nextPedIdFn(),
        role: 'giver',
        name: app.name,
        x: g.mission.markerPos.x + 1.8,
        y: 0,
        z: g.mission.markerPos.z - 1.2,
        vx: 0,
        vz: 0,
        yaw: 0,
        hp: 100,
        maxHp: 100,
        alive: true,
        pose: 'idle',
        knockedTimer: 0,
        fleeTimer: 0,
        fleeFromX: 0,
        fleeFromZ: 0,
        walkPhase: 0,
        shirtColor: app.shirtColor,
        pantsColor: app.pantsColor,
        skinColor: app.skinColor,
        hairColor: app.hairColor,
        loopBlockIndex: 0,
        loopCorner: 0,
        loopDir: 1,
        speed: 0,
        shootCooldown: 0,
        punchCooldown: 0,
        hitFlash: 0,
        giverLetter: app.letter,
      });
    }

    // ~36 pedestrians walking sidewalk loops around city blocks
    const pedCount = 36;
    for (let i = 0; i < pedCount; i++) {
      // Spread densely near Downtown / Palmera Park / Palm Beach / Mercado
      const blockIdx = (i * 7 + 19) % 64;
      const corner = i % 4;
      const pos = getSidewalkCorner(blockIdx, corner);
      this.peds.push({
        id: this.nextPedIdFn(),
        role: 'civilian',
        name: 'Citizen',
        x: pos.x + (this.rng() - 0.5) * 1.4,
        y: 0,
        z: pos.z + (this.rng() - 0.5) * 1.4,
        vx: 0,
        vz: 0,
        yaw: this.rng() * Math.PI * 2,
        hp: 20,
        maxHp: 20,
        alive: true,
        pose: 'walk',
        knockedTimer: 0,
        fleeTimer: 0,
        fleeFromX: 0,
        fleeFromZ: 0,
        walkPhase: this.rng() * Math.PI * 2,
        shirtColor: pick(this.rng, CIVILIAN_PALETTES.shirts),
        pantsColor: pick(this.rng, CIVILIAN_PALETTES.pants),
        skinColor: pick(this.rng, CIVILIAN_PALETTES.skins),
        hairColor: pick(this.rng, CIVILIAN_PALETTES.hairs),
        loopBlockIndex: blockIdx,
        loopCorner: (corner + 1) % 4,
        loopDir: i % 2 === 0 ? 1 : -1,
        speed: 1.55 + this.rng() * 0.65,
        shootCooldown: 0,
        punchCooldown: 0,
        hitFlash: 0,
      });
    }

    // Parked showcase car right near Palmera Park so player can immediately drive
    this.spawnParkedCar('corvo_stallion', BLOCK_COORDS[3] + 10, ROAD_COORDS[5] - LANE_OFFSET, Math.PI / 2, '#d13a2e');
    // Parked patrol car at PCPD station
    const pcpd = getSpecialLot('police');
    this.spawnParkedCar('sentry_cruiser', pcpd.zoneCenter.x + 12, pcpd.zoneCenter.z + 5, Math.PI / 2, '#1e2530');
    // Additional parked cars along curbs across the city
    const parkedSpecs: Array<[VehicleKind, number, number, number]> = [
      ['lumen_coupe', BLOCK_COORDS[4] + 12, ROAD_COORDS[5] + LANE_OFFSET, Math.PI / 2],
      ['imperio_sentra', BLOCK_COORDS[2] - 8, ROAD_COORDS[4] - LANE_OFFSET, -Math.PI / 2],
      ['imperio_cab', BLOCK_COORDS[4] - 12, ROAD_COORDS[4] + LANE_OFFSET, Math.PI / 2],
      ['ridgeback_hauler', BLOCK_COORDS[1] + 5, ROAD_COORDS[2] - LANE_OFFSET, -Math.PI / 2],
      ['kessler_bruiser', BLOCK_COORDS[0] + 12, ROAD_COORDS[5] + LANE_OFFSET, Math.PI / 2],
      ['corvo_stallion', BLOCK_COORDS[5] - 12, ROAD_COORDS[7] + LANE_OFFSET, Math.PI / 2],
      ['imperio_sentra', BLOCK_COORDS[6] + 4, ROAD_COORDS[6] - LANE_OFFSET, -Math.PI / 2],
      ['lumen_coupe', BLOCK_COORDS[3] + 15, ROAD_COORDS[7] - LANE_OFFSET, -Math.PI / 2],
      ['ridgeback_hauler', BLOCK_COORDS[5] + 14, ROAD_COORDS[1] + LANE_OFFSET, Math.PI / 2],
    ];
    for (const [kind, x, z, yaw] of parkedSpecs) {
      this.spawnParkedCar(kind, x, z, yaw, pick(this.rng, VEHICLE_SPECS[kind].colors));
    }

    // ~20 AI driving vehicles on lanes (including 2 cruising patrol cars)
    for (let i = 0; i < 20; i++) {
      const isCop = i === 4 || i === 13;
      const kind: VehicleKind = isCop ? 'sentry_cruiser' : pick(this.rng, TRAFFIC_KINDS);
      const nodeIdx = Math.floor(this.rng() * this.roadGraph.nodes.length);
      const n = this.roadGraph.nodes[nodeIdx];
      const nextId = n.neighbors[Math.floor(this.rng() * n.neighbors.length) % n.neighbors.length];
      const lane = this.roadGraph.getLanePoint(nodeIdx, nextId);
      const midX = (n.x + this.roadGraph.nodes[nextId].x) * 0.5 + (-lane.dz) * LANE_OFFSET;
      const midZ = (n.z + this.roadGraph.nodes[nextId].z) * 0.5 + lane.dx * LANE_OFFSET;
      const yaw = Math.atan2(lane.dx, lane.dz);

      // Don't spawn directly on top of player
      if (dist(midX, midZ, this.player.x, this.player.z) < 16) continue;

      const spec = VEHICLE_SPECS[kind];
      this.vehicles.push({
        id: this.nextVehicleId(),
        kind,
        x: midX,
        y: 0,
        z: midZ,
        yaw,
        speed: 8,
        vx: lane.dx * 8,
        vz: lane.dz * 8,
        steerAngle: 0,
        wheelSpin: 0,
        bodyRoll: 0,
        bodyPitch: 0,
        color: pick(this.rng, spec.colors),
        hp: spec.hp,
        maxHp: spec.hp,
        wrecked: false,
        sirenOn: false,
        hornOn: false,
        driverType: isCop ? 'police' : 'civilian',
        parked: false,
        lockedMission: null,
        aiPath: [nodeIdx, nextId],
        aiTargetNode: nextId,
        aiLaneOffset: LANE_OFFSET,
        aiWaitTimer: 0,
        aiStuckTimer: 0,
        aiOvertakeSide: 0,
        aiOvertakeTimer: 0,
        aiSirenPhase: this.rng() * 6,
        aiOccupants: isCop ? 2 : 1,
        aiPulledUp: false,
        hitFlash: 0,
      });
    }
  }

  private spawnParkedCar(kind: VehicleKind, x: number, z: number, yaw: number, color: string): void {
    const spec = VEHICLE_SPECS[kind];
    this.vehicles.push({
      id: this.nextVehicleId(),
      kind,
      x,
      y: 0,
      z,
      yaw,
      speed: 0,
      vx: 0,
      vz: 0,
      steerAngle: 0,
      wheelSpin: 0,
      bodyRoll: 0,
      bodyPitch: 0,
      color,
      hp: spec.hp,
      maxHp: spec.hp,
      wrecked: false,
      sirenOn: false,
      hornOn: false,
      driverType: 'none',
      parked: true,
      lockedMission: null,
      aiPath: [],
      aiTargetNode: 0,
      aiLaneOffset: 0,
      aiWaitTimer: 0,
      aiStuckTimer: 0,
      aiOvertakeSide: 0,
      aiOvertakeTimer: 0,
      aiSirenPhase: 0,
      aiOccupants: 0,
      aiPulledUp: false,
      hitFlash: 0,
    });
  }

  /** Advance simulation by variable real frame dt (uses fixed 60 Hz internal steps) */
  advance(realDt: number, input: InputState): void {
    const clampedDt = Math.min(realDt, 0.05);
    this.accumulator += clampedDt;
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
            pausePressed: false,
            lookYawDelta: 0,
            lookPitchDelta: 0,
          };
      this.fixedStep(fixed, stepInput);
      this.accumulator -= fixed;
      firstStep = false;
    }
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
    if (this.hitVignette > 0) this.hitVignette = Math.max(0, this.hitVignette - rawDt * 2.5);
    if (this.moneyDelta) {
      this.moneyDelta.ttl -= rawDt;
      if (this.moneyDelta.ttl <= 0) this.moneyDelta = null;
    }

    // WASTED / BUSTED countdown & respawn
    if (this.phase === 'wasted' || this.phase === 'busted') {
      this.wastedBustedTimer -= rawDt;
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

    // Cycle camera distance
    if (input.cameraCyclePressed) {
      this.camera.distanceMode = (this.camera.distanceMode + 1) % 3;
    }

    // Switch weapon
    if (input.switchWeaponPressed && this.player.inVehicleId === null) {
      this.player.weapon = this.player.weapon === 'fists' ? 'pistol' : 'fists';
    }

    // Enter / exit vehicle
    if (input.interactPressed) {
      if (currentVehicle) {
        // Exit vehicle (bail out at speed -> tumble!)
        const spec = VEHICLE_SPECS[currentVehicle.kind];
        const spd = Math.hypot(currentVehicle.vx, currentVehicle.vz);
        const exitX = currentVehicle.x - Math.cos(currentVehicle.yaw) * (spec.width * 0.72 + 0.85);
        const exitZ = currentVehicle.z + Math.sin(currentVehicle.yaw) * (spec.width * 0.72 + 0.85);
        this.player.inVehicleId = null;
        this.player.x = exitX;
        this.player.z = exitZ;
        this.player.y = getGroundHeight(exitX, exitZ);
        currentVehicle.driverType = 'none';
        currentVehicle.hornOn = false;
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

      // Respray drive-in check
      this.checkRespray(activeVeh);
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

    // Step AI vehicles (traffic + police pursuit)
    for (let i = 0; i < this.vehicles.length; i++) {
      const v = this.vehicles[i];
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

    // Pedestrians
    for (let i = 0; i < this.peds.length; i++) {
      stepPedestrian(this.peds[i], this.player, dt, this.layout.colliders);
    }

    // Vehicle vs Pedestrian hits
    checkVehiclePedHits(this.vehicles, this.peds, activeVeh?.id ?? null, this.wanted, this.stats, this.player, this.emit);

    // Combat (soft lock-on, punch/shoot, cop AI)
    updateSoftLockOn(this.player, this.peds, this.camera.yaw);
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
    if (input.attackPressed || (input.attackHeld && this.player.weapon === 'pistol')) {
      performPlayerAttack(combatCtx, this.camera.yaw);
    }
    stepCopCombat(combatCtx, dt);

    // Wanted stars & police spawns
    stepWantedSystem(
      this.wanted,
      this.player,
      this.vehicles,
      this.peds,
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
      s.vy -= 9.8 * dt;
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

  private damagePlayer(amount: number, _source: 'bullet' | 'punch' | 'car'): void {
    if (this.phase !== 'playing') return;
    this.player.lastDamageTime = this.simTime;
    this.hitVignette = Math.min(1, this.hitVignette + 0.55);
    this.camera.shake = Math.min(1, this.camera.shake + 0.25);
    let rem = amount;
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
    this.player.y = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.vz = 0;
    this.player.health = this.player.maxHealth;
    this.player.armour = wasWasted ? 0 : 25;
    this.player.pose = 'idle';
    this.player.inVehicleId = null;
    this.player.enteringVehicleId = null;
    this.phase = 'playing';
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
    this.player.y = 0;
    this.player.inVehicleId = null;
    this.player.health = this.player.maxHealth;
    this.player.armour = 50;
    this.phase = 'playing';
    this.waypoint = null;
    this.gpsRoute = [];
  }

  getSaveData(): SaveData {
    return {
      money: this.money,
      completedIds: [...this.mission.completedIds],
      stats: { ...this.stats },
      settings: { ...this.settings },
    };
  }

  getHudSnapshot(): HudSnapshot {
    const activeVeh =
      this.player.inVehicleId !== null
        ? this.vehicles.find((v) => v.id === this.player.inVehicleId) ?? null
        : null;

    // Context prompt (bottom/top left concise hint)
    let contextPrompt: string | null = null;
    if (!activeVeh && this.phase === 'playing' && this.player.enteringVehicleId === null) {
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

    // Blips for radar & map
    const blips: RadarBlip[] = [];
    for (const lot of SPECIAL_LOTS) {
      if (lot.blipLetter) {
        blips.push({
          id: `lot_${lot.id}`,
          x: lot.zoneCenter.x,
          z: lot.zoneCenter.z,
          kind: lot.id === 'respray' ? 'respray' : lot.id === 'hospital' ? 'hospital' : 'police',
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
      reticleVisible: !activeVeh && this.player.weapon === 'pistol' && this.phase === 'playing',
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
