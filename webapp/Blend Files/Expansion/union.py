from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
cfg['height']=0
for k,c in dict(ivory='f6e6c5',ochre='dfa55d',copper='ba5735',deep='124947',bronze='655043',rail='b5babe',rock='82796e',pave='494e55',maroon='943932',cream2='ebcea3',fern2='62864c').items():material(k,c)
def done(y=1.6):
    finish(zone)
    put(zone,0,0,y=y)
def slab(m,x,z,w,d,y=.052):box(m,x,z,y-.016,w,d,.032)
def beam(m,a,b,w,h):
    x,z,y=a;u,v,t=b
    L=math.hypot(u-x,v-z)
    i,j=(z-v)*w/(2*L),(u-x)*w/(2*L)
    vs=[(x-i,z-j,y),(u-i,v-j,t),(u+i,v+j,t),(x+i,z+j,y)]
    mesh(m,vs+[(p,q,r-h) for p,q,r in vs],[(0,1,2,3),(7,6,5,4)]+[(k,k+4,(k+1)%4+4,(k+1)%4) for k in range(4)])
def sign(word,x,z,y,f,w,s=1):
    n=len(groups.get((zone,'salt'),([],[]))[0])
    label(word,x,z,y,f,w/s)
    v=groups[zone,'salt'][0]
    for i in range(n,len(v)):
        a,b,c=v[i];v[i]=(x+(a-x)*s,b,y+(c-y)*s)
zone='River Road'
path=[(446,-362,0),(446,-110,0)]
for i in range(1,41):
    t=i/40
    path.append((446+44*t*t*(3-2*t),-110+65*t,1.6*t))
path.append((490,0,1.6))
for i,(a,b) in enumerate(zip(path,path[1:])):
    def road(m,dx,w,h):
        beam(m,(a[0]+dx,a[1],a[2]+h),(b[0]+dx,b[1],b[2]+h),w*math.hypot(b[0]-a[0],b[1]-a[1])/(b[1]-a[1]),.06)
    road('pave',0,11,.084)
    for s in [-1,1]:
        road('lemon',s*.14,.098,.1)
        road('salt',s*4.88,.13,.11)
        road('stone',s*6.37,1.72,.17)
beam('pave',(446,-362,.05),(455,-362,.05),9,.08)
for a,b,h,k in [(421,446,0,0),(448,452,0,0),(452,479,0,1.6),(479,490,1.6,1.6)]:
    z=-168 if a<447 else 0
    beam('pave',(a,z,h+.067),(b,z,k+.067),12,.1)
    beam('lemon',(a,z,h+.09),(b,z,k+.09),.17,.02)
for z in range(-340,-111,21):
    pole('iron',440,z,0,6.4,.11)
    tube('iron',(440,z,6.2),(442,z,6.8),.09)
    box('salt',442,z,6.8,1.3,.52,.15)
done(0)
zone='Station Drive'
for x,z,w,d in [(490,67,11,224),(512,0,44,11),(512,174,54,10),(533,87,7,174),(511,17,45,9),(477,76,20,6),(477,159,20,7),(477,117,7,86),(512,-53,47,9),(533,-42,8,84),(649,45,11,262),(685,-76,78,10),(685,-13,78,10),(720,-44,9,64),(685,164,79,10),(720,73,9,182)]:
    slab('pave',x,z,w,d,.054 if w<d else .073)
slab('pave',569.5,211,170,11,.049)
for x in [490,649]:
    slab('pave',x,190,11,42,.047)
for x in range(501,644,8):slab('lemon',x,211,4,.16,.093)
for x in [490,649,720]:
    for z in range(-65 if x!=490 else -40,158,7):
        if min(abs(z-t) for t in [-53,-13,0,17,76,120])>6:slab('salt',x,z,.14,3,.099)
for z in [22,120,147,-32]:
    for i in range(11):slab('salt',485+i,z,.51,3.2,.1)
for x in [483.5,496.5]:slab('stone',x,96,1.84,139,.17)
slab('pave',476.6,117,14.6,92,.045)
for z in range(81,157,3):
    for x in [471.3,482]:slab('salt',x,z,4.22,.11,.08)
for x in [533,720]:
    for z in [170 if x!=533 else -84]:pole('pave',x,z,.01,.036,8,n=28)
for x in [490,649]:
    for z in range(-38,165,19):
        if abs(z-120)<8:continue
        pole('iron',x+6.5,z,0,6,.09)
        box('iron',x+5.7,z,6,2,.38,.15)
        box('lit',x+5.2,z,5.9,1,.33,.08)
