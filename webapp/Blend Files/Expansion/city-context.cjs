const {buildSync} = require('esbuild');
const source = buildSync({stdin:{contents:"import {buildCityLayout} from './src/game/world/cityLayout'; returnLayout(buildCityLayout());",resolveDir:process.cwd()},bundle:true,platform:'node',write:false});
new Function('returnLayout',source.outputFiles[0].text)(layout=>{
  const surroundings=layout.buildings.filter(b=>Math.abs(b.x)>168 || Math.abs(b.z)>168);
  require('fs').writeFileSync(require('path').join(__dirname,'city-context.json'),JSON.stringify(surroundings));
  console.log(surroundings.length,Array.from(new Set(surroundings.map(b=>b.style))));
});
