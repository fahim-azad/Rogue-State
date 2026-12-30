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
zone='Cove Bridge'
for x,u,y,h in [(343,454,0,0),(454,486,0,1.6),(486,656,1.6,1.6)]:
    ramp('road',x,336,u,336,14,y+.084,h+.084)
    for f in [-1,1]:
        ramp('lemon',x,336+f*.14,u,336+f*.14,.105,y+.11,h+.11)
        ramp('salt',x,336+f*6.41,u,336+f*6.41,.14,y+.118,h+.118)
        ramp('stone',x,336+f*8,u,336+f*8,1.94,y+.204,h+.204)
box('slate',399,336,-.56,112,17.8,1.14)
for x in [362,388,414,440]:
    for f in [-1,1]:pole('stone',x,336+f*5,-6,5.2,1.47)
    box('stone',x,336,-1.25,3,17,.92)
for f in [-1,1]:
    for x in range(346,455,3):
        box('ivory',x,336+f*8.7,.79,.21,.23,1.21)
    for y in [.59,.98,1.37]:box('teal',400,336+f*8.7,y,111,.12,.118)
    for x in range(352,456,18):
        pole('indigo',x,336+f*8.56,.19,5.41,.105)
        pole('lit',x,336+f*8.56,5.6,.96,.28,.39,8)
        pole('teal',x,336+f*8.56,6.56,.28,.52,.06,8)
ramp('road',450,252,486,252,13,.071,1.671)
ramp('road',486,252,655,252,13,1.671,1.671)
for x in [490,569,649]:
    slab('road',x,276 if x!=569 else 294,11,121 if x!=569 else 84,1.66)
    for j in range(229 if x!=569 else 262,328,7):
        if abs(j-252)>9:slab('salt',x,j,.115,3,1.71)
    for s in [-1,1]:slab('stone',x+s*6.61,294,2.1,70,1.78)
    for z in [261,327]:
        for j in range(10):slab('salt',x+j-4.5,z,.57,2.9,1.73)
for z in [252,336]:
    for x in range(501,645,7):
        if abs(x-569)>8:slab('gold',x,z,3,.12,1.72)
    for x in [529,609]:
        for s in [-1,1]:slab('stone',x,z+s*7.78,65,1.93,1.795)
done()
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
for x in range(-224,331,14):
    if abs(x-60)>12:
        put(zone,x,361.2,1,rng.uniform(.75,1.37),1.28)
        solids.append([x,361.2,.52,.52,8])
for x in [483,562,642]:
    for z in [267,284,301,318]:put(zone,x,z,1,1.04,1.6)
for i,m in enumerate(['ivory','aqua','cream','foam','beige','salt']):
    zone='Cove bungalow '+str(i)
    h=3.5 if i in [0,3] else 6.64
    box(m,0,0,h/2,12,10,h)
    box('stone',0,0,.26,12.3,10.26,.52)
    for s in [-1,1]:
        if i%2:
            ramp('tile' if i==1 else 'slate',0,0,0,s*5.83,13.4,h+2.56,h+.1)
            mesh(m,[(6*s,-5,h),(6*s,5,h),(6*s,0,h+2.56)],[(0,1,2) if s==1 else (2,1,0)])
        else:
            box('ivory',0,5*s,h+.28,12.82,.26,.68)
            box('ivory',6.28*s,0,h+.28,.26,10,.68)
        for y in ([2] if h<4 else [2,5]):
            for f in [-1,1]:
                box('salt',s*3.64,f*5.04,y,3.25,.21,2.02)
                box('glass',s*3.64,f*5.18,y,3,.081,1.81)
                for d in [-.73,0,.73]:box('ivory',s*3.64+d,f*5.24,y,.06,.06,1.85)
                box('skyglass',6.03*f,s*2.5,y,.11,2.5,1.68)
        pole('ivory',s*2.54,7.26,.21,2.98,.14)
        box('leaf',s*4.27,7,.63,2.76,.92,1.16)
        for j in range(6):pole('coral' if i%2 else 'gold',s*4.27+j*.4-1,7,1.19,.22,.14,n=6)
    box('teal' if i%2 else 'coral',0,5.13,1.57,1.72,.24,2.84)
    box('glass',0,5.29,2,.97,.1,1.09)
    box('ivory',0,6.27,3.25,6.43,3,.23)
    if h>4:
        box('glass',0,5.12,4.83,2.29,.14,2.79)
        box('wood',0,7.65,4.41,6.42,.12,.13)
        for j in range(15):box('salt',j*.44-3.08,7.65,3.85,.081,.1,1.06)
    box('stone',0,6.13,.19,6,2.67,.38)
    slab('sand',0,9.08,2.31,3.76,.09)
    box('wood',-7.86,0,.67,.12,18,1.32)
    box('wood',0,-8.94,.68,15.8,.11,1.34)
    pole('iron',2,9.09,0,1.22,.063)
    box('teal',2,9.09,1.22,.54,.8,.39)
    finish(zone)
