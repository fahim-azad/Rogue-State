import edges from './vistaSolids.json';
import type { AABB } from '../types';

const ease=(d:number)=>Math.max(0,Math.min(1,d))**2*(3-2*Math.max(0,Math.min(1,d)));
export const bend=(x:number)=>-380+4*Math.sin(Math.PI*(x-28)/98)**2;
const crest=(x:number)=>2+13*Math.sin(Math.PI*(x+10)/272)**2;
export const homes=[34,58,82,106,146,170,194,218].map(x=>({x,z:Math.round(bend(x))-20,y:crest(x)+.85}));
export const route:{x:number,z:number}[]=[];
for(let i=0;i<=9;i++)route.push({x:0,z:-343-i});
for(let i=1;i<=48;i++){
 const a=i*Math.PI/96;
 route.push({x:28-28*Math.cos(a),z:-352-28*Math.sin(a)});
}
for(let x=29;x<=126;x++)route.push({x,z:bend(x)});
for(let i=route.length-2;i>=0;i--)route.push({x:252-route[i].x,z:route[i].z});

export function vistaHeight(x:number,z:number,original:number){
 if(x < -12 || x > 276 || z < -430 || z > -343)return original;
 const depth=-343-z;
 const distance=bend(x)-z;
 let h=crest(x)*ease(depth/29);
 if(distance>6){
   for(const p of homes){
     if(Math.abs(x-p.x)>12)continue;
     const blend=ease((12-Math.abs(x-p.x))/3)*ease((distance-6)/7);
     h+=(p.y-h)*blend;
   }
   h+=ease((distance-29)/9)*(1.7+Math.sin(.16*x));
 }
 const influence=ease((x+12)/7)*ease((276-x)/16)*ease((z+430)/17);
 return original+(h-original)*influence;
}
export function vistaRoad(x:number,z:number){
 if(z> -343||z< -385||x< -5||x>257)return false;
 if(x>=28&&x<=224)return Math.abs(z-bend(x))<=4.2;
 const u=Math.min(x,252-x);
 return z>=-352 ? Math.abs(u)<=4.2 : Math.abs(Math.hypot(28-u,z+352)-28)<=4.2;
}
export function vistaColliders():AABB[]{
 return (edges as number[][]).map(([x,z,w,d,height])=>({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2,height,kind:w>=12&&d>=6?'building':'prop'}));
}
export function drawVista(ctx:CanvasRenderingContext2D,x:number,y:number,scale:number){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 ctx.strokeStyle='#819192';ctx.lineWidth=8;ctx.beginPath();
 for(const p of route)ctx.lineTo(p.x,p.z);
 ctx.stroke();ctx.fillStyle='#bc946a';
 for(const p of homes)ctx.fillRect(p.x-8,p.z-5,16,10);
 ctx.restore();
}
