const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {resolvePlayerCollisions} from './src/game/entities/player';
import {buildCityLayout} from './src/game/world/cityLayout';
import {getGroundHeight,getSurfaceKind} from './src/game/world/noise';
import {route,homes} from './src/game/data/vista';
import {getDistrictNameAt,getNearestStreetName} from './src/game/data/city';
import assert from 'node:assert/strict';
const {colliders,buildings}=buildCityLayout();
const clear=(x,z)=>{
 const p={x,z};resolvePlayerCollisions(p,colliders);
 assert.deepEqual(p,{x,z});
};
const path=[[0,-336],[-26.5,-336],[-26.5,-442],[-30,-442],[-30,-490],[-30,-551],[-30,-600],[-315,-600],[275,-600]];
for(let i=1;i<path.length;i++){
 const [x,z]=path[i-1], [a,b]=path[i], n=Math.ceil(Math.hypot(a-x,b-z)*4);
 for(let j=0;j<=n;j++){
  const u=x+(a-x)*j/n,v=z+(b-z)*j/n;
  clear(u,v);
  assert.ok(Math.abs(getGroundHeight(u,v))<.1,[u,v,getGroundHeight(u,v)].join(','));
 }
}
console.log('Northgate route clear');
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
