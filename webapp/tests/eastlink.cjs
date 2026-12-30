const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {resolvePlayerCollisions} from './src/game/entities/player';
import {buildCityLayout} from './src/game/world/cityLayout';
import {getWalkHeight,getSurfaceKind} from './src/game/world/noise';
import {route,homes} from './src/game/data/vista';
import {isInWater} from './src/game/data/city';
import assert from 'node:assert/strict';
const {colliders,buildings}=buildCityLayout();
function check(x,z,y){
 const p={x,z,y};resolvePlayerCollisions(p,colliders);
 assert.deepEqual(p,{x,z,y});
 assert.ok(!isInWater(x,z),[x,z].join(','));
 const h=getWalkHeight(x,z,y);
 assert.ok(Math.abs(h-y)<.2,[x,z,y,h].join(','));
 return h;
}
for(const s of [-1,1]){
 for(const offset of [2.5,6]){
  let y=0;
  for(let x=42;x<=650;x+=.25){
   y=check(x,-438+s*offset,y);
   if(x===546) assert.ok(y>6);
  }
 }
 for(let x=455;x<=637;x+=.25) check(x,-438+s*76,0);
 for(const t of [-1,1])for(let i=0;i<=400;i++){
   const u=i/400,x=546+t*(102-92*u),z=-438+s*(9.6+25.4*u*u*(3-2*u));
   check(x,z,0);
   assert.ok(['road','bridge'].includes(getSurfaceKind(x,z)));
 }
}
for(let z=-514;z<=-362;z+=.25){
 const d=Math.abs(Math.abs(z+438)-35);
 check(546+Math.sqrt(Math.max(0,100-d*d)),z,0);
}
console.log('Eastlink lanes, ramps, underpass and residential streets clear');
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
