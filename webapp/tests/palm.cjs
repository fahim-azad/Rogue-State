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
for(let z=120;z<=336;z+=.25)walk(490,z,1.6);
for(let x=490;x>=60;x-=.25)walk(x,336,1.6*Math.max(0,Math.min(1,(x-454)/32)));
for(let z=336;z<=499;z+=.25){
 const y=z<=343?0:z<=349?(z-343)*1.15/6:z<=363?1.28:z<=392?1.28+1.32*(z-363)/29:2.6;
 walk(60,z,y);
}
for(let x=-229;x<=329;x+=.25)walk(x,356,1.28);
console.log({samples});
if(process.argv.includes('--bake')){
 const heights=[];
 for(let z=241;z<=449;z+=2) for(let x=-357;x<=771;x+=2) heights.push(+getTerrainMeshHeight(x,z).toFixed(3));
 fs.writeFileSync('Blend Files/Expansion/palmTerrain.json',JSON.stringify(heights));
}
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
