const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {resolvePlayerCollisions} from './src/game/entities/player';
import {buildCityLayout} from './src/game/world/cityLayout';
import {isOnRoad,getDistrictNameAt} from './src/game/data/city';
import {mercadoColliders,mercadoBlocks,mercadoJunctions} from './src/game/data/mercado';
import assert from 'node:assert/strict';
const layout=buildCityLayout();
const cols=mercadoColliders();
const buildings=cols.filter(c=>c.kind==='building');
assert.equal(buildings.length,66);
assert.equal(layout.buildings.filter(b=>b.district==='mercado' && b.style==='shop').length,0);
for(const a of buildings){
 const overlap=layout.colliders.filter(b=>a.maxX>b.minX && a.minX<b.maxX && a.minZ<b.maxZ && a.maxZ>b.minZ);
 assert.equal(overlap.length,1,JSON.stringify({a,overlap}));
}
for(const c of cols) for(const x of [c.minX,c.maxX])for(const z of [c.minZ,c.maxZ])assert(!isOnRoad(x,z),JSON.stringify(c));
for (const [x,z] of mercadoJunctions){
 for(let u=-40;u<=40;u+=.5)for(const d of [-5.5,0,5.5]){
 for(const p of [{x:x+u,z:z+d},{x:x+d,z:z+u}]){
 const old={...p};resolvePlayerCollisions(p,layout.colliders);assert.deepEqual(p,old);
 }}}
for(const [ix,iz] of mercadoBlocks) assert(getDistrictNameAt(-294+84*ix,-294+84*iz).match(/Citrus|Mercado/));
console.log('Mercado passed',buildings.length,mercadoBlocks.length,mercadoJunctions.length);
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('require',outputFiles[0].text)(require);


