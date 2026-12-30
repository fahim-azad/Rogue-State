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
zone='Headland | seawall'
land=[[-650,-532,-126,41],[-533,-500,-5.5,5.5]]
roads=[[-628,-616,-104,58],[-616,-558,-104,-94],[-568,-558,-94,0],[-616,-563,-5,5]]
for x in range(-650,-532,8):
    for z in range(-126,40,8):
        w=min(8,-532-x);d=min(8,40-z)
        slab(rng.choice(['concrete','stone','concrete']),x+w/2,z+d/2,w-.021,d-.021,.179)
box('grout',-591,-43,-2.01,118,166,4.29)
for k in range(42):
    z=-124+k*3.94
    for x in [-649.8,-532.21]:
        box('stone',x,z,.17,.61,3.92,.19)
        box('charcoal',x+(.43 if x>-540 else -.43),z,-.83,.29,.56,1.95)
        if k%3==0:
            pole('iron',x,z,.21,.45,.2)
            pole('gold',x,z,.65,.11,.29)
for x in range(-648,-532,4):
    if -632<=x<=-612:continue
    box('stone',x,-125.7,.19,3.98,.58,.17)
    pole('iron',x,-125.7,.26,1.06,.057)
    for y in [.71,1.26]:box('teal',x,-125.7,y,4,.087,.079)
for x in [-540,-646]:
    for z in range(-119,39,15):
        pole('indigo',x,z,.18,4.79,.089)
        pole('lit',x,z,4.97,.68,.24,.33,n=8)
        pole('teal',x,z,5.65,.26,.45,.031,n=8)
done()
zone='Harbor Loop'
for l,r,a,b in roads:slab('road',(l+r)/2,(a+b)/2,r-l,b-a,.225)
for x,start,end in [(-622,-91,55),(-563,-91,-15)]:
    for s in [-1,1]:
        for z in range(start,end,4):
            if x==-622 and abs(z)<9:continue
            slab('stripe',x+s*.127,z,.093,4,.247)
            slab('salt',x+s*4.36,z,.118,4,.248)
        for a,b in [(start,-7 if x==-622 else end)]+([(7,39)] if x==-622 else []):
            offset=7.12 if x==-622 else 6.13
            slab('stone',x+s*offset,(a+b)/2,2.2,b-a,.319)
            for z in range(a+1,b,3):slab('grout',x+s*offset,z,2.17,.032,.327)
    for z in [-90,-18 if x==-563 else -10]:
        for j in range(10):slab('ivory',x-4.5+j,z,.47,2.67,.29)
for z in [-99,0]:
    for x in range(-612,-577,6):slab('salt',x,z,2.68,.139,.258)
    for s in [-1,1]:
        slab('stone',-595,z+s*6.15,41,2.1,.291)
    for j in range(10):slab('ivory',-612,z-4.5+j,2.67,.49,.283)
pole('road',-563,0,.18,.084,13.6,n=64)
pole('ivory',-563,0,.26,.22,6,n=48)
pole('sage',-563,0,.48,.16,5.66,n=48)
for j in range(24):
    a=j*pi/12
    x=-563+4.79*cos(a);z=4.79*sin(a)
    pole('agave' if j%2 else 'fern',x,z,.64,.91,.73,.42,6)
    pole('gold' if j%2 else 'rose',x,z,1.49,.19,.19,n=6)
    ramp('ivory',-563+10*cos(a),10*sin(a),-563+10*cos(a+.11),10*sin(a+.11),.134,.279,.279)
pole('stone',-563,0,.56,1.1,1.91,n=16)
# A pair of curved copper sails on the planted island.
for f in [-1,1]:
    for j in range(15):
        y=1.66+j*.41
        tube('brass' if f==1 else 'teal',(-563+f*(.39+1.17*sin(j*.21)),0,y),(-563+f*(.39+1.17*sin((j+1)*.21)),0,y+.41),.63-.033*j,.59-.033*j,8)
solids.append([-563,0,8.3,8.3,7])
for x in [-629,-615,-570,-556]:
    for z in [-87,-60,-33]:
        pole('iron',x,z,.28,5.41,.083)
        box('indigo',x,z,5.71,1.4,.41,.22)
        box('lit',x,z,5.57,1.26,.32,.11)
