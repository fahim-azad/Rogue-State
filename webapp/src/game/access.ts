import type { AABB, InputState } from './types';
import {getWalkHeight} from './world/noise';
import {isInWater} from './data/city';
import grand from './data/grand.json';
import downtown from './data/downtown.json';
import market from './data/mercadoSolids.json';

export type Entry = {x:number;z:number;y:number;nx:number;nz:number;label:string;cx:number;cz:number;height:number;width:number;depth:number};
const shops = market.filter(a=>a[2]===17 && a[3]===19);
const names=['Panadería Sol','Frutas Luz','Casa Verde','Café Nopal','Botica · Pharmacy','La Estrella','Libros','Tacos Río','Florería','Mercado Sur','Telas','Cantina'];
function identity(x:number,z:number,w:number,d:number,h:number){
  const i=shops.findIndex(a=>a[0]===x&&a[1]===z);
  if(i>=0)return names[(5*i+(x>250?7:x<168?5:6))%12];
  const lot=grand.lots.find(a=>a[0]===x&&a[1]===z);
  if(lot)return String(lot[7]);
  const site=downtown.sites.find(a=>a[0]===x&&a[1]===z);
  if(site)return String(site[5]);
  if(x===-160&&z===374)return 'Palm Beach Medical';
  if(x===-395&&z===375)return 'Fish Market';
  if(z===375&&x<-370)return 'Marina shop';
  if(z===371&&x>-90)return 'Beach shop';
  if(z===-230&&x<-500)return 'Shop';
  if(z===-140&&x===100)return 'Sable';
  if(z===-140&&x===152)return 'Citron';
  if(x===126&&z===28)return 'Rico’s Garage';
  if(x===-42&&z===194)return 'Palmera Fuel';
  if(x===-531&&z===47)return 'Harbor tower';
  if(z===-210||z===-193||z===-227)return 'Apartments';
  if(x===42&&z===36)return 'Hospital';
  if(x===126&&z===-140)return 'Meridian Court';
  if(x===-126&&z===-49)return 'Police station';
  if(x===-42&&z===123.5)return 'Bus station';
  if(z<-425)return x>430?'House':'Airport facilities';
  if(w>=30&&x>600)return 'Warehouse';
  if(w<=18&&d<=16&&h<14)return 'House';
  if(h>16)return 'Apartments';
  if(h>6&&x<0&&z<-252)return 'House';
  return 'Shop';
}
export function entrances(cols:AABB[]){
 const entries:Entry[]=[], missing:number[][]=[];
 for(const c of cols){
  const w=c.maxX-c.minX,d=c.maxZ-c.minZ,cx=(c.minX+c.maxX)/2,cz=(c.minZ+c.maxZ)/2;
  if(c.kind!=='building'||w<5||d<5||c.height<2)continue;
  const label=identity(cx,cz,w,d,c.height);
  const f=cz-Math.round((cz+42)/84)*84+42>0?1:-1;
  let chosen:Entry|undefined;
  outer:for(const reach of [3.2,1.5,.85])for(const [nx,nz] of [[0,f],[0,-f],[1,0],[-1,0]]){
   const span=nx?d:w;
   for(const k of [0,-.2,.2,-.34,.34]){
    const x=cx+nx*w/2+nz*k*span,z=cz+nz*d/2-nx*k*span;
    const u=x+nx*reach,v=z+nz*reach;
    if(isInWater(u,v)||cols.some(o=>o!==c&&o.minX<Math.max(x,u)+.72&&o.maxX>Math.min(x,u)-.72&&o.minZ<Math.max(z,v)+.72&&o.maxZ>Math.min(z,v)-.72))continue;
    const y=getWalkHeight(x+nx*.85,z+nz*.85,0);
    if(Math.abs(getWalkHeight(u,v,y)-y)>1)continue;
    chosen={x,z,y,nx,nz,label,cx,cz,height:c.height,width:w,depth:d};break outer;
   }
  }
  if(chosen)entries.push(chosen);else missing.push([cx,cz,w,d]);
 }
 return {entries,missing};
}
import {Interior} from './interior';
export class Access {
 readonly room=new Interior();
 readonly doors:Entry[];
 active?:Entry;
 inside=false;
 open=0;
 target=0;
 transfer=false;
 x=0;z=3;yaw=0;pitch=0;
 constructor(cols:AABB[]){this.doors=entrances(cols).entries}
 get atExit(){return this.room.floor===0&&this.z>2.59&&Math.abs(this.x)<.94}
 get prompt(){
  if(!this.active)return null;
  if(this.inside){
   if(!this.atExit)return this.room.prompt(this.x,this.z);
   return this.active.label+' · E exit · B door · WASD move · Mouse look';
  }
  return this.active.label+' · E '+(this.inside?'exit':'enter')+' · B '+(this.target?'close':'open');
 }
 step(p:{x:number;z:number;y:number},input:InputState,dt:number){
  if(!this.inside&&!this.transfer){
   let best=2.9,near:Entry|undefined;
   for(const a of this.doors){
    const dx=p.x-a.x,dz=p.z-a.z;
    if(dx*a.nx+dz*a.nz<.3||Math.abs(p.y-a.y)>1.7)continue;
    const dist=Math.hypot(dx,dz);
    if(dist<best){near=a;best=dist}
   }
   if(near!==this.active){this.active=near;this.target=this.open=0}
  }
  if(!this.active)return false;
  if(!this.transfer&&(!this.inside||this.atExit)){
   if(input.buildingDoor)this.target=1-this.target;
   if(input.useDoor){this.target=1;this.transfer=true}
  }
  this.open+=Math.sign(this.target-this.open)*Math.min(dt*2.3,Math.abs(this.target-this.open));
  if(this.transfer&&this.open>=1){
   this.inside=!this.inside;this.transfer=false;this.target=0;
   this.x=0;this.z=3;this.yaw=this.pitch=0;
   if(this.inside)this.room.enter(this.active.cx,this.active.cz);
   return true;
  }
  if(this.inside){
   this.room.step(this,input,dt);
   if(!this.atExit)this.target=0;
  }
  return this.inside||this.transfer;
 }
}
