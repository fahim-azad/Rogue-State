const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {resolvePlayerCollisions} from './src/game/entities/player';
import {buildCityLayout} from './src/game/world/cityLayout';
import {getGroundHeight,getSurfaceKind} from './src/game/world/noise';
import {route,homes} from './src/game/data/vista';
import {getDistrictNameAt,getNearestStreetName} from './src/game/data/city';
import assert from 'node:assert/strict';
const {colliders,buildings}=buildCityLayout();
const clear=(x,z)=>{
 const p={x,z};resolvePlayerCollisions(p,colliders);
 assert.deepEqual(p,{x,z});
};
let length=0,maxSlope=0;
for(let i=0;i<route.length;i++){
 const {x,z}=route[i],a=route[Math.max(0,i-1)],b=route[Math.min(route.length-1,i+1)];
 const len=Math.hypot(b.x-a.x,b.z-a.z);
 assert.equal(getSurfaceKind(x,z),'road');
 if(z<-343){
  assert.equal(getDistrictNameAt(x,z),'Vista Hills');
  assert.equal(getNearestStreetName(x,z),'Laurel Crest Drive');
 }
 for(const d of [-3.5,-2,0,2,3.5]) clear(x-d*(b.z-a.z)/len,z+d*(b.x-a.x)/len);
 if(i){
  const dist=Math.hypot(a.x-x,a.z-z);
  length+=dist;
  maxSlope=Math.max(maxSlope,Math.abs(getGroundHeight(x,z)-getGroundHeight(a.x,a.z))/dist);
 }
}
for(let i=0;i<homes.length;i++){
 const {x,z,y}=homes[i],s=i%2===0?1:-1;
 assert(Math.abs(getGroundHeight(x,z)-y)<.01);
 for(let dz=6;dz<20;dz+=.25)for(const d of [1.26,6])clear(x+s*d,z+dz);
}
for(const x of [0,252])for(let z=-343;z<=-245;z+=.25)clear(x,z);
for(const b of buildings.filter(b=>b.style==='house'&&b.x>0&&b.z<-252)){
 const f=b.z<-294?-1:1;
 for(let d=b.d/2+.6;d<21;d+=.25)for(const dx of [0,3,4.19,5.4])clear(b.x-f*dx,b.z+f*d);
}
console.log({length,maxSlope,homes:homes.length});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
