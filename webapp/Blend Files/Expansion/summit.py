from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
cfg['height']=0
for k,c in dict(pave='484a50',edge='867a65',steel='9eaaab',gold='ffbc24',rock='887466',moss='82834c',pine='255342',fir='37634b',cedar='af7847',bark='644532',sign='175448').items():material(k,c)
D=json.loads((folder/'summitTerrain.json').read_text(encoding='utf-8-sig'))
road=[p for p in D['road'] if p[1]>-459.7]
def done():
    finish(zone)
    put(zone,0,0)
zone='Summit Drive'
def pt(i,d,h=0):
    x,z,y=road[i]
    a,b,_=road[max(0,i-1)]
    c,e,_=road[min(i+1,len(road)-1)]
    L=math.hypot(c-a,e-b)
    return (x+d*(b-e)/L,z+d*(c-a)/L,y+h)
def ribbon(m,a,b,h):
    v=[pt(i,d,h) for i in range(len(road)) for d in (a,b)]
    mesh(m,v,[(i,i+2,i+3,i+1) for i in range(0,len(v)-2,2)])
ribbon('edge',-5.5,5.5,.085)
ribbon('pave',-4.62,4.62,.119)
for a in [-4.28,4.15]:ribbon('salt',a,a+.13,.14)
for a in [-.2,.08]:ribbon('gold',a,a+.12,.142)
for s in [-1,1]:
    for i in range(10,len(road)-5):
        if i%3==0:
            x,z,h=pt(i,s*5)
            pole('steel',x,z,h-.25,1.19,.085,n=6)
            if i%9==0:
                pole('salt',x,z,h+.85,.35,.098,n=6)
                pole('gold',x,z,h+1.04,.12,.1,n=6)
    for low,high,m in [(.54,.68,'steel'),(.68,.78,'iron'),(.78,.91,'steel')]:
        for i in range(10,len(road)-5):
            v=[pt(i,s*5,low),pt(i+1,s*5,low),pt(i+1,s*5,high),pt(i,s*5,high)]
            mesh(m,v,[(0,1,2,3)])
            mesh(m,[(x+s*.005,z,h) for x,z,h in v],[(3,2,1,0)])
for i in range(16,len(road)-15,6):
    x,z,y=pt(i,0,.16)
    pole('salt',x,z,y,.04,.082,n=6)
for i in [50,62,74,205,217,229,347,359,371,518,530]:
    if i>=len(road):continue
    a=pt(i,5.73)
    b=pt(i,-5.73)
    x,z,h=a if a[0]<500 else b
    pole('iron',x,z,h,2,.056)
    box('lemon',x,z,h+1.85,1,.12,1)
    for s in [-1,1]:
        for f in [-1,1]:tube('charcoal',(x-.23,z+.08*f,h+1.85+.33*s),(x+.2,z+.08*f,h+1.85),.096,n=5)
done()
zone='Palmera Lookout'
pole('edge',720,-470,57.8,.28,16,n=80)
pole('pave',720,-470,58.08,.049,11.6,n=72)
pole('stone',720,-470,58.13,.15,4.8,n=48)
pole('moss',720,-470,58.28,.16,4.48,n=48)
for j in range(54):
    a=pi*.63+j*pi*1.74/54
    def edge(t,h):return 720+15.68*cos(t),-470+15.68*sin(t),58+h
    x,z,y=edge(a,.07)
    pole('iron',x,z,y,1.26,.064)
    for h in [.59,1.22]:tube('cedar',edge(a,h),edge(a+pi*1.74/54,h),.07)
    if j%2==0:
        tube('salt',(720+10.9*cos(a),-470+10.9*sin(a),58.15),(720+10.9*cos(a+.067),-470+10.9*sin(a+.067),58.15),.056)
for x in [715,725]:
    pole('bark',x,-483,58,3.55,.16)
for z in [-481,-484]:
    box('bark',720,z,61.42,11.6,.24,.31)
    for x in [715,725]:pole('bark',x,z,58,3.49,.16)
for i in range(30):box('cedar',714.2+i*.4,-482.5,61.74,.25,4.6,.36)
box('sign',720,-481,60.85,9,.17,1)
label('PALMERA   OVERLOOK',720,-480.9,60.88,1,8.5)
for x in [717,723]:
    for z in [-482.4,-482.7,-483]:box('cedar',x,z,58.63,3,.24,.14)
    for y in [58.94,59.21]:box('wood',x,-483.2,y,3,.14,.2)
    for dx in [-1,1]:box('iron',x+dx,-482.84,58.41,.14,.69,.68)
    solids.append([x,-482.8,3,1,1])
for x in [707,733]:
    pole('iron',x,-470,58,1.43,.092)
    box('teal',x,-470,59.39,2.2,.15,1.18)
    label('RIDGE  58 M',x,-469.91,59.64,1,2)
    for i in range(6):box('salt',x-.37,-469.91,59.02+i*.06,1.15,.035,.021)
done()
zone='Canyon oak'
pole('bark',0,0,-1.8,6.4,.37,.19)
crown(0,0,5,3.72)
finish(zone)
zone='Ridge pine'
pole('bark',0,0,-2,10,.29,.08)
for i in range(5):pole('pine' if i%2 else 'fir',0,0,2.8+i*1.42,3.91,2.5-.32*i,.1,9)
finish(zone)
zone='Yucca'
for i in range(18):
    a=i*2.4
    tube('agave' if i%2 else 'sage',(0,0,-.23),(.8*cos(a),.8*sin(a),.32+i*.072),.145,.014,5)
finish(zone)
solids.append([720,-470,7,7,2])
put('Canyon oak',720,-470,1,1.33,58.4)
for i in range(24):
    a=i*pi/12
    put('Yucca',720+3.76*cos(a),-470+3.76*sin(a),1,.73,58.44)
for j in range(1850):
    x=rng.randrange(451,753,2);z=rng.randrange(-507,-115,2)
    if x<691 and z<-324:continue
    if math.hypot(x-720,z+470)<19:continue
    if min((x-u)**2+(z-v)**2 for u,v,h in road)<95:continue
    idx=((z+594)//2)*168+(x-437)//2
    h=D['terrain'][idx]
    if h<.35 or abs(h-D['terrain'][idx+168])>4:continue
    name=rng.choice(['Canyon oak','Ridge pine','Ridge pine','Yucca','Yucca'])
    scale=rng.uniform(.66,1.28)
    if -315<z<-103 and min(abs(x-556),abs(x-574))<5:continue
    put(name,x,z,1,scale,h)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/summit.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'summitSolids.json').write_text(json.dumps(solids))
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'SummitClear.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

