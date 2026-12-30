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
for(let z=-99;z<=65;z+=.25)walk(-622,z,.18);
for(let x=-622;x<=-563;x+=.25)walk(x,-99,.18);
for(let z=-99;z<=-10;z+=.25)walk(-563,z,.18);
for(let x=-622;x<=-573;x+=.25)walk(x,0,.18);
for(let i=0;i<256;i++){
 const a=i*Math.PI/128;
 walk(-563+10*Math.cos(a),10*Math.sin(a),.18);
}
for(let x=-553;x<=-496;x+=.25)walk(x,0,.18);
for(let x=-496;x<=-480;x+=.25)for(const z of [-6,6])walk(x,z,.18);
for(let x=-480;x<=-390;x+=.25)walk(x,0,.18);
for(const [z,end] of [[-111,-476],[-77,-485],[-43,-470]])for(let x=-563;x<=end;x+=.25)walk(x,z,.18);
assert.ok(isInWater(-505,-60));
assert.equal(getSurfaceKind(-622,45),'road');
console.log({samples});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
