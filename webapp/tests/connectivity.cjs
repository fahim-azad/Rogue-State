const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {resolvePlayerCollisions} from './src/game/entities/player';
import {buildCityLayout} from './src/game/world/cityLayout';
import {getWalkHeight,getSurfaceKind,getTerrainMeshHeight} from './src/game/world/noise';
import {route,homes} from './src/game/data/vista';
import {isInWater} from './src/game/data/city';
import assert from 'node:assert/strict';
const {colliders,buildings}=buildCityLayout();
import fs from 'node:fs';
import {PLAYER_START} from './src/game/data/city';
import {entrances} from './src/game/access';
const {entries}=entrances(colliders);
const W=1600,H=1240,M=W*H, cells=new Uint8Array(M),q=new Int32Array(M);
const index=(x,z)=>x+850+(z+704)*W;
for(const c of colliders){
 for(let z=Math.ceil(c.minZ-.48);z<=c.maxZ+.48;z++)
  for(let x=Math.ceil(c.minX-.48);x<=c.maxX+.48;x++)cells[index(x,z)]=1;
}
let head=0,tail=1;
q[0]=index(PLAYER_START.x,PLAYER_START.z);cells[q[0]]=2;
while(head<tail){
 const i=q[head++];
 for(const j of [i+1,i-1,i-W,i+W]){
  if(cells[j]!==0)continue;
  const x=j%W-850,z=Math.floor(j/W)-704;
  if(x< -800||x>739||z< -699||z>529||isInWater(x,z)){cells[j]=1;continue}
  cells[j]=2;q[tail++]=j;
 }
}
const isolated=entries.filter(e=>{
 for(let a=1;a<=2;a+=.5)for(let b=-1;b<=1;b+=.5)
 if(cells[index(Math.round(e.x+e.nx*a+e.nz*b),Math.round(e.z+e.nz*a-e.nx*b))]===2)return false;
 return true;
});
console.log({reachable:tail,isolated:isolated.length},isolated.slice(0,5));
assert.equal(isolated.length,0);
import union from './src/game/data/unionSolids.json';
for(const [x,z,w,d] of union.filter(a=>a[1]<-299)){
 assert(!['road','bridge'].includes(getSurfaceKind(x,z)),[x,z].join(','));
 assert(!colliders.some(c=>c.kind==='building'&&c.minX<x+w/2&&c.maxX>x-w/2&&c.minZ<z+d/2&&c.maxZ>z-d/2));
}
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
