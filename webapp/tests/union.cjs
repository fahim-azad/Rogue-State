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
for(let z=-362;z<=120;z+=.25){
 const t=Math.min(1,Math.max(0,(z+110)/65));
 walk(446+44*t*t*(3-2*t),z,1.6*t);
}
for(let x=446;x<=455;x+=.25)walk(x,-362,0);
for(let x=490;x<=544;x+=.25)walk(x,120,1.6);
for(let x=544;x<=589;x+=.25)walk(x,32,1.6);
for(let z=32;z<=186;z+=.25)for(const x of [547,589])walk(x,z,1.6);
for(let x=490;x<=649;x+=.25)walk(x,211,1.6);
for(let z=-76;z<=211;z+=.25)walk(649,z,1.6);
console.log({samples});
if(process.argv.includes('--bake')){
 const heights=[];
 for(let z=-594;z<=244;z+=2)for(let x=437;x<=771;x+=2)heights.push(+getTerrainMeshHeight(x,z).toFixed(3));
 fs.writeFileSync('Blend Files/Expansion/unionTerrain.json',JSON.stringify(heights));
}
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
