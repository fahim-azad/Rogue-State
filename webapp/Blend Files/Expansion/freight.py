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
zone='Merritt | concrete aprons'
land=[[-650,-439,40,211],[-720,-649,45,83],[-720,-649,162,200]]
roads=[[-628,-476,58,70],[-628,-476,180,192],[-628,-616,70,180],[-540,-530,70,180],[-487,-477,70,247],[-714,-628,59,69],[-714,-628,180,190]]
for l,r,a,b in [(-650,-439,40,210),(-720,-650,45,83),(-720,-650,162,200)]:
    box('grout',(l+r)/2,(a+b)/2,-2.51,r-l,b-a,5.28)
    for x in range(l,r,9):
        w=min(9,r-x)
        for z in range(a,b,9):
            d=min(9,b-z)
            slab(rng.choice(['concrete','concrete','concrete','stone']),x+w/2,z+d/2,w-.029,d-.029,.18)
def quay(x,z,X,Z):
    n=round(math.hypot(X-x,Z-z)/4)
    dx=(X-x)/n;dz=(Z-z)/n
    for i in range(n):
        p=x+(i+.5)*dx;q=z+(i+.5)*dz
        box('stone',p,q,.159,abs(dx)+.36,abs(dz)+.36,.21)
        box('charcoal',p,q,-.9,1.06 if dx else .52,.52 if dx else 1.06,2.25)
        if i%2==0:
            pole('iron',p,q,.26,.5,.22)
            pole('gold',p,q,.76,.1,.31)
        if i%5==2:
            for f in [-1,1]:
                pole('lemon',p+(.38*f if dx else 0),q+(.38*f if dz else 0),-2.5,3.27,.041)
            for k in range(8):box('lemon',p,q,.55-k*.32,.79 if dx else .064,.79 if dz else .064,.061)
for a,b in [(45,83),(162,200)]:
    quay(-720,a,-720,b)
    for z in [a,b]:
        quay(-720,z,-650,z)
        slab('gold',-685,z+(1.3 if z==a else -1.3),69,.15,.219)
quay(-650,83,-650,162)
quay(-650,40,-630,40)
quay(-614,40,-439,40)
quay(-650,210,-510,210)
# Split Wharf Road at the cross street to avoid coplanar faces.
for l,r,a,b in roads[:-3]+[[-487,-477,70,180],[-487,-477,192,247]]+roads[-2:]:
    slab('road',(l+r)/2,(a+b)/2,r-l,b-a,.221)
    if r-l>b-a:
        for x in range(l+4,r-3,7):
            if min(abs(x-j) for j in [-622,-535,-482])>7:slab('ivory',x,(a+b)/2,3,.13,.247)
    else:
        for f in [-1,1]:
            slab('gold',(l+r)/2+f*.15,(a+b)/2,.098,b-a,.242)
            slab('salt',(l+r)/2+f*((r-l)/2-.41),(a+b)/2,.13,b-a,.246)
for x in [-622,-535,-482]:
    for z in [73,177]:
        for j in range(10):slab('ivory',x-4.5+j,z,.55,2.74,.269)
        slab('salt',x,z+(2.43 if z<100 else -2.43),9.32,.33,.254)
for x in [-489,-475,-528]:
    slab('stone',x,125,3.63,108,.326)
    for z in range(76,178,4):slab('grout',x,z,3.62,.032,.34)
for z in [55,195]:
    slab('sand',-505,z,69,3,.289)
for x in [-641,-609,-548,-516,-453]:
    for z in [53,196]:
        pole('iron',x,z,.19,8.62,.147,.089)
        box('iron',x,z,8.79,3.3,.35,.25)
        for dx in [-1,1]:box('lit',x+dx,z,8.63,.84,.38,.15)
for z in [94,126,157]:
    pole('nickel',-638,z,.18,16,.21,.13)
    box('iron',-638,z,16.07,4,.52,.42)
    for k in range(5):box('lit',-639.5+k*.75,z,15.8,.66,.57,.23)