for x,z in [(-615,8),(-615,-8),(-615,-92),(-570,-92),(-550,6)]:
    pole('teal',x,z,.2,3.57,.071)
    box('teal',x,z,3.42,4.29,.179,.74)
    for f in [-1,1]:sign('POINT RD' if z>-20 else 'FOG BELL ST',x,z+.1*f,3.42,f,4.08,.74)
done()
zone='Three timber landings'
for idx,z in enumerate([-111,-77,-43]):
    end=[-475,-484,-469][idx]
    land.append([-533,end,z-5,z+5])
    length=end+532
    box('umber',-532+length/2,z,-.17,length,10,.52)
    for j in range(length*3):slab('cedar' if j%4 else 'deck',-532+(j+.5)/3,z,.326,9.94,.184)
    for f in [-1,1]:
        a=z+4.77*f
        for x in range(-530,end,5):
            pole('wood',x,a,-5.3,6.19,.234)
            pole('ivory',x,a,.89,.144,.26)
            box('iron',x,a,-.9,.22,.92,1.52)
            tube('wood',(x,a,-2.31),(min(end,x+4.92),a,-.19),.103,n=6)
            box('slate',x,a-f*.66,.31,.77,.15,.121)
        slab('gold',-532+length/2,a-f*.42,length,.084,.203)
        pole('teal',-530,z+f*3.57,.15,4.32,.16)
        for x in [-521,end-6]:
            box('teal',x,a-f*.97,.74,.46,.54,1.06,True)
            box('ivory',x,a-f*.97,1.32,.52,.58,.17)
    box('indigo',-530,z,4.01,.41,7.65,1.14)
    start=len(groups[zone,'salt'][0]) if (zone,'salt') in groups else 0
    sign('PIER  0'+str(idx+3),0,.24,4.04,1,6.95,1.27)
    v=groups[zone,'salt'][0]
    for j in range(start,len(v)):
        a,b,h=v[j];v[j]=(-530+b,-z-a,h)
    start=len(v)
    sign('PIER  0'+str(idx+3),0,.24,4.01,1,6.95,1.27)
    for j in range(start,len(v)):
        a,b,h=v[j];v[j]=(-530-b,-z+a,h)
    for f in [-1,1]:
        pole('wood',end-.44,z+f*4.25,-5,6.6,.23)
        pole('lit',end-.44,z+f*4.25,1.6,.52,.19)
    for h in [.63,1.17]:box('iron',end-.44,z,h,.091,8.5,.093)
    for j in range(5):pole('iron',end-.44,z-4+j*2,.18,1.1,.063)
    solids.append([end-.44,z,.12,8.5,1.12])
done()
zone='Signal passage'
for j in range(93):
    x=-532+(j+.5)/3
    slab('deck' if j%3 else 'cedar',x,0,.324,10.97,.18)
for f in [-1,1]:
    box('wood',-516.5,5.31*f,-.15,31,.43,.6)
    for x in range(-531,-500,3):
        pole('wood',x,5.31*f,-4,5.39,.116)
        if x%2:
            pole('teal',x,5.31*f,1.39,.25,.16)
            pole('lit',x,5.31*f,1.64,.42,.133)
    for h in [.55,.94,1.33]:box('teal',-516.5,5.31*f,h,31,.11,.12)
    pole('indigo',-536,4.31*f,.18,5.49,.17)
    box('wood',-540,7.3*f,.67,4,.71,.16)
    for x in [-541.4,-538.6]:box('iron',x,7.3*f,.41,.15,.73,.49)
box('indigo',-536,0,5,.41,9.26,1.22)
sign('LANTERN POINT',0,.245,5,1,8.82,1.2)
v=groups[zone,'salt'][0]
for j,(a,b,h) in enumerate(v):v[j]=(-536+b,-a,h)
start=len(v)
sign('SIGNAL PIER',0,.245,5,1,8.82,1.2)
for j in range(start,len(v)):
    a,b,h=v[j];v[j]=(-536-b,a,h)
