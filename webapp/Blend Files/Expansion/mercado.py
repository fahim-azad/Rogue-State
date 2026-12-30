from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
plan=json.loads((data/'mercado.json').read_text())
old=json.loads((folder/'city-context.json').read_text())
def glass(x,z,y,w,h):
    box('iron',x,z,y,w+.18,.19,h+.18)
    box('skyglass',x,z+.11,y,w,.07,h)
    box('salt',x,z+.18,y,.075,.1,h)
    box('salt',x,z+.18,y+h*.16,w,.1,.07)
    box('pale',x,z+.12,y-h/2-.1,w+.33,.43,.14)
def gable(w,d,h,r,m,c):
    pts=[(a,b,h+t) for b in [-d/2,d/2] for a,t in [(-w/2,0),(w/2,0),(0,r)]]
    mesh(c,pts,[(0,1,2),(5,4,3)])
    for side in [-1,1]:
        for i in range(2):
            a=side*(w/2+.48)
            b=d/2+.48
            y=h-.15*i
            v=[(0,-b,y+r),(a,-b,y-.18),(a,b,y-.18),(0,b,y+r)]
            mesh(m,v,[(0,1,2,3) if side==1 else (3,2,1,0)])
        for sign in [-1,1]: tube('pale',(0,sign*b,h+r),(a,sign*b,h-.18),.12,n=5)
        tube('slate',(a,-b,h-.18),(a,b,h-.18),.135,n=6)
        for k in range(1,9):
            box(m,a*k/9,0,h+r-(r+.18)*k/9,.085,d+.92,.09)
    tube(m,(0,-b,h+r),(0,b,h+r),.17,n=8)
for i,(wall,roof,door) in enumerate([('cream','tile2','teal'),('mint','slate','rust'),('clay','tile','ink'),('sand','iron','rose'),('blue','slate','lemon'),('pale','tile2','cobalt')]):
    zone='Bungalow '+str(i)
    h=6.54 if i in (2,4) else 3.73
    box(wall,0,0,h/2,11,11,h)
    box('stone',0,0,.23,11.25,11.25,.46)
    gable(11,11,h,2.24,roof,wall)
    box('iron',0,5.58,h+.76,1.34,.19,.61)
    for j in range(4): box('pale',0,5.73,h+.54+j*.14,1.45,.14,.05)
    for side in [-1,1]:
        glass(side*3.34,5.55,1.94,2.31,1.6)
        if h>5: glass(side*2.84,5.55,4.98,2.3,1.57)
        for y in ([1.9,4.95] if h>5 else [1.9]):
            for j in [-3,0,3]:
                box('glass',side*5.52,j,y,.13,1.53,1.51)
                box('salt',side*5.61,j,y,.15,.08,1.51)
                box('skyglass',j,-5.51,y,1.59,.11,1.51)
        pole('slate',side*5.43,5.58,.2,h-.35,.075)
        box('pale',side*1.86,7.07,1.66,.24,.24,2.98)
        box(wall,side*1.86,7.07,.63,.52,.52,1.17)
    box('pale',0,6.37,.17,4.5,2.17,.34)
    box('stone',0,7.67,.08,3.14,.51,.16)
    box('pale',0,6.42,3.17,4.91,2.34,.22)
    box(roof,0,6.42,3.35,5.06,2.45,.19)
    box('pale',0,5.56,1.56,1.63,.23,2.67)
    box(door,0,5.71,1.55,1.4,.16,2.48)
    box('glass',0,5.81,2.07,.9,.07,.76)
    box('brass',.52,5.88,1.4,.1,.14,.12)
    for j in [-1,1]:
        box('iron',1.14*j,5.67,2.37,.26,.29,.47)
        box('straw',1.14*j,5.84,2.37,.17,.08,.32)
    box(wall,-3.7,-2.5,h+1.13,.91,1.13,3.07)
    box('slate',-3.7,-2.5,h+2.69,1.07,1.29,.21)
    box('concrete',5.98,-2,.54,.92,1.17,1.08)
    pole('iron',5.98,-2,1.07,.05,.39)
    box('slate',5.56,2,1.41,.29,.58,.79)
    pole('iron',5.65,2,0,1.09,.045)
    finish(zone)
zone='Curbside'
pole('wood',0,0,0,1.17,.075)
box('iron',0,0,1.21,.4,.54,.35)
box('teal',0,.28,1.2,.36,.04,.31)
box('rust',.21,0,1.42,.05,.09,.35)
box('rust',.21,.1,1.57,.05,.22,.12)
for j,c in enumerate(['fern','cobalt','basalt']):
    x=2.32+j*.69
    box(c,x,0,.49,.6,.65,.93)
    box('iron',x,0,1,.64,.7,.09)
    box('salt',x,.34,.66,.19,.02,.14)
    for side in [-1,1]: tube('iron',(x+side*.24,-.2,.12),(x+side*.33,-.2,.12),.113,n=7)
