const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {getTerrainMeshHeight as height,getWalkHeight,getSurfaceKind} from './src/game/world/noise';
import {HILL_TRACK} from './src/game/data/expansion';
import {buildCityLayout} from './src/game/world/cityLayout';
import {resolvePlayerCollisions} from './src/game/entities/player';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const {colliders}=buildCityLayout();
const road=[],pts=HILL_TRACK.points;
let len=0,maxSlope=0;
for(let i=1;i<pts.length;i++){
 const a=pts[i-1],b=pts[i],l=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(l/1.6);
 len+=l;
 for(let j=0;j<n;j++){
  const x=a.x+(b.x-a.x)*j/n,z=a.z+(b.z-a.z)*j/n,y=getWalkHeight(x,z,0);
  const last=road.at(-1);
  if(last) maxSlope=Math.max(maxSlope,Math.abs(y-last[2])/Math.hypot(x-last[0],z-last[1]));
  assert.ok(['road','bridge'].includes(getSurfaceKind(x,z)),[x,z].join(','));
  if(z>-460){const p={x,z,y};resolvePlayerCollisions(p,colliders);assert.deepEqual(p,{x,z,y});}
  road.push([x,z,y]);
 }
}
for(let i=0;i<100;i++){
 const a=i*Math.PI/50,x=720+8*Math.cos(a),z=-470+8*Math.sin(a),y=58;
 const p={x,z,y};resolvePlayerCollisions(p,colliders);assert.deepEqual(p,{x,z,y});
 assert.equal(getWalkHeight(x,z,y),58);
}
road.push([720,-470,58]);
console.log({len,maxSlope});
assert.ok(maxSlope<.115);
if(process.argv.includes('--bake')){
 const terrain=[];
 for(let z=-594;z<=-98;z+=2)
  for(let x=437;x<=771;x+=2)terrain.push(+height(x,z).toFixed(3));
 fs.writeFileSync('Blend Files/Expansion/summitTerrain.json',JSON.stringify({road,terrain}));
}
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
