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
for(let x=-230;x>=-504;x-=.25){
 const t=Math.min(1,(-230-x)/48);
 walk(x,356+6.6*t,1.28-.989*t);
}
for(let j=0;j<=120;j++){
 const a=j*Math.PI/240;
 walk(-350+14*Math.sin(a),336+14*Math.cos(a),.18);
}
for(let x=-482;x<=-350;x+=.25)walk(x,350,.18);
for(let x=-505;x<=-359;x+=.25)walk(x,391,.28);
for(const x of [-482,-410])for(let z=316;z<=391;z+=.25)walk(x,z,.18);
for(const x of [-482,-430,-378]){
 for(let z=391;z<=473;z+=.25)walk(x,z,.282-.452*Math.min(1,Math.max(0,(z-397)/14)));
 for(let z=414;z<=468;z+=9)for(let d=-15;d<=15;d+=.25)walk(x+d,z,-.17);
 assert.ok(isInWater(x+7,418));
}
console.log({samples});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
