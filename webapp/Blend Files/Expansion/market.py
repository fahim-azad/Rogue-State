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
zone='Market Street | blocks'
land=[[-650,-509,-300,-125],[-511,-439,-211,-126]]
roads=[[-628,-616,-258,-104],[-616,-487,-257,-247],[-616,-476,-168,-156],[-487,-477,-247,-168]]
for l,r,a,b in [(-650,-510,-300,-126),(-510,-439,-210,-126)]:
    box('grout',(l+r)/2,(a+b)/2,-2.04,r-l,b-a,4.35)
    for x in range(l,r,6):
        for z in range(a,b,6):
            w=min(6,r-x);d=min(6,b-z)
            slab(rng.choice(['stone','concrete','concrete','concrete']),x+w/2,z+d/2,w-.021,d-.021,.178)
for l,r,a,b in roads:
    slab('road',(l+r)/2,(a+b)/2,r-l,b-a,.218)
for z in [-252,-162]:
    for f in [-1,1]:
        for x in range(-612,-491,4):
            if abs(x+560)<5:continue
            slab('stripe',x,z+.139*f,3.98,.107,.247)
        slab('stone',-551,z+f*7.41,125,2.79,.324)
        for x in range(-612,-489,3):slab('grout',x,z+f*7.41,.027,2.7,.337)
        for x in [-609,-560,-494]:
            for j in range(6):
                d=2.96-j*.31
                for g in [-1,1]:slab('stone',x+g*(2+j*.46),z+f*(6-d/2),.49,d,.324)
            slab('sand',x,z+f*4.62,4,2.76,.279)
        for x in [-597,-589,-581,-573,-545,-537,-529,-521,-513]:
            slab('ivory',x,z+f*3.65,.11,1.6,.25)
            slab('ivory',x,z+f*2.88,1.33,.115,.25)
            slab('iron',x+1,z+f*4.61,.88,.38,.252)
            for j in range(5):slab('nickel',x+.7+.15*j,z+f*4.61,.053,.32,.263)
    for x in [-609,-560,-494]:
        for j in range(7):slab('ivory',x,z+ .87*(j-3),3.1,.42,.273)
        for g in [-1,1]:slab('ivory',x+g*3.61,z-g*1.54,.31,2.95,.254)
for x,a,b in [(-622,-243,-172),(-622,-152,-105),(-482,-243,-172)]:
    for f in [-1,1]:
        slab('stripe',x+.15*f,(a+b)/2,.11,b-a,.255)
        slab('stone',x+7.19*f,(a+b)/2,2.24,b-a,.29)
    for z in [a+2,b-2]:
        for j in range(10):slab('salt',x+j-4.5,z,.44,2.67,.265)
for z in [-252,-162]:
    for x in [-614,-488]:
        for f in [-1,1]:
            b=z+f*7.8
            pole('iron',x,b,.25,3.4,.073)
            box('teal',x,b,3.42,5.51,.19,.68)
            for g in [-1,1]:sign('MARKET ST' if z==-252 else 'CANNERY ROW',x,b+g*.116,3.44,g,5.23,.74)
for x in [-628,-476]:
    for z in [-249,-170]:
        pole('iron',x,z,.18,5.68,.108)
        tube('iron',(x,z,5.54),(x+(-1 if x>-500 else 1)*2.8,z,6.1),.088)
for i in range(29):
    z=-297+i*6
    box('stone',-649.75,z,.24,.51,6,.34)
    pole('iron',-649.75,z,.24,1.23,.076)
    for y in [.74,1.4]:box('teal',-649.75,z,y,.11,6,.089)
for j in range(23):
    x=-647+6*j
    pole('iron',x,-299.6,.2,1.13,.076)
    for y in [.72,1.28]:box('wood',x,-299.6,y,6,.12,.11)
