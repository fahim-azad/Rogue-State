import {kits,parts,leaves,rise,floorLabel,roomName} from '../game/interior';
import * as T from 'three';
import type {Access,Entry} from '../game/access';

export class AccessView {
 private cube=new T.BoxGeometry();
 private materials=new Map<number,T.MeshStandardMaterial>();
 private room=new T.Scene();
 private interiorCamera=new T.PerspectiveCamera(72,1,.035,30);
 private doorGroup=new T.Group();
 private pool:T.Group[]=[];
 private current?:Entry;

 private box(g:T.Object3D,color:number,x:number,y:number,z:number,w:number,h:number,d:number){
  if(!this.materials.has(color))this.materials.set(color,new T.MeshStandardMaterial({color,roughness:.68}));
  const m=new T.Mesh(this.cube,this.materials.get(color));
  m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m;
 }
 private door(){
  const g=new T.Group();
  this.box(g,0x152832,0,1.22,-.19,2.18,2.44,.52);
  for(const a of [-1,1]){
   this.box(g,0xc6aa78,a*.94,1.23,.1,.094,2.46,.22);
   this.box(g,0xffebc1,a*.94,2.04,.23,.07,.42,.06);
  }
  this.box(g,0x19735f,0,2.49,.09,2.1,.21,.37);
  this.box(g,0xf7fff7,0,2.48,.29,.54,.06,.04);
  const leaf=new T.Group();leaf.name='panel';g.add(leaf);
  this.box(leaf,0x25645e,0,1.19,.11,1.8,2.38,.12);
  this.box(leaf,0x85acb9,0,1.55,.18,1.54,1.26,.04);
  this.box(leaf,0xe7bd74,.68,1.04,.25,.05,.62,.11);
  return g;
 }
 private lit=new T.MeshStandardMaterial({roughness:.72});
 private bank:T.InstancedMesh[]=[];
 private lastFloor=-999;
 private signs:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>[]=[];
 private batch(items:[string,number][],height:number){
  const n=items.reduce((sum,[key])=>sum+kits[key].length,0);
  const g=new T.InstancedMesh(this.cube,this.lit,n);
  const matrix=new T.Matrix4(),color=new T.Color();
  let i=0;
  for(const [key,mirror] of items){
   for(const [rgb,x,z,y,w,d,h] of kits[key]){
    matrix.makeScale(w,h,d);matrix.setPosition(mirror*x,y,z);
    g.setMatrixAt(i,matrix);g.setColorAt(i++,color.setHex(rgb));
   }
  }
  g.position.y=height;this.bank.push(g);this.room.add(g);return g;
 }
 private sign(label:string,x:number,y:number,z:number,rot:number,width:number){
  const c=document.createElement('canvas');c.width=512;c.height=114;
  const pen=c.getContext('2d')!;
  pen.fillStyle='#174748';pen.fillRect(0,0,512,114);
  pen.strokeStyle='#e2bc7d';pen.lineWidth=4;pen.strokeRect(6,6,500,102);
  pen.fillStyle='#fff1db';pen.textAlign='center';pen.textBaseline='middle';
  pen.font='bold 56px sans-serif';pen.fillText(label,256,59,467);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(new T.PlaneGeometry(width,width*114/512),new T.MeshBasicMaterial({map:tex}));
  sign.position.set(x,y,z);sign.rotation.y=rot;this.signs.push(sign);this.room.add(sign);
 }
 private clear(){
  this.bank.forEach(g=>g.dispose());this.bank=[];
  this.signs.forEach(g=>{g.geometry.dispose();g.material.map?.dispose();g.material.dispose()});
  this.signs=[];this.room.clear();
 }
 private moving:T.InstancedMesh[]=[];
 private furnish(access:Access){
  this.clear();this.current=access.active;
  const a=access.room,y=a.floor*rise;
  this.lastFloor=a.floor;
  this.room.background=new T.Color(0xabbfcc);
  this.room.add(new T.HemisphereLight(0xfff6e8,0xc1aba0,1.69));
  const sun=new T.DirectionalLight(0xffedd4,1.33);sun.position.set(-2,7,4);this.room.add(sun);
  for(const [x,z] of [[0,-5],[0,2],[5.7,2.4],[-5.7,2.4],[4,-3.4],[-4,-3.4],[8.8,-3.3],[-8.8,-3.3],[5,-9]]){
   const light=new T.PointLight(0xffe4ba,12,6);
   light.position.set(x,y+2.72,z);this.room.add(light);
  }
  for(let k=Math.max(a.floor-1,a.plan.base);k<=Math.min(a.floor+1,a.top);k++){
   this.batch(parts(a.plan,k),k*rise);
   if(k!==a.floor)continue;
   for(const [i,d] of leaves.entries()){
    const key=a.layer[Math.floor(i/3)];
    let name=roomName(key,i%3);
    if(i%3===0&&key.startsWith('Flat'))name='UNIT '+floorLabel(k)+(d.side<0?'A':'B');
    this.sign(name,d.x+(d.across?0:-d.side*.096),y+2.59,d.z+(d.across?.1:0),d.across?0:-d.side*Math.PI/2,1.56);
   }
   this.sign('LIFT   ·   '+floorLabel(k),0,y+2.66,-7.56,0,1.48);
   this.sign('STAIRS   →',5.1,y+1.77,-7.645,0,1.72);
   if(k===0)this.sign('EXIT',0,y+2.57,4.72,Math.PI,1.07);
  }
  this.sign('FLOOR   '+floorLabel(a.floor),0,y+1.7,-10.103,0,1.46);
  this.moving=[...leaves.map(()=>this.batch([['Door',1]],y)),this.batch([['Car',1]],y),
   this.batch([['Lift leaf',1]],y),this.batch([['Lift leaf',1]],y)];
  if(a.floor===0)this.moving.push(this.batch([['Exit',1]],y));
 }
 private animate(access:Access){
  const a=access.room;
  if(this.current!==access.active||this.lastFloor!==a.floor)this.furnish(access);
  leaves.forEach((d,i)=>{
   const ob=this.moving[i],slide=a.panels[i]*1.53;
   ob.position.x=d.x-(d.across?slide*d.side:0);
   ob.position.z=d.z-(d.across?0:slide);
   ob.rotation.y=d.across?0:Math.PI/2;
  });
  this.moving[6].position.y=rise*a.carHeight;
  this.signs[this.signs.length-1].position.y=1.7+rise*a.carHeight;
  for(let i=0;i<2;i++)this.moving[7+i].position.set((i?1:-1)*(.42+a.lift*.8),a.carHeight*rise,-7.71);
  if(a.floor===0)this.moving[9].position.set(access.open*2,0,4.93);
 }
 render(access:Access,scene:T.Scene,renderer:T.WebGLRenderer,aspect:number,x:number,z:number){
  if(access.inside&&access.active){
   this.animate(access);
   const c=this.interiorCamera;c.aspect=aspect;c.updateProjectionMatrix();
   c.position.set(access.x,access.room.elevation(access.x)+1.61,access.z);c.rotation.set(access.pitch,access.yaw,0,'YXZ');
   renderer.render(this.room,c);return true;
  }
  if(!this.doorGroup.parent)scene.add(this.doorGroup);
  let n=0;
  for(const a of access.doors){
   if((a.x-x)**2+(a.z-z)**2>42**2)continue;
   if(!this.pool[n]){this.pool[n]=this.door();this.doorGroup.add(this.pool[n])}
   const g=this.pool[n++];g.visible=true;
   g.position.set(a.x+a.nx*.57,a.y,a.z+a.nz*.57);
   g.rotation.y=Math.atan2(a.nx,a.nz);
   g.getObjectByName('panel')!.position.x=a===access.active?-1.77*access.open:0;
  }
  for(;n<this.pool.length;n++)this.pool[n].visible=false;
  return false;
 }
 dispose(){this.clear();this.lit.dispose();this.cube.dispose();this.materials.forEach(m=>m.dispose())}
}
