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
zone='Canary palm'
pole('wood',0,0,-.16,7.75,.29,.145)
for i in range(15):
    a=i*2.4
    r=2.52+i*.051
    h=8.94-i*.144
    vs=[]
    for j in range(9):
        t=j/8
        w=.43*sin(pi*t)+.01
        for side in [-1,1]:
            vs.append((r*t*cos(a)-side*w*sin(a),r*t*sin(a)+side*w*cos(a),7.55+(h-7.55)*t+1.1*sin(pi*t)))
    mesh(['leaf','sage','pine'][i%3],vs,[(2*j,2*j+2,2*j+3,2*j+1) for j in range(8)])
finish(zone)
zone='Marina foundations'
box('grout',-433.5,367,-1.96,153,62,4.22)
for i in range(31):
    for j in range(13):
        slab(['stone','sand','stone','concrete'][(i*7+j*3)%4],-507.54+i*4.935,338.38+j*4.77,4.92,4.756,.18)
box('grout',-433.5,397.84,-1.81,153,.41,3.97)
for x in range(-508,-357,4):
    box('stone',x,397.87,.17,3.99,.59,.18)
    box('iron',x,398.15,-.37,.42,.26,1.24)
for x in [-482,-410]:
    slab('road',x,335.5,10,29,.224)
    for f in [-1,1]:slab('ivory',x+5.09*f,333,.19,23,.253)
    for z in [325,331,337]:slab('gold',x,z,.12,3,.255)
    for j in range(10):slab('ivory',x+j-4.5,342,.46,2.4,.27)
slab('road',-420,350,140,10,.244)
for s in [-1,1]:
    for x,u in [(-475,-417),(-403,-350)]:
        slab('ivory',(x+u)/2,350+4.56*s,u-x,.105,.265)
        slab('gold',(x+u)/2,350+.13*s,u-x,.09,.27)
        for j in range(x+2,u-1,6):
            slab('slate',j,350+4.2*s,.91,.33,.268)
for x in [-473,-419,-401,-362]:
    for j in range(10):slab('salt',x,345.5+j,2.6,.51,.28)
for j in range(32):
    def bend(k,r,y):
        a=pi*k/64
        return -350+r*sin(a),336+r*cos(a),y*(1-k/32)+.055*k/32
    for r,w,m,y in [(14,10,'road',.244),(14,.19,'gold',.27),(9.41,.13,'salt',.27),(18.6,.12,'salt',.27)]:
        mesh(m,[bend(j,r-w/2,y),bend(j+1,r-w/2,y),bend(j+1,r+w/2,y),bend(j,r+w/2,y)],[(0,1,2,3)])
for a,b,y,h in [(-508,-358,.291,.291),(-358,-278,.291,.291),(-278,-230,.291,1.28)]:
    shift=6.6 if b==-230 else 0
    ramp('surf',a,357.6,b,357.6-shift,3.46,y,h)
    ramp('deck',a,362.17,b,362.17-shift,5.58,y,h)
    for off in [-1.62,1.62]:ramp('ivory',a,357.6+off,b,357.6+off-shift,.085,y+.02,h+.02)
    for j in range(a+1,b,5):
        v=y+(h-y)*(j-a)/(b-a)
        slab('ivory',j,357.6-shift*(j-a)/(b-a),1.72,.09,v+.034)
        slab('wood',j,362.16-shift*(j-a)/(b-a),.038,5.48,v+.016)
for x in range(-507,-359,3):
    for j in range(28):slab('deck' if j%3 else 'cedar',x,387.4+j*.351,2.985,.343,.279)
for x in [-482,-410,-370]:
    for z in [367,384]:
        for f in [-1,1]:
            pole('teal',x+f*3,z,.2,3.2,.076)
            pole('lit',x+f*3,z,3.4,.71,.14,.28)
            pole('iron',x+f*3,z,4.11,.24,.36,.02)
for x in range(-505,-351,15):
    if min(abs(x-a) for a in [-482,-410,-370])<4:continue
    put('Canary palm',x,386,1,rng.uniform(.77,1.25),.18)
    box('ivory',x,386,.48,3.73,1.61,.6,True)
    box('sage',x,386,.82,3.49,1.43,.23)