done()
zone='Union | clock hall'
# Local facade faces west after rotation.
slab('stone',0,0,55,32,.112)
slab('ivory',0,0,44,18,.139)
for s in [-1,1]:
    box('ivory',s*21.8,0,5.3,.5,18,10.6)
    for z in [s*8.9]:
        for x in range(-20,21,5):
            box('cream2',x,z,4.9,.69,.76,9.8)
            box('deep',x,z,1,.88,.89,2)
            box('ochre',x,z,6.1,.97,1,.4)
            if x==20:continue
            for j in range(16):
                a=j*pi/16;b=(j+1)*pi/16
                v=[(x+2.5+2.23*cos(t),z+u,6.16+2.23*sin(t)) for u in [-.35,.35] for t in [a,b]]
                mesh('ivory',v+[(p,q,9.9) for p,q,r in v],[(0,1,5,4),(3,2,6,7),(2,3,1,0)])
            if abs(x+2.5)>5:
                box('glass',x+2.5,z,3.14,4.39,.16,6.24)
                for k in range(1,5):box('bronze',x+k,z,3.2,.081,.32,6.4)
                for h in [1.1,4.9]:box('bronze',x+2.5,z,h,4.6,.33,.14)
        box('ivory',0,z,10.11,44.5,.94,1.25)
        box('deep',0,z*1.067,9.77,16,.26,1.72)
        sign('UNION   STATION',0,z*1.067+.16*(1 if z>0 else -1),9.76,1 if z>0 else -1,15,1.81)
    for j in range(3):
        x=s*(7+j*4.9)
        box('wood',x,-4.6,.81,4.2,1.36,1.4)
        box('deep',x,-4.6,1.56,4.4,1.55,.14)
        box('deep',x,-6.8,3.74,4.52,.15,1.36)
        sign('TICKETS',x,-6.69,3.72,1,4)
        for z in [2,4.8]:
            box('wood',x,z,.52,3.75,.73,.68)
            box('maroon',x,z,.91,3.79,.81,.16)
            box('maroon',x,z+.39,1.22,3.79,.11,.64)
    for i in range(12):
        z=s*(.45+i*.81)
        box('copper' if i%2 else 'clay',0,z,13.11-i*.22,46,.96,.32)
    for x in range(-20,21,5):
        box('bronze',x,0,9.72,.29,18,.41)
        tube('bronze',(x,0,12.9),(x,s*9,10.51),.18)
        pole('brass',x,s*4.8,7.7,2.04,.043)
        pole('lit',x,s*4.8,7,.8,.51,.38)
    for i in range(21):slab('deep' if i%2 else 'copper',s*(i+.5),0,.94,1,.155)
for x in [-22,22]:
    mesh('cream2',[(x,-9,10.4),(x,9,10.4),(x,0,13)],[(0,1,2) if x>0 else (2,1,0)])
x=-17
box('ivory',x,3,12,7,7,24)
for y in [14,18,23.7,24.5]:box('ochre',x,3,y,7.6,7.6,.42)
for f in [-1,1]:
    for j in [-2,0,2]:box('deep',x+j,3+f*3.52,16,1.1,.15,2.9)
    for m,r,d in [('deep',2.44,3.55),('salt',2.18,3.67)]:
        tube(m,(x,3+f*d,20.84),(x,3+f*(d+.14),20.84),r,n=48)
    for j in range(12):
        a=j*pi/6
        box('deep',x+1.85*sin(a),3+f*3.84,20.84+1.85*cos(a),.18,.08,.25)
    for dx,dy in [(1.35,.75),(-.46,1.63)]:tube('iron',(x,3+f*3.89,20.84),(x+dx,3+f*3.89,20.84+dy),.095)
for j in range(9):box('tile',x,3,24.92+j*.37,8-j*.83,8-j*.83,.39)
pole('brass',x,3,28.1,2.61,.088)
finish(zone)
put(zone,515,120,y=1.6).rotation_euler.z=-pi/2
for f in [-1,1]:
    solids.append([515,120+f*21.8,18,.52,11])
    for x in [506,524]:solids.append([x,120+f*13,1,16.5,10])
    for z in [107,133]:
        solids.append([519.6,z,1.5,16,1.6])
        for dx in [-2,-4.8]:solids.append([515+dx,z,.9,16,1.25])
solids.append([512,103,7,7,24])
zone='Sleeper'
box('bronze',0,0,.139,2.58,.225,.14)
for s in [-1,1]:
    box('iron',s*.718,0,.212,.23,.29,.039)