done()
zone='Market arcade'
# An open central skylight between two barrel-vaulted zinc roofs.
for start in [-604,-554]:
    for j in range(22):
        a=j*pi/22;b=(j+1)*pi/22
        def pt(t):return -190+9.44*cos(t),5.71+4.82*sin(t)
        z,y=pt(a);Z,Y=pt(b)
        if j not in [9,10,11,12]:ramp('teal' if j%3 else 'sea',start+19,z,start+19,Z,38,y,Y)
        for k in range(6):
            x=start+k*7.6
            tube('indigo',(x,z,y+.12),(x,Z,Y+.12),.135,n=6)
    for f in [-1,1]:
        z=-190+9.2*f
        box('indigo',start+19,z,5.62,38.5,.37,.47)
        for j in range(6):
            x=start+j*7.6
            pole('indigo',x,z,.18,5.59,.166)
            pole('stone',x,z,.18,1.26,.31)
            for d in [-1,1]:tube('indigo',(x,z,4.28),(x+1.55*d,z,5.61),.099)
            solids.append([x,z,.57,.57,5.76])
    for j in range(5):
        x=start+3.8+j*7.6
        for f in [-1,1]:
            z=-190+5.81*f
            m=['rust','teal','gold','indigo','coral'][j if f>0 else 4-j]
            box('wood',x,z,1,6.48,2.38,1.61,True)
            box('deck',x,z,1.84,6.74,2.68,.17)
            for dx in [-3.12,3.12]:
                pole('wood',x+dx,z,.17,3.93,.086)
            for i in range(12):
                ramp(m if i%2 else 'ivory',x-3.19+i*.58,z+f*1.57,x-3.19+i*.58,z-f*1.95,.58,4.54,3.76)
                box(m if i%2 else 'ivory',x-3.19+i*.58,z-f*1.95,3.61,.58,.082,.32)
            box('indigo',x,z-f*1.37,3.05,5,.11,.68)
            goods=['CITRUS','PEARS','TOMATOES','PLUMS','APPLES']
            sign(goods[j],x,z-f*1.45,3.07,-f,4.78,.79)
            for dx in [-2.13,0,2.13]:
                box('umber',x+dx,z-.16*f,2,1.92,1.61,.24)
                box('ivory',x+dx,z-1.03*f,2.14,.57,.066,.32)
        pole('brass',x,-190,6.43,3.82,.042)
        pole('lit',x,-190,5.96,.61,.33)
        pole('indigo',x,-190,6.55,.46,.66,.14)
for f in [-1,1]:
    for x in [-585,-535]:
        z=-190+9.54*f
        box('indigo',x,z,6.32,25,.47,2.04)
        sign('NORTH   MARKET',x,z+.26*f,6.36,f,24,2.42)
for z in [-193,-187]:slab('rust',-560,z,96,.24,.211)
for x in [-563,-557]:slab('rust',x,-190,.24,36,.215)
done()
for i,m in enumerate(['orange','lime','rust','purple','rose']):
    zone='Fruit bin '+str(i)
    for j in range(4):
        for k in range(3):
            a=(j-1.5)*.428;b=(k-1)*.46
            pole(m,a,b,0,.17,.12,.212,7)
            pole(m,a,b,.17,.17,.212,.106,7)
            pole('leaf',a,b,.34,.069,.037,n=5)
    finish(zone)
    for start in [-604,-554]:
        for f in [-1,1]:
            for dx in [-2.13,0,2.13]:put(zone,start+3.8+i*7.6+dx,-190+5.65*f,1,1,2.09)
