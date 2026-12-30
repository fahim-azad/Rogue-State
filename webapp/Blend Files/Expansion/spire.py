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
zone='Laurel court'
slab('stone',126,-210,66,65,.205)
for q in [-1,1]:
    slab('sand',126+q*3.7,-210,.52,65,.22)
    slab('sand',126,-210+q*4,66,.54,.22)
    for x in [99,118,134,153]:
        z=-210+q*3
        box('cream',x,z,.5,4,1.65,.58)
        box('grass',x,z,.82,3.85,1.53,.12)
        pole('wood',x,z,.78,4,.15,.09)
        crown(x,z,5,2.4)
        for i in range(4):box('cedar',x,z-q*(.86+i*.13),.66,4,.12,.13)
        solids.append([x,z,4,2.6,.9])
for x in [95,157]:
    for z in [-181,-239,-99,-125]:
            pole('stone',x,z,.2,.62,1.15,1.3,12)
            pole('wood',x,z,.8,4,.21,.13)
            crown(x,z,5.2,2.65)
            solids.append([x,z,2.5,2.5,.85])

done()
def shop(name,x,z,w,d,f,accent):
    global zone
    zone=name
    front=z+f*d/2
    box('ink',x,z,2.72,w,d,5.04)
    for b in [-1,1]:
        for u in range(-w//2+1,w//2,2):
            box('skyglass' if abs(u)>1 else 'glass',x+u,z+b*d/2,2.22,1.89,.14,3.8)
            box('brass',x+u-1,z+b*d/2,2.2,.085,.23,3.91)
            if abs(u)>1 and b==f:
                box('oak',x+u,front+b*.26,.69,1.77,.57,.88)
                for a in [-.5,0,.5]:box(['coral','fern','gold'][int(a*2)+1],x+u+a,front+b*.27,1.34,.38,.4,.5+a*.4)
        for v in range(-d//2+1,d//2,2):
            box('skyglass',x+b*w/2,z+v,2.44,.18,1.86,3.88)
        box('sand',x+b*(w/2-.25),front,2.6,.54,.62,4.9)
        box('gold',x+b*.27,front+f*.13,1.65,.06,.1,1.3)
    box(accent,x,front+f*.23,4.47,w,.54,1.42)
    sign(name,x,front+f*.53,4.45,f,w-1,1.57)
    for i in range(w*2):
        ramp(accent if i%4 or accent=='ink' else 'ivory',x-w/2+.25+i*.5,front,x-w/2+.25+i*.5,front+f*1.92,.5,3.82,3.17)
    done()
def tier(x,z,w,d,count,y,style):
    global zone
    zone='Curtain wall '+str(x)+' '+str(y)
    band=['nickel','gold','ivory'][style]
    box(['indigo','ink','clay'][style],0,0,1.8,w,d,3.6)
    for b in [-1,1]:
        for axis,(span,depth) in enumerate([(w,d),(d,w)]):
            def panel(m,u,v,h,l,t,r):
                if axis:box(m,b*(depth/2+v),u,h,t,l,r)
                else:box(m,u,b*(depth/2+v),h,l,t,r)
            for j in range(span//2):
                u=1+2*j-span/2
                panel('glass' if (j+style)%4==0 else 'skyglass',u,.05,1.95,1.89,.15,2.84)
                panel(band,u-1,.15,1.8,.11,.33,3.6)
            if style==2 or (style==1 and axis==0):
                panel('cream',0,.58,.14,span,1.45,.28)
                panel('teal',0,1.21,.8,span,.1,1.08)
                panel('iron',0,1.21,1.36,span,.1,.06)
            else:panel(band,0,.1,.18,span,.41,.14)
    finish(zone)
    for n in range(count):put(zone,x,z,y=y+n*3.6)
    y+=count*3.6
    zone='Roof '+str(x)+' '+str(y)
    slab('basalt',x,z,w+.6,d+.6,y+.12)
    for b in [-1,1]:
        box(band,x,z+b*d/2,y+.48,w,.25,.84)
        box(band,x+b*w/2,z,y+.48,.25,d,.84)
        box('pine',x+b*(w/2-.58),z,y+.64,.85,d-1,1.1)
    if style==2:
        box('sand',x,z-4,y+1.39,5,4,2.7)
        slab('iron',x,z-4,5.4,4.4,y+2.82)
        box('teal',x,z-1.96,y+1.2,1.3,.1,2.3)
        for u in [-2,2]:
            box('nickel',x+u,z+3,y+.78,3,2.7,1.36)
            pole('iron',x+u,z+3,y+1.45,.12,1)
            for j in range(-3,4):box('nickel',x+u+j*.23,z+3,y+1.59,.05,1.42,.06)
    done()
    return y
for x,style,name in [(109,0,'AERIE  ONE'),(143,1,'HOTEL  LAUREL')]:
    z=-227
    shop(name,x,z,26,22,1,['ink','pine'][style])
    y=5.24
    for w,d,n in ([(26,22,6),(22,18,19),(18,14,11)] if not style else [(26,22,4),(22,18,13),(18,14,8)]):
        y=tier(x,z,w,d,n,y,style)
    zone=name+' lantern'
    box('glass',x,z,y+3,14,10,6)
    for i in range(-7,8):
        for b in [-1,1]:box('nickel' if not style else 'gold',x+i,z+b*5,y+3,.22,.58,7)
    if not style:
        pole('nickel',x,z,y+6,13,.28,.06)
        pole('coral',x,z,y+19,.42,.13)
    done()
    solids.append([x,z,26,22,y+6])
for x,z,w,d,n,name,m in [(103,-193,12,18,5,'MISO','coral'),(115,-193,12,18,5,'LEAF','pine'),(137,-193,12,18,7,'FORMA','indigo'),(149,-193,12,18,7,'PAN DULCE','umber'),(102,-110,12,16,3,'THE PRESS','surf'),(150,-110,12,16,4,'AZUL','cobalt')]:
    shop(name,x,z,w,d,1,m)
    solids.append([x,z,w,d,5.24+3.6*n])
    if z==-110:tier(x,z,w,d,n,5.24,2)
for x,n in [(109,5),(143,7)]:tier(x,-193,24,18,n,5.24,2)
zone='Cypress pedestrian approach'
for x in [84,168]:
    for s in [-1,1]:
        for j in range(6):
            for k in range(2):box('lemon',x+s*(7.36+k*.29),-168+8.3+j*.4,.206,.22,.32,.045)
for x in [97,155]:
    for z in [-178,-242]:
        for i in range(3):
            pole('iron',x+i*1.4,z,.18,.92,.095)
            pole('gold',x+i*1.4,z,.92,.09,.105)
            solids.append([x+i*1.4,z,.24,.24,1.1])
done()
(data/'spire.json').write_text(json.dumps(dict(blocks=[[5,1]],solids=solids,junctions=[[84,-168],[84,-252],[168,-252]])))

bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/spire.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Spire.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

