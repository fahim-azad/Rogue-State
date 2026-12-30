"""Northgate in project coordinates. Run as an isolated background Blender job."""
from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
cfg['height']=0
for k,c in dict(runway='383e45',asphalt='515962',edge='656c72',concrete2='b4b4ab',seam='737d80',rubber='2d3035',
        taxi='ffbd22',white='f4f4e9',navy='10354a',turquoise='15877e',alu='bac8c9',grey='76888d',steel='47606a',
        amber='fdab29',light='fff6d7',red='c72e26',denim='285367',glass2='386779',glass3='76989c',
        pine='325843',leaf2='629544',copper='bf6d38',beige='e0d7c2',turf='819759').items():material(k,c)
def rect(m,x,z,w,d,y=.04):box(m,x,z,y-.008,w,d,.016)
def line(m,a,b,w,y=.066):
    dx,dz=b[0]-a[0],b[1]-a[1]
    l=math.hypot(dx,dz)
    if l<.001:return
    u,v=-dz*w/(2*l),dx*w/(2*l)
    mesh(m,[(a[0]-u,a[1]-v,y),(b[0]-u,b[1]-v,y),(b[0]+u,b[1]+v,y),(a[0]+u,a[1]+v,y)],[(0,1,2,3)])
def curve(m,x,z,r,start,end,width,y):
    def pt(i):
        t=start+(end-start)*i/32
        return x+r*cos(t),z+r*sin(t)
    for j in range(32):line(m,pt(j),pt(j+1),width,y)
def sign(word,x,z,h,w,face=1,size=1):
    start=len(groups.get((zone,'salt'),([],[]))[0])
    label(word,x,z,h,face,w/size)
    pts=groups[zone,'salt'][0]
    for i in range(start,len(pts)):
        a,b,c=pts[i]
        pts[i]=(x+(a-x)*size,b,h+(c-h)*size)
def batch():
    finish(zone)
    put(zone,0,0)
zone='Runway 09-27'
rect('edge',-20,-600,610,47,.018)
rect('runway',-20,-600,600,42,.037)
for s in [-1,1]:
    rect('white',-20,-600+s*20.3,600,.36,.052)
    begin=-20-s*300
    def stripe(t,u,l,w,c='white',y=.065):rect(c,begin+s*t,-600+s*u,l,w,y)
    stripe(1,0,1,40)
    for j in range(6):
        for k in [-1,1]: stripe(14,k*(2.4+j*3),19,1.58)
    # Threshold numerals read in the direction of landing.
    for u,n in zip([-4.65,4.65],'09' if s==1 else '27'):
        for part in {'0':'abcdef','9':'abcdfg','2':'abdeg','7':'abc'}[n]:
            if part in 'agd':stripe({'a':47,'g':39,'d':31}[part],u,1.65,7.3)
            else:stripe(43 if part in 'fb' else 35,u+(-2.84 if part in 'fe' else 2.84),8,1.62)
    for k in [-1,1]:
        stripe(140,k*11.5,25,4.8)
        for t in [80,208]:
            for j in range(2):stripe(t,k*(9.5+j*2.4),14,1.25)
        for j in range(19):
            stripe(rng.uniform(108,181),k*rng.uniform(2,5),rng.uniform(16,87),rng.uniform(.057,.22),'rubber',.055)
    for t in range(61,300,23):stripe(t,0,13,.64)