for x in range(-470,-355,19):
    if abs(x+410)<6:continue
    pole('iron',x,344,.16,5.55,.115)
    tube('iron',(x,344,5.38),(x,346.2,6.01),.097)
    box('lit',x,346.2,6,.59,1.12,.17)
done()
zone='Sailcloth Row'
for i,(x,w,name,m) in enumerate([(-498,16,'THE LOFT','surf'),(-466,13,'BAKERY','coral'),(-452,14,'TIDELINE','indigo'),(-437,15,'SAILMAKER','mint'),(-423,12,'COFFEE','gold'),(-395,14,'FISH MARKET','teal'),(-380,14,'CHANDLERY','tile')]):
    z=375
    h=5.3 if i in [1,4] else 8.81
    box(m,x,z,.18+h/2,w,12,h,True)
    for f in [-1,1]:
        a=z+6*f
        for k in range(int(w*2)):
            box('ivory' if k%9==0 else m,x-w/2+k*.5+.24,a,.22+h/2,.044,.14,h)
        box('glass',x,a+.094*f,1.98,w-.88,.15,3.41)
        for k in range(1,w):box('ivory',x-w/2+k,a+.22*f,1.96,.075,.14,3.56)
        box('wood',x,a+.31*f,2,2.26,.15,3.52)
        box('skyglass',x,a+.41*f,2.19,1.87,.085,2.74)
        box('indigo',x,a+.28*f,4.67,w-.45,.39,1.22)
        sign(name,x,a+.505*f,4.67,f,w-1,1.45)
        for k in range(w):
            xx=x-w/2+.5+k
            col='ivory' if k%2 else m
            ramp(col,xx,a+.14*f,xx,a+2.06*f,1,4.02,3.41)
            box(col,xx,a+2.06*f,3.29,.998,.12,.25)
        if h>6:
            for dx in [-.32,0,.32]:
                b=x+dx*w
                box('ivory',b,a+.11*f,6.91,2.53,.22,2.78)
                box('glass',b,a+.25*f,6.91,2.27,.12,2.56)
                for j in [-.54,.54]:box('ivory',b+j,a+.34*f,6.91,.065,.04,2.55)
                box('wood',b,a+.49*f,5.67,2.8,.46,.31)
                box('leaf',b,a+.49*f,5.89,2.66,.38,.25)
        ramp('slate' if i%2 else 'tile',x,z,x,z+f*6.72,w+.63,h+3.3,h+.24)
        mesh(m,[(x+w/2*f,z-6,h+.15),(x+w/2*f,z+6,h+.15),(x+w/2*f,z,h+3.24)],[(0,1,2) if f>0 else (2,1,0)])
    for d in [-1,1]:
        pole('wood',x+d*(w/2-.47),382.76,.19,3.34,.095)
    if i in [1,4,5]:
        for u in [-3.3,3.3]:
            pole('iron',x+u,384.22,.2,.83,.08)
            pole('wood',x+u,384.22,1.03,.1,.75,n=16)
            for d in [-1,1]:
                box('teal',x+u+d,384.22,.56,.51,.55,.62)
                box('teal',x+u+1.26*d,384.22,1.04,.08,.55,.56)
            solids.append([x+u,384.22,2.72,1.35,1.3])
for x in [-482,-410]:
    for f in [-1,1]:pole('teal',x+f*4,366.2,.2,5.53,.17)
    box('indigo',x,366.2,5.2,8.7,.38,1.38)
    for f in [-1,1]:sign('SOLANA MARINA',x,366.2+f*.22,5.2,f,8.22,1.13)
