const {buildSync}=require('esbuild');
const {outputFiles}=buildSync({stdin:{contents:`
import {resolvePlayerCollisions} from './src/game/entities/player';
import {buildCityLayout} from './src/game/world/cityLayout';
import {isInWater,isOnRoad,getDistrictNameAt} from './src/game/data/city';
import {getWalkHeight,getSurfaceKind} from './src/game/world/noise';
const cols=buildCityLayout().colliders;
for(const s of [-1,1]){
  const p={x:-336,z:252*s};
  function walk(x,z,road=true) {
    const steps=Math.hypot(x-p.x,z-p.z)*4;
    const dx=(x-p.x)/steps,dz=(z-p.z)/steps;
    for(let i=0;i<steps;i++){
      p.x+=dx;p.z+=dz;
      const before={...p};
      resolvePlayerCollisions(p,cols);
      if(isInWater(p.x,p.z)||p.x!==before.x||p.z!==before.z) throw Error(JSON.stringify({before,p}));
      if(p.x<-343 && Math.abs(getWalkHeight(p.x,p.z,.18)-.18)>.001) throw Error('grade');
      if(road && p.x<-343 && (!isOnRoad(p.x,p.z)||getSurfaceKind(p.x,p.z)!=='road')) throw Error(JSON.stringify(p));
    }
  }
  walk(-482,252*s);
  console.log(getDistrictNameAt(p.x,p.z));
  walk(-482,316*s);walk(-410,316*s);walk(-410,252*s);
  walk(-336,252*s);
  p.x=-365;p.z=190*s;
  walk(-365,214*s,false);
  walk(-505,214*s,false);
  walk(-505,330*s,false);
  p.x=-514;
  resolvePlayerCollisions(p,cols);
  if(p.x<-510||p.x>-509)throw Error('seawall');
}
console.log('Full city collision checks passed');
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function(outputFiles[0].text)();

