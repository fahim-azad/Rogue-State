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
for(let x=-168;x<=252;x+=.25)walk(x,-84,.18);
for(let x=94;x<=158;x+=.25)walk(x,-93.25,.18);
for(const x of [84,168])for(let z=-168;z<=-84;z+=.25)walk(x,z,.18);
for(let x=118;x<=134;x+=.5)for(let z=-126;z<=-84;z+=.25)walk(x,z,.18);
assert.ok(colliders.some(c=>c.minX===107&&c.minZ===-150&&c.height>120));
console.log({samples});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);

