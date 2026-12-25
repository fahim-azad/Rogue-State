import type { MenuTab, TimePreset } from './brand';

export type DistrictId = 'vista_hills' | 'downtown' | 'mercado' | 'palm_beach' | 'harbor';
export type WeaponId = 'fists' | 'pistol';
export type VehicleKind =
  | 'corvo_stallion'
  | 'lumen_coupe'
  | 'imperio_sentra'
  | 'imperio_cab'
  | 'kessler_bruiser'
  | 'ridgeback_hauler'
  | 'sentry_cruiser';

export type SpecialLotId =
  | 'park'
  | 'hospital'
  | 'police'
  | 'rico_garage'
  | 'respray'
  | 'gas_station';

export interface Vec2 {
  x: number;
  z: number;
}

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface AABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
  kind?: 'building' | 'prop' | 'wall' | 'water' | 'container';
}

export interface InputState {
  forward: number; // -1..1
  right: number;   // -1..1
  sprint: boolean;
  jumpOrBrake: boolean;
  interactPressed: boolean;
  attackHeld: boolean;
  attackPressed: boolean;
  switchWeaponPressed: boolean;
  hornHeld: boolean;
  cameraCyclePressed: boolean;
  mapPressed: boolean;
  pausePressed: boolean;
  lookYawDelta: number;
  lookPitchDelta: number;
}

export interface VehicleSpec {
  id: VehicleKind;
  name: string;
  category: string;
  length: number;
  width: number;
  height: number;
  wheelRadius: number;
  maxSpeed: number;     // m/s
  accel: number;        // m/s^2
  brake: number;        // m/s^2
  reverseSpeed: number; // m/s
  turnRate: number;     // rad/s
  driftGrip: number;    // 0..1 lower = slippier
  mass: number;
  hp: number;
  colors: string[];
  isPolice?: boolean;
  isTaxi?: boolean;
  isPickup?: boolean;
  isVan?: boolean;
  isSports?: boolean;
}

export interface VehicleState {
  id: number;
  kind: VehicleKind;
  x: number;
  y: number;
  z: number;
  yaw: number;      // radians, 0 = +Z, PI/2 = +X
  speed: number;    // signed forward speed
  vx: number;
  vz: number;
  steerAngle: number;
  wheelSpin: number;
  bodyRoll: number;
  bodyPitch: number;
  color: string;
  hp: number;
  maxHp: number;
  wrecked: boolean;
  sirenOn: boolean;
  hornOn: boolean;
  driverType: 'none' | 'player' | 'civilian' | 'police';
  parked: boolean;
  lockedMission: string | null;
  // AI fields
  aiPath: number[]; // road graph node ids
  aiTargetNode: number;
  aiLaneOffset: number;
  aiWaitTimer: number;
  aiStuckTimer: number;
  aiOvertakeSide: number;
  aiOvertakeTimer: number;
  aiSirenPhase: number;
  aiOccupants: number;
  aiPulledUp: boolean;
  hitFlash: number;
}

export type PedRole = 'civilian' | 'cop' | 'marco' | 'giver';
export type PedPose = 'idle' | 'walk' | 'run' | 'flee' | 'knocked' | 'hands_up' | 'shoot' | 'punch' | 'enter';

export interface PedState {
  id: number;
  role: PedRole;
  name: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  yaw: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  pose: PedPose;
  knockedTimer: number;
  fleeTimer: number;
  fleeFromX: number;
  fleeFromZ: number;
  walkPhase: number;
  shirtColor: string;
  pantsColor: string;
  skinColor: string;
  hairColor: string;
  hatColor?: string;
  // Sidewalk patrol loop
  loopBlockIndex: number;
  loopCorner: number;
  loopDir: 1 | -1;
  speed: number;
  // Cop / combat AI
  shootCooldown: number;
  punchCooldown: number;
  hitFlash: number;
  // Giver marker
  giverLetter?: string;
  // Special flag
  isMissionTarget?: boolean;
  droppedBag?: boolean;
}

export interface PlayerState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  yaw: number;
  onGround: boolean;
  health: number;
  maxHealth: number;
  armour: number;
  maxArmour: number;
  weapon: WeaponId;
  ammo: number;
  maxAmmo: number;
  inVehicleId: number | null;
  enteringVehicleId: number | null;
  enterTimer: number;
  exitingTimer: number;
  pose: 'idle' | 'walk' | 'run' | 'jump' | 'punch' | 'pistol' | 'knocked' | 'hands_up' | 'drive' | 'tumble';
  walkPhase: number;
  actionTimer: number;
  fireCooldown: number;
  knockedTimer: number;
  lastDamageTime: number;
  lockTargetId: number | null;
  lockTargetIsCop: boolean;
  shirtColor: string;
  pantsColor: string;
  skinColor: string;
  hairColor: string;
  muzzleFlashTimer: number;
}

export interface TracerEffect {
  id: number;
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  ttl: number;
  maxTtl: number;
  color: string;
}

export interface SparkEffect {
  id: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  ttl: number;
  color: string;
}

export interface PickupState {
  id: number;
  kind: 'cash_bag' | 'health' | 'armour';
  x: number;
  y: number;
  z: number;
  value: number;
  missionId?: string;
  label?: string;
  active: boolean;
}

export interface CheckpointState {
  index: number;
  x: number;
  z: number;
  radius: number;
}

export interface SubtitleToken {
  text: string;
  color?: 'yellow' | 'blue' | 'red' | 'green' | 'white';
}

