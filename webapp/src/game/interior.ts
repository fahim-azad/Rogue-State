import layout from './data/interiorPlans.json';
import type {InputState} from './types';

export const kits:Record<string,number[][]>=layout.kits;
export type Plan=typeof layout.plans[number];
export const addressPlans=layout.plans;
export const rise=3.22;
export const leaves=[-1,1].flatMap(side=>[
 {x:1.5*side,z:2,side,across:false},
 {x:3.2*side,z:-.55,side,across:true},
 {x:8.8*side,z:-.55,side,across:true},
]);
export function parts(p:Plan,floor:number){
 const index=floor-p.base;
 const [left,right]=p.layers[index];
 const out:[string,number][]=[['Shell',1],[left,-1],[right,1],[floor===0?'Entry trim':'Landing',1],[index===p.layers.length-1?'Roof':'Stair',1]];
 if(index===0)out.push(['Lower slab',1]);
 return out;
}
const typed=(key:string)=>key.slice(0,-1);
export function roomName(key:string,index:number){
 const kind=typed(key);
 return ({
 Flat:['Living room & kitchen','Bedroom','Bathroom'],
 Lounge:['Living room','Bedroom','Bathroom'],
 Kitchen:['Dining kitchen','Pantry','Laundry'],
 Retail:['Sales floor','Stockroom','Restroom'],
 Cafe:['Café','Pantry','Restroom'],
 Pharmacy:['Dispensary','Medical supplies','Restroom'],
 Office:['Meeting room','Office','Restroom'],
 Service:['Workshop','Stores','Laundry']
 } as Record<string,string[]>)[kind][index];
}
export function floorLabel(f:number){return f===0?'G':f<0?'B1':String(f)}
export class Interior {
 plan=addressPlans[0];
 floor=0;
 stair:number|null=null;
 lift=0;
 ride=0;
 from=0;
 destination=0;
 panels=Array(6).fill(0) as number[];
 unlocked=Array(6).fill(false) as boolean[];
 private obstacles:number[][]=[];
 private readFloor(){
  this.stair=null;
  this.panels.fill(0);this.unlocked.fill(false);
  this.obstacles=[];
  for(const [key,s] of parts(this.plan,this.floor)){
   for(const [,x,z,,w,d,,solid] of kits[key])if(solid)this.obstacles.push([s*x,z,w/2+.215,d/2+.215]);
  }
 }
 enter(cx:number,cz:number){
  const plan=addressPlans.find(p=>p.cx===cx&&p.cz===cz);
  if(!plan)throw Error('No address plan for '+cx+','+cz);
  this.plan=plan;this.floor=0;this.ride=this.lift=0;
  this.readFloor();
 }
 get top(){return this.plan.base+this.plan.layers.length-1}
 get layer(){return this.plan.layers[this.floor-this.plan.base]}
 get carHeight(){
  if(!this.ride)return this.floor;
  const t=Math.max(0,Math.min(1,(this.ride-.48)/1.42));
  return this.from+(this.destination-this.from)*t*t*(3-2*t);
 }
 elevation(x:number){
  if(this.ride)return rise*this.carHeight;
  if(this.stair===null)return this.floor*rise;
  return rise*(this.stair+Math.min(1,Math.max(0,(x-2.8)/4.9)));
 }
 near(x:number,z:number){
  let pick=-1,best=1.43;
  leaves.forEach((a,i)=>{
    const d=Math.hypot(x-a.x,z-a.z);
    if(d<best){best=d;pick=i}
  });
  return pick;
 }
 prompt(x:number,z:number){
  const tag='Floor '+floorLabel(this.floor)+' · ';
  if(this.ride)return 'Lift to '+floorLabel(this.destination);
  if(z<-7.85&&Math.abs(x)<1.22){
   const options=[];
   if(this.floor<this.top)options.push('E up');
   if(this.floor>this.plan.base)options.push('B down');
   return tag+'Lift · '+options.join(' · ');
  }
  if(this.stair!==null)return 'Stairs · '+floorLabel(this.stair)+' to '+floorLabel(this.stair+1);
  if(z<-5.5)return tag+'Lift at center · Stairs on right · '+(this.floor<this.top?'Up from left landing ':'')+(this.floor>this.plan.base?'Down from right landing':'');
  const i=this.near(x,z);
  const k=i>=0?Math.floor(i/3):x<0?0:1;
  const key=this.layer[k];
  const room=i>=0?i%3:z>-.55?0:Math.abs(x)<6.7?1:2;
  const unit=typed(key)==='Flat'?'Unit '+floorLabel(this.floor)+(k?'B':'A')+' · ':'';
  if(i>=0)return tag+unit+roomName(key,room)+' · E / B '+(this.unlocked[i]?'close':'open');
  if(Math.abs(x)>1.5)return tag+unit+roomName(key,room);
  return tag+'Lift and stairs at rear · Exit on G';
 }
 private allowed(x:number,z:number){
  if(Math.abs(x)>10.16||z>4.49||z< -10.23)return false;
  if(Math.abs(x)<1.3&&z<-7.39&&(this.lift<.94||Math.abs(x)>.61&&z>-8.07))return false;
  if(Math.abs(x)<1.3&&z< -10.02)return false;
  if(z<-7.75&&x>2.8&&x<7.7&&this.stair===null){
   if(x<5&&this.floor>=this.top||x>=5&&this.floor<=this.plan.base)return false;
  }
  for(const [u,v,w,d] of this.obstacles)if(Math.abs(u-x)<w&&Math.abs(v-z)<d)return false;
  return !leaves.some((a,i)=>this.panels[i]<.96&&
    Math.abs(a.x-x)<(a.across?.96:.255)&&Math.abs(a.z-z)<(a.across?.255:.96));
 }
 step(p:{x:number;z:number;yaw:number;pitch:number},input:InputState,dt:number){
  p.yaw-=input.lookYawDelta;
  p.pitch=Math.max(-1.12,Math.min(1.12,p.pitch-input.lookPitchDelta));
  const cabin=Math.abs(p.x)<1.04&&p.z<-7.85;
  if(this.ride){
   this.ride+=dt;
   this.lift=Math.max(0,1-this.ride/.42);
   if(this.ride>=1.94){
    this.floor=this.destination;this.ride=0;this.readFloor();
   }
   return;
  }
  if(input.useDoor||input.buildingDoor){
   if(cabin){
    const to=this.floor+(input.useDoor?1:-1);
    if(to>=this.plan.base&&to<=this.top){
     this.destination=to;this.from=this.floor;this.ride=dt;p.z=-9;p.x=0;
     return;
    }
   }else{
    const i=this.near(p.x,p.z);
    if(i>=0)this.unlocked[i]=!this.unlocked[i];
   }
  }
  const call=Math.abs(p.x)<1.15&&p.z< -5.84;
  this.lift=Math.min(1,Math.max(0,this.lift+dt*(call?2.6:-2.6)));
  leaves.forEach((a,i)=>{
   const dx=Math.abs(a.x-p.x),dz=Math.abs(a.z-p.z);
   if(dx<(a.across?1:.32)&&dz<(a.across?.32:1))this.unlocked[i]=true;
   this.panels[i]=Math.max(0,Math.min(1,this.panels[i]+dt*(this.unlocked[i]?3:-3)));
  });
  const s=Math.sin(p.yaw),c=Math.cos(p.yaw),speed=dt*3.6/Math.max(1,Math.hypot(input.forward,input.right));
  const x=p.x+speed*(c*input.right-s*input.forward);
  const z=p.z-speed*(c*input.forward+s*input.right);
  if(this.allowed(x,p.z))p.x=x;
  if(this.allowed(p.x,z))p.z=z;
  if(p.z<-7.75&&p.x>2.8&&p.x<7.7){
   if(this.stair===null)this.stair=p.x<5?this.floor:this.floor-1;
  }else if(this.stair!==null){
   this.floor=this.stair+(p.x>=7.7?1:0);this.readFloor();
  }
 }
}