zone='Shopfronts'
for i,(x,w,word) in enumerate([(-603,14,'BAKEHOUSE'),(-588,15,'BOOKS'),(-572,15,'GROCER'),(-547,15,'TEA ROOM'),(-531,15,'HARDWARE'),(-516,13,'FLOWERS')]):
    z=-230
    m=['teal','tile','indigo','surf','rust','pine'][i]
    h=[11,8,11,8,11,8][i]
    box(['brick','cream','mint','foam','brick','sand'][i],x,z,.18+h/2,w,17,h,True)
    box('ivory',x,z,h+.31,w+.54,17.7,.48)
    box('slate',x,z,h+.6,w-.39,16.53,.19)
    box('nickel',x-2,z,h+1.17,2.5,1.8,1)
    pole('iron',x+3,z+3,h+.65,1.44,.29)
    for j in range(5):box('slate',x-2,z-.7+.33*j,h+1.71,2,.096,.1)
    for f in [-1,1]:
        b=z+8.5*f
        box('glass',x,b,2.06,w-.59,.35,3.63)
        for j in range(1,w):box('ivory',x-w/2+j,b+.21*f,2.04,.078,.12,3.59)
        box('wood',x,b+.26*f,1.96,2.22,.16,3.46)
        box('skyglass',x,b+.37*f,2.12,1.96,.11,2.87)
        box(m,x,b+.27*f,4.62,w-.16,.42,1.27)
        sign(word,x,b+.51*f,4.64,f,w-.64,1.49)
        for k in range(w):
            a=x-w/2+k+.5
            col=m if k%2 else 'ivory'
            for j in range(5):
                t=j*pi/10;u=t+pi/10
                ramp(col,a,b+1.74*f*sin(t),a,b+1.74*f*sin(u),1,3.15+.81*cos(t),3.15+.81*cos(u))
            box(col,a,b+1.74*f,3.06,1,.08,.22)
        for y in ([6.55,9.46] if h>9 else [6.55]):
            for j in range(4):
                a=x+(j-1.5)*w/4
                box('ivory',a,b,y,2.27,.32,2.26)
                box('skyglass',a,b+.21*f,y,2.03,.14,2.03)
                box('salt',a,b+.32*f,y,.073,.06,2)
                box('stone',a,b+.37*f,y-1.11,2.56,.71,.17)
                box('leaf',a,b+.44*f,y-.82,2.13,.48,.41)
        for g in [-1,1]:pole('iron',x+g*(w/2-.24),b+.16*f,.2,h,.078)
done()
zone='Harbor row houses'
for j in range(10):
    x=-636+12*j;z=-276
    h=7.22 if j%4 else 10.1
    m=['brick','mint','ivory','cream','aqua'][j%5]
    box(m,x,z,.18+h/2,11.6,16,h,True)
    for f in [-1,1]:
        ramp('slate' if j%3 else 'tile',x,z,x+f*5.97,z,17.25,h+2.63,h+.21)
        a=z+8*f
        mesh(m,[(x-5.8,a,h+.12),(x+5.8,a,h+.12),(x,a,h+2.61)],[(0,1,2) if f<0 else (2,1,0)])
        box('teal' if j%2 else 'rust',x,a+.13*f,2.21,1.89,.34,3.34)
        box('glass',x,a+.32*f,2.78,1.16,.12,1.29)
        for k in range(3):box('stone',x,a+f*(.45+.41*k),.18+.09*(3-k),3,.46,.18*(3-k))
        box('ivory',x,a+f*1.21,4,6.84,2.76,.25)
        for dx in [-2.84,2.84]:pole('ivory',x+dx,a+f*2.41,.19,3.76,.138)
        for dx in [-3.72,0,3.72]:
            for y in [2.48,5.87]+([8.78] if h>9 else []):
                if y<3 and dx==0:continue
                box('salt',x+dx,a,y,2.39,.34,2.21)
                box('glass',x+dx,a+.21*f,y,2.16,.135,1.94)
                box('ivory',x+dx,a+.32*f,y,.07,.05,2)
                box('ivory',x+dx,a+.32*f,y+.21,2.17,.064,.067)
        if f>0:
            box('iron',x,a+2.55,5.17,6.67,.099,.11)
            for k in range(18):box('iron',x-3.2+.376*k,a+2.55,4.65,.051,.071,1.08)
        for dx in [-3.59,3.59]:
            box('leaf',x+dx,a+f*4.05,.77,4.02,1.1,1.18)
            for k in range(9):pole('gold' if j%2 else 'rose',x+dx-1.77+k*.44,a+f*4.05,1.29,.26,.134,n=5)
        slab('sand',x,a+f*4.23,2.04,8.2,.226)
    box('brick',x+3,z-4,h+1.46,.89,1.23,3.15)
    pole('iron',x+1.56,z+13.33,.2,1.19,.058)
    box('indigo',x+1.56,z+13.33,1.51,.61,.47,.38)
    box('wood',x+5.97,z-10,.91,.12,13,1.52)
