import plan from './grand.json';
import solids from './grandSolids.json';
import type { AABB } from '../types';

export const grandBlocks = plan.blocks;
export function grandColliders(): AABB[] {
  return solids.map(([x,z,w,d,height], i) => ({
    minX: x-w/2, maxX: x+w/2, minZ: z-d/2, maxZ: z+d/2,
    height, kind: i < plan.lots.length ? 'building' : 'prop',
  }));
}

export function drawGrand(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  for (const [cx,cz,w,d,h] of solids.slice(0,plan.lots.length)) {
    ctx.fillStyle = h > 24 ? '#576475' : '#49505a';
    ctx.fillRect(cx-w/2,cz-d/2,w,d);
  }
  ctx.restore();
}
