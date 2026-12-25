import { BRAND } from '../brand';
import { getSpecialLot } from '../data/city';
import {
  HOT_WHEELS_CAR_POS,
  MARCO_SPAWN_POS,
  MISSIONS,
  RUSH_HOUR_CAR_POS,
  RUSH_HOUR_CHECKPOINTS,
  RUSH_HOUR_TIME_LIMIT,
  getMissionDef,
} from '../data/missions';
import { MISSION_GIVERS } from '../data/people';
import { dist } from '../math';
import { raiseWanted } from './wanted';
import type {
  GameEvent,
  MissionDef,
  MissionRuntime,
  PedState,
  PickupState,
  PlayerState,
  StatsState,
  VehicleState,
  WantedState,
} from '../types';

export interface MissionContext {
  mission: MissionRuntime;
  player: PlayerState;
  vehicles: VehicleState[];
  peds: PedState[];
  pickups: PickupState[];
  wanted: WantedState;
  stats: StatsState;
  addMoney: (amount: number) => void;
  nextVehicleId: () => number;
  nextPedId: () => number;
  nextPickupId: () => number;
  emit: (e: GameEvent) => void;
}

export function startMission(ctx: MissionContext, id: MissionDef['id']): void {
  const { mission, vehicles, peds, pickups, nextVehicleId, nextPedId, emit } = ctx;
  const def = getMissionDef(id);

  // Clean up leftover mission props
  ctx.pickups.splice(0, pickups.length, ...pickups.filter((p) => !p.missionId));
  mission.activeId = id;
  mission.stage = 0;
  mission.timer = 0;
  mission.timeLimit = null;
  mission.checkpoints = [];
  mission.checkpointIndex = 0;
  mission.outcome = null;
  mission.titleCardTimer = 3.2;
  mission.titleCardText = def.title.toUpperCase();
  mission.titleCardSub = `${def.giver}  •  $${def.reward.toLocaleString('en-US')}`;
  mission.targetVehicleId = null;
  mission.targetPedId = null;

  if (id === 'hot_wheels') {
    const carId = nextVehicleId();
    vehicles.push({
      id: carId,
      kind: 'corvo_stallion',
      x: HOT_WHEELS_CAR_POS.x,
      y: 0,
      z: HOT_WHEELS_CAR_POS.z,
      yaw: 0, // facing south toward Cypress Blvd
      speed: 0,
      vx: 0,
      vz: 0,
      steerAngle: 0,
      wheelSpin: 0,
      bodyRoll: 0,
      bodyPitch: 0,
      color: '#f2c230',
      hp: 160,
      maxHp: 160,
      wrecked: false,
      sirenOn: false,
      hornOn: false,
      driverType: 'none',
      parked: true,
      lockedMission: 'hot_wheels',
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
    mission.targetVehicleId = carId;
    mission.targetPos = { ...HOT_WHEELS_CAR_POS };
    mission.targetColor = 'blue';
    mission.subtitle = [
      { text: 'Steal the yellow ' },
      { text: 'Corvo Stallion', color: 'blue' },
      { text: ' in ' },
      { text: 'Vista Hills', color: 'yellow' },
      { text: '.' },
    ];
  } else if (id === 'rush_hour') {
    const carId = nextVehicleId();
    vehicles.push({
      id: carId,
      kind: 'lumen_coupe',
      x: RUSH_HOUR_CAR_POS.x,
      y: 0,
      z: RUSH_HOUR_CAR_POS.z,
      yaw: Math.PI / 2,
      speed: 0,
      vx: 0,
      vz: 0,
      steerAngle: 0,
      wheelSpin: 0,
      bodyRoll: 0,
      bodyPitch: 0,
      color: '#2b9ed9',
      hp: 135,
      maxHp: 135,
      wrecked: false,
      sirenOn: false,
      hornOn: false,
      driverType: 'none',
      parked: true,
      lockedMission: 'rush_hour',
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
    mission.targetVehicleId = carId;
    mission.targetPos = { ...RUSH_HOUR_CAR_POS };
    mission.targetColor = 'blue';
    mission.timeLimit = RUSH_HOUR_TIME_LIMIT;
    mission.checkpoints = RUSH_HOUR_CHECKPOINTS.map((pt, index) => ({
      index,
      x: pt.x,
      z: pt.z,
      radius: 7.5,
    }));
    mission.subtitle = [
      { text: 'Get in the ' },
      { text: 'Lumen Coupe', color: 'blue' },
      { text: ' on ' },
      { text: 'Ocean Ave', color: 'yellow' },
      { text: '.' },
    ];
  } else if (id === 'debt_collector') {
    const marcoId = nextPedId();
    peds.push({
      id: marcoId,
      role: 'marco',
      name: MISSION_GIVERS.marco.name,
      x: MARCO_SPAWN_POS.x,
      y: 0,
      z: MARCO_SPAWN_POS.z,
      vx: 0,
      vz: 0,
      yaw: Math.PI / 2,
      hp: 32,
      maxHp: 32,
      alive: true,
      pose: 'idle',
      knockedTimer: 0,
      fleeTimer: 0,
      fleeFromX: 0,
      fleeFromZ: 0,
      walkPhase: 0,
      shirtColor: MISSION_GIVERS.marco.shirtColor,
      pantsColor: MISSION_GIVERS.marco.pantsColor,
      skinColor: MISSION_GIVERS.marco.skinColor,
      hairColor: MISSION_GIVERS.marco.hairColor,
      loopBlockIndex: 0,
      loopCorner: 0,
      loopDir: 1,
      speed: 3.0,
      shootCooldown: 0,
      punchCooldown: 0,
      hitFlash: 0,
      isMissionTarget: true,
    });
    mission.targetPedId = marcoId;
    mission.targetPos = { ...MARCO_SPAWN_POS };
    mission.targetColor = 'red';
    mission.subtitle = [
      { text: 'Find ' },
      { text: 'Marco', color: 'red' },
      { text: ' in the ' },
      { text: 'Harbor', color: 'yellow' },
      { text: ' and knock him down.' },
    ];
  }

  emit({ type: 'mission_start' });
}

export function passMission(ctx: MissionContext): void {
  const { mission, addMoney, emit } = ctx;
  if (!mission.activeId) return;
  const def = getMissionDef(mission.activeId);
  if (!mission.completedIds.includes(def.id)) {
    mission.completedIds.push(def.id);
  }
  mission.outcome = {
    passed: true,
    title: BRAND.words.missionPassed,
    reason: def.title,
    reward: def.reward,
    duration: mission.timer,
    timer: 5.5,
  };
  mission.activeId = null;
  mission.subtitle = [];
  mission.targetPos = null;
  mission.targetVehicleId = null;
  mission.targetPedId = null;
  mission.checkpoints = [];
  mission.timeLimit = null;
  addMoney(def.reward);
  emit({ type: 'mission_passed' });
}

export function failMission(ctx: MissionContext, reason: string): void {
  const { mission, emit } = ctx;
  if (!mission.activeId) return;
  mission.outcome = {
    passed: false,
    title: BRAND.words.missionFailed,
    reason,
    reward: 0,
    duration: mission.timer,
    timer: 4.5,
  };
  mission.activeId = null;
  mission.subtitle = [];
  mission.targetPos = null;
  mission.targetVehicleId = null;
  mission.targetPedId = null;
  mission.checkpoints = [];
  mission.timeLimit = null;
  emit({ type: 'mission_failed' });
}

export function stepMissions(ctx: MissionContext, dt: number): void {
  const { mission, player, vehicles, peds, pickups, wanted, stats, nextPickupId, emit } = ctx;

  if (mission.titleCardTimer > 0) mission.titleCardTimer = Math.max(0, mission.titleCardTimer - dt);
  if (mission.outcome) {
    mission.outcome.timer -= dt;
    if (mission.outcome.timer <= 0) {
      mission.outcome = null;
    }
  }

  // If no mission active, check yellow cylinder mission start markers
  if (!mission.activeId) {
    if (player.inVehicleId === null) {
      for (const m of MISSIONS) {
        if (dist(player.x, player.z, m.markerPos.x, m.markerPos.z) < 2.8) {
          startMission(ctx, m.id);
          return;
        }
      }
    }
    return;
  }

  mission.timer += dt;

  // --- MISSION 1: HOT WHEELS ---
  if (mission.activeId === 'hot_wheels') {
    const car = vehicles.find((v) => v.id === mission.targetVehicleId);
    if (!car || car.wrecked) {
      failMission(ctx, 'The Corvo Stallion was wrecked.');
      return;
    }

    if (mission.stage === 0) {
      mission.targetPos = { x: car.x, z: car.z };
      mission.targetColor = 'blue';
      if (player.inVehicleId === car.id) {
        mission.stage = 1;
        // Alarm gives 2 wanted stars!
        raiseWanted(wanted, stats, 2, player.x, player.z);
        emit({ type: 'alarm' });
      }
    } else if (mission.stage === 1) {
      const ricoZone = getSpecialLot('rico_garage').zoneCenter;
      const resprayZone = getSpecialLot('respray').zoneCenter;
      if (wanted.stars > 0) {
        mission.targetPos = { ...resprayZone };
        mission.targetColor = 'yellow';
        mission.subtitle = [
          { text: BRAND.words.loseCops + ' Or drive into the ' },
          { text: BRAND.words.respray, color: 'yellow' },
          { text: '.' },
        ];
      } else {
        mission.targetPos = { ...ricoZone };
        mission.targetColor = 'yellow';
        mission.subtitle = [
          { text: 'Deliver the ' },
          { text: 'Corvo Stallion', color: 'blue' },
          { text: " to Rico's Garage", color: 'yellow' },
          { text: '.' },
        ];
        if (player.inVehicleId === car.id && dist(car.x, car.z, ricoZone.x, ricoZone.z) < 9.0) {
          passMission(ctx);
        }
      }
    }
    return;
  }

  // --- MISSION 2: RUSH HOUR ---
  if (mission.activeId === 'rush_hour') {
    const car = vehicles.find((v) => v.id === mission.targetVehicleId);
    if (!car || car.wrecked) {
      failMission(ctx, 'The Lumen Coupe was wrecked.');
      return;
    }

    if (mission.stage === 0) {
      mission.targetPos = { x: car.x, z: car.z };
      mission.targetColor = 'blue';
      if (player.inVehicleId === car.id) {
        mission.stage = 1;
        mission.timer = 0; // start 95 s countdown once in car!
      }
    } else if (mission.stage === 1) {
      if (mission.timeLimit !== null && mission.timer >= mission.timeLimit) {
        failMission(ctx, 'Out of time.');
        return;
      }
      const cp = mission.checkpoints[mission.checkpointIndex];
      if (!cp) {
        passMission(ctx);
        return;
      }
      mission.targetPos = { x: cp.x, z: cp.z };
      mission.targetColor = 'yellow';
      mission.subtitle = [
        { text: 'Hit the ' },
        { text: 'checkpoints', color: 'yellow' },
        { text: ' across ' },
        { text: 'Downtown', color: 'yellow' },
        { text: ' in the ' },
        { text: 'Lumen Coupe', color: 'blue' },
        { text: '.' },
      ];
      if (player.inVehicleId === car.id && dist(car.x, car.z, cp.x, cp.z) < cp.radius + 2.0) {
        mission.checkpointIndex++;
        emit({ type: 'checkpoint' });
        if (mission.checkpointIndex >= mission.checkpoints.length) {
          passMission(ctx);
        }
      }
    }
    return;
  }

  // --- MISSION 3: DEBT COLLECTOR ---
  if (mission.activeId === 'debt_collector') {
    if (mission.stage === 0) {
      const marco = peds.find((p) => p.id === mission.targetPedId);
      if (!marco) {
        failMission(ctx, 'Marco escaped.');
        return;
      }
      mission.targetPos = { x: marco.x, z: marco.z };
      mission.targetColor = 'red';
      if (!marco.alive || marco.pose === 'knocked') {
        if (!marco.droppedBag) {
          marco.droppedBag = true;
          pickups.push({
            id: nextPickupId(),
            kind: 'cash_bag',
            x: marco.x + 1.2,
            y: 0.4,
            z: marco.z,
            value: 0,
            missionId: 'debt_collector',
            label: 'Cash Bag',
            active: true,
          });
          mission.stage = 1;
          mission.targetColor = 'green';
          mission.subtitle = [
            { text: 'Pick up the green ' },
            { text: 'cash bag', color: 'green' },
            { text: '.' },
          ];
        }
      }
    } else if (mission.stage === 1) {
      const bag = pickups.find((p) => p.missionId === 'debt_collector' && p.active);
      if (!bag) {
        mission.stage = 2;
        return;
      }
      mission.targetPos = { x: bag.x, z: bag.z };
      mission.targetColor = 'green';
      if (dist(player.x, player.z, bag.x, bag.z) < 2.6) {
        bag.active = false;
        emit({ type: 'pickup' });
        mission.stage = 2;
        const vincePos = getMissionDef('debt_collector').markerPos;
        mission.targetPos = { ...vincePos };
        mission.targetColor = 'yellow';
        mission.subtitle = [
          { text: 'Bring the ' },
          { text: 'cash', color: 'green' },
          { text: ' back to ' },
          { text: 'Vince', color: 'yellow' },
          { text: '.' },
        ];
      }
    } else if (mission.stage === 2) {
      const vincePos = getMissionDef('debt_collector').markerPos;
      mission.targetPos = { ...vincePos };
      mission.targetColor = 'yellow';
      if (dist(player.x, player.z, vincePos.x, vincePos.z) < 4.5) {
        passMission(ctx);
      }
    }
  }
}