zone='Dune gardens'
for x0 in [505,585]:
    for j in range(4):
        x=x0+16*j
        for f in [-1,1]:
            z=294-23*f
            put('Cove bungalow '+str(rng.randrange(6)),x,z,-f,y=1.6)
            solids.append([x,z,12,10,7])
            solids.append([x,z+f*8.94,15.8,.11,1.34])
            pole('wood',x+5,z+f*6,0,3.75,.22)
            crown(x+5,z+f*6,4.42,2.61)
            slab('sage',x,z,15.94,20,.036)
for x in [529,609]:
    slab('sage',x,294,63,26,.037)
    slab('sand',x,294,63,2,.08)
    for j in range(6):
        for f in [-1,1]:
            a=x-25+j*10
            pole('wood',a,294+f*6,0,4,.24)
            crown(a,294+f*6,4.68,3.02)
for x in [500,527,554,584,611,638]:
    for z in [245,328]:
        pole('iron',x,z,0,5.95,.088)
        box('lit',x,z,6,.69,.69,.46)
done(1.6)
zone='The Strand'
slab('stone',50,356,560,14,1.244)
slab('surf',50,351,560,3.66,1.279)
for z in [349.31,352.69]:slab('salt',50,z,560,.11,1.301)
for x in range(-228,330,6):slab('ivory',x,351,2,.094,1.302)
for j in range(30):
    slab('deck' if j%4 else 'cedar',50,353.16+j*.321,560,.313,1.28)
for x in range(-229,330,5):slab('umber',x,357.78,.028,9.6,1.289)
for x in [-211,-160,-84,0,60,168,252,321]:
    ramp('stone',x,343,x,349,8,.05,1.28)
    for j in range(11):slab('salt',x+j*.66-3.3,351,.36,3.79,1.32)
for x in range(-220,329,21):
    if abs(x-60)<14:continue
    pole('indigo',x,353.21,1.28,4.1,.089)
    pole('lit',x,353.21,5.38,.67,.15,.31)
    pole('teal',x,353.21,6.05,.25,.42,.04)
    for z in [360,360.22,360.44]:box('wood',x,z,1.91,3,.19,.12)
    for h in [2.14,2.38]:box('cedar',x,359.89,h,3,.11,.19)
    for d in [-1,1]:box('indigo',x+d,360.21,1.61,.18,.68,.64)
    solids.append([x,360.2,3,.8,1.25])
    pole('teal',x+2.3,360,1.27,1.04,.36)
    pole('iron',x+2.3,360,2.3,.091,.38)
for x,z,w,d,h,word,m in [(-160,374,50,18,10,'PALM BEACH MEDICAL','teal'),(268,375,26,15,5,'COAST PLAZA','indigo'),(-55,371,15,9,4,'SURF SHOP','coral'),(-35,371,16,9,4.7,'SEA SALT','surf'),(27,371,14,9,4,'CAFE','gold'),(89,371,14,9,4.5,'SUNDAYS','coral')]:
    box('ivory',x,z,1.15+h/2,w,d,h,True)
    box(m,x,z,h+1.19,w+.66,d+.67,.34)
    for f in [-1,1]:
        a=z+f*(d/2+.11)
        box('glass',x,a,2.81,w-.8,.19,2.87)
        for j in range(int(w/2)):box('salt',x-w/2+1+j*2,a+f*.16,2.84,.1,.13,3)
        box(m,x,a+f*.42,4.74,w,1.2,1.15)
        sign(word,x,a+f*1.06,4.8,f,w-1,1.18)
        if h>8:
            for y in [6.8,9.2]:
                for j in range(16):box('skyglass',x-22.5+j*3,a,y,2.44,.18,1.73)
        else:
            for j in range(int(w)):box('salt' if j%2 else m,x-w/2+j+.5,a+f*1.13,4.09,1,2.3,.17)
