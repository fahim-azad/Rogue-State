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
import {GameEngine} from './src/game/engine';
import {entrances} from './src/game/access';
import {stops} from './src/game/data/railLine';
import routes from './src/game/data/railLink.json';
const engine=new GameEngine(), a=engine.access;
const {entries,missing}=entrances(engine.layout.colliders);
assert.deepEqual(missing,[]);
const input={forward:0,right:0,lookYawDelta:0,lookPitchDelta:0};
function tick(args={},n=1){for(let i=0;i<n;i++)engine.advance(1/60,{...input,...args})}
let fail=[];
for(const e of entries){
 const x=e.x+e.nx*1.1,z=e.z+e.nz*1.1;
 const p={x,z,y:e.y};resolvePlayerCollisions(p,engine.layout.colliders);
 assert.deepEqual(p,{x,z,y:e.y});
 assert(!isInWater(x,z));
 Object.assign(engine.player,{...p,vx:0,vz:0,vy:0,onGround:true});
 tick();
 if(a.active?.cx!==e.cx||a.active?.cz!==e.cz){fail.push([e.cx,e.cz,a.active?.cx,a.active?.cz]);continue}
 tick({buildingDoor:true});tick({},29);assert.equal(a.open,1);
 tick({buildingDoor:true});tick({},29);assert.equal(a.open,0);
 tick({useDoor:true});tick({},29);assert(a.inside);
 tick({forward:1},60);assert(!a.atExit);
 tick({right:1},10);tick({right:-1},10);
 tick({forward:-1},60);assert(a.atExit);
 tick({useDoor:true});tick({},29);assert(!a.inside);
}
console.log({entries:entries.length,fail:fail.slice(0,8),failed:fail.length});
assert.equal(fail.length,0);
Object.assign(engine.player,{x:547,z:120,y:1.725});
for(let key of ['useDoor','buildingDoor'])for(let i=1;i<=3;i++){
 tick({[key]:true});tick({},8);
 let s=stops[(i*(key==='useDoor'?1:2))%3];
 assert(Math.hypot(s.x-engine.player.x,s.z-engine.player.z)<.1);
}
for(const [i,path] of routes.entries()){
 assert.deepEqual(path[0],[556+18*i,-99,1.953]);
 for(let j=1;j<path.length;j++){
  const [x,z,y]=path[j], [u,v,h]=path[j-1];
  assert(Math.abs(y-h)/Math.hypot(x-u,z-v)<.041);
 }
}
let samples=0;
for(const [z,end] of [[-168,446],[0,490],[252,490]]){
 for(let x=335;x<=end;x+=.5)for(const d of [-3,0,3]){
  const p={x,z:z+d,y:getWalkHeight(x,z+d,0)};
  const old={...p};
  resolvePlayerCollisions(p,colliders);
  assert.deepEqual(p,old);
  assert(['bridge','road'].includes(getSurfaceKind(x,z+d)));
  assert(!isInWater(x,z+d));samples++;
 }
}
console.log('Bridge approaches',samples);
console.log('All stations and both rail alignments passed');
fs.writeFileSync('Blend Files/Expansion/doorAudit.json',JSON.stringify(entries));
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
