const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import assert from 'node:assert/strict';
import {Interior,addressPlans,leaves,parts,kits} from './src/game/interior';
import {buildCityLayout} from './src/game/world/cityLayout';
import {entrances} from './src/game/access';
const {entries}=entrances(buildCityLayout().colliders);
assert.equal(entries.length,addressPlans.length);
const a=new Interior();
const p={x:0,z:3,yaw:0,pitch:0};
function tick(n,forward=0,right=0,key=''){
 for(let i=0;i<n;i++)a.step(p,{forward,right,[key]:i===0,lookYawDelta:0,lookPitchDelta:0},1/60);
}
const checked=new Set();let levels=0,slides=0;
for(const e of entries){
 a.enter(e.cx,e.cz);
 assert.equal(a.plan.name,e.label);
 for(let floor=a.plan.base;floor<=a.top;floor++){
  a.floor=floor;a.readFloor();levels++;
  for(const [i,d] of leaves.entries()){
   Object.assign(p,{x:d.x-(d.across?0:d.side*.75),z:d.z+(d.across?.8:0)});
   assert(!a.allowed(d.x,d.z));
   tick(25,0,0,'useDoor');assert(a.allowed(d.x,d.z),[e.label,floor,i].join(' '));
   tick(25,0,0,'buildingDoor');assert(!a.allowed(d.x,d.z));slides++;
  }
  // Check reachable floor area with all leaves slid open.
  const id=a.layer.join('-');
  if(checked.has(id))continue;
  checked.add(id);
  a.panels.fill(1);a.lift=1;
  const visited=new Set(),queue=[[0,15]];
  for(let j=0;j<queue.length;j++){
   const [x,z]=queue[j];
   for(const [u,v] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){
    const k=200*v+u;
    if(!visited.has(k)&&a.allowed(u/5,v/5)){
     visited.add(k);queue.push([u,v]);
    }
   }
  }
  for(const s of [-1,1]){
   for(const [x,z] of [[15,10],[16,-8],[44,-8],[43,7]]){
    assert(visited.has(200*z+s*x),[id,s,x,z].join(' '));
   }
  }
  for(const x of [0,10,45])assert(visited.has(-45*200+x),'lift and landings '+id);
 }
 // Top to bottom by stairs. Return via the car.
 a.floor=a.top;a.readFloor();
 for(let f=a.top;f>a.plan.base;f--){
  p.x=8.5;p.z=-9;
  tick(108,0,-1);assert.equal(a.floor,f-1);
 }
 for(let f=a.plan.base;f<a.top;f++){
  p.x=0;p.z=-6.4;
  tick(30);tick(42,1);assert(p.z< -8.5);
  tick(150,0,0,'useDoor');assert.equal(a.floor,f+1);assert.equal(a.lift,1);
  tick(46,-1);assert(p.z>-7.5);
 }
 p.x=0;p.z=-9;tick(150,0,0,'buildingDoor');assert.equal(a.floor,a.top-1);
 p.x=2;p.z=-9;tick(108,0,1);assert.equal(a.floor,a.top);
}
console.log({addresses:entries.length,levels,slides,layouts:checked.size});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
