"""Headless smoke test of the actual Three.js city and its exported models."""
import http.server,threading,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
src="""
import {buildCityMeshes,loadCityArchGlbs} from './src/renderer/cityMesh';
import {buildCityLayout} from './src/game/world/cityLayout';
import {Access} from './src/game/access';
import {AccessView} from './src/renderer/AccessView';
import * as THREE from 'three';
const city=buildCityMeshes(buildCityLayout(),false);
loadCityArchGlbs((models)=>{
 const signals=[];
 city.group.traverse(o=>{if(o.material?.name?.startsWith('Signal_'))signals.push(o.material)});
 const phases=[0,20,23,25].map(t=>{city.updateSignals(t);return signals.filter(m=>m.emissiveIntensity>0).map(m=>m.name).sort()});
 const renderer=new THREE.WebGLRenderer({antialias:true});
 renderer.setSize(800,460);
 const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(62,800/460,.1,800);
 scene.background=new THREE.Color(0xabcee8);
 camera.position.set(179,4,-86);camera.lookAt(230,7,-84);
 scene.add(city.group,new THREE.HemisphereLight(0xffffff,0xc6b29e,2));
 const sun=new THREE.DirectionalLight(0xfff4e3,2);sun.position.set(-14,100,54);scene.add(sun);
 renderer.render(scene,camera);
 camera.position.set(177,21,-359);camera.lookAt(162,16,-397);
 renderer.render(scene,camera);
 camera.position.set(-74,19,-390);camera.lookAt(-24,6,-455);
 renderer.render(scene,camera);
 camera.position.set(406,168,-302);camera.lookAt(541,0,-437);
 renderer.render(scene,camera);
 camera.position.set(584,154,-65);camera.lookAt(587,22,-243);
 renderer.render(scene,camera);
 camera.position.set(457,12,138);camera.lookAt(515,9,120);
 renderer.render(scene,camera);
 camera.position.set(83,15,412);camera.lookAt(60,4,465);
 renderer.render(scene,camera);
 camera.position.set(-427,16,424);camera.lookAt(-440,4,378);
 renderer.render(scene,camera);
 camera.position.set(-624,13,207);camera.lookAt(-577,6,157);
 renderer.render(scene,camera);
 camera.position.set(-465,14,24);camera.lookAt(-490,10,0);
 renderer.render(scene,camera);
 camera.position.set(-610,3.22,-190);camera.lookAt(-557,4.8,-190);
 renderer.render(scene,camera);
 camera.position.set(-45,4,-253);camera.lookAt(-28,7,-237);
 renderer.render(scene,camera);
 camera.position.set(87,3.8,-170);camera.lookAt(134,5,-185);
 renderer.render(scene,camera);
 camera.position.set(126,3,-82);camera.lookAt(126,12,-139);
 renderer.render(scene,camera);
 camera.position.set(171,3.2,-84);camera.lookAt(228,6,-99);
 renderer.render(scene,camera);
 const access=new Access(buildCityLayout().colliders);
 const view=new AccessView();
 const doorway=access.doors.find(d=>d.label.includes('Pharmacy'));
 const foot={x:doorway.x+doorway.nx,z:doorway.z+doorway.nz,y:doorway.y};
 const advance=(a={})=>access.step(foot,{forward:0,right:0,lookPitchDelta:0,lookYawDelta:0,...a},1/60);
 advance();
 view.render(access,scene,renderer,camera.aspect,foot.x,foot.z);
 advance({useDoor:true});
 for(let i=0;i<60;i++)advance();
 const indoors=view.render(access,scene,renderer,camera.aspect,foot.x,foot.z);
 const sceneView=()=>{
   view.render(access,scene,renderer,camera.aspect,foot.x,foot.z);
   return renderer.domElement.toDataURL();
 };
 window.hall=sceneView();
 const run=(steps,input)=>{for(let j=0;j<steps;j++)advance(input)};
 run(17,{forward:1});run(11,{right:-1});
 advance({buildingDoor:true});run(24,{});
 run(60,{right:-1});
 if(access.x>-3)throw Error('Cannot enter pharmacy');
 access.yaw=2.1;
 window.room=sceneView();
 access.yaw=0;
 run(71,{right:1});run(170,{forward:1});
 if(access.z>-7.85)throw Error('Cannot board lift '+access.z);
 advance({useDoor:true});run(151,{});
 if(access.room.floor!==1)throw Error('Lift failed');
 window.cabin=sceneView();
 run(43,{forward:-1});run(146,{right:1});run(43,{forward:1});
 run(112,{right:-1});
 if(access.room.floor!==0)throw Error('Stair descent failed '+access.x+','+access.z);
 run(43,{forward:-1});run(34,{right:-1});run(155,{forward:-1});
 if(!access.atExit)throw Error('Cannot return to exit '+access.x+','+access.z);
 advance({useDoor:true});
 for(let i=0;i<60;i++)advance();
 window.report={indoors,exited:!access.inside,loaded:models.has('downtown_core') && models.has('mercado') && models.has('vista_hills') && models.has('northgate') && models.has('eastlink') && models.has('summit') && models.has('union') && models.has('palm_beach') && models.has('marina') && models.has('merritt') && models.has('point') && models.has('north_market') && models.has('cypress') && models.has('spire') && models.has('meridian') && models.has('grandeast'),gl:renderer.getContext().getError(),phases,windows:city.windowLitMats.filter(m=>m.name.startsWith('DT_')).length};
});
"""
js=subprocess.check_output(['node','-e',"process.stdout.write(require('esbuild').buildSync({stdin:{contents:require('fs').readFileSync(0,'utf8'),resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text)"],input=src.encode()).decode()
class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):super().__init__(*a,directory='dist',**kw)
    def log_message(self,*args):pass
    def do_GET(self):
        if self.path=='/':
            self.send_response(200)
            self.send_header('Content-type','text/html')
            self.end_headers()
            self.wfile.write(b'<!doctype html><link rel="icon" href="/favicon.svg"><body></body>')
        else: super().do_GET()
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page()
    page.on('pageerror',lambda e:print(e,flush=True))
    page.on('console',lambda msg:print(msg.text[:300],flush=True) if msg.type=='error' else None)
    page.on("response", lambda r: print(r.status,r.url) if r.status >= 400 else None)
    page.goto('http://127.0.0.1:%s/'%server.server_port)
    page.evaluate("window.addEventListener('error',e=>window.testError=e.message);window.addEventListener('unhandledrejection',e=>window.testError=String(e.reason));void 0")
    page.add_script_tag(content=js)
    page.wait_for_function('window.report !== undefined || window.testError !== undefined',timeout=45000)
    assert not page.evaluate('window.testError'),page.evaluate('window.testError')
    r=page.evaluate('window.report')
    import base64
    Path('Blend Files/Expansion/PharmacyInterior.png').write_bytes(base64.b64decode(page.evaluate('window.room').split(',')[1]))
    for key in ['hall','cabin']:
        Path('Blend Files/Expansion/'+key+'.png').write_bytes(base64.b64decode(page.evaluate('window.'+key).split(',')[1]))
    assert r['indoors'] and r['exited']
    print(r)
    assert r['loaded'] and r['gl']==0 and r['windows']==3
    assert [sorted(set(phase)) for phase in r['phases']]==[['Signal_EW_green','Signal_NS_red'],['Signal_EW_amber','Signal_NS_red'],['Signal_EW_red','Signal_NS_red'],['Signal_EW_red','Signal_NS_green']]
    browser.close()
server.shutdown()



