import meridian from './meridian.json';
import spire from './spire.json';
import cypress from './cypress.json';
import { mercadoJunctions } from './mercado';
import plan from './downtown.json';
import solids from './downtownSolids.json';
import type { AABB } from '../types';

export const downtownBlocks = plan.districts.flatMap(d => d.blocks);
export function downtownName(ix: number, iz: number) {
  return plan.districts.find(d => d.blocks.some(([x,z]) => x === ix && z === iz))?.name;
}
export function hasSignals(x: number, z: number) {
  return spire.junctions.some(([a,b]) => x===a && z===b) || cypress.junctions.some(([a,b]) => x===a && z===b) || mercadoJunctions.some(([a,b]) => x===a && z===b) || plan.junctions.some(([a,b]) => x === a && z === b);
}

export function downtownColliders(): AABB[] {
  return solids.map(([x,z,w,d,height], i) => ({
    minX:x-w/2, minZ:z-d/2, maxX:x+w/2, maxZ:z+d/2, height,
    kind:i < plan.sites.length ? 'building' : 'prop',
  }));
}

export function drawDowntown(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  for (const [cx,cz,w,d,h] of solids.slice(0,plan.sites.length)) {
    ctx.fillStyle = h >= 60 ? '#667c8e' : '#48535f';
    ctx.fillRect(cx-w/2,cz-d/2,w,d);
    if (h >= 60) {
      ctx.fillStyle = '#405062';
      ctx.fillRect(cx-w*.33,cz-d*.33,w*.66,d*.66);
    }
  }
  ctx.fillStyle = '#76635c';
  for (const [cx,cz,w,d] of cypress.solids.concat(spire.solids, meridian.solids)) {
    if (w>=10 && d>=10) ctx.fillRect(cx-w/2,cz-d/2,w,d);
  }
  ctx.restore();
}

// Both directions see red during the clearance interval.
export function signalColor(seconds: number, axis: string) {
  const { green, amber, clear } = plan.cycle;
  const half = green + amber + clear;
  const t = (seconds + (axis === 'NS' ? half : 0)) % (2*half);
  return t < green ? 'green' : t < green+amber ? 'amber' : 'red';
}
