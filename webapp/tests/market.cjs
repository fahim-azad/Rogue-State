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
for(let z=-252;z<=0;z+=.25)walk(-622,z,.18);
for(let z=-252;z<=-162;z+=.25)walk(-482,z,.18);
for(let x=-622;x<=-410;x+=.25)walk(x,-252,.18);
for(let x=-622;x<=-482;x+=.25){
 walk(x,-162,.18);
 for(const dz of [-2,0,2])walk(x,-190+dz,.18);
}
for(let z=-262;z<=-132;z+=.25)walk(-560,z,.18);
for(const x of [-622,-482])assert.equal(getSurfaceKind(x,-199),'road');
console.log({samples});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