finish(zone)
for i,(style,c) in enumerate([('Citrus','fern'),('Silk floss','pink'),('Olive','sage'),('Sycamore','olive'),('Jacaranda','purple')]):
    zone=style
    h=[3.1,5.2,3.6,6.5,5.8][i]
    pole('wood',0,0,0,h*.75,.17,.105,n=7)
    for j in range(9):
        a=j*2.4
        r=h*(.21+.17*(j%3)/2)
        x,z=r*cos(a),r*sin(a)
        y=h+sin(j*2)*h*.13
        tube('wood',(0,0,h*.48),(x,z,y),.096,.036,5)
        crown(x,z,y,h*.251)
        for t in range(3):
            X=x+.51*cos(a+t*2)
            Z=z+.51*sin(a+t*2)
            pts=[(X+a*h*.143,Z+b*h*.131,y+.61+d*h*.138) for a,b,d in crown_pts]
            mesh(c,pts,crown_faces)
            if i==0: pole('orange',X*1.21,Z*1.21,y-.38,.17,.126,.075,6)
    finish(zone)
for t,name in enumerate(['Deer grass','Agave','Lavender','Fescue']):
    zone=name
    for j in range(23):
        a=j*2.4
        r=rng.uniform(.21,.66)
        h=rng.uniform(.37,.91)*(.6 if t==3 else 1)
        x,z=r*cos(a),r*sin(a)
        w=.088 if t==1 else .031
        v=[(x*.18,z*.18,0),(x*.6-w*sin(a),z*.6+w*cos(a),h*.68),(x,z,h),(x*.6+w*sin(a),z*.6-w*cos(a),h*.68)]
        mesh(['sage','agave','fern','lime'][t],v,[(0,1,2),(2,3,0)])
        if j%4==0 and t in [0,2]: pole('purple' if t else 'straw',x,z,h,.22,.042,.016,4)
    finish(zone)