for x in [239,296]:
    for j in range(6):box('wood',x-4+j*1.6,377,2.92,.26,5,3.54)
    box('teal',x,377,4.88,11,7,.41)
slab('road',155,379,108,29,1.21)
for x in range(105,207,3):
    for z in [368,390]:slab('ivory',x,z,.097,5.36,1.25)
for x in [117,192]:
    slab('stone',x,378,3.7,12,1.29)
    for z in [374,382]:put('Canary palm',x,z,1,.83,1.31)
done()
zone='Coral Pier'
ramp('deck',60,363,60,392,13,1.28,2.6)
for f in [-1,1]:
    for j in range(10):
        z=363+j*3
        pole('ivory',60+f*6.34,z,1.16+(z-363)*1.32/29,1.28,.09)
    tube('teal',(60+f*6.34,363,2.32),(60+f*6.34,392,3.64),.072)
    box('teal',60+f*8.1,392,3.63,3.7,.12,.13)
    box('teal',60+f*8.1,392,3.05,3.7,.12,.09)
    for z in [368,376,384,391]:
        pole('wood',60+f*5.91,z,.41,.78+(z-363)*1.32/29,.21)
box('stone',60,446,2.23,20,108,.66)
for j in range(270):
    slab(['cedar','deck','deck','deck','oak'][j%5],60,392.2+j*.4,19.97,.392,2.6)
for z in range(394,500,7):
    for x in [52,60,68]:
        pole('stone',x,z,-7,9,.53)
        pole('grout',x,z,-1.8,1.75,.57)
    box('concrete',60,z,1.69,20,1.62,.65)
for s in [-1,1]:
    x=60+s*9.83
    box('teal',x,446,3.81,.18,108,.17)
    for h in [2.91,3.25,3.54]:box('nickel',x,446,h,.077,108,.074)
    for z in range(392,501,3):box('ivory',x,z,3.18,.19,.19,1.34)
    solids.append([x,446,.25,108,1.3])
    for z in range(400,493,12):
        pole('teal',x-s*.66,z,2.6,4,.103)
        pole('lit',x-s*.66,z,6.6,.82,.23,.33)
        pole('indigo',x-s*.66,z,7.42,.29,.52,.034)
        if z<480:
            for j in range(3):box('wood',x-s*(1.31+j*.23),z+4,3.21,.21,3,.14)
            for j in [-1,1]:box('iron',x-s*1.54,z+4+j,2.89,.69,.16,.6)
            box('wood',x-s*1.15,z+4,3.56,.19,3,.59)
            solids.append([x-s*1.54,z+4,.85,3,1.3])
    pole('teal',60+s*5.88,393,2.57,6.2,.2)
    for j in range(4):pole('ivory',60+s*5.88,393,3.04+j*1.38,.55,.213)
for x in range(51,70,2):pole('ivory',x,499.81,2.6,1.22,.092)
for h in [3,3.36,3.8]:box('teal',60,499.8,h,20,.15,.13)
solids.append([60,499.8,20,.2,1.23])
box('teal',60,393,8,13,.52,1.87)
for f in [-1,1]:sign('PALM BEACH PIER',60,393+f*.29,8.03,f,12.44,1.76)
for j in range(8):
    a=(j+.5)*pi/4
    x,z=60+5.25*cos(a),486+5.25*sin(a)
    pole('ivory',x,z,2.56,4.48,.23,n=8)
    pole('teal',x,z,2.59,1,.34,n=8)
    solids.append([x,z,.48,.48,4.5])
pole('ivory',60,486,6.94,.41,6.58,n=8)
for j in range(12):pole('tile' if j%2 else 'clay',60,486,7.35+j*.23,.29,6.74-j*.45,6.32-j*.45,8)
pole('skyglass',60,486,10,1.47,1.41,n=8)
pole('tile',60,486,11.46,1.42,2,.05,8)
pole('brass',60,486,12.79,1.66,.062)
for f in [-1,1]:
    for j in range(8):
        x=60+f*5.5
        tube('iron',(x,397+j*10,7.44),(x,402+j*10,6.81),.026)
        tube('iron',(x,402+j*10,6.81),(x,407+j*10,7.44),.026)
        for i in range(5):pole('lit',x,398+j*10+i*2,6.68+.125*abs(2*i-4),.18,.098)
    for z in range(397,478,10):pole('teal',60+f*5.5,z,2.59,4.88,.07)