finish(zone)
zone='Union | ballast and switches'
def track(nodes):
    for (x,z),(u,v) in zip(nodes,nodes[1:]):
        L=math.hypot(u-x,v-z)
        beam('rock',(x,z,.105),(u,v,.105),3.74,.11)
        for s in [-1,1]:
            for w,h,m in [(.15,.232,'iron'),(.064,.321,'iron'),(.089,.353,'rail')]:
                beam(m,(x+s*.718,z,h),(u+s*.718,v,h),w,.09 if h==.321 else .031)
        n=round(L/.66)
        for j in range(n):
            t=(j+.5)/n
            ob=put('Sleeper',x+t*(u-x),z+t*(v-z),y=1.6)
            ob.rotation_euler.z=math.atan2(u-x,v-z)
    for x,z in [nodes[-1]]:
        box('maroon',x,z,.79,2.67,.44,.36,True)
        for s in [-1,1]:
            tube('iron',(x+s*.7,z-1.4,.31),(x+s*.7,z,.87),.12)
            box('salt',x+s*.82,z-.24,.79,.57,.05,.23)
for x in [556,574]:
    track([(x,-99),(x,198)])

track([(574,-98),(578,-93),(603,-52),(605,-43),(605,189)])
for j in range(1,5):
    x=605+j*7
    z=-43+j*11
    track([(605,z),(605+1.8,z+6),(x-1.8,z+j*15),(x,z+j*15+7),(x,189)])
    box('iron',602,z,.44,.8,1.35,.86)
for x in [553,577,601]:
    for z in [-69,18,181]:
        pole('iron',x,z,0,4.75,.096)
        box('iron',x,z,4.32,.64,.36,1.73)
        for j in range(3):tube('rose' if not j else 'charcoal',(x,z,4.87-j*.56),(x,z+.24,4.87-j*.56),.19)
for z in [32,186]:
    slab('stone',565,z,58,5,.31)
    for x in [556,574]:
        for s in [-1,1]:slab('iron',x+s*.718,z,.21,5,.32)
        for x1 in [x-3,x+3]:slab('lemon',x1,z,.23,5,.34)
done()
zone='Platforms'
for x,s in [(544,1),(586,-1)]:
    slab('concrete',x,110,14,140,.125)
    for z in [36,183]:slab('stone',x,z,11,8,.12)
    slab('lemon',x+s*6.21,110,.59,140,.149)
    for z in range(41,180,2):slab('ochre',x+s*6.21,z,.61,.08,.16)
    for z in range(52,170,10):
        box('deep',x,z,2.45,.29,.34,4.8,True)
        for f in [-1,1]:
            tube('deep',(x,z,3.1),(x+f*4.4,z,4.8),.12)
            box('lit',x+f*3,z,4.63,.28,6,.12)
        if z%30==2:
            box('deep',x,z,3.68,5.8,.24,1.17)
            for f in [-1,1]:sign('TRACK  1' if s==1 else 'TRACK  2',x,z+f*.14,3.68,f,5.3)
        if abs(z-120)>7:
            box('wood',x-2,z,.72,1,4,.19)
            box('wood',x-2.46,z,1.05,.14,4,.79)
            for d in [-1.45,1.45]:box('iron',x-2,z+d,.4,.74,.13,.62)
    for j in range(12):box('deep' if j%3==0 else 'teal',x-5.5+j,107,4.9+abs(j-5.5)*.15,1.04,122,.23)
for x in [598,641]:
    for z in range(-36,198,6):
        pole('iron',x,z,0,2.12,.063)
        if z<192:
            for h in [.42,1.08,1.96]:box('iron',x,z+3,h,.044,6,.055)
done()
zone='Foundry freight sheds'
for x,z,w,d in [(675,37,32,56),(675,114,32,66),(703,74,13,137)]:
    box('brick',x,z,4.31,w,d,8.62,True)
    for j in range(5):
        box('slate',x,z,8.8+j*.41,w-j*w*.18,d+1,.49)
    for s in [-1,1]:
        for j in range(6):
            zz=z+(j-2.5)*d/6
            box('silver' if 'silver' in mats else 'nickel',x+s*w/2,zz,2.34,.38,5.7,4.68)
            box('glass',x+s*w/2,zz,6.76,.4,6.38,1.49)
            box('deep',x+s*(w/2+1),zz,5.4,2.1,6.38,.23)
    box('deep',x,z+d/2,6.5,w*.85,.29,2)
    sign('UNION  FREIGHT',x,z+d/2+.19,6.5,1,w*.81,1.85)
