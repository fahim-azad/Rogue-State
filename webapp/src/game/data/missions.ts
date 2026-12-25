import type { MissionDef, Vec2 } from '../types';
import { BLOCK_COORDS, LANE_OFFSET, ROAD_COORDS } from './city';

export const HOT_WHEELS_CAR_POS: Vec2 = {
  x: BLOCK_COORDS[2] + 6,
  z: BLOCK_COORDS[1] + 29, // Vista Hills driveway apron near Cypress Blvd
};

export const RUSH_HOUR_CAR_POS: Vec2 = {
  x: BLOCK_COORDS[4] + 18,
  z: ROAD_COORDS[7] + LANE_OFFSET, // Eastbound Ocean Ave
};

export const RUSH_HOUR_CHECKPOINTS: Vec2[] = [
  { x: ROAD_COORDS[5], z: ROAD_COORDS[7] }, // Ocean & Mercado
  { x: ROAD_COORDS[5], z: ROAD_COORDS[6] }, // Marina & Mercado
  { x: ROAD_COORDS[5], z: ROAD_COORDS[4] }, // Palmera & Mercado
  { x: ROAD_COORDS[4], z: ROAD_COORDS[3] }, // Grand & Parkside
  { x: ROAD_COORDS[4], z: ROAD_COORDS[2] }, // Cypress & Parkside
  { x: ROAD_COORDS[3], z: ROAD_COORDS[2] }, // Cypress & Central
  { x: ROAD_COORDS[2], z: ROAD_COORDS[3] }, // Grand & Westgate
  { x: ROAD_COORDS[3], z: ROAD_COORDS[4] }, // Palmera & Central
  { x: ROAD_COORDS[3], z: ROAD_COORDS[5] }, // Sunset & Central (by Palmera Park)
];

export const RUSH_HOUR_TIME_LIMIT = 95;

export const MARCO_SPAWN_POS: Vec2 = {
  x: BLOCK_COORDS[0] + 6,
  z: BLOCK_COORDS[4] + 18, // Harbor open yard
};

export const MISSIONS: MissionDef[] = [
  {
    id: 'hot_wheels',
    title: 'Hot Wheels',
    giver: 'Rico',
    giverLetter: 'R',
    reward: 2500,
    description:
      "Steal the yellow Corvo Stallion parked in Vista Hills. Shake the cops or hit the Respray, then bring it to Rico's Garage.",
    markerPos: { x: BLOCK_COORDS[5], z: BLOCK_COORDS[4] + 31 },
    markerColor: '#f0c850',
  },
  {
    id: 'rush_hour',
    title: 'Rush Hour',
    giver: 'Dee',
    giverLetter: 'D',
    reward: 1800,
    description:
      'Take the Lumen Coupe on Ocean Ave and hit all 9 checkpoints across Downtown before the 95 s timer expires.',
    markerPos: { x: BLOCK_COORDS[4], z: BLOCK_COORDS[6] + 32 },
    markerColor: '#f0c850',
  },
  {
    id: 'debt_collector',
    title: 'Debt Collector',
    giver: 'Vince',
    giverLetter: 'V',
    reward: 1200,
    description:
      'Track down Marco in the Harbor, knock him down, grab the green cash bag, and bring it back to Vince.',
    markerPos: { x: BLOCK_COORDS[2] - 28, z: BLOCK_COORDS[5] },
    markerColor: '#f0c850',
  },
];

export function getMissionDef(id: MissionDef['id']): MissionDef {
  return MISSIONS.find((m) => m.id === id)!;
}
