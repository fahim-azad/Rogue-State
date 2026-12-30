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
material('jade','147477')
material('jadeDark','124653')
material('ochre','e9ae53')
zone='Meridian | forecourt'
slab('sand',126,-126,64,65,.21)
for b in [-1,1]:
    for k in range(2):
        slab('jade',126+b*(8+k*.53),-110,.22,33,.222)
        slab('jade',126,-155+k*.56,63,.21,.222)
    for z in [-97,-121,-154]:
        x=126+b*10
        pole('jadeDark',x,z,.2,.61,.38,.28)
        pole('iron',x,z,.8,3.5,.12,.075)
        for u in [-1,1]:
            tube('jadeDark',(x,z,3.45),(x+u*.53,z,4.16),.068)
            pole('ochre',x+u*.53,z,4.12,.15,.22)
            pole('ivory',x+u*.53,z,4.27,.56,.21,.29)
            pole('jadeDark',x+u*.53,z,4.83,.2,.36,.065)
        solids.append([x,z,.6,.6,4.9])
    for x in [126+b*13,126+b*20,126+b*26]:
        for j in range(3):
            pole('iron',x+j*.92*b,-94,.2,.88,.105)
            pole('gold',x+j*.92*b,-94,.91,.09,.115)
            solids.append([x+j*.92*b,-94,.26,.26,1.1])
    for z in [-118,-112,-106,-100,-94]:
        slab('ivory',126+b*5,z,.14,3,.23)
    for z in [-133,-147]:
        box('jadeDark',126+b*18.6,z,4.28,.86,.93,8.2)
    box('jadeDark',126+b*15,-120,5.9,4.3,16.4,.84)
    box('jadeDark',126+b*15,-112.32,2.86,4.08,.54,5.42)
    for j in range(5):box('ochre',126+b*15,-112,1+j,4.05,.28,.12)
    for x in [126+b*16,126+b*11]:
        pole('cream',x,-97,.2,.62,1.36,1.48)
        pole('fern',x,-97,.82,.49,1.31,1.15)
        for a in range(9):pole('rose',x+cos(a*.7),-97+sin(a*.7),1.25,.25,.19,.13)
        solids.append([x,-97,2.96,2.96,1.5])
for x in [117,126,135]:
    box('ink',x,-129.82,2.81,8,.31,5.21)
    for i in range(14):box('nickel',x,-129.6,.57+i*.32,7.57,.16,.27)
    for i in range(4):box('glass',x-2.7+i*1.8,-129.46,3.46,1.54,.16,.52)
    box('gold',x,-129.53,5.02,7.68,.33,.1)
box('jadeDark',126,-140,7.29,38,20,2.05)
box('cream',126,-140,8.34,39,21,.43)
box('ochre',126,-140,8.62,39.2,21.2,.13)
box('jadeDark',126,-129.76,7.23,25,.62,2)
sign('M E R I D I A N',126,-129.4,7.26,1,22,2.46)
box('jadeDark',126,-150.1,4.32,37,.52,8.08)
for i in range(-8,9):
    box('skyglass',126+i*2,-150.46,3,1.81,.32,5.26)
    box('brass',125+i*2,-150.72,3,.13,.35,5.63)
sign('MERIDIAN   •   1929',126,-150.44,7,-1,22,2)
done()
def deco(w,d,n,y):
    global zone
    zone='Meridian | level '+str(w)
    box('jadeDark',0,0,1.75,w,d,3.5)
    for b in [-1,1]:
        for side,(W,D) in enumerate([(w,d),(d,w)]):
            def face(m,x,t,h,a,c,e):
                if side:box(m,b*(D/2+t),x,h,c,a,e)
                else:box(m,x,b*(D/2+t),h,a,c,e)
            for k in range(W//2):
                x=k*2-W/2+1
                face('skyglass' if k%4 else 'glass',x,.04,1.96,1.56,.18,2.56)
                face('jade',x,.17,.37,1.92,.24,.74)
                face('ochre',x,.32,.68,1.5,.08,.105)
                face('jade',x-1,.22,1.75,.41,.56,3.5)
                if k%3==0:face('ochre',x-1,.55,1.75,.13,.16,3.5)
            face('jade',W/2,.2,1.75,.45,.58,3.5)
    finish(zone)
    for i in range(n):put(zone,126,-140,y=y+3.5*i)
    y+=n*3.5
    zone='Meridian | setback '+str(w)
    box('jade',126,-140,y,w+1.5,d+1.5,.54)
    box('ochre',126,-140,y+.32,w+1.72,d+1.72,.16)
    slab('basalt',126,-140,w+1,d+1,y+.43)
    done()
    return y+.43
y=8.69
for w,d,n in [(36,18,5),(30,16,13),(22,14,7),(14,12,3)]:y=deco(w,d,n,y)
zone='Meridian | clock lantern'
box('jadeDark',126,-140,y+5,11,11,10)
for q in range(4):
    a=q*pi/2
    def pos(u,v,h):return (126+u*cos(a)+v*sin(a),-140+v*cos(a)-u*sin(a),y+5+h)
    for m,r,t in [('ochre',4.55,5.69),('ink',4.18,5.86)]:
        tube(m,pos(0,t-.19,0),pos(0,t,0),r,n=48)
    for j in range(12):
        t=j*pi/6
        tube('gold',pos(3.27*sin(t),5.96,3.27*cos(t)),pos(3.91*sin(t),5.96,3.91*cos(t)),.14)
    for t,r in [(-.96,2.46),(1.047,3.35)]:tube('ivory',pos(0,6,0),pos(r*sin(t),6,r*cos(t)),.18)
    tube('ochre',pos(5.27,5.27,-5),pos(5.27,5.27,7),.47,.28)
for i in range(5):box('jade' if i%2==0 else 'ochre',126,-140,y+10.5+i,12-i*2,12-i*2,1)
pole('brass',126,-140,y+15,8,.29,.08)
done()
for x,f,name,m,n in [(100,-1,'SABLE','umber',4),(152,-1,'CITRON','pine',6)]:
    shop(name,x,-140,10,22,f,m)
    h=tier(x,-140,10,22,n,5.24,2)
    solids.append([x,-140,10,22,h])
zone='Grand Avenue | terrace'
for x in [101,151]:
    for u in [-2,2]:
        p=x+u
        pole('iron',p,-98,.2,.73,.105)
        pole('cedar',p,-98,.93,.11,.78)
        pole('wood',p,-98,1,1.8,.047)
        pole('coral' if x==101 else 'surf',p,-98,2.57,.61,1.74,.1,10)
        for b in [-1,1]:
            box('wood',p,-98+b*1.13,.48,.56,.56,.12)
            box('wood',p,-98+b*1.39,.79,.56,.1,.67)
            for t in [-1,1]:box('iron',p+t*.21,-98+b*1.13,.32,.065,.44,.28)
        solids.append([p,-98,1.6,2.9,1.04])
for x in [84,168]:
    for b in [-1,1]:
        for j in range(6):
            for k in range(2):slab('lemon',x+b*(7.35+k*.28),-92.4-j*.41,.21,.28,.22)
for x in [110,142]:
    slab('iron',x,-90.55,1.18,.49,.068)
    for j in range(8):slab('nickel',x-.49+j*.14,-90.55,.04,.42,.075)
done()
(data/'meridian.json').write_text(json.dumps(dict(solids=solids,height=y+15)))

bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/meridian.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Meridian.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