done()
for i,m in enumerate(['cream2','ivory','mint','brick']):
    zone='Rail cottage '+str(i)
    h=4.1 if i%2 else 7.2
    box(m,0,0,h/2,11,10,h)
    for j in range(7):
        box('copper' if i%2 else 'slate',0,0,h+j*.29,12.13,11.4-j*1.49,.33)
    box('cream',3,-2,h+1,.94,1,3.5)
    box('deep',0,5.13,1.51,1.62,.22,2.86)
    box('stone',0,6,.22,5,2,.44)
    box('wood',0,6,3.31,5,2.4,.24)
    for x in [-2,2]:pole('ivory',x,6.81,.3,3,.1)
    for x in [-3.47,3.47]:
        for y in ([2,5.32] if h>5 else [2]):
            for f in [-1,1]:
                box('salt',x,f*5.08,y,2.24,.18,2.13)
                box('glass',x,f*5.19,y,2,.1,1.92)
                box('salt',x,f*5.3,y,.09,.08,1.96)
                box('salt',x,f*5.29,y+.36,2,.08,.08)
                box('stone',x,f*5.19,y-1.06,2.52,.46,.14)
            for z in [-2.4,2.4]:box('glass',5.5 if x>0 else -5.5,z,y,.16,2,1.7)
        box('leaf',x,7,.56,3,.98,1.07)
    slab('stone',0,8.5,1.67,4.6,.086)
    box('wood',-6.84,0,.71,.1,17,1.42)
    pole('iron',2,9,0,1.2,.055)
    box('maroon',2,9,1.24,.41,.63,.34)
    finish(zone)
zone='Orchard sidewalks'
for x0,z,n in [(662,-76,4),(662,-13,4),(504,-53,2)]:
    for f in [-1,1]:
        slab('stone',x0+7*(n-1),z-5.89*f,n*14,1.67,.142)
        for i in range(n):
            x=x0+i*14
            put('Rail cottage '+str(rng.randrange(4)),x,z-16*f,f,y=1.6)
            solids.append([x,z-16*f,11,10,6])
done()
zone='Sycamore'
pole('wood',0,0,-.4,4.8,.22,.13)
crown(0,0,4.75,2.71)
finish(zone)
for z in [-76,-13,-53]:
    for f in [-1,1]:
        for x in ([508,522] if z==-53 else [666,680,694,708]):put(zone,x,z+f*8,1,rng.uniform(.76,1.05),1.6)
for z in range(44,169,10):
    for x in [468,501]:
        if abs(z-120)>7:put(zone,x,z,1,1.12,1.6)
zone='Courtyard'
for x in [503,527]:
    for z in [72,91,150,162]:
        slab('stone',x,z,5,5,.37)
        slab('fern2',x,z,4.64,4.64,.4)
        pole('wood',x,z,.39,7.88,.33,.15)
        for i in range(18):
            a=i*2.4
            def tip(r,w,h):return (x+r*cos(a)-w*sin(a),z+r*sin(a)+w*cos(a),h)
            mesh('leaf' if i%2 else 'fern2',[tip(0,0,8),tip(1.48,.47,9.1),tip(3.61,0,7.36+i*.12),tip(1.48,-.47,9.1)],[(0,3,2,1)])
for z in [81,155]:
    pole('stone',515,z,0,.7,4,n=36)
    pole('sea',515,z,.7,.09,3.69,n=36)
    pole('ochre',515,z,.79,1.6,.39,.22)
    pole('stone',515,z,2.38,.34,.55,1.55,24)
    solids.append([515,z,7.5,7.5,1])
done()
zone='Foundry | drainage and ballast'
slab('grout',565,44,26,308,.031)
slab('grout',618,76,42,232,.029)
for x in [552,578,596,640]:
    slab('slate',x,77,.54,235,.063)
    for z in range(-32,193,12):
        box('iron',x,z,.082,.66,1.18,.044)
        for i in range(6):box('steel' if 'steel' in mats else 'nickel',x,z-.5+i*.19,.12,.57,.064,.04)
for x in [565,638]:
    for z in [-26,53,132]:
        pole('iron',x,z,0,11,.16,.088)
        box('iron',x,z,11,3.5,.46,.32)
        for i in [-1,0,1]:box('lit',x+i,z+.21,10.78,.84,.38,.43)
for z in [-16,9,66,117,157]:
    box('teal',600,z,.96,1.42,2.24,1.92,True)
    box('nickel',600,z,1.99,1.58,2.36,.15)
    for j in range(5):box('iron',599.26,z,.61+.13*j,.08,1.54,.052)
for x in range(495,732,6):
    if min(abs(x-u) for u in [556,574])<6:continue
    box('stone',x,-102,2.02,6.04,1.12,4.04)
    box('sand',x,-101,2.18,.79,1.19,4.37)
    box('grout',x,-101,4.18,6.09,1.87,.29)
for x in range(500,733,9):
    if min(abs(x-u) for u in [556,574])>6:put('Sycamore',x,-96,1,rng.uniform(.78,1.3),1.6)
for z in range(-92,207,9):
    put('Sycamore',730,z,1,rng.uniform(.94,1.47),1.6)
for z in range(34,166,12):
    for x in [509,521]:
        if 92<z<148:continue
        box('leaf',x,z,.6,1,5.6,1.11)
for x in range(550,641,10):
    box('sage',x,203,.51,8,.73,1.02)
done()
exec((folder/'rail_link.py').read_text(encoding='utf-8-sig'))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/union.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'unionSolids.json').write_text(json.dumps(solids))
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'UnionLinked.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

