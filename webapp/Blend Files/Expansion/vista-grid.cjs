const source=require('esbuild').buildSync({stdin:{contents:`
import {getGroundHeight as h} from './src/game/world/noise';
import {homes,route} from './src/game/data/vista';
save({homes,route,grid:Array.from({length:88},(_,j)=>Array.from({length:289},(_,i)=>+h(i-12,j-430).toFixed(4)))});
`,resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('save',source.outputFiles[0].text)(v=>require('fs').writeFileSync(require('path').join(__dirname,'vista-grid.json'),JSON.stringify(v)));