done()
zone='Light station details'
x=-489
for f in [-1,1]:
    for y in [16.94,17.52,18.16]:
        for j in range(12):
            a=j*pi/6;b=a+pi/6
            if f==1:tube('brass',(x+1.51*cos(a),1.51*sin(a),y+.18),(x+1.51*cos(b),1.51*sin(b),y+.18),.031,n=6)
    for y in [1.84,5.98,10.26]:
        r=3.12-(y-.83)*.0914
        box('indigo',x,r*f,y+.18,.91,.19,1.44)
        box('skyglass',x,(r+.114)*f,y+.18,.71,.074,1.21)
        box('ivory',x,(r+.18)*f,y+.18,.06,.073,1.21)
        box('ivory',x,(r+.18)*f,y+.18,.71,.068,.071)
        box('stone',x,(r+.08)*f,y-.57,1.14,.34,.16)
    for z in [-1.21,1.21]:
        box('ivory',x+f*3.26,z,2.42,.49,.33,3.18)
    box('teal',x+f*3.21,0,2.39,.36,2.15,3.14)
    for z in [-.76,-.38,0,.38,.76]:box('indigo',x+f*3.42,z,2.27,.061,.033,2.68)
    box('skyglass',x+f*3.47,0,3.13,.093,1.66,.84)
    box('ivory',x+f*3.43,0,4.08,1.31,3.29,.28)
    for j in range(4):box('stone',x+f*(3.62+j*.36),0,.18+.077*(4-j),.39,2.85,.154*(4-j))
for y,r in [(2.58,3.04),(8.9,2.51),(14.67,1.94),(16.81,1.71),(18.72,1.98)]:
    pole('iron',x,0,y,.096,r,n=40)
for j in range(12):
    a=j*pi/6
    tube('iron',(x+1.91*cos(a),1.91*sin(a),13.98),(x+2.93*cos(a),2.93*sin(a),15.55),.086)
    tube('iron',(x+1.59*cos(a),1.59*sin(a),18.91),(x+.16*cos(a),.16*sin(a),20.58),.048)
for a in [-497,-480]:
    for f in [-1,1]:
        pole('stone',a,8.58*f,.18,.43,1.2,n=16)
        pole('iron',a,8.58*f,.61,1.15,.11)
        tube('brass',(a,8.58*f-.45,1.63),(a,8.58*f+.45,1.91),.135,.18)
done()
zone='Cliffside terraces'
for f in [-1,1]:
    x=-592.5+f*12.75
    for j in range(6):
        z=-85+j*14
        h=[7.11,4.42,7.21,7.49,4.67,7.16][j]
        col=['foam','cream','mint','brick','ivory','aqua'][(j+f)%6]
        box(col,x,z,h/2+.18,12.3,11.5,h,True)
        box('stone',x,z,.49,12.56,11.68,.65)
        for s in [-1,1]:
            ramp('tile' if j%2 else 'slate',x,z,x+s*6.82,z,12.55,h+2.68,h+.23)
            mesh(col,[(x-6.15,z+s*5.75,h+.16),(x+6.15,z+s*5.75,h+.16),(x,z+s*5.75,h+2.68)],[(0,1,2) if s<0 else (2,1,0)])
            for d in [-3.61,3.61]:
                for y in ([2.21,5.72] if h>6 else [2.21]):
                    a=x+s*6.18
                    box('ivory',a,z+d,y,.29,2.78,2.18)
                    box('skyglass',a+s*.16,z+d,y,.15,2.52,1.97)
                    box('salt',a+s*.26,z+d,y,.06,.079,1.97)
                    box('salt',a+s*.26,z+d,y+.37,.07,2.59,.079)
                    box('glass',x+d,z+s*5.76,y,2.39,.14,1.67)
        a=x+6.26*f
        box('teal' if j%2 else 'rust',a,z,1.96,.32,1.83,3.22)
        box('glass',a+.18*f,z,2.55,.082,1.31,1.1)
        box('ivory',a+f*1.16,z,3.82,2.84,6.74,.24)
        for s in [-1,1]:
            pole('ivory',a+f*2.27,z+s*2.95,.18,3.63,.124)
            box('leaf',a+f*2.51,z+s*4.45,.72,1.03,2.55,1.12)
            for k in range(6):pole('rose' if j%2 else 'gold',a+f*2.51,z+s*4.45-1.12+k*.43,1.26,.26,.13,n=5)
        if h>6:
            box('skyglass',a,z,5.33,.3,2.29,2.83)
            box('wood',a+f*2.48,z,5, .14,6.59,.15)
            for i in range(16):box('ivory',a+f*2.48,z-3.1+i*.41,4.45,.081,.077,1.04)
        slab('sand',a+f*1.81,z,3.76,2.03,.289)
        box('brick',x+1.5,z-3.41,h+1.7,.96,1,3.5)
        pole('iron',a+f*3.02,z+1.74,.19,1.22,.062)
        box('indigo',a+f*3.02,z+1.74,1.49,.49,.61,.33)
        box('wood',x-6.66*f,z,.97,.13,13.91,1.63)