# Full-length parallel taxiway with two end turnoffs and a midfield link
rect('asphalt',-20,-551,578,16,.029)
for x in [-301,-30,261]:
    rect('asphalt',x,-565,16,30,.033)
    for side in [-1,1]:
        if (x==-301 and side==-1) or (x==261 and side==1):continue
        for z,sg in [(-551,-1),(-579,1)]:
            line('asphalt',(x+side*7,z+sg*7),(x+side*14,z+sg*7),4,.035)
        curve('taxi',x+side*10,-561,10,pi/2,pi if side==1 else 0,.27,.071)
        curve('taxi',x+side*14,-586,14,pi*1.5,pi if side==1 else 2*pi,.27,.072)
    rect('taxi',x,-566.5,.26,12,.07)
    for j in range(4):
        if j<2:rect('taxi',x,-565+j*.61,15,.24,.08)
        else:
            for k in range(-5,6):rect('taxi',x+k*1.39,-565+j*.61,.89,.24,.08)
    box('iron',x+11,-564,.59,4,.42,1.15)
    box('red',x+11,-563.77,.65,3.82,.06,.83)
    sign('09-27',x+11,-563.715,.65,3.6)
rect('taxi',-20,-551,542,.25,.069)
for s in [-1,1]:
    for a,b in [(-292,-40),(-20,252)]:
        for dz in [7,7.46]:rect('taxi',(a+b)/2,-551+s*dz,b-a,.105,.059)
rect('asphalt',-30,-534,18,31,.034)
for s in [-1,1]:curve('taxi',-30+s*12,-539,12,-pi/2,-pi if s==1 else 0,.28,.068)
rect('taxi',-30,-530,.31,18,.067)
rect('concrete2',-30,-501,240,42,.039)
rect('concrete2',202,-517,156,52,.041)
for x in range(-150,91,6):rect('seam',x,-501,.048,42,.052)
for z in range(-522,-479,6):rect('seam',-30,z,240,.048,.053)
rect('taxi',-30,-516,218,.29,.068)
rect('red',-30,-484,236,.28,.068)
for i,x in enumerate(range(-130,90,40)):
    rect('taxi',x,-503,.29,26,.071)
    for k in range(3): rect('taxi',x,-491-2*k,4+k,.18,.072)
    for dx in [-1,1]:
        rect('white',x+dx*15,-499,.16,22,.069)
        line('white',(x+dx*15,-488),(x+dx*10,-484),.19)
    box('navy',x,-481,1,2,.26,2)
    sign(str(i+1),x,-481.15,1,1.7,-1,1.9)
batch()
# Separate emissive batches, shared by every light of the same type.
for name,colour in [('NG_Edge','fff1ca'),('NG_Taxi','2381ff'),('NG_End','ff3030'),('NG_Threshold','20ff90'),('NG_Canopy','ffd899')]:
    material(name,colour,0,.28,2.6)
    zone=name
    if name=='NG_Canopy':
        for x in range(-74,16,4):box(name,x,-449,4.35,2.85,.14,.09)
    elif name in ['NG_End','NG_Threshold']:
        for x in [-320,280]:
            for j in range(-9,10):
                s=1 if x>0 else -1
                pole(name,x+s*(.34 if name=='NG_Threshold' else -.34),-600+j*2.1,.06,.14,.125,n=6)
    else:
        for x in range(-300,270,15):
            for side in [-1,1]:
                if side==1 and min(abs(x-u) for u in [-301,-30,261])<10:continue
                pole(name,x,(-600+side*21.4) if name=='NG_Edge' else (-551+side*8.22),.048,.22,.126,n=6)
    v,f=groups.pop((name,name))
    g=bpy.data.meshes.new(name)
    g.from_pydata(v,[],f)
    g.materials.append(mats[name])
    scene.collection.objects.link(bpy.data.objects.new(name,g))
zone='Terminal One'
rect('beige',-30,-464,93,26,.052)
rect('pale',-30,-464,7,26,.067)
for x in range(-74,16,4):
    rect('stone',x,-464,.054,26,.071)