done()
zone='Sand and rescue stands'
for x,z,num in [(-262,390,1),(12,394,2),(326,388,3)]:
    for s in [-1,1]:
        for f in [-1,1]:pole('wood',x+1.54*s,z+1.27*f,.12,3,.137)
    box('ivory',x,z,3.21,5.35,4.73,.26)
    box('aqua',x,z,3.97,3.81,3.32,1.31)
    box('skyglass',x,z,5.17,3.78,3.29,1.21)
    box('coral',x,z,5.91,4.76,4,.33)
    sign('RESCUE 0'+str(num),x,z+1.68,4.01,1,3.55)
    ramp('wood',x+2.58,z,x+8.5,z,1.49,3.28,1.24)
    for j in range(6):box('cedar',x+3+j,z,3.21-j*.34,.15,1.52,.13)
for i in range(4):
    for j in range(15):
        x=-227+36*j+rng.uniform(-4,4)
        z=395.7+rng.uniform(-.5,1.1)
        if abs(x-60)<15 or abs(x-12)<14:continue
        for k in range(8):
            a=k*2.4
            tube('sage' if k%2 else 'straw',(x,z,.77),(x+.56*cos(a),z+.56*sin(a),1.59+.043*k),.097,.01,4)
done()
for n,m in enumerate(['coral','surf','gold','indigo']):
    zone='Cabana '+str(n)
    pole('wood',0,0,-.32,2.97,.048)
    for j in range(12):
        a=j*pi/6;b=a+pi/6
        mesh(m if j%2 else 'salt',[(0,0,2.89),(1.86*cos(a),1.86*sin(a),2.26),(1.86*cos(b),1.86*sin(b),2.26)],[(0,1,2)])
    for f in [-1,1]:
        box('ivory',f*.69,.87,.23,.91,1.87,.13)
        box(m,f*.69,.87,.31,.81,1.8,.063)
        ramp(m,f*.69,-.05,f*.69,-.64,.81,.35,.83)
    finish(zone)
for x0 in [-224,-100,-87,-74,-61,-48,-35,-22,-9,28,41,80,221,234,248,261,274,287,300,313]:
    for z in [384,393]:
        if rng.random()<.15:continue
        put('Cabana '+str(rng.randrange(4)),x0+rng.uniform(-1,1),z,1,1,1.17)
zone='Sea oats'
for j in range(17):
    a=j*2.4
    tube('sage' if j%3 else 'straw',(0,0,-.1),(.42*cos(a),.42*sin(a),.35+j*.036),.061,.009,4)
finish(zone)
zone='Shore gardens'
for x in range(-220,320,14):
    if min(abs(x-t) for t in [-211,-160,-84,0,60,168,252,321])<10:continue
    box('stone',x,346.55,.84,9.64,2.44,.97)
    slab('soil',x,346.55,9.42,2.23,1.38)
    for j in range(12):
        put('Sea oats',x-4.2+j*.76,346.55+rng.uniform(-.67,.67),1,rng.uniform(.72,1.29),1.38)
    for j in range(3):pole('agave',x+j*3-3,346.4,1.37,.61,.67,.49,8)
for x in [-243,-211,-114,-80,-28,9,302]:
    for j in range(22):
        put('Sea oats',x+rng.uniform(-3,3),365+rng.uniform(-1.2,1.2),1,rng.uniform(.61,1.25),1.15)
for x in [-243,-115]:
    z=381
    for s in [-1,1]:
        slab('ivory',x+s*4,z,.09,16,1.19)
        slab('ivory',x,z+s*8,8,.09,1.19)
        pole('surf',x+s*4.55,z,1.14,2.78,.086)
        pole('gold',x+s*4.55,z,1.14,1.7,.16)
    for j in range(10):box('indigo',x,z,2.56+j*.11,9,.026,.019)
    for j in range(56):box('indigo',x-4.4+j*.16,z,3.06,.017,.017,1.03)
    box('ivory',x,z,3.62,9.14,.065,.115)
    solids.append([x,z,9,.18,2.5])
for x in [-195,-68,0,41,77,214,308]:
    pole('teal',x,365,1.15,2.56,.089)
    box('indigo',x,365,3.26,2.26,.14,1.25)
    for f in [-1,1]:
        sign('BEACH',x,365+f*.09,3.48,f,1.87)
        sign('ACCESS',x,365+f*.09,3.03,f,1.82)
done()
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/palm_beach.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'palmSolids.json').write_text(json.dumps(solids))
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmBeach.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Imported',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)

