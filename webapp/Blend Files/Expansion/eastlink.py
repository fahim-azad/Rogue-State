from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
cfg['height']=0
for k,c in dict(road='404750',rim='636971',stripe='faf7e9',green='006757',lawn='839358',blueglass='395f70',roof='ad4e32',cream='ffe6c2',clay='c77348',brick='813e30',pool='47989b').items():material(k,c)
def done():
    finish(zone)
    put(zone,0,0)
def slab(m,x,z,w,d,y=.055):box(m,x,z,y-.01,w,d,.02)
def grade(x):return min(6.2,max(0,(94-abs(x-546))*.0775))
def strip(m,a,b,width,y=.08,end=None,depth=0):
    if end is None:end=y
    x,z=a; X,Z=b
    l=math.hypot(X-x,Z-z)
    u,v=(z-Z)*width/(2*l),(X-x)*width/(2*l)
    vs=[(x-u,z-v,y),(X-u,Z-v,end),(X+u,Z+v,end),(x+u,z+v,y)]
    fs=[(0,1,2,3)]
    if depth:
        vs+=[(i,j,k-depth) for i,j,k in vs]
        fs+=[(7,6,5,4)]+[(i,i+4,(i+1)%4+4,(i+1)%4) for i in range(4)]
    mesh(m,vs,fs)
zone='Eastlink | Palmera crossing'
for a,b in zip([42,352,452,532,560,640],[352,452,532,560,640,651]):
    def lane(m,z,w,h,d=0):strip(m,(a,z),(b,z),w,h+grade(a),h+grade(b),d)
    lane('rim',-438,20,.082,.88)
    lane('road',-438,18,.096)
    for s in [-1,1]:
        lane('lemon',-438+s*.85,.14,.114)
        lane('stripe',-438+s*8.3,.16,.119)
        if 352<=a<640:
            lo=max(a,474) if a>=452 else a
            hi=min(b,618) if a>=452 else 431
            if hi>lo:
                for m,w,h,d in [('stone',.45,1.03,1),('nickel',.25,1.21,.19)]:
                    strip(m,(lo,-438+s*9.68),(hi,-438+s*9.68),w,h+grade(lo),h+grade(hi),d)
    if 352<=a<640:lane('stone',-438,.58,.94,.86)
for x in range(54,644,9):
    for s in [-1,1]:
        strip('stripe',(x,-438+s*4.6),(x+3.8,-438+s*4.6),.16,.14+grade(x),.14+grade(x+3.8))
for x in [367,393,419,445,478,501,529,563,591,614]:
    h=grade(x)
    for z in [-444,-432]:
        pole('stone',x,z,-4.5,h+3.55,1.15)
        if h>1:solids.append([x,z,2.3,2.3,h])
    box('stone',x,-438,h-1.1,2.8,19,.82)
for x in range(76,640,36):
    if 428<x<478 or 615<x<644: continue
    h=grade(x)
    for s in [-1,1]:
        z=-438+s*9.66
        pole('iron',x,z,h,8,.123,.072)
        tube('iron',(x,z,h+7.6),(x,z-s*2.45,h+8.38),.08)
        box('salt',x,z-s*2.51,h+8.3,.46,1,.16)
for x,face,title in [(160,-1,'EAST RIDGE   /   E8'),(383,-1,'EXIT  4    RIDGE AVE'),(586,1,'NORTHGATE'),(510,-1,'EAST RIDGE  /  END')]:
    h=grade(x)
    for z in [-447,-429]:pole('nickel',x,z,h,7.55,.18)
    box('iron',x,-438,h+7.3,.48,19,.56)
    start={k:len(v[0]) for k,v in groups.items()}
    box('green',0,0,h+6.42,13,.3,2.52)
    for y in [5.3,7.54]:box('salt',0,0,h+y,12.88,.35,.09)
    label(title,0,.18,h+6.42,1,12)
    for k,(v,f) in groups.items():
        for i in range(start.get(k,0),len(v)):
            p,q,r=v[i];v[i]=(x-face*q,438+face*p,r)
