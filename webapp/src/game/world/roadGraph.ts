import { GRID_BLOCKS, LANE_OFFSET, ROAD_COORDS } from '../data/city';
import type { Vec2 } from '../types';

export interface RoadNode {
  id: number;
  ix: number;
  iz: number;
  x: number;
  z: number;
  neighbors: number[];
}

const SIDE = GRID_BLOCKS + 1; // 9 intersections per side (81 total)

export interface RoadGraph {
  nodes: RoadNode[];
  findNearestNode(x: number, z: number): number;
  findRoute(startX: number, startZ: number, goalX: number, goalZ: number): Vec2[];
  findNodePath(startNode: number, goalNode: number): number[];
  getLanePoint(fromId: number, toId: number): { x: number; z: number; dx: number; dz: number };
  getNeighbor(ix: number, iz: number): number;
}

export function createRoadGraph(): RoadGraph {
  const nodes: RoadNode[] = [];
  for (let iz = 0; iz < SIDE; iz++) {
    for (let ix = 0; ix < SIDE; ix++) {
      const id = iz * SIDE + ix;
      const neighbors: number[] = [];
      if (ix > 0) neighbors.push(id - 1);
      if (ix < SIDE - 1) neighbors.push(id + 1);
      if (iz > 0) neighbors.push(id - SIDE);
      if (iz < SIDE - 1) neighbors.push(id + SIDE);
      nodes.push({
        id,
        ix,
        iz,
        x: ROAD_COORDS[ix],
        z: ROAD_COORDS[iz],
        neighbors,
      });
    }
  }

  function findNearestNode(x: number, z: number): number {
    let bestId = 0;
    let bestD = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const dx = x - n.x;
      const dz = z - n.z;
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        bestId = i;
      }
    }
    return bestId;
  }

  function findNodePath(startId: number, goalId: number): number[] {
    if (startId === goalId) return [goalId];
    const gScore = new Float32Array(nodes.length).fill(Infinity);
    const fScore = new Float32Array(nodes.length).fill(Infinity);
    const cameFrom = new Int32Array(nodes.length).fill(-1);
    const closed = new Uint8Array(nodes.length);
    const open: number[] = [startId];

    const goal = nodes[goalId];
    gScore[startId] = 0;
    fScore[startId] = Math.abs(nodes[startId].x - goal.x) + Math.abs(nodes[startId].z - goal.z);

    while (open.length > 0) {
      let bestIdx = 0;
      let bestF = fScore[open[0]];
      for (let i = 1; i < open.length; i++) {
        const f = fScore[open[i]];
        if (f < bestF) {
          bestF = f;
          bestIdx = i;
        }
      }
      const current = open.splice(bestIdx, 1)[0];
      if (current === goalId) {
        const path: number[] = [];
        let cur = current;
        while (cur !== -1) {
          path.push(cur);
          cur = cameFrom[cur];
        }
        path.reverse();
        return path;
      }
      closed[current] = 1;
      const cn = nodes[current];
      for (const nb of cn.neighbors) {
        if (closed[nb]) continue;
        const nn = nodes[nb];
        const tentative = gScore[current] + Math.abs(nn.x - cn.x) + Math.abs(nn.z - cn.z);
        if (tentative < gScore[nb]) {
          cameFrom[nb] = current;
          gScore[nb] = tentative;
          fScore[nb] = tentative + Math.abs(nn.x - goal.x) + Math.abs(nn.z - goal.z);
          if (!open.includes(nb)) open.push(nb);
        }
      }
    }
    return [goalId];
  }

  function findRoute(startX: number, startZ: number, goalX: number, goalZ: number): Vec2[] {
    const startId = findNearestNode(startX, startZ);
    const goalId = findNearestNode(goalX, goalZ);
    const ids = findNodePath(startId, goalId);
    let firstIdx = 0;
    // Avoid backtracking to the nearest intersection behind the player
    if (ids.length >= 2) {
      const a = nodes[ids[0]];
      const b = nodes[ids[1]];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const proj = (startX - a.x) * abx + (startZ - a.z) * abz;
      if (proj > 0) {
        firstIdx = 1;
      }
    }
    const pts: Vec2[] = [{ x: startX, z: startZ }];
    for (let i = firstIdx; i < ids.length; i++) {
      const n = nodes[ids[i]];
      pts.push({ x: n.x, z: n.z });
    }
    pts.push({ x: goalX, z: goalZ });
    return pts;
  }

  /** Offset to right-hand lane when traveling from node A to node B (Y-up: right = (-dz, dx)) */
  function getLanePoint(fromId: number, toId: number) {
    const a = nodes[fromId];
    const b = nodes[toId];
    const rawX = b.x - a.x;
    const rawZ = b.z - a.z;
    const len = Math.hypot(rawX, rawZ) || 1;
    const dx = rawX / len;
    const dz = rawZ / len;
    // Right of (dx, 0, dz) in right-handed Y-up = (-dz, 0, dx)
    const rx = -dz;
    const rz = dx;
    return {
      x: b.x + rx * LANE_OFFSET,
      z: b.z + rz * LANE_OFFSET,
      dx,
      dz,
    };
  }

  function getNeighbor(ix: number, iz: number): number {
    if (ix < 0 || ix >= SIDE || iz < 0 || iz >= SIDE) return -1;
    return iz * SIDE + ix;
  }

  return { nodes, findNearestNode, findRoute, findNodePath, getLanePoint, getNeighbor };
}
