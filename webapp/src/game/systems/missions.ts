import { BRAND } from '../brand';
import { getSpecialLot } from '../data/city';
import { getMissionDef } from '../data/missions';
import { dist } from '../math';
import { raiseWanted } from './wanted';
import type {
  GameEvent,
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
    // Mission start markers disabled: every mission spawned an NPC or a
    // vehicle, and all NPCs and vehicles were removed from the game.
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
