const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import { resolvePlayerCollisions } from './src/game/entities/player';
import { buildCityLayout } from './src/game/world/cityLayout';
import { getDistrictNameAt, isInWater, isOnRoad } from './src/game/data/city';
import { getWalkHeight } from './src/game/world/noise';
import { grandColliders } from './src/game/data/grand';
import assert from 'node:assert/strict';
const layout = buildCityLayout();
const buildings = grandColliders().filter(c=>c.kind==='building');
assert.equal(buildings.length,24);
assert(layout.buildings.some(b=>b.specialLot==='police'));
for (const a of buildings) {
  const others = layout.colliders.filter(b=>b.kind!=='prop' && a.maxX>b.minX && a.minX<b.maxX && a.minZ<b.maxZ && a.maxZ>b.minZ);
  assert.equal(others.length,1,JSON.stringify({a,others}));
}
function clear(x,z) {
  const p={x,z};
  resolvePlayerCollisions(p,layout.colliders);
  assert.equal(p.x,x,JSON.stringify({x,z,p}));
  assert.equal(p.z,z,JSON.stringify({x,z,p}));
  assert(!isInWater(x,z));
  assert(Number.isFinite(getWalkHeight(x,z,.18)));
}
for (let x=-344;x<=0;x+=.25) {
  clear(x,-84);
  if(x>=-343) assert(isOnRoad(x,-84));
  for (const z of [-95.5,-72.5]) clear(x,z);
}
for (const x of [-336,-252,-168,-84,0]) {
  for(let z=-168;z<=0;z+=.5) clear(x,z);
}
for(let z=-20;z<=0;z+=.25) clear(-126,z);
console.log('Grand Avenue collision checks passed',[-294,-210,-126,-42].map(x=>getDistrictNameAt(x,-84)));
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);