done()
zone='Bay fig'
pole('wood',0,0,0,4.15,.27,.14)
crown(0,0,4.9,2.93)
finish(zone)
zone='Lighthouse gardens'
slab('sage',-592.5,-49,11.91,84,.216)
slab('sand',-592.5,-49,2.47,86,.279)
for z in range(-86,-8,10):
    for x in [-596,-589]:put('Bay fig',x,z,1,rng.uniform(.78,1.12),.18)
for x in range(-640,-538,12):
    put('Bay fig',x+2 if x==-616 else x-2 if x==-628 else x,-118,1,rng.uniform(.89,1.16),.18)
for x in [-604,-587,-571,-548]:
    put('Bay fig',x,28,1,1.18,.18)
for z in [-88,-68,-53,-25,19]:
    for x in [-631,-553]:
        box('ivory',x,z,.62,2.81,4.44,.83,True)
        box('sage',x,z,1.07,2.67,4.24,.18)
        put('Bay fig',x,z,1,.91,1.1)
done()
zone='Net lofts and keeper cottages'
for i,(x,z,w,d,title) in enumerate([(-638,-73,13,38,'ICE WORKS'),(-638,-25,13,36,'NET LOFT'),(-638,19,13,28,'SHIP STORES'),(-546,-94,13,19,'WHARF CAFE'),(-546,-60,13,18,'HOOK AND LINE'),(-546,-26,13,18,'LENS WORKS'),(-596,21,30,14,'KEEPER HALL'),(-548,25,19,12,'FOG SIGNAL')]):
    h=8.32 if i<3 else 5.23
    box(['rust','slate','brick','aqua','cream','foam','ivory','salt'][i],x,z,.18+h/2,w,d,h,True)
    for f in [-1,1]:
        ramp('tile' if i>=3 else 'indigo',x,z,x+f*(w/2+.65),z,d+1.2,h+3.16,h+.3)
        b=z+f*d/2
        mesh('cream',[(x-w/2,b,h+.17),(x+w/2,b,h+.17),(x,b,h+3.16)],[(0,1,2) if f<0 else (2,1,0)])
        box('indigo',x,b+f*.16,4.56,w-.37,.37,1.11)
        sign(title,x,b+f*.39,4.56,f,w-.93,1.22)
        for k in [-1,1]:
            box('skyglass',x+k*w*.29,b,2.43,w*.24,.21,2.21)
            box('ivory',x+k*w*.29,b+.17*f,2.43,.12,.21,2.21)
        box('teal',x,b,1.99,2.11,.36,3.36)
        a=x+f*w/2
        count=max(2,int(d/6))
        for k in range(count):
            zz=z-d/2+(k+.5)*d/count
            box('nickel' if i<3 else 'glass',a,zz,2.12,.19,d/count-.98,3.68)
            if i<3:
                for j in range(9):box('slate',a+.13*f,zz,.47+j*.38,.088,d/count-1,.054)
                box('glass',a,zz,6.7,.17,d/count-1,1.69)
            else:
                for j in range(5):box('ivory',a+f*.17,zz-2+j,.19,.09,.084,3.69)
            box('teal',a+f*.84,zz,4.17,2.09,d/count-.33,.19)