for x in [-76,16]:box('glass2',x,-464,5.54,.32,26,11,True)
for s in [-1,1]:
    z=-464+13*s
    for a in [-1,1]:
        solids.append([-30+a*25,z,42,.28,10])
    for j in range(46):
        x=-75+j*2
        opening=abs(x+30)<4
        for k in range(3):
            if k==0 and opening:continue
            box(['glass2','denim','glass3'][(j//3+k)%3],x,z,1.87+3.54*k,1.94,.16,3.47)
        if not opening or k==2:
            bottom=3.62 if -34<x-1<-26 else .05
            box('alu',x-1,z,5.47+bottom/2,.097,.29,10.94-bottom)
    for h in [3.64,7.12,10.65]:box('alu',-30,z,h,92,.31,.13)
    box('navy',-30,z+s*.27,4.24,12,.57,1.14)
    sign('DEPARTURES' if s>0 else 'ARRIVALS',-30,z+s*.58,4.24,11,s,1.38)
    for x in range(-74,17,8):
        for dx in [-1,1]:tube('white',(x,z-s*1,.08),(x+dx*2.95,z-s*1,10.88),.23,.159,8)
# Long-span tapered roof with projecting timber soffits and raised clerestories
for j in range(24):
    x=-76+j*4
    h=11.36+1.74*cos((x+30)*pi/51)**2
    box('alu',x,-464,h,4.05,33,.54)
    box('white',x,-447.43,h,4.06,.34,.75)
    box('glass',x,-464,10.79+(h-10.79)/2,4.01,26,h-10.79)
    for k in range(6):box('oak',x-1.66+k*.65,-449.22,h-.35,.32,3.72,.32)
    box('white',x,-464,h+.31,.13,33,.21)
box('navy',-30,-450.65,8.37,72,.64,3.54)
sign('N O R T H G A T E    /    T E R M I N A L   1',-30,-450.29,8.4,69,1,4.28)
for x in [-56,-4]:
    box('navy',x,-477.32,7.1,35,.41,2.5)
    sign('NORTHGATE',x,-477.56,7.1,33,-1,3.45)
for x in [-55,-5]:
    box('white',x,-449,4.73,40,5,.37)
    for k in range(10):box('oak',x-18+k*4,-449,4.51,.14,5,.18)
    for j in [-16,-8,0,8,16]:
        pole('steel',x+j,-447.32,.07,4.58,.128)
        solids.append([x+j,-447.32,.29,.29,4.6])
# Ticket counters, information boards, belt barriers and seating around an open central passage.
for x in [-68,-60,-52,-44,-16,-8,0,8]:
    box('turquoise',x,-461,.67,5.9,1.62,1.29,True)
    box('white',x,-461,1.37,6.07,1.85,.11)
    for u in [-1.41,1.41]:
        box('iron',x+u,-461,1.69,.78,.23,.52)
        pole('steel',x+u,-461,1.39,.28,.05)
        box('ink',x+u,-461,2.94,2.41,.18,1.09)
        sign('CHECK IN',x+u,-460.88,2.94,2.1,1,.65)
        pole('steel',x+u,-461,3.4,7.55,.042)
    for z in [-470,-473]:
        box('steel',x,z,.39,5.15,.52,.66,True)
        for j in range(5):
            box('navy',x-2+j,z,.72,.91,.78,.12)
            box('navy',x-2+j,z-.36,1.04,.91,.13,.71)
for x in [-38,-22]:
    box('navy',x,-465,2.32,4.15,.53,4.5,True)
    sign('FLIGHTS',x,-464.71,4.06,3.84,1,.93)
    for j in range(11):
        for k in range(3):box('amber' if k==2 else 'alu',x-1.22+k*1.18,-464.71,3.5-j*.254,.85,.046,.061)
batch()
zone='Operations'
# Control tower with flared glazed cab
x,z=60,-470
box('concrete',x,z,2.71,16,13,5.4,True)
pole('white',x,z,5,23,3.81,2.98,16)
pole('steel',x,z,25,3.6,3.33,6.56,16)
pole('alu',x,z,28.6,.42,7.28,n=16)
pole('denim',x,z,29,4.25,5.97,7.31,16)
for j in range(16):
    t=j*pi/8
    tube('alu',(x+5.97*cos(t),z+5.97*sin(t),29),(x+7.31*cos(t),z+7.31*sin(t),33.25),.11,n=6)
    pole('steel',x+7.1*cos(t),z+7.1*sin(t),29,1.14,.047,n=5)
    tube('steel',(x+7.1*cos(t),z+7.1*sin(t),30.14),(x+7.1*cos(t+pi/8),z+7.1*sin(t+pi/8),30.14),.056)
pole('white',x,z,33.21,.74,7.86,n=16)
pole('steel',x,z,33.92,1.66,4.36,n=16)
for j in [-3,0,3]:pole('iron',x+j,z,35.4,7-abs(j),.115,.04)
pole('red',x,z,42.4,.29,.17)
for x in [165,240]:
    box('steel',x,-515,6.5,62,42,13,True)
    for j in range(32):
        def top(k):return 13+6*sin(pi*k/32)
        a,b=x-31+j*62/32,x-31+(j+1)*62/32
        mesh('alu',[(a,-537,top(j)),(b,-537,top(j+1)),(b,-493,top(j+1)),(a,-493,top(j))],[(0,1,2,3)])
        tube('grey',(a,-537,top(j)),(a,-493,top(j)),.1,n=5)
        for end in [-536,-494]:
            mesh('concrete2',[(a,end,12.9),(b,end,12.9),(b,end,top(j+1)),(a,end,top(j))],[(0,1,2,3) if end==-536 else (3,2,1,0)])
    for j in range(12):
        a=x-26.4+j*4.8
        box('alu',a,-536.18,6,4.71,.3,11.83)
        box('glass',a,-536.4,9.45,4.54,.21,1.91)
        box('turquoise',a,-536.41,2,4.71,.19,1.42)
    for j in range(7):
        box('denim',x-24+j*8,-493.96,7.8,6.8,.22,2.21)
    sign('NORTHGATE   /   H1' if x==165 else 'NORTHGATE   /   H2',x,-493.61,11.2,45,1,2.85)
# Open-sided parking deck, four tiers and paired stair cores
solids.append([-240,-455,42,42,14])
for j in range(5):
    y=.13+j*3.37
    box('concrete',-240,-455,y,42,42,.4)
    if j:
        for signum in [-1,1]:
            box('white',-240,-455+signum*20.87,y+.46,42,.31,.83)
            box('white',-240+signum*20.87,-455,y+.46,.31,42,.83)
for x in range(-260,-219,8):
    for z in range(-475,-434,8):box('concrete',x,z,6.89,.71,.71,13.7)
for x in [-257,-223]:
    box('turquoise',x,-437,7.79,6,6,15.58)
    sign('P',x,-433.94,12.35,4,1,5)
    sign('P',x,-440.08,12.35,4,-1,5)
rect('asphalt',-240,-495,144,38,.038)
for z in [-509,-500,-494,-484]:
    for x in range(-308,-171,3):
        if abs(x+240)>6:rect('white',x,z,.085,5.38,.06)
rect('asphalt',-286,-456,9,44,.035)
rect('asphalt',-180,-458,9,40,.035)
rect('asphalt',-285,-438,27,8,.034)
rect('asphalt',-159,-438,51,8,.034)
rect('asphalt',-208,-459,8,42,.035)
rect('asphalt',-197,-439,30,8,.033)
rect('asphalt',-215,-455,11,8,.034)
batch()
zone='Airport Parkway'
# Divided approach, curbside loop and accessible crossings
rect('asphalt',-30,-386.5,14,87,.035)
for side in [-1,1]:
    rect('white',-30+6.65*side,-386, .17,86,.065)
    rect('concrete2',-30+7.98*side,-386,1.88,86,.054)
    for j in range(10):rect('white',-30+3.91*side,-350-j*8,.14,3.75,.062)
    rect('taxi',-30+side*.85,-389,.14,72,.064)
box('concrete2',-30,-389,.155,1.31,69,.31,True)
box('pine',-30,-389,.37,1.06,68,.22)
for z in [-442,-433.8]:rect('asphalt',-46,z,176,8.21,.041)
for x,s in [(-134,1),(42,-1)]:

    pole('asphalt',x,-437.9,.005,.032,8.06,n=40)
rect('beige',-30,-448.33,115,4.72,.073)
for z in [-442,-433.8]:
    for x in range(-128,40,7):
        if abs(x+30)>9:rect('white',x,z,3,.114,.068)
for x in [-69,-30,9]:
    for j in range(17):rect('white',x,-445.45+j*.93,3.1,.46,.074)
for x in [-76,-72,-57,-50,-43,-36,-24,-17,-10,0,12,16]:
    pole('steel',x,-446.31,.052,.97,.129)
    pole('amber',x,-446.31,.84,.1,.136)
    solids.append([x,-446.31,.24,.24,1])
for x in [-54,-6]:
    box('teal',x,-446.62,3.16,12,.22,1.21)
    sign('DEPARTURES' if x==-54 else 'ARRIVALS',x,-446.49,3.17,11,1,1.31)
    for dx in [-5,5]:pole('steel',x+dx,-446.67,0,3.12,.074)
for x in [-38,-22]:
    pole('steel',x,-391,0,7.61,.151)
    solids.append([x,-391,.33,.33,7.6])
box('steel',-30,-391,7.4,16.46,.48,.45)
box('teal',-30,-390.69,6.35,15.85,.24,2.13)
sign('NORTHGATE AIRPORT',-30,-390.54,6.75,15,1,1.41)
sign('PARKING   /   TERMINAL 1',-30,-390.54,5.89,15,1,.82)
# Wayfinding pylons and light standards
for x in [-126,29]:
    box('navy',x,-449.5,3.8,5,.96,7.6,True)
    box('turquoise',x,-448.95,6.7,4.85,.2,1.55)
    sign('NGT',x,-448.81,6.68,4.28,1,2.41)
    sign('01',x,-448.96,3.4,4,1,3)
for x in [-143,-98,-76,-23,16,77,144,220,274]:
    z=-488 if x>100 else -480
    pole('steel',x,z,0,17,.18,.083)
    box('steel',x,z,17.05,4,.36,.32)
    for dx in [-1.6,-.51,.51,1.6]:box('light',x+dx,z-.28,16.87,.8,.49,.51)
    solids.append([x,z,.34,.34,17])
batch()
zone='Palm'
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
zone='Garden'
for j in range(5):
    crown(-2+j,0,.61,.79)
    for k in range(7):
        a=k*2.4
        tube('straw',(j-2,0,.25),(j-2+.53*cos(a),.59*sin(a),1.33),.055,.005,4)
finish(zone)
for x in [-97,-110,29,43]:
    for z in [-454,-465,-476]:
        put('Palm',x,z,1,rng.uniform(.84,1.28))
        put('Garden',x,z)
        solids.append([x,z,5.14,1.25,1])
for z in [-353,-370,-407,-422]:
    put('Palm',-30,z,1,.84,.22)
for x in [-303,-296,-271,-198,-190,-164,-155,-145,-113,-96,-55,7,22,55,77,98,127,167,211,257]:
    put('Palm',x,-427,1,rng.uniform(.81,1.22))
    put('Garden',x,-427)
zone='Boundary'
for x in range(-340,321,10):
    pole('steel',x,-638,0,2.45,.059,n=5)
    if x<320:
        for y in [.41,1.2,2.32]:box('steel',x+5,-638,y,10,.039,.039)
for x,z in [(-329,-562),(299,-557)]:
    pole('white',x,z,0,6,.081)
    for j in range(6):
        tube('orange' if j%2==0 else 'white',(x+j*.61,z,5.82-.13*j),(x+(j+1)*.61,z,5.82-.13*(j+1)),.56-.059*j,.5-.059*j,10)
batch()
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/northgate.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'airportSolids.json').write_text(json.dumps(solids))
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Northgate.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)