done()
zone='Exit 4 | Twin circles'
slab('road',546,-438,11,158)
for s in [-1,1]:
    for t in [-1,1]:
        slab('stone',546+t*6.45,-438+s*12,1.9,24,.16)
        def ramp(i):
            u=i/40
            return 546+t*(102-92*u),-438+s*(9.6+25.4*u*u*(3-2*u))
        for i in range(40):
            a,b=ramp(i),ramp(i+1)
            strip('road',a,b,6.7,.065)
            for j in [-1,1]:strip('stripe',(a[0],a[1]+j*2.85),(b[0],b[1]+j*2.85),.13,.078)
        for i in range(11):
            x=546+t*(69-i*4)
            box('stone',x,-438+s*11,.46,3.98,.32,.9)
    z=-438+s*35
    pole('road',546,z,.01,.08,13,n=64)
    pole('stone',546,z,.09,.21,7.3,n=64)
    pole('lawn',546,z,.29,.15,6.65,n=64)
    for j in range(24):
        a=j*pi/12
        pole('leaf' if j%3 else 'sage',546+5*cos(a),z+5*sin(a),.41,.86,.85,.49,7)
        strip('stripe',(546+10*cos(a),z+10*sin(a)),(546+10*cos(a+.12),z+10*sin(a+.12)),.14,.11)
    pole('wood',546,z,.36,4,.26)
    crown(546,z,5,3)
    for t in [-1,1]:
        for j in range(6):slab('salt',546+t*15,z+j*.91-2.3,.63,.51,.11)
    z=-438+s*76
    slab('road',546,z,183,9,.071)
    for x in [455,637]:pole('road',x,z,.01,.067,9,n=32)
    for x in range(467,630,9):
        if abs(x-546)>7:slab('lemon',x,z,3,.13,.097)
    for t in [-1,1]:
        for f in [-1,1]:slab('stone',546+t*48,z+f*5.5,82,1.94,.16)
    for j in range(10):slab('stripe',541.5+j,z-s*6,.48,2.6,.1)
    for x in [539,553]:
        pole('iron',x,z-s*7,0,3,.06)
        box('green',x,z-s*7,2.82,3.9,.16,.68)
        label('ALTA' if s<0 else 'MESA',x,z-s*7+.1,2.84,1,3.4)
pole('road',660,-438,.009,.08,15,n=56)
pole('stone',660,-438,.09,.22,5,n=36)
pole('leaf',660,-438,.31,1,4.6,3.9,18)
done()
for n in range(6):
    zone='Alta cottage '+str(n)
    wall=['cream','sand','salt','pale','stone','cream'][n]
    tile=['roof','clay','basalt','brick','roof','clay'][n]
    h=3.6+(n%3)*.31
    box(wall,0,0,h/2,12,9,h)
    box('stone',0,0,.22,12.4,9.4,.42)
    for s in [-1,1]:
        strip(tile,(-6.6,s*5.2),(6.6,s*5.2),.23,h+.13,h+.13,.26)
        mesh(tile,[(-6.6,0,h+1.9),(6.6,0,h+1.9),(6.6,5.24*s,h+.16),(-6.6,5.24*s,h+.16)],[(0,1,2,3) if s==1 else (3,2,1,0)])
        mesh(wall,[(6*s,-4.5,h),(6*s,4.5,h),(6*s,0,h+1.86)],[(0,1,2) if s==1 else (2,1,0)])
        for j in range(38):
            x=-6.48+j*.35
            tube(tile,(x,0,h+1.92),(x,s*5.23,h+.17),.056,n=5)
        for x in [-4.3,3.95]:
            box('salt',x,s*4.54,1.96,2.42,.18,1.98)
            box('blueglass',x,s*4.65,1.96,2.13,.08,1.71)
            for dx in [-.56,0,.56]:box('salt',x+dx,s*4.71,1.96,.06,.05,1.7)
            box('salt',x,s*4.71,2.26,2.14,.06,.065)
            box('stone',x,s*4.63,.95,2.72,.49,.14)
        for z in [-2,1.9]:
            box('blueglass',s*6.03,z,2,.1,1.8,1.4)
            box('salt',s*6.1,z,2,.13,.08,1.4)
    box(wall,-4.6,-1,h+.6,.94,1.22,3.8)
    box('brick',-4.6,-1,h+2.47,1.18,1.43,.26)
    box('teal' if n%2 else 'wood',0,4.59,1.58,1.57,.22,2.85)
    box('blueglass',0,4.73,2,.92,.08,1.14)
    box(tile,0,5.49,3.16,5.52,2.27,.31)
    for x in [-2.28,2.28]:
        pole('salt',x,6.22,.28,2.82,.16)
        box(wall,x,6.22,.62,.51,1.24,1.18)
    box('stone',0,5.45,.21,5,2.49,.42)
    for j in range(3):box('stone',0,6.8+j*.32,.15-j*.05,2.45,.36,.3-j*.1)
    slab('sand',0,8.9,1.84,2.7,.09)
    slab('stone',7.63,4.5,2.84,11.45,.085)
    box('wood',-8.88,-1.2,.73,.12,15,1.46)
    box('wood',0,-8.64,.76,17.85,.13,1.52)
    for x in [-5,4.28]:
        box('leaf',x,5.56,.58,3.7,.85,1.14)
        for j in range(8):pole('rose' if n%2 else 'lemon',x-1.53+j*.42,5.59,1.1,.32,.16,n=5)
    pole('iron',2,9,.06,1.21,.058)
    box('ink',2,9,1.26,.42,.72,.34)
    finish(zone)
