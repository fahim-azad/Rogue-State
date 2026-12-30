from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
cfg['height']=0
for k,c in dict(pine='235942',coral='e06243',surf='16868e',aqua='77cbc2',indigo='254964',deck='c79c71',cedar='bc8f62',ivory='fff1d8',gold='ffc151',road='474d55',foam='c9e2de',beige='e2ca99',umber='824836').items():material(k,c)
def done(y=0):
    finish(zone)
    put(zone,0,0,y=y)
def slab(m,x,z,w,d,y):box(m,x,z,y-.025,w,d,.05)
def ramp(m,x,z,u,v,w,y,h):
    L=math.hypot(u-x,v-z);i=(z-v)*w/(2*L);j=(u-x)*w/(2*L)
    vs=[(x-i,z-j,y),(u-i,v-j,h),(u+i,v+j,h),(x+i,z+j,y)]
    mesh(m,vs+[(p,q,r-.16) for p,q,r in vs],[(0,1,2,3),(7,6,5,4)]+[(k,k+4,(k+1)%4+4,(k+1)%4) for k in range(4)])
def sign(word,x,z,y,f,w,s=1):
    n=len(groups.get((zone,'salt'),([],[]))[0])
    label(word,x,z,y,f,w/s)
    v=groups[zone,'salt'][0]
    for i in range(n,len(v)):
        a,b,c=v[i];v[i]=(x+(a-x)*s,b,y+(c-y)*s)
levels=[]
for x,z,h,count,style in [(191,-110,11.05,29,0),(229,-58,4.65,22,1),(210,-58,7.85,6,1),(229,-110,4.65,8,0),(275,-110,4.65,5,1),(294,-58,7.85,4,0)]:
    base=h+1.65
    zone='Terrace '+str(x)+' '+str(z)
    box('basalt',x,z,h+.83,16.55,18.55,1.65)
    for f in [-1,1]:
        for i in range(4):
            box('nickel',x,z+f*9.33,h+.97+i*.18,16.6,.13,.075)
        box('ivory',x,z+f*9.45,base,17.5,.5,.27)
    done()
    for phase in range(3):
        zone='Bay '+str(x)+' '+str(z)+' '+str(phase)
        trim=['ivory','cedar'][style]
        box('ink',0,0,1.65,14,16,3.3)
        for f in [-1,1]:
            for side in [0,1]:
                def panel(m,u,v,y,w,d,H):
                    if side:box(m,f*(7+v),u,y,d,w,H)
                    else:box(m,u,f*(8+v),y,w,d,H)
                w=4 if side else 3.5
                for j in range(4):
                    u=(j-1.5)*w
                    r=[.17,.57,1.03][(phase+j+side)%3]
                    panel('skyglass' if (phase+j)%3 else 'glass',u,r/2,1.72,w-.12,r+.04,2.93)
                    panel('iron',u,r+.05,1.72,.085,.14,2.95)
                    panel(trim,u,r/2,.16,w,r+.3,.32)
                    panel(trim,u-w/2+.075,r/2,1.73,.15,r+.21,3.18)
                    if not side and j in [0,3]:
                        panel('ivory',u,.86,.12,w,1.83,.25)
                        panel('surf' if not style else 'indigo',u,1.7,.72,w,.1,.94)
                        panel('brass',u,1.7,1.23,w,.11,.06)
                        for a in [-1,1]:panel('iron',u+a*(w/2-.045),1.32,.66,.09,.86,1.12)
        finish(zone)
        for i in range(phase,count,3):put(zone,x,z,y=base+i*3.3)
    y=base+count*3.3
    levels.append([x,z,y+3])
    zone='Sky garden '+str(x)+' '+str(z)
    slab('stone',x,z,16.48,18.6,y+.12)
    for f in [-1,1]:
        box('cream',x+f*7.75,z,y+.48,.9,18.55,.85)
        box('pine',x+f*7.75,z,y+1.07,.87,18.25,.51)
        box('teal',x,z+f*9,y+.68,15,.15,1.16)
        for k in [-5,5]:
            pole('wood',x+f*6,z+k,y+.1,2,.1)
            crown(x+f*6,z+k,y+2.6,1.59)
            box('cedar',x+f*6,z+k,y+.49,1.85,1.85,.85)
    box('basalt',x,z-2,y+1.55,7,7,3.1)
    for i in range(7):box('nickel',x,z+1.53,y+.35+i*.39,6.9,.21,.15)
    for a in [-1,1]:
        for b in [-1,1]:pole('umber',x+a*3,z+5+b*2,y+.12,2.9,.11)
    for k in range(12):box('cedar',x-3.3+.6*k,z+5,y+3.08,.3,5,.19)
    done()
zone='Grand East pedestrian links'
for x in [210,294]:
    for i in range(14):slab('chalk',x,-90.5+i,3.7,.48,.065)
    for f in [-1,1]:
        z=-84+f*7.56
        slab('lemon',x,z,3.6,.73,.218)
        for a in [-1,1]:
            for k in range(4):slab('nickel',x+a*2.32,z+f*k*.74,.13,.59,.218)
        p=x+f*3.3
        pole('iron',p,z,.18,3.21,.079)
        box('ink',p,z,2.83,.13,.92,1.04)
        box('gold',p,z,2.84,.145,.83,.94)
        for i in range(4):box('basalt',p,z-.28+i*.185,2.72,.16,.084,.35)
        solids.append([p,z,.2,.2,3.4])
        for a in [-1,1]:
            u=x+a*11
            v=-84+f*8.87
            box('iron',u,v,.54,2.56,.54,.69)
            for k in range(4):box('cedar',u,v-.26+k*.17,.93,2.72,.14,.1)
            box('cedar',u,v+f*.31,1.19,2.7,.09,.44)
            solids.append([u,v,2.7,.74,1.4])
        for u in [x-19,x,x+19]:
            v=-84+f*16.5
            # projecting commercial blade signs
            p=u-6*f
            box('iron',p,v-f*.96,5.76,.14,2.16,.14)
            box('ink',p,v-f*1.46,4.94,.24,1.34,1.56)
            for a in [-1,1]:
                tube('coral' if u%2 else 'surf',(p+a*.12,v-f*1.46,4.94),(p+a*.15,v-f*1.46,4.94),.56,n=16)
                for i in range(3):box('ivory',p+a*.17,v-f*1.46,4.71+i*.22,.04,.65-.12*i,.09)
            # aprons and inlaid paving
            slab('sand',u,-84+f*13.45,16.94,5.8,.202)
            for j in range(-4,5):slab('stone',u+j*1.9,-84+f*13.45,.049,5.8,.209)
done()
(data/'grandeast.json').write_text(json.dumps(dict(levels=levels,solids=solids)))

bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/grandeast.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'GrandEast.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