zone='Street services'
pole('rust',0,0,0,.79,.161)
pole('rust',0,0,.78,.18,.19,.09)
tube('brass',(-.26,0,.57),(.26,0,.57),.098)
box('basalt',1.6,0,.52,.68,.66,1.04)
box('teal',1.6,0,.98,.77,.75,.22)
box('iron',1.6,.39,.97,.5,.03,.099)
finish(zone)
names=['PANADERÍA SOL','FRUTAS LUZ','CASA VERDE','CAFÉ NOPAL','BOTICA','LA ESTRELLA','LIBROS','TACOS RÍO','FLORERÍA','MERCADO SUR','TELAS','CANTINA']
for i,name in enumerate(names):
    zone='Shop '+str(i)
    wall=['pale','mint','clay','sand','blue','cream'][i%6]
    trim=['rust','teal','cobalt','lemon','rose','fern'][i%6]
    floors=[2,1,3,2,4,2,3,1,2,3,2,1][i]
    h=4.65+(floors-1)*3.2
    box(wall,0,0,h/2,17,19,h)
    box('stone',0,0,.31,17.12,19.12,.62)
    box('slate',0,0,h,16.85,18.83,.12)
    for sign in [-1,1]:
        box(wall,0,sign*9.4,h+.37,17,.22,.79)
        box(wall,sign*8.41,0,h+.37,.2,19,.79)
        box('salt',0,sign*9.42,h+.78,17.4,.48,.16)
        for k in [-5,0,5]: box('glass',sign*8.52,k,2.38,.12,2.35,2.27)
    box('concrete',3,-2,h+.69,2.6,2,1.38)
    pole('iron',3,-2,h+1.39,.1,.85)
    for j in range(4):
        a=(j-1.5)*4
        glass(a,9.57,1.91,3.52,2.73)
        for level in range(1,floors):
            y=2.85+level*3.2
            glass(a,9.57,y,2.34,1.89)
            box('glass',a,-9.52,y,2.4,.14,1.88)
            if i%2:
                box('salt',a,10.15,y-1.22,3.45,1.37,.19)
                for k in range(7): box('iron',a+(.53*k-1.59),10.76,y-.68,.044,.05,1.05)
                box('iron',a,10.76,y-.19,3.28,.08,.08)
    for side in [-1,1]:
        for k in [-5,0,5]:
            for level in range(1,floors):
                box('skyglass',side*8.54,k,2.85+level*3.2,.12,2.32,1.86)
                box('salt',side*8.6,k,1.88+level*3.2,.29,2.54,.16)
        pole('slate',side*8.23,-9.61,0,h,.09)
    box('iron',2,-9.62,1.32,2.14,.2,2.64)
    box('nickel',-3,-9.67,1.51,1.29,.36,1.25)
    for j in range(6): box('basalt',-3,-9.88,1.21+j*.12,1.04,.04,.055)
    for j in range(4):
        box('stone',-4+j*2,9.81,.25,1.4,.09,.15)
    box('teal',0,9.81,1.61,2.16,.18,3.22)
    for s in [-1,1]:
        box('glass',s*.51,9.92,1.67,.88,.07,2.79)
        box('brass',s*.18,10,1.32,.07,.11,.61)
    box(trim,0,9.81,4.03,16.66,.68,1.15)
    label(name,0,10.19,4.03,1,15)
    for j in range(26):
        a=(j-12.5)*.63
        c=trim if j%2==0 or i%3==0 else 'salt'
        box(c,a,10.56,3.38,.632,2.18,.12)
        box(c,a,11.59,3.19,.632,.14,.35)
    for j in range(2):
        box('wood',-5+j*1.5,10.62,.55,1.39,1.07,1.1)
        for k in range(4):
            box('oak',-5+j*1.5,11.17,.32+k*.22,1.32,.074,.142)
        if i%3==1:
            for k in range(8):
                pole(['orange','lemon','rust'][j+i%2-1],-5.45+j*1.5+k%4*.29,10.4+k//4*.4,1.1,.19,.149,.104,6)
        else:
            for k in range(6):
                a=-5.4+j*1.5+(k%3)*.41
                b=10.36+k//3*.52
                mesh('fern',[(a+u*.31,b+v*.33,1.31+w*.34) for u,v,w in crown_pts],crown_faces)
                pole(['rose','lemon','salt'][i%3],a,b,1.55,.18,.096,.15,6)
    box('ink',5.6,10.83,.72,.92,.13,1.4)
    for j in range(5):box('pale',5.6,10.92,.58+j*.13,.65-j*.044,.03,.028)
    for k in [-1,1]:box('wood',5.6+k*.48,10.83,.74,.08,.18,1.48)
    finish(zone)
trees=['Citrus','Silk floss','Olive','Sycamore','Jacaranda']
grasses=['Deer grass','Agave','Lavender','Fescue']
def housekit(x,z,f,n,extent):
    sideShift = 4.8 if x>0 and z<-252 else 0
    put('Curbside',x+2.51*f,z+f*extent,f)
    for j in range(4):
        put(grasses[(n+j)%4],x-f*(2.3+j+sideShift),z+f*(extent-.55+rng.uniform(-.4,.4)),f,rng.uniform(.65,1.12))
def town(x,z,f,n):
    put('Bungalow '+str(n%6),x,z,f)
    solids.append([x,z,11,11,6.54 if n%6 in (2,4) else 3.73])
    housekit(x,z,f,n,13)
    put(trees[n%5],x-6.24*f,z+10.28*f,f,rng.uniform(.77,1.05))
    solids.append([x-6.24*f,z+10.28*f,.37,.37,4])
    street(x,z,17.84,29,.029,'grass')
    street(x,z+11.35*f,1.78,7.47,.046,'stone')
    for side in [-1,1]: street(x+f*(7.26+side*.56),z+5.3*f,.74,19.55,.047,'concrete')
    for j in range(5):
        a=x-f*(1.61+j*1.21)
        box('salt',a,z+14.28*f,.42,.11,.11,.85)
    for y in [.28,.71]: box('pale',x-4*f,z+14.28*f,y,5,.094,.11)
    solids.append([x-4*f,z+14.28*f,5,.12,.82])
    for j in range(3): box('fern',x-7.25*f,z+f*(1.5+j*2.1),.58,1.36,2,1.15)
    solids.append([x-7.25*f,z+3.6*f,1.36,6.2,1.15])
    box('ink',x+1.83*f,z+5.66*f,2.16,1.01,.19,.49)
    start=len(groups.get((zone,'salt'),([],[]))[0])
    label(str(100+n),x+1.83*f,z+5.78*f,2.16,f,.79)
    pts=groups[zone,'salt'][0]
    for j in range(start,len(pts)):
        a,b,y=pts[j]
        pts[j]=(a,b,2.34+(y-2.34)*.8)
zone='Lots'
counts=dict(shops=0,houses=0,existing=0)
for ix,iz in plan['blocks']:
    cx,cz=-294+84*ix,-294+84*iz
    street(cx,cz,60,6,.023,'slate')
    for f in [-1,1]:
        shops=(ix==6 and iz in [2,3,4]) or (ix==7 and iz in [2,3] and f==(-1 if iz==3 else 1)) or (iz==5 and ix==5 and f==-1)
        for j in [-1,0,1]:
            x=cx+j*19
            if not shops:
                town(x,cz+f*15,f,counts['houses']+1)
                counts['houses']+=1
                continue
            z=cz+f*16
            i=(counts['shops']*5+ix)%12
            counts['shops']+=1
            put('Shop '+str(i),x,z,f)
            solids.append([x,z,17,19,4.65+([2,1,3,2,4,2,3,1,2,3,2,1][i]-1)*3.2])
            solids.append([x-f*4.25,z+10.62*f,2.88,1.07,1.16])
            a=x-f*5
            b=cz+f*30
            box('stone',a,b,.31,3.33,1.82,.61,True)
            box('soil',a,b,.63,3.09,1.56,.11)
            put(trees[(i+2)%5],a,b,1,.93,.62)
            for k in [-1,1]: put(grasses[i%4],a+k,b,1,.86,.62)
for n,b in enumerate(old):
    if b['style']!='house':continue
    x,z=b['x'],b['z']
    if -336<x<168 and -252<z<-168:
        for _ in range(8):rng.random()
        continue
    f=1 if z%84>42 else -1
    extent=min(14,b['d']/2+4)
    if x==-114 and z==-204: f=-1
    housekit(x,z,f,n,extent)
    counts['existing']+=1
    for k in range(3): street(x,z+f*(b['d']/2+.89+k*1.37),1.39,1.25,.042,'stone')
    spacing=10.8 if x>0 and z<-252 else 5.5
    for k in [-1,1]:
        box('wood',x+f*k*spacing,z+f*(extent+1),.41,2.45,.18,.78)
        solids.append([x+f*k*spacing,z+f*(extent+1),2.45,.18,.78])
    if n%2==0: put(trees[n%5],x-(9.2 if spacing>6 else 6.6)*f,z+f*(extent-.25),1,.71)
# Sidewalk services at every standard block. Skip facilities with dedicated entrances.
for ix in range(8):
    for iz in range(8):
        x,z=-294+84*ix,-294+84*iz
        serviceX=x+(6 if iz==0 and ix>=4 else 18)
        put('Street services',serviceX,z-33)
        solids.extend([[serviceX,z-33,.34,.34,1],[serviceX+1.6,z-33,.72,.72,1.1]])
        if [ix,iz] not in plan['blocks'] and (ix,iz) not in [(3,4),(4,4),(3,5)]:
            for j in range(5):
                put(grasses[(ix+iz+j)%4],x-33,z+2+j*.86,1,.76)
for k in range(36):
    a=2*pi*k/36
    x,z=-42+cos(a)*23,42+sin(a)*23
    if abs(x+42)>5 and abs(z-42)>5: put(grasses[k%4],x,z,1,1.24)
finish(zone)
put(zone,0,0)
# Unsignalized approaches elsewhere in town
zone='Crossing'
for i in range(-6,7): street(9.44,i,3.1,.47,-.135,'chalk')
street(12.5,-3.54,.29,6.52,-.133,'chalk')
for s in [-1,1]:
    street(27,s*6.77,29,.36,-.151,'concrete')
    for i in range(4): street(17+i*6,s*5.41,2.5,.095,-.138,'chalk')
    street(24,s*6.63,1.1,.56,-.13,'iron')
finish(zone)
plan['junctions']+=[[x,z] for x in [-252,-168,-84,0] for z in [-252,-168]]
plan['junctions']+=[[84,-168],[84,-252],[168,-252]]
existing=json.loads((data/'downtown.json').read_text())['junctions']
for x in range(-336,337,84):
    for z in range(-336,337,84):
        if [x,z] in existing+plan['junctions']:continue
        for k,(dx,dz) in enumerate([(1,0),(0,-1),(-1,0),(0,1)]):
            if abs(x+42*dx)>336 or abs(z+42*dz)>336:continue
            if z==-84 and x<0 and dx:continue
            if z==-84 and x<0:continue
            put(zone,x,z).rotation_euler.z=k*pi/2
exec((folder/'junctions.py').read_text())
for (part,m),(vs,fs) in list(groups.items()):
    if m.startswith('Signal_'):
        g=bpy.data.meshes.new(m)
        g.from_pydata(vs,[],fs)
        g.materials.append(mats[m])
        scene.collection.objects.link(bpy.data.objects.new(m,g))
        del groups[part,m]
finish('Signals')
put('Signals',0,0)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/mercado.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_normals=True)
(data/'mercadoSolids.json').write_text(json.dumps(solids))
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        view=area.spaces.active
        view.region_3d.view_location=(240,60,6)
        view.region_3d.view_distance=142
        view.shading.color_type='VERTEX'
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'MercadoSpire.blend'))
print(counts,len(scene.objects),out.stat().st_size)