for s in [-1,1]:
    for t in [-1,1]:
        for j in range(4):
            x=546+t*(20+j*18)
            for f in [-1,1]:
                z=-438+s*76-f*16.5
                put('Alta cottage '+str(rng.randrange(6)),x,z,f)
                solids.append([x,z,12,9,5])
                solids.append([x-f*8.88,z-f*1.2,.12,15,1.46])
                solids.append([x,z-f*8.64,17.85,.13,1.52])
zone='Parkway gardens'
pole('wood',0,0,-.1,4,.19,.12)
crown(0,0,4.55,2.52)
finish(zone)
for s in [-1,1]:
    for t in [-1,1]:
        for j in range(4):
            for f in [-1,1]:
                put(zone,546+t*(20+18*j)-f*5,-438+s*76-f*8.5,1,rng.uniform(.72,1.24))
    for x in range(304,351,11):put(zone,x,-438+s*(rng.uniform(12,15) if s<0 else 14),1,rng.uniform(.68,1.16))
    for x in range(461,635,8):put(zone,x,-438+s*rng.uniform(50,52),1,rng.uniform(.86,1.39))
zone='Sound walls'
for s in [-1,1]:
    for t in [-1,1]:
        for i in range(19):
            x=546+t*(13+i*4)
            box('sand',x,-438+s*48,1.41,4,.28,2.82,True)
            box('stone',x+2,-438+s*48,1.47,.46,.51,2.94)
            box('rust',x,-438+s*48,2.48,4,.31,.19)
done()


zone='Verge | coastal scrub'
for i in range(19):
    a=i*2.4
    tube('sage' if i%3 else 'agave',(0,0,.02),(.57*cos(a),.57*sin(a),.36+i*.035),.113,.01,5)
finish(zone)
for s in [-1,1]:
    for t in [-1,1]:
        for j in range(12):
            x=546+t*(18+j*2.7)
            put(zone,x,-438+s*rng.uniform(15,18),1,rng.uniform(.76,1.5))
        for j in range(6):
            x=546+t*(34+j*8)
            put('Parkway gardens',x,-438+s*42,1,rng.uniform(.67,1))
        for j in range(3):
            put('Parkway gardens',546+t*103,-438+s*(66+j*9),1,1.24)
zone='Ridge Avenue | furniture'
for s in [-1,1]:
    z=-438+s*76
    for t in [-1,1]:
        for i in range(4):
            x=546+t*(11+i*18)
            a=z+5.3*(-1)**i
            pole('iron',x,a,0,5.6,.094,.057)
            pole('salt',x,a,5.6,.69,.16,.32,8)
            pole('iron',x,a,6.29,.27,.39,.06,8)
            slab('grout',x,z-3.9,.96,.46,.106)
            for j in range(6):slab('iron',x-.38+j*.15,z-3.9,.077,.4,.117)
        x=546+t*6.55
        for i in range(4):
            zz=-438+s*(18+i*2)
            pole('iron',x,zz,.1,1,.074)
            pole('lemon',x,zz,.88,.14,.078)
        for i in range(9):
            x=546+t*(24+i*3)
            zz=-438+s*(20+rng.uniform(-1,1))
            pole('sage' if i%2 else 'olive',x,zz,0,rng.uniform(.44,1.18),1.46,.78,8)
    for x in [477,615]:
        box('teal',x,z+5.6,.8,1.7,.76,1.45)
        box('nickel',x,z+5.6,1.55,1.86,.84,.12)
        for j in range(6):box('iron',x,z+5.2,.76+j*.081,1.36,.04,.03)
for s in [-1,1]:
    for x in range(72,342,18):
        for j in range(3):
            slab('salt',x+j*.62,-438+s*8.83,.17,.64,.13)
done()
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/eastlink.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'eastSolids.json').write_text(json.dumps(solids))
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Eastlink.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)