export interface MissionDef {
  id: 'hot_wheels' | 'rush_hour' | 'debt_collector';
  title: string;
  giver: string;
  giverLetter: string;
  reward: number;
  description: string;
  markerPos: Vec2;
  markerColor: string;
}

export interface MissionRuntime {
  activeId: MissionDef['id'] | null;
  stage: number;
  timer: number;
  timeLimit: number | null;
  titleCardTimer: number;
  titleCardText: string;
  titleCardSub: string;
  subtitle: SubtitleToken[];
  targetPos: Vec2 | null;
  targetColor: 'yellow' | 'blue' | 'red' | 'green';
  targetVehicleId: number | null;
  targetPedId: number | null;
  checkpoints: CheckpointState[];
  checkpointIndex: number;
  completedIds: MissionDef['id'][];
  outcome: null | {
    passed: boolean;
    title: string;
    reason: string;
    reward: number;
    duration: number;
    timer: number;
  };
}

export interface WantedState {
  stars: number; // 0..5
  heat: number;
  evading: boolean;
  evadeTimer: number;
  evadeRequired: number;
  flashing: boolean;
  lastSeenX: number;
  lastSeenZ: number;
  hasLineOfSight: boolean;
  spawnTimer: number;
}

export interface BuildingDef {
  id: number;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  district: DistrictId;
  color: string;
  style: 'tower' | 'tower_setback' | 'shop' | 'stucco' | 'house' | 'warehouse' | 'container' | 'special';
  awningColor?: string;
  roofColor?: string;
  setbackW?: number;
  setbackD?: number;
  setbackH?: number;
  windowSeed: number;
  specialLot?: SpecialLotId;
  signText?: string;
  signColor?: string;
  signBg?: string;
  signFacing?: 'north' | 'south' | 'east' | 'west';
}

export interface PropDef {
  id: number;
  kind: 'tree_round' | 'tree_palm' | 'hedge' | 'lamp' | 'bench' | 'fountain' | 'pump' | 'canopy' | 'pole';
  x: number;
  z: number;
  y?: number;
  scale?: number;
  yaw?: number;
  color?: string;
}

export interface CameraState {
  x: number;
  y: number;
  z: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  yaw: number;
  pitch: number;
  fov: number;
  distanceMode: number; // 0 close, 1 normal, 2 far
  shake: number;
}

export interface SettingsState {
  timePreset: TimePreset;
  mouseSensitivity: number;
  invertLook: boolean;
  volume: number;
  shadows: boolean;
  rotateRadar: boolean;
}

export interface StatsState {
  timePlayedSec: number;
  distanceMeters: number;
  carsStolen: number;
  peopleKnockedDown: number;
  shotsFired: number;
  maxStars: number;
  timesWasted: number;
  timesBusted: number;
  respraysUsed: number;
}

export type GamePhase = 'playing' | 'paused' | 'wasted' | 'busted';

export interface MoneyDelta {
  id: number;
  amount: number;
  ttl: number;
}

export type GameEvent =
  | { type: 'punch'; hit: boolean }
  | { type: 'gunshot'; byPlayer: boolean }
  | { type: 'crash'; intensity: number }
  | { type: 'horn' }
  | { type: 'door' }
  | { type: 'pickup' }
  | { type: 'respray' }
  | { type: 'mission_start' }
  | { type: 'mission_passed' }
  | { type: 'mission_failed' }
  | { type: 'checkpoint' }
  | { type: 'wasted' }
  | { type: 'busted' }
  | { type: 'step'; sprint: boolean }
  | { type: 'ped_hit' }
  | { type: 'alarm' }
  | { type: 'jump' }
  | { type: 'money'; amount: number };

export interface RadarBlip {
  id: string;
  x: number;
  z: number;
  kind: 'giver' | 'respray' | 'hospital' | 'police' | 'cop' | 'target' | 'vehicle' | 'pickup' | 'waypoint' | 'checkpoint';
  label?: string;
  color: string;
  flashing?: boolean;
}

export interface SaveData {
  money: number;
  completedIds: MissionDef['id'][];
  stats: StatsState;
  settings: SettingsState;
}

export interface HudSnapshot {
  phase: GamePhase;
  menuTab: MenuTab;
  timeOfDayHours: number;
  dayCount: number;
  money: number;
  moneyDelta: MoneyDelta | null;
  health: number;
  maxHealth: number;
  armour: number;
  maxArmour: number;
  weapon: WeaponId;
  ammo: number;
  maxAmmo: number;
  stars: number;
  starsFlashing: boolean;
  evading: boolean;
  districtName: string;
  streetName: string;
  vehicleName: string | null;
  vehicleLabelTimer: number;
  vehicleSpeedKmh: number;
  inVehicle: boolean;
  playerX: number;
  playerZ: number;
  playerYaw: number;
  cameraYaw: number;
  reticleVisible: boolean;
  reticleRed: boolean;
  reticleLocked: boolean;
  helpTimer: number;
  contextPrompt: string | null;
  subtitle: SubtitleToken[];
  titleCard: { title: string; sub: string; timer: number } | null;
  missionOutcome: MissionRuntime['outcome'];
  activeMissionId: MissionDef['id'] | null;
  missionTitle: string | null;
  missionProgressRow: { label: string; value: string } | null;
  missionTimeRow: { label: string; value: string; urgent?: boolean } | null;
  wastedBustedTimer: number;
  blips: RadarBlip[];
  gpsRoute: Vec2[];
  gpsColor: string;
  waypoint: Vec2 | null;
  completedIds: MissionDef['id'][];
  stats: StatsState;
  settings: SettingsState;
  demoMode: boolean;
  demoLabel: string;
  resprayFlash: number;
  hitVignette: number;
}