done()
zone='Bay trees'
pole('wood',0,0,-.09,4.15,.24,.13)
crown(0,0,4.81,2.86)
finish(zone)
zone='Flower walk'
for x in [-606,-590,-575,-546,-530,-516,-467,-452]:
    for z in [-175,-149]:
        put('Bay trees',x,z,1,rng.uniform(.8,1.13),.18)
        box('ivory',x,z,.53,4,2.32,.67,True)
        box('sage',x,z,.92,3.77,2.11,.17)
    for z in [-259,-154,-170]:
        pole('indigo',x,z,.26,4.84,.085)
        pole('lit',x,z,5.1,.68,.22,.33)
        pole('teal',x,z,5.78,.19,.41,.034)
for x in range(-640,-515,10):put('Bay trees',x,-296,1,.83,.19)
for z in range(-242,-130,10):
    put('Bay trees',-639,z,1,.9,.19)
    for k in range(3):box('wood',-642+k*.24,z,.71,.215,3.1,.14)
    for dz in [-1,1]:box('iron',-641.74,z+dz,.44,.62,.19,.51)
for x in [-604,-582,-539,-516]:
    for z in [-207,-141]:
        for dx in [-3,3]:pole('wood',x+dx,z,.18,3.37,.15)
        for n in range(15):box('cedar',x-3.42+n*.49,z,3.64,.33,4.6,.34)
        box('wood',x,z,.74,5.8,.78,.18,True)
        for dx in [-2,2]:box('iron',x+dx,z,.44,.18,.69,.54)
for z in [-195,-139]:
    x=-459
    pole('stone',x,z,.18,.67,6.44,n=48)
    pole('sea',x,z,.85,.059,5.94,n=48)
    pole('stone',x,z,.9,2.3,.81,.45)
    pole('ivory',x,z,3.19,.51,.6,2.6,24)
    pole('sea',x,z,3.71,.05,2.37,n=24)
    solids.append([x,z,12,12,3.8])
for x in [-465,-450]:
    for z in [-182,-143]:put('Bay trees',x,z,1,1.1,.18)
for i in range(21):
    z=-208+i*4
    pole('teal',-439.46,z,.19,1.26,.069)
    for h in [.68,1.34]:box('wood',-439.46,z+2,h,.111,4,.113)
