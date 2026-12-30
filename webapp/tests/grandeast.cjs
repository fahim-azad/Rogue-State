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
let samples=0;
function walk(x,z,y){
 const p={x,z,y};resolvePlayerCollisions(p,colliders);
 assert.deepEqual(p,{x,z,y});
 assert.equal(isInWater(x,z),false);
 const h=getWalkHeight(x,z,y);
 assert.ok(Math.abs(h-y)<.39,[x,z,h,y].join(','));
 samples++;
}
for(let x=126;x<=336;x+=.25)for(const z of [-84,-81,-87])walk(x,z,.18);
for(const center of [210,294]){
 for(let x=center-1.5;x<=center+1.5;x+=.25)
  for(let z=-98;z<=-70;z+=.25)walk(x,z,.18);
 for(let x=center-30;x<=center+30;x+=.25)
  for(const z of [-124,-40])walk(x,z,.18);
}
assert.equal(colliders.filter(c=>c.minX>175&&c.maxX<330&&c.minZ>-153&&c.maxZ<-20&&c.height>60).length,2);
console.log({samples});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);