done()
zone='Pier sheds'
for idx,x in enumerate([-594,-558]):
    w=24;d=76;z=125
    slab('slate',x,z,27,79,.24)
    for f in [-1,1]:
        a=x+f*12
        box('brick' if not idx else 'cream',a,z,5.03,.57,d,9.7,True)
        box('stone',a,z,1,.72,d,1.62)
        for j in range(8):
            b=91.75+9.5*j
            box('iron',a+.39*f,b,3.06,.22,5.67,5.73)
            box('nickel',a+.56*f,b,3.1,.17,5.22,5.34)
            for k in range(10):box('slate',a+.67*f,b,1.16+.47*k,.069,5.18,.052)
            box('glass',a+.34*f,b,8.17,.16,7.53,1.57)
            for k in range(6):box('stone',a+.45*f,b-3.54+1.4*k,8.17,.11,.1,1.65)
            box('indigo',a+f*1.44,b,6.14,2.8,6.59,.25)
            for g in [-1,1]:
                pole('gold',a+f*1.27,b+g*2.91,.24,1.27,.122)
                box('stone',a+.44*f,b+g*4.65,4.89,.47,.37,9.37)
        for q in [-1,1]:
            box('brick' if not idx else 'cream',x+q*8,z+f*38,5,8,.52,9.72,True)
            box('glass',x+q*8,z+f*38.31,5.52,5.3,.15,2.84)
            for k in range(5):box('stone',x+q*8+k-2,z+f*38.43,5.52,.072,.14,2.86)
            pole('gold',x+q*4.3,z+f*39,.19,1.36,.18)
        box('teal',x,z+f*38,8.19,24,.72,3.35)
        sign('MERRITT   /   SHED  0'+str(idx+1),x,z+f*38.39,8.2,f,22,2.37)
        for j in range(6):
            box('slate',x,z+f*38,6.49+j*.21,7.94,.82,.18)
        mesh('cream',[(x-12,z+f*38,9.8),(x+12,z+f*38,9.8),(x,z+f*38,14.22)],[(0,1,2) if f<0 else (2,1,0)])
        if f==1:box('iron',x,125,14.5,.8,78.4,.25)
        ramp('slate' if not idx else 'teal',x,z,x+12.8*f,z,78.4,14.53,9.82)
        box('iron',x+12.77*f,z,9.77,.17,78.5,.27)
        for j in range(56):
            zz=86+j*1.42
            ramp('nickel' if not idx else 'indigo',x,zz,x+12.8*f,zz,.058,14.58,9.87)
        for zz in (85.91,164.09):
            ramp('ivory',x,zz,x+12.81*f,zz,.24,14.61,9.89)
        for j in range(9):
            b=88+9.2*j
            tube('iron',(x,b,13.8),(x+f*11.7,b,9.42),.124)
            box('iron',x+f*5.91,b,9.41,11.92,.23,.29)
            box('lit',x+f*2.91,b,9.14,3.49,.49,.14)
            if j%2==0:
                ramp('skyglass',x+f*2,z-30+j*7.4,x+f*4,z-30+j*7.4,4.36,13.92,13.18)
    for f in [-1,1]:
        for j in range(12):slab('lemon',x+f*3.3,91+j*6, .16,4.8,.273)
    for j in range(5):
        pole('iron',x,97+j*14,14.27,1.16,.47)
        pole('nickel',x,97+j*14,15.43,.26,.71)
done()
zone='Wharf striping'
for x in [-594,-558]:
    for f in [-1,1]:
        for j in range(8):
            z=91.75+j*9.5
            for d in [-1,1]:
                slab('gold',x+f*15.5,z+3.35*d,4.49,.095,.259)
            for k in range(4):
                slab('ivory',x+f*17.7,z-2.5+k*1.6,.12,.91,.259)
            box('indigo',x+f*12.67,z,5.24,.09,2.23,.77)
            for k in range(3):
                box('glass',x+f*12.69,z+(k-1)*1.32,3.43,.12,1.04,.51)
        z=125+f*42.4
        for d in [-1,1]:
            for j in range(7):
                a=x+d*(5.3+j*.94)
                ramp('gold',a,z-2,a+.74,z+2,.14,.241,.241)
            slab('ivory',x+d*4.62,z,.15,5.47,.25)
        for j in range(5):slab('ivory',x-3+j*1.5,z,.84,.14,.27)
for z in [64,185]:
    for j in range(9):
        slab('ivory',-634,z-4+j,2.66,.45,.253)
    for a in [-640,-667,-695]:
        for d in [-1,1]:slab('gold',a,z+4.42*d,21,.114,.259)
for x in [-490,-474]:
    for z in [87,115,145,169]:
        pole('teal',x,z,.29,1.11,.29,n=9)
        pole('iron',x,z,1.4,.17,.34,n=9)
