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
for(let z=64;z<=350;z+=.25)walk(-482,z,.18);
for(const z of [64,186])for(let x=-713;x<=-482;x+=.25)walk(x,z,.18);
for(const x of [-622,-594,-558,-535,-517,-442])for(let z=64;z<=186;z+=.25)walk(x,z,.18);
for(let z=186;z<=213;z+=.25)walk(-452,z,.18);
for(const x of [-482,-622,-535])assert.equal(getSurfaceKind(x,125),'road');
assert.ok(isInWater(-680,110));
assert.ok(isInWater(-435,105));
console.log({samples});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