done()
zone='Seabreeze Court'
for j,x in enumerate([-347,-331,-315,-299,-283]):
    z=378
    m=['foam','cream','ivory','aqua','salt'][j]
    h=6.82 if j!=2 else 4.1
    box(m,x,z,.18+h/2,12.6,11,h,True)
    box('grout',x,z,.49,12.8,11.28,.62)
    for f in [-1,1]:
        ramp('clay' if j%2 else 'slate',x,z,x,z+f*6.1,13.64,h+2.62,h+.21)
        mesh(m,[(x+6.3*f,z-5.5,h),(x+6.3*f,z+5.5,h),(x+6.3*f,z,h+2.6)],[(0,1,2) if f>0 else (2,1,0)])
        a=z+f*5.5
        for dx in [-4,4]:
            for y in ([2.34,5.45] if h>5 else [2.34]):
                box('ivory',x+dx,a,y,3.2,.35,2.33)
                box('skyglass',x+dx,a+.19*f,y,2.96,.15,2.03)
                box('salt',x+dx,a+.28*f,y,.084,.11,2)
                box('salt',x+dx,a+.28*f,y+.44,3,.11,.076)
                box('glass',x+f*6.33,z+dx*.65,y,.14,2,1.62)
        box('teal',x,a,1.99,1.72,.38,3.1)
        box('glass',x,a+.26*f,2.46,1.38,.16,1.54)
        box('ivory',x,a+1.11*f,3.82,11.56,2.57,.23)
        for dx in [-5.4,-1.47,1.47,5.4]:
            pole('ivory',x+dx,a+2.2*f,.2,3.62,.115)
        if h>5:
            box('wood',x,a+2.34*f,4.98,11.55,.13,.15)
            for k in range(28):box('ivory',x-5.4+.4*k,a+2.34*f,4.41,.055,.065,1.12)
            box('skyglass',x,a,5.29,2.32,.32,2.78)
    slab('sage',x,z,15.8,24,.202)
    slab('sand',x,z,2.14,25,.242)
    for k in [-1,1]:
        box('leaf',x+4.53*k,z-9,.78,5.3,1.22,1.12)
        for a in range(9):pole('rose' if j%2 else 'gold',x+4.53*k-2+a*.5,z-9,1.28,.31,.16,n=6)
    put('Canary palm',x+5,387,1,rng.uniform(.71,1.09),.21)
    pole('iron',x+1.62,366,.21,1.1,.059)
    box('indigo',x+1.62,366,1.38,.5,.69,.37)
    for k in range(10):box('wood',x-7.63,z-9+2*k,.91,.13,1.99,1.36)
slab('stone',-317,392,81,3.79,.249)
done()
zone='Floating berths'
decks=[[-510,-357,335,398]]
for idx,x in enumerate([-482,-430,-378]):
    ramp('nickel',x,397,x,411,3.5,.282,-.17)
    decks.append([x-1.75,x+1.75,396,413])
    for f in [-1,1]:
        for j in range(8):pole('iron',x+f*1.65,397+j*2,.25-j*.064,1.08,.05)
        tube('teal',(x+f*1.65,397,1.29),(x+f*1.65,411,.84),.062)
    box('indigo',x,398,3.28,4,.33,.98)
    for f in [-1,1]:
        pole('iron',x+f*1.88,398,.14,3.61,.091)
        sign('DOCK '+chr(65+idx),x,398+.19*f,3.27,f,3.62)
    decks.append([x-1.82,x+1.82,410,474])
    box('iron',x,442,-.64,3.68,64,.81)
    for k in range(256):slab('deck' if k%5 else 'cedar',x,410.125+.25*k,3.6,.242,-.17)
    for j in range(7):
        z=414+9*j
        decks.append([x-16,x+16,z-1.13,z+1.13])
        for f in [-1,1]:
            a=x+f*8.9
            box('iron',a,z,-.62,14.2,2.26,.76)
            for k in range(8):slab('cedar' if k%2 else 'deck',a,z-.98+.28*k,14.2,.272,-.168)
            for dx in [4,12,15]:
                for t in [-1,1]:
                    b=x+f*dx
                    pole('nickel',b,z+t*.96,-.17,.14,.058,n=6)
                    box('iron',b,z+t*.96,.009,.37,.067,.069)
            pole('wood',x+15.52*f,z,-5,6.44,.189)
            pole('ivory',x+15.52*f,z,1.44,.37,.21,.03)
            box('salt',x+2.41*f,z+.71,.35,.46,.42,1.06)
            box('teal',x+2.41*f,z+.71,.91,.52,.47,.14)
            box('indigo',x+2.41*f,z+.93,.56,.32,.045,.24)
            if j%2==0:
                pole('iron',x+1.57*f,z+2.26,-4.5,6.31,.17)
                pole('ivory',x+1.57*f,z+2.26,1.81,.35,.18,.04)