for x in [-482,-535]:
    for z in [57,193]:
        for d in [-1,1]:
            a=x+6.71*d
            pole('iron',a,z,.18,3.46,.061)
            box('teal',a,z,3.31,3.7,.18,.62)
            for f in [-1,1]:
                sign('WHARF RD' if x==-482 else 'SHED ST',a,z+f*.11,3.31,f,3.34,.65)
for z in [112,138]:
    for j in range(11):slab('salt',-487+j,z,.49,2.42,.29)
    for a in [-489,-475]:
        for j in [-1,1]:pole('yellow' if 'yellow' in mats else 'lemon',a,z+j*1.61,.29,.95,.083)
done()
zone='Cargo stacks'
def container(x,z,h,m):
    box(m,x,z,h+1.29,6.06,2.44,2.58)
    if h<1:solids.append([x,z,6.07,2.45,2.58])
    for f in [-1,1]:
        for j in range(18):box(m,x-2.87+.336*j,z+f*1.24,h+1.31,.11,.082,2.29)
        for a in [.14,2.47]:box('slate',x,z+f*1.24,h+a,6.09,.104,.12)
        for a in [-.91,-.26,.26,.91]:box('nickel',x+f*3.08,z+a,h+1.29,.06,.069,2.29)
        box('ivory',x+f*2.34,z+f*1.3,h+1.95,.84,.06,.48)
for z in [52,76,170,194]:
    for i in [0,1,2,4,5,7]:
        x=-707+i*6.83
        for k in range(rng.choice([1,1,2,3])):container(x,z,.19+k*2.61,rng.choice(['rust','teal','indigo','slate','clay','olive']))
for z in range(94,160,12):
    for j in range(2):container(-644,z+3*j,.19,rng.choice(['teal','rust','mint']))
for z in [64,185]:
    for f in [-1,1]:pole('indigo',-652,z+f*6,.2,7.66,.19)
    box('teal',-652,z,7.38,.32,12,1.36)
    start={k:len(v[0]) for k,v in groups.items()}
    sign('BERTH  01' if z==64 else 'BERTH  02',0,.21,7.38,1,10,1.54)
    for key,(v,faces) in groups.items():
        for i in range(start.get(key,0),len(v)):
            a,b,c=v[i]
            v[i]=(-652-b,-z+a,c)
done()
zone='Harbor cottages'
for f in [-1,1]:
    x=-482+f*18
    for i in range(7):
        z=80+i*15
        shop=i in [0,6]
        m=['brick','mint','foam','cream','aqua','ivory','brick'][i if f==1 else 6-i]
        h=7.64 if shop or i%2 else 4.37
        box(m,x,z,.19+h/2,13,12.7,h,True)
        box('stone',x,z,.59,13.24,12.96,.78)
        for g in [-1,1]:
            a=x+g*6.5
            ramp('tile' if i%2 else 'indigo',x,z,a+g*.67,z,13.7,h+2.87,h+.22)
            mesh(m,[(x-6.5,z+g*6.35,h+.1),(x+6.5,z+g*6.35,h+.1),(x,z+g*6.35,h+2.87)],[(0,1,2) if g<0 else (2,1,0)])
            for b in [-3.86,3.86]:
                for y in ([2.46,5.96] if h>6 else [2.46]):
                    box('ivory',a,z+b,y,.34,2.89,2.21)
                    box('skyglass',a+.2*g,z+b,y,.15,2.64,1.98)
                    box('salt',a+.31*g,z+b,y,.071,.065,2)
                    box('salt',a+.31*g,z+b,y+.28,.071,2.68,.084)
                    box('glass',x+b,z+6.4*g,y,2.25,.14,1.81)
        a=x-f*6.5
        box('teal' if i%2 else 'umber',a,z,1.81,.44,1.89,3.04)
        box('skyglass',a-.29*f,z,2.24,.13,1.33,1.59)
        box('stone',a-f*1.31,z,.39,2.52,5.13,.42)
        box('ivory',a-f*1.31,z,3.51,2.97,6.22,.24)
        for g in [-1,1]:
            pole('wood',a-f*2.54,z+g*2.69,.2,3.26,.122)
            box('leaf',a-f*2.72,z+g*4.52,.79,1.13,3.46,1.22)
            for k in range(7):pole('rose' if i%2 else 'gold',a-f*2.72,z+g*4.52-1.41+k*.47,1.39,.21,.149,n=6)
        if shop:
            side=1 if i else -1
            b=z+side*6.35
            box('glass',x,b,2.08,11,.35,3.33)
            box('teal',x,b+side*.3,4.25,12,.28,1.28)
            sign(('WHARF DELI' if f>0 else 'NET SUPPLY') if i else ('BAY MARKET' if f>0 else 'DOCK CAFE'),x,b+.47*side,4.27,side,10.94,1.31)
            for j in range(12):ramp('ivory' if j%2 else 'rust',x-5.5+j,b,x-5.5+j,b+1.85*side,1,3.62,3.18)
        else:
            box('wood',x+f*7.36,z,1.01,.15,14.88,1.63)
            slab('sand',a-f*2.4,z,4.85,1.82,.267)
            pole('iron',a-f*3.7,z+1.61,.2,1.22,.05)
            box('blue',a-f*3.7,z+1.61,1.49,.63,.49,.32)
        box('brick',x+2,z-4,h+1.53,1,.83,3.71)
