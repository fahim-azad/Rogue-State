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
blocks=[[i,1] for i in range(5)]
junctions=[[x,z] for x in [-252,-168,-84,0] for z in [-252,-168]]
zone='Cypress | plane tree and seat'
box('stone',0,0,.24,2.6,2.2,.48)
box('soil',0,0,.49,2.3,1.92,.06)
pole('wood',0,0,.5,4,.19,.11)
crown(0,0,4.7,2.6)
for k in range(3):box('cedar',0,1.12+k*.15,.53,2.7,.13,.12)
finish(zone)
for style,wall in enumerate(['brick','beige','ivory','clay','mint']):
    zone='Gallery '+wall
    box(wall,0,0,1.6,25,20,3.2)
    for f in [-1,1]:
        for j in range(-3,4):
            x=j*3.5
            box('ink',x,f*10,1.58,2.32,.18,2.16)
            for k in [-1,1]:box('skyglass' if (style+j*k)%5 else 'lit',x+k*.54,f*10.1,1.6,.98,.08,1.92)
            box('pale',x,f*10.13,.48,2.55,.44,.15)
        for j in range(-2,3):
            box('glass',f*12.5,j*3.6,1.6,.18,2,2.05)
            box('sand',f*12.6,j*3.6,.54,.36,2.24,.16)
        if style in [2,4]:
            box('ivory',0,f*10.6,.18,20,1.35,.25)
            box('teal',0,f*11.2,.73,20,.12,.87)
            box('iron',0,f*11.2,1.21,20,.1,.08)
        else:
            for j in range(8):box('sand',j*3.5-12.25,f*10.05,1.6,.35,.31,3.2)
    finish(zone)
zone='Rear stair'
box('iron',0,0,.08,6,1.4,.16)
for j in range(16):
    box('iron',-2.6+j*.31,.96,.2*j,.34,.84,.1)
    box('iron',-2.6+j*.31,1.35,.2*j+.51,.055,.06,1)
tube('iron',(-2.6,1.35,1),(2.05,1.35,4),.056)
for x in [-3,3]:box('iron',x,.3,1.6,.11,.11,3.2)
finish(zone)
names='PORT TEA|FERN FLORIST|MESA BAKERY|FISH HALL|LINO PRINT|PALM BOOKS|ROSA CAFE|COAST CYCLES|CYPRESS HOTEL|OLIVE DELI|TERRA GOODS|COURT HOUSE|UNION MUSIC|LUNA CINEMA|ATLAS SHOES|NOVA OPTICS|BROADWAY|GRAND COFFEE|VISTA BANK|SOL STUDIO'.split('|')
for i,_ in blocks:
    c=-294+i*84
    zone='Pavers '+str(i)
    slab('sand',c,-210,64,64,.205)
    for a in [-1,1]:
        slab('brick',c+a*3.4,-210,.36,64,.22)
        slab('brick',c,-210+a*3.6,64,.32,.224)
        for b in [-1,1]:
            for x,z in [(c+a*14,-210+b*31),(c+a*25,-210+b*5),(c+a*31,-210+b*16)]:
                put('Cypress | plane tree and seat',x,z,b,y=.21)
                solids.append([x,z,2.6,2.6,.75])
    done()
    for j,(a,f) in enumerate([(-1,-1),(1,-1),(-1,1),(1,1)]):
        k=i*4+j
        x=c+a*16.5
        z=-210+17*f
        if k==11:x+=2;z-=3
        front=z+10*f
        style=(i+2*j)%5
        wall=['brick','beige','ivory','clay','mint'][style]
        accent=['pine','coral','ink','surf','umber','rose'][k%6]
        floors=1+i+(j%3)
        h=4.8+3.2*floors
        zone=names[k]
        box(wall,x,z,2.5,25,20,4.6)
        solids.append([x,z,25,20,h+.6])
        for l in range(floors):
            put('Gallery '+wall,x,z,y=4.8+l*3.2)
            if k!=11 and style not in [2,4] and l+1<floors:put('Rear stair',x,z-f*10.8,-f,y=4.85+l*3.2)
        slab('tar',x,z,25,20,h+.04)
        for b in [-1,1]:
            box('sand',x,z+b*10,h+.17,25.6,.55,.65)
            box('sand',x+b*12.4,z,h+.17,.45,20,.65)
            box('nickel',x+b*6,z,h+.68,3,2,1.3)
            pole('iron',x+b*6,z,h+1.34,.09,.81)
            box('iron',x+b*6,z-f*10,1.65,2,.12,2.9)
        for b in [-1,1]:
            edge=x+b*12.5
            box('stone',edge,z,.52,.18,20,.62)
            box(accent,edge,z,3.92,.25,20,.24)
            box('ink',edge,z,1.74,.25,2.65,3.05)
            box('cedar',edge+b*.14,z,1.6,.1,2.21,2.76)
            for u in [-1,1]:
                box('glass',edge+b*.21,z+.51*u,2.01,.08,.83,1.55)
                box('brass',edge+b*.28,z+.13*u,1.3,.08,.06,.52)
                box('iron',edge+b*.18,z+1.72*u,2.6,.41,.31,.76)
                box('lamp',edge+b*.21,z+1.72*u,2.6,.43,.33,.54)
            box(accent,edge+b*.6,z,3.28,1.38,4.12,.19)
            for u in [-7,-3.7,3.7,7]:
                box('ink',edge,z+u,2,.17,2.41,2.21)
                for q in [-1,1]:box('skyglass',edge+.12*b,z+u+q*.55,2,.12,1,2)
                box('cedar',edge+b*.31,z+u,.93,.68,2.5,.46)
                for t in range(7):
                    pole(['fern','leaf','sage'][t%3],edge+b*.38,z+u+.31*(t-3),1.15,.24+t%3*.09,.17,.23,6)
                    if t%2:pole('rose',edge+b*.38,z+u+.31*(t-3),1.43+t%3*.09,.12,.1)
        box('glass',x,front,2,24,.14,3.45)
        for u in range(-12,13,2):
            box('brass',x+u,front+f*.1,2,.11,.2,3.5)
            if abs(u)>2:
                box('cedar',x+u*.91,front+f*.2,.64,1.7,.48,.76)
                for t in range(3):box(['gold','fern','coral'][(u+t+k)%3],x+u*.91+t*.45-.45,front+f*.22,1.19,.33,.34,.34+t*.13)
        for u in [-.84,.84]:box('gold',x+u,front+f*.22,1.5,.07,.13,1.1)
        box(accent,x,front+f*.26,4.08,25,.65,1.42)
        sign(names[k],x,front+f*.61,4.1,f,19,1.55)
        if k==13:
            box('ink',x,front+f*2,3.18,21,4,.45)
            for t in range(41):pole('gold',x-10+t*.5,front+f*3.86,2.84,.19,.107)
            box('coral',x-10,front+f*.86,10,2.4,1.6,12)
            for t,ch in enumerate('LUNA'):sign(ch,x-10,front+f*1.69,14-t*2.48,f,2,3)
        else:
            for b in [-1,1]:
                for t in range(16):
                    u=x+b*(2.2+t*.62)
                    m=accent if t%3 or k%2 else 'ivory'
                    ramp(m,u,front,u,front+f*1.86,.62,3.43,2.95)
                    box(m,u,front+f*1.86,2.77,.62,.1,.3)
        done()
(data/'cypress.json').write_text(json.dumps(dict(blocks=blocks,solids=solids,junctions=junctions)))

bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/cypress.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Cypress.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

