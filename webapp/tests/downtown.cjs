const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {resolvePlayerCollisions} from './src/game/entities/player';
import {buildCityLayout} from './src/game/world/cityLayout';
import {isOnRoad,getDistrictNameAt, SPECIAL_LOTS, getBlockBounds} from './src/game/data/city';
import {downtownColliders, signalColor} from './src/game/data/downtown';
import plan from './src/game/data/downtown.json';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const layout=buildCityLayout();
const cols=downtownColliders();
const buildings=cols.filter(c=>c.kind==='building');
assert.equal(buildings.length,plan.sites.length);
for(const [i,a] of buildings.entries()){
  const [x,z,w,d]=plan.sites[i];
  assert.deepEqual([a.minX,a.maxX,a.minZ,a.maxZ],[x-w/2,x+w/2,z-d/2,z+d/2]);
  const overlap=layout.colliders.filter(b=>a.maxX>b.minX && a.minX<b.maxX && a.minZ<b.maxZ && a.maxZ>b.minZ);
  assert.equal(overlap.length,1,JSON.stringify({a,overlap}));
  for(const xx of [a.minX,a.maxX]) for(const zz of [a.minZ,a.maxZ]) assert(!isOnRoad(xx,zz));
}
for(const lot of SPECIAL_LOTS){
  if(lot.bx<0)continue;
  const b=getBlockBounds(lot.bx,lot.bz);
  assert(!buildings.some(c=>c.maxX>b.minX&&c.minX<b.maxX&&c.maxZ>b.minZ&&c.minZ<b.maxZ));
}
function check(x,z){
  const p={x,z};
  resolvePlayerCollisions(p,layout.colliders);
  assert.deepEqual(p,{x,z});
}
for(const [x,z] of plan.junctions){
  for(let i=-40;i<=40;i+=.5)for(const d of [-5.5,0,5.5]){
    check(x+i,z+d); check(x+d,z+i);
  }
}
for(const t of [0,1,20,22.9,23,24.9,25,27,45,47.9,48,49.9,50,72,10000]){
  const a=signalColor(t,'EW'),b=signalColor(t,'NS');
  assert(a==='red'||b==='red');
}
assert.equal(signalColor(23,'EW'),'red');
assert.equal(signalColor(23,'NS'),'red');
assert.equal(signalColor(25,'NS'),'green');
assert.equal(signalColor(20,'EW'),'amber');
for(const dist of plan.districts) for(const [ix,iz] of dist.blocks){
 const {cx,cz}=getBlockBounds(ix,iz);
 assert.equal(getDistrictNameAt(cx,cz),dist.name);
}
const buf=fs.readFileSync('public/models/downtown_core.glb');
const gltf=JSON.parse(buf.toString('utf8',20,20+buf.readUInt32LE(12)));
assert.equal(gltf.materials.filter(m=>m.name.startsWith('Signal_')).length,6);
assert.equal(gltf.materials.filter(m=>m.name.startsWith('DT_')&&m.emissiveTexture&&m.pbrMetallicRoughness.baseColorTexture).length,3);
console.log('Downtown passed:',buildings.length,'buildings',plan.junctions.length,'junctions',gltf.images.length,'embedded textures');
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);