done()
zone='Wharf fittings'
def ring(x,z,y):
    box('indigo',x,z,y,.16,1.47,1.57)
    pole('iron',x,z,.18,y,.056)
    for j in range(24):
        a=j*pi/12;b=a+pi/12
        for f in [-1,1]:
            tube('ivory' if j%6<2 else 'coral',(x+.17*f,z+.49*sin(a),y+.49*cos(a)),(x+.17*f,z+.49*sin(b),y+.49*cos(b)),.116,n=7)
for x,z in [(-500,7.3),(-500,-7.3),(-478,10.3),(-478,-10.3),(-535,12),(-535,-12)]:
    ring(x,z,1.54)
for idx,(z,end) in enumerate([(-111,-475),(-77,-484),(-43,-469)]):
    for f in [-1,1]:
        b=z+3.54*f
        ring(end-10,b,1.47)
        for x in [-525,end-16,end-3]:
            pole('indigo',x,b,.18,3.77,.092)
            pole('ivory',x,b,3.94,.26,.23)
            pole('lit',x,b,4.19,.66,.21,.26,8)
            pole('teal',x,b,4.85,.21,.37,.031,8)
        for j in range(3):
            x=-516+j*1.63
            for k in range(1+(j==1 and f>0)):
                y=.18+k*1.31
                box('cedar',x,b,y+.65,1.49,1.41,1.27)
                for dx in [-.62,.62]:
                    box('wood',x+dx,b,y+.66,.15,1.51,1.31)
                for dy in [.13,1.19]:
                    box('wood',x,b,y+dy,1.48,1.49,.15)
                for dx in [-1,1]:tube('wood',(x-.63,b+dx*.736,y+.15),(x+.63,b+dx*.736,y+1.16),.07,n=4)
                box('ivory',x+.18,b+.762,y+.66,.46,.03,.23)
        solids.append([-514.37,b,4.82,1.52,2.6])
        for x in [end-6,end-2]:
            pole('indigo',x,b,.18,3.47,.115)
        box('wood',end-4,b,.71,4.14,.72,.17)
        box('wood',end-4,b+.36*f,1.06,4.14,.14,.67)
        solids.append([end-4,b,4.12,.78,1.1])
        box('teal',end-4,b,3.62,4.73,.22,.28)
        for j in range(14):
            box('ivory',end-6.27+.35*j,b,3.83,.219,2.39,.16)
    for x in [-509,end-19]:
        for j in range(4):
            for i in range(15):
                a=i*2*pi/15;q=a+2*pi/15
                tube('beige',(x+.61*cos(a),z+3.46+.61*sin(a),.24+.107*j),(x+.61*cos(q),z+3.46+.61*sin(q),.24+.107*j),.059,n=5)
for x,z in [(-548,-9),(-548,11),(-541,-87),(-541,-33),(-605,34),(-585,34)]:
    box('ivory',x,z,.51,4.33,1.83,.68,True)
    box('sage',x,z,.9,4.17,1.71,.13)
    for j in range(8):
        pole('leaf' if j%2 else 'agave',x-1.77+.52*j,z,.96,.59,.37,.24,6)
        pole('rose' if j%2 else 'gold',x-1.77+.52*j,z,1.51,.21,.135,n=5)
for a in [-579.75,-605.25]:
    for z in [-9.17,-90.82]:
        f=1 if z>-50 else -1
        for d in [-3.61,3.61]:
            for h in [2.21,5.72]:
                box('ivory',a+d,z+.08*f,h,.086,.12,1.74)
                box('ivory',a+d,z+.08*f,h+.33,2.23,.12,.078)
                box('ivory',a+d,z+.12*f,h-.91,2.52,.33,.14)
for f in [-1,1]:
    for x in [-527,-513,-506]:
        pole('iron',x,4.91*f,.18,3.58,.082)
        pole('lit',x,4.91*f,3.76,.57,.17,.28)
        pole('teal',x,4.91*f,4.33,.16,.35,.056)
done()
(data/'point.json').write_text(json.dumps(dict(land=land,roads=roads,solids=solids)))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/point.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Point.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