for z in range(82,178,15):
    for x in [-490,-474]:
        pole('iron',x,z,.28,5.37,.079)
        pole('lit',x,z,5.65,.67,.19,.29)
        pole('iron',x,z,6.32,.17,.38,.07)
done()
zone='Linden'
pole('wood',0,0,0,4.66,.21,.117)
crown(0,0,5.34,3.11)
finish(zone)
zone='Tidewalk'
slab('sage',-517,125,20,106,.207)
slab('sand',-517,125,4.14,106,.26)
slab('sage',-449,125,8.3,111,.21)
for j in range(22):
    slab('deck' if j%3 else 'cedar',-443.46+j*.19,125,.183,169,.291)
for z in range(41,209,3):
    pole('teal',-439.52,z,.14,1.22,.063)
for y in [.52,.88,1.31]:box('wood' if y>1 else 'iron',-439.52,125,y,.091,169,.108)
for z in range(77,178,10):
    for x in [-523,-511,-450]:
        put('Linden',x,z,1,rng.uniform(.74,1.21),.19)
        solids.append([x,z,.41,.41,5])
for z in [53,91,128,164,196]:
    for a in [-449,-445]:
        for d in [-2.7,2.7]:pole('teal',a,z+d,.23,3.3,.094)
        box('teal',a,z,3.49,.2,6.52,.27)
    for j in range(13):box('wood',-447,z-3+j*.5,3.72,5.41,.29,.23)
    for a in [-448,-447.7,-447.4]:box('wood',a,z,.88,.24,4.77,.16)
    for d in [-1.85,1.85]:box('iron',-447.7,z+d,.51,.84,.16,.62)
    box('wood',-448.18,z,1.18,.14,4.76,.78)
    solids.append([-447.7,z,1,4.8,1.4])
for a in [-515,-505]:
    for z in [48,201]:
        pole('wood',a,z,.21,5,.24)
        crown(a,z,5.26,3)
for x in [-635,-603,-568,-533,-499,-466]:
    put('Linden',x,204,1,.87,.18)
    put('Linden',x,46,1,.98,.18)
done()
zone='Merritt water tower'
x,z=-531,47
for i in range(6):
    def leg(j,h):
        a=j*pi/3;r=4.42-h*.091
        return (x+r*cos(a),z+r*sin(a),h)
    tube('iron',leg(i,.18),leg(i,15.5),.18)
    for h in [1,5.5,10]:
        tube('iron',leg(i,h),leg(i+1,h+4.5),.073)
        tube('iron',leg(i+1,h),leg(i,h+4.5),.073)
        tube('iron',leg(i,h),leg(i+1,h),.1)
pole('teal',x,z,14.41,1.61,2.7,4.36,24)
pole('ivory',x,z,16,6.74,4.36,n=32)
for y in [16.1,17.4,21.44,22.69]:pole('teal',x,z,y,.18,4.48,n=32)
pole('rust',x,z,22.77,2.41,4.81,.23,32)
for f in [-1,1]:
    box('teal',x,z+f*4.37,19.4,6,.31,2.14)
    sign('MERRITT',x,z+f*4.56,19.4,f,5.61,1.48)
solids.append([x,z,8,8,24])
done()
(data/'freight.json').write_text(json.dumps(dict(land=land,roads=roads,solids=solids)))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/merritt.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Merritt.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

