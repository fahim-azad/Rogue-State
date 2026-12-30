import grandEast from './grandeast.json';
import plan from './mercado.json';
import solids from './mercadoSolids.json';
import type { AABB } from '../types';

export const mercadoBlocks = plan.blocks;
export const mercadoJunctions = plan.junctions;
export function mercadoColliders(): AABB[] {
  return solids.concat(grandEast.solids).map(([x,z,w,d,originalHeight]) => ({
    height:grandEast.levels.find(([a,b])=>a===x && b===z)?.[2] ?? originalHeight,
    minX:x-w/2, maxX:x+w/2, minZ:z-d/2, maxZ:z+d/2,
    kind:w>=11 && d>=11 ? 'building' : 'prop',
  }));
}

export function drawMercado(ctx: CanvasRenderingContext2D,x:number,y:number,scale:number) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  for (const [cx,cz,w,d] of solids) {
    if (d<11 || w<11) continue;
    const h = grandEast.levels.find(([a,b])=>a===cx && b===cz)?.[2] ?? 0;
    ctx.fillStyle=h>60 ? '#667c8e' : h>0 ? '#84684d' : w===11 ? '#637e67' : '#ac7054';
    ctx.fillRect(cx-w/2,cz-d/2,w,d);
  }
  ctx.restore();
}