for x in range(-508,-356,4):
    if min(abs(x-c) for c in [-482,-430,-378])<5:continue
    pole('iron',x,397,.21,1.15,.073)
    for h in [.58,.92,1.28]:box('wood' if h>1 else 'iron',x,397,h,4,.105,.104)
done()
zone='Quayside pocket gardens'
for x in [-464,-448,-432,-395,-379]:
    box('cream',x,340,.52,11.6,3.3,.69,True)
    box('soil',x,340,.898,11.22,3,.082)
    for dx in [-4,4]:
        pole('wood',x+dx,340,.88,3.84,.16,.12)
        crown(x+dx,340,4.87,2.61)
    for i in range(13):
        a=x-5+i*.84
        pole('sage' if i%2 else 'leaf',a,340.68,.89,.61,.49,.32,7)
        pole('rose' if i%3 else 'lemon',a,340.7,1.47,.19,.187,n=7)
    for z in [341.8,342.05,342.3]:box('wood',x,z,.78,4.4,.19,.11)
    for dx in [-1.6,1.6]:box('iron',x+dx,342,.46,.19,.72,.58)
    solids.append([x,342,4.4,.78,.7])
for x in [-500,-467,-451,-443,-414,-400,-389,-362]:
    for z in [394.13,394.38,394.63]:box('wood',x,z,.85,3.14,.205,.115)
    for y in [1.14,1.43]:box('cedar',x,394,y,3.14,.119,.21)
    for dx in [-1.25,1.25]:box('iron',x+dx,394.31,.55,.12,.79,.56)
    solids.append([x,394.32,3.14,.82,1.25])
    pole('teal',x+2.2,394,.25,4.14,.081)
    pole('lit',x+2.2,394,4.39,.68,.21,.33)
    pole('indigo',x+2.2,394,5.07,.24,.39,.02)
for x in [-482,-430,-378]:
    for j in range(6):
        z=418.5+j*9
        for f in [-1,1]:
            a=x+f*1.44
            pole('nickel',a,z,-.19,1.28,.051)
            box('indigo',a,z,.88,.71,.11,.52)
            sign(str(1+2*j+(f>0)).zfill(2),a,z+.075,.88,1,.56,.51)
    for f in [-1,1]:
        for k in range(3):
            box('ivory',x+f*1.5,401+3*k,.31-.09*k,.24,.14,.31)
for x in [-347,-331,-315,-299,-283]:
    for f in [-1,1]:
        box('ivory',x+f*4.03,389,.63,5.68,.12,.78)
        for dx in [-2.71,2.71]:box('ivory',x+f*4.03+dx,389,.83,.27,.26,1.32)
        for j in range(7):
            a=x+f*4.03-2.28+.75*j
            pole('sage' if j%2 else 'leaf',a,388.37,.18,.86,.42,.29,n=6)
            pole('rose' if f==1 else 'ivory',a,388.4,1.07,.18,.14,n=6)
    for k in range(5):slab('stone',x,390+k*.66,1.74,.56,.264)
done()
zone='Granite mole'
for j in range(94):
    x,z=(-516,397+2*j) if j<46 else (-516+2*(j-46),489)
    for k in range(3):
        a=x+(k-1)*2.5 if j<46 else x
        b=z if j<46 else z+(k-1)*2.5
        r=rng.uniform(1.56,2.41)
        mesh(rng.choice(['grout','stone','slate','concrete']),[(a+u*r,b+v*r,rng.uniform(-.21,.19)+w*r*.84-.5*abs(k-1)) for u,v,w in crown_pts],crown_faces)
for x,z,m in [(-422,489,'rust'),(-350,489,'teal')]:
    pole('grout',x,z,-4,6,2.42)
    for j in range(6):pole(m if j%2 else 'ivory',x,z,2+j*.83,.83,1.13-j*.09,1.04-j*.09)
    pole('iron',x,z,6.98,.25,1.16)
    pole('lit',x,z,7.23,1.25,.53)
    pole(m,x,z,8.48,.64,.88,.04)
done()
(data/'marinaDecks.json').write_text(json.dumps(decks))
(data/'marinaSolids.json').write_text(json.dumps(solids))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/marina.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'SolanaMarina.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