done()
zone='High street details'
for x,w,name,m in [(-603,14,'BREAD','tile'),(-588,15,'BOOKS','indigo'),(-572,15,'FRESH','teal'),(-547,15,'TEA','coral'),(-531,15,'TOOLS','rust'),(-516,13,'BLOOM','pine')]:
    a=x-w/2+.9
    for f in [-1,1]:
        z=-230+f*8.51
        b=z+f*2.18
        tube('iron',(a,z,5.81),(a,z+f*3.66,5.81),.071)
        for d in [-.85,.85]:pole('iron',a,b+d,5.12,.7,.05)
        box(m,a,b,4.55,.22,2.62,1.38)
        for side in [-1,1]:
            v=groups.get((zone,'salt'),([],[]))[0]
            n=len(v)
            sign(name,0,.126,4.6,1,2.39,.84)
            v=groups[zone,'salt'][0]
            for j in range(n,len(v)):
                u,q,h=v[j];v[j]=(a-side*q,-b+side*u,h)
        for g in [-1,1]:
            c=x+g*(w/2-.72)
            box('stone',c,z+f*.68,.55,1.03,.9,.72)
            pole('fern',c,z+f*.68,.91,.73,.46,.26,8)
            box('brass',x+g*.36,z+f*.51,1.68,.046,.069,.45)
            for i in range(4):
                box('oak',x+g*(2.47+i*.78),z+f*.39,.66,.7,.49,.65)
                box('cream',x+g*(2.47+i*.78),z+f*.39,1.03,.74,.53,.104)
        if name in ['TEA','BREAD']:
            for dx in [-3.71,3.71]:
                c=x+dx
                pole('iron',c,b+f*.72,.2,.89,.083)
                pole('wood',c,b+f*.72,1.09,.083,.68,n=16)
                for g in [-1,1]:
                    box('teal',c+g*.99,b+f*.72,.72,.58,.62,.14)
                    box('teal',c+g*1.25,b+f*.72,.97,.11,.62,.61)
                    for k in [-1,1]:pole('iron',c+g*.99,b+f*.72+k*.19,.17,.52,.046)
                solids.append([c,b+f*.72,2.73,1.26,1.17])
        if name=='BLOOM':
            for i in range(9):
                c=x-4.6+i*1.13
                if abs(c-x)<1.7:continue
                pole('clay',c,b,.19,.71,.23,.42)
                for j in range(8):
                    t=j*pi/4
                    pole(['rose','gold','coral','purple'][i%4],c+.34*cos(t),b+.34*sin(t),.91,.4,.14,n=6)
for x in [-612,-575,-545,-511]:
    for z in [-244,-219]:
        pole('indigo',x,z,.27,4.86,.077)
        pole('lit',x,z,5.11,.76,.18,.34)
        pole('teal',x,z,5.87,.26,.47,.04)
for x in [-615,-522,-569,-550]:
    for z in [-207,-144]:
        pole('teal',x,z,.18,1.14,.39)
        pole('iron',x,z,1.32,.12,.42)
for x in [-595,-529]:
    for z in [-176,-204]:
        for j in range(5):
            u=x+j*1.48
            for k in [-1,1]:pole('iron',u+.39*k,z,.2,.74,.046)
            tube('iron',(u-.39,z,.94),(u+.39,z,.94),.048)
done()
zone='Orchard commons'
for x,w in [(-586,46),(-524,62)]:
    slab('sage',x,-138,w,21,.206)
    slab('sand',x,-138,w,2.6,.25)
    for z in [-145,-131]:
        for j in range(int(w/9)):
            a=x-w/2+4.5+j*9
            if z==-145 and min(abs(a-n) for n in [-604,-582,-539,-516])<4:continue
            put('Bay trees',a,z,1,rng.uniform(.7,1.19),.204)
            pole('leaf',a,z,.21,.59,1.49,1.28,12)
            solids.append([a,z,1.6,1.6,4])
for x in [-604,-582,-539,-516]:
    slab('stone',x,-141,7.52,5,.285)
for x in [-636,-624,-612,-600,-588,-576,-564,-552,-540,-528]:
    slab('sage',x,-290,11.7,8,.222)
    for d in [-1,1]:
        box('wood',x+5.87*d,-290,.84,.11,8,1.23)
        box('wood',x+3.51*d,-294,.84,4.83,.11,1.23)
    slab('stone',x,-290,2.11,8,.26)
    for z in [-264,-288]:
        for j in [-1,1]:
            a=x+3.59*j
            for k in range(4):
                pole('agave',a-.69+k*.44,z,.28,.54,.21,.056,6)
for z in [-195,-139]:
    for j in range(12):
        t=j*pi/6
        a=-459+10.5*cos(t);b=z+10.5*sin(t)
        if -203<b<-131:
            pole('stone',a,b,.17,.59,.78,n=12)
            pole('leaf',a,b,.76,.57,.67,.47,10)
done()
(data/'market.json').write_text(json.dumps(dict(land=land,roads=roads,solids=solids)))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/north_market.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'NorthArcade.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

