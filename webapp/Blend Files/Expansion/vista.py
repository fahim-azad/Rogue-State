from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
from math import floor,hypot
plan=json.loads((folder/'vista-grid.json').read_text())
grid=plan['grid']
cfg['height']=0
for m,c in dict(plaster='f3e5ce',walnut='894b30',pool='43a7ad',pine='244f41',cool='577984',warm='dbab7c',moss='657843',sage2='808d6a',paver='b3a695',tarmac='414853',gutter='868689',grill='18272d',marigold='fcaa33').items():material(m,c)
def ground(x,z):
    a=max(0,min(287.999,x+12))
    b=max(0,min(86.999,z+430))
    i,j=floor(a),floor(b)
    u,v=a-i,b-j
    if u+v<=1:return (1-u-v)*grid[j][i]+u*grid[j][i+1]+v*grid[j+1][i]
    return (u+v-1)*grid[j+1][i+1]+(1-v)*grid[j][i+1]+(1-u)*grid[j+1][i]
def surface(m,v,offset):
    pts=[(x,z,ground(x,z)+offset) for x,z in v]
    fs=[]
    for k in [1,2]:
        a,b,c=pts[0],pts[k],pts[k+1]
        fs.append((0,k,k+1) if (b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]) else (0,k+1,k))
    mesh(m,pts,fs)
def pad(m,x,z,w,d,lift):
    cols=math.ceil(w)
    rows=math.ceil(d)
    for i in range(cols):
        for j in range(rows):
            surface(m,[(x+(i+a)*w/cols-w/2,z+(j+b)*d/rows-d/2) for a,b in [(0,0),(1,0),(1,1),(0,1)]],lift)
zone='Laurel Crest Drive'
route=plan['route']
def point(i,across):
    a=route[max(i-1,0)]
    b=route[min(i+1,len(route)-1)]
    dx,dz=b['x']-a['x'],b['z']-a['z']
    n=hypot(dx,dz)
    return route[i]['x']-dz*across/n,route[i]['z']+dx*across/n
for i in range(len(route)-1):
    def strip(m,l,r,y):
        surface(m,[point(j,q) for j,q in [(i,l),(i,r),(i+1,r),(i+1,l)]],y)
    for k in range(-8,8):strip('tarmac',k*.5,(k+1)*.5,.047)
    for s in [-1,1]:
        strip('stripe',.082*s,.178*s,.069)
        strip('chalk',3.53*s,3.64*s,.072)
        strip('gutter',4*s,4.41*s,.066)
        strip('paver',4.41*s,5.7*s,.094)
        if i%16==7:strip('grill',3.76*s,4.22*s,.084)
    if i%4==0 and (i<50 or i>len(route)-51):
        x,z=point(i,5.89)
        y=ground(x,z)
        pole('iron',x,z,y-.35,1.19,.078,n=6)
        pole('marigold',x,z,y+.84,.13,.088,n=6)
        if i>=4:
            X,Z=point(i-4,5.89)
            for h in [.41,.74]:tube('nickel',(X,Z,ground(X,Z)+h),(x,z,y+h),.09,n=6)
    if i%28==9:
        x,z=point(i,6.16)
        y=ground(x,z)
        pole('grill',x,z,y-.22,5.84,.104,.061)
        pole('warm',x,z,y+5.58,.32,.24,.35)
        pole('grill',x,z,y+5.9,.13,.44,.13)
        solids.append([x,z,.21,.21,6])
for x in [0,252]:
    for i in range(-5,6):box('chalk',x+i*.74,-344.71,ground(x+i*.74,-344.71)+.093,.39,2.61,.009)
finish(zone)
put(zone,0,0)
# Linked dry-garden planting
for k in range(5):
    zone=['Coast oak','Italian cypress','Cleveland sage','Yucca','Needle grass'][k]
    if k==0:
        pole('wood',0,0,-.35,3.6,.31,.18)
        for j in range(10):
            a=j*2.4
            x,z=2.13*cos(a),2.13*sin(a)
            y=3.9+sin(3*a)
            tube('wood',(0,0,1.65),(x,z,y),.155,.08,6)
            crown(x,z,y,1.97)
    elif k==1:
        pole('wood',0,0,-.24,6,.15,.081)
        for j in range(6):
            pole(['pine','fern'][j%2],0,0,.58+j,2.54,1.03-.098*j,.09,8)
    elif k==2:
        crown(0,0,.44,.69)
        for j in range(7):
            a=j*2.4
            x,z=.49*cos(a),.49*sin(a)
            pole('sage',x,z,.19,.63,.032,n=4)
            pole('purple',x,z,.8,.22,.084,.041,5)
    else:
        for j in range(28):
            a=j*2.4
            r=rng.uniform(.18,.86)
            w=.093 if k==3 else .029
            h=rng.uniform(.48,1.31)*(1.2-r*.55)
            x,z=r*cos(a),r*sin(a)
            pts=[(0,0,-.11),(x*.49-w*sin(a),z*.49+w*cos(a),h*.77),(x,z,h),(x*.49+w*sin(a),z*.49-w*cos(a),h*.77)]
            mesh(rng.choice(['agave','sage']) if k==3 else rng.choice(['straw','sage2']),pts,[(0,1,2),(0,2,3)])
    finish(zone)
def plant(k,x,z,s):put(['Coast oak','Italian cypress','Cleveland sage','Yucca','Needle grass'][k],x,z,1,s,ground(x,z))
zone='Terrace houses'
for i,p in enumerate(plan['homes']):
    x,z,y=p['x'],p['z'],p['y']
    sign=1 if i%2==0 else -1
    wall=['plaster','clay','cream','cool','sand','mint','pale','warm'][i]
    trim=['teal','walnut','cobalt','rust'][i%4]
    def B(m,u,v,h,w,d,t,solid=False):box(m,x+sign*u,z+v,y+h,w,d,t,solid)
    def roof(u,v,h,w,d,slope):
        a,b=u-w/2,u+w/2
        corners=[(a,v-d/2),(b,v-d/2),(b,v+d/2),(a,v+d/2)]
        verts=[(x+sign*q,z+r,y+h+(q-u)*slope+lift) for lift in [0,.23] for q,r in corners]
        faces=[(3,2,1,0),(4,5,6,7)]+[(j,(j+1)%4,(j+1)%4+4,j+4) for j in range(4)]
        mesh('grill',verts,faces if sign>0 else [tuple(reversed(f)) for f in faces])
        for j in range(4):tube('plaster',verts[j+4],verts[4+(j+1)%4],.107,n=6)
    # Main wing, recessed foyer and open two-bay carport
    B('stone',0,0,-.27,17.9,12.1,.98)
    B(wall,-2.7,0,1.99,12.2,11,3.67,True)
    B('walnut',6.1,-4.14,1.78,5.4,2.72,3.31,True)
    for j in range(12):
        B('oak',3.68+j*.44,-2.71,1.78,.11,.18,3.17)
    for j in [-1,1]:
        B('grill',8.43,4*j,1.89,.19,.19,3.36,True)
        B('grill',3.58,4*j,1.89,.19,.19,3.36)
        for u in [-6.1,-2.35,1.26]:
            B('glass',u,5.54*j,1.96,3.19,.154,2.98)
            for q in [-1,0,1]:
                B('grill',u+q*1.55,5.68*j,1.93,.096,.16,3.16)
            B('walnut',u,5.66*j,2.95,3.32,.19,.098)
        for v in [-3.44,.14,3.52]:
            B('skyglass',-8.84,v,2.06,.17,2.63,2.21)
            B('grill',-8.94,v,2.1,.12,.091,2.27)
    B(trim,1.22,5.81,1.55,1.5,.19,2.68)
    B('brass',1.74,5.95,1.51,.063,.14,.79)
    B('iron',2.59,5.77,2.11,.82,.12,.49)
    label(str(401+i*2),x+sign*2.59,z+5.88,y+2.11,1,.71)
    B('walnut',-4.56,5.94,3.71,8.81,1.21,.24)
    for j in range(13): B('oak',-8.52+j*.182,5.98,1.92,.096,.22,3.42)
    B('grout',-6.6,-1.83,3.08,1.54,1.08,6)
    B('iron',-6.6,-1.83,6.16,1.77,1.32,.21)
    roof(6.04,0,3.48,6.73,12.38,.011)
    roof(-2.7,0,4.42,13.76,13.07,[-.077,.064,.016,.058][i%4])
    B('wood',-2.7,0,3.96,12.1,10.95,.76)
    B('plaster',-2.7,0,4.21,11.8,10.81,.43)
    if i in (1,3,4,6):
        B(wall,-2.7,-.72,6.24,10,7.61,3.61)
        for u in [-5.8,-2.7,.4]:
            B('glass',u,3.16,6.27,2.84,.15,2.62)
            B('walnut',u,3.27,6.33,.1,.13,2.66)
        for side in [-1,1]:
            for v in [-2.24,.82]:B('glass',-2.7+side*5.02,v,6.43,.12,2.4,2.1)
        B('stone',-2.7,4.28,5.01,10.45,2.42,.24)
        for h in [5.5,6.06]: B('iron',-2.7,5.41,h,10.4,.09,.066)
        for k in range(14): B('iron',-7.78+k*.78,5.4,5.56,.053,.065,.98)
        roof(-2.7,-.24,8.21,11.38,10.36,.052)
    pad('paver',x+sign*6.03,z+10.14,4.68,11,.069)
    for j in range(6):pad('stone',x+sign*1.26,z+6.64+j*1.31,1.64,1.19,.082)
    B('stone',-3.98,8,.31,7.91,.36,1.13,True)
    for j in range(6):
        plant(2 if j%2 else 3,x+sign*(-7.15+j*1.22),z+7.25,.71)
    for j in range(7):
        a=x+sign*(-7.43+j*1.12)
        b=z+11.21
        h=ground(a,b)
        box('sand',a,b,h+.17,1.114,.43,.89)
        plant(4,a,b-.73,.81)
    pad('stone',x+sign*1.26,z+14.58,1.64,1.74,.082)
    a=x+sign*2.89
    b=z+12.27
    base=ground(a,b)
    pole('iron',a,b,base,1.14,.065)
    box(trim,a,b,base+1.19,.52,.46,.35)
    for dz in [-5,-1,3]:
        plant(1,x-sign*9.62,z+dz,rng.uniform(.61,.88))
    for k in range(3):
        plant(2,x+sign*9.73,z-4+k*4,1)
    for j in [-1,1]:
        B('wood',j*8.8,-7.53,.5,.15,3.18,1.29)
    B('wood',0,-9,.51,17.72,.17,1.23,True)
    for j in range(10):plant(4,x-8+1.7*j,z-8,.77)
    # Vineyard-style retaining courses down the side of each pad
    for j in range(9):
        a=x+sign*9.11
        b=z-7.5+2*j
        box('grout',a,b,ground(a,b)-.08,.47,1.99,1.04)
finish(zone)
put(zone,0,0)
zone='Hill gardens'
# Small public overlook in the gap between the highest two sites
pad('stone',126,-395,13,14,.073)
for x in [121,131]:
    for z in [-390,-394,-398]:
        box('sand',x,z,ground(x,z)+.24,1.46,3.86,.58,True)
        plant(2,x,z,.98)
    plant(1,x,-402,1)
for x in [124,128]:
    h=ground(x,-399)
    box('iron',x,-399,h+.27,2.7,.62,.54,True)
    for j in range(5):box('oak',x,-399.31+j*.15,h+.57,2.85,.13,.11)
    for j in range(3):box('wood',x,-399.34,h+.7+j*.16,2.85,.11,.13)
for i in range(62):
    x=rng.uniform(20,232)
    z=rng.uniform(-368,-348)
    if (x-28)**2+(z+352)**2>360 and x<34:continue
    if (x-224)**2+(z+352)**2>360 and x>218:continue
    plant([0,0,1,2,3][i%5],x,z,rng.uniform(.67,1.19))
    if i%5<3:solids.append([x,z,.41,.41,4])
    for j in range(4):plant(4,x+2*cos(j),z+2*sin(j),rng.uniform(.43,.98))
for i in range(36):
    plant(0 if i%3 else 1,8+6.8*i,-414+rng.uniform(-2,1),rng.uniform(.72,1.19))
for x in [0,252]:
    for dx in [-7,7]:
        z=-350
        box('stone',x+dx,z,ground(x+dx,z)+.84,3.58,.78,1.83,True)
        label('VISTA HILLS',x+dx,z+.41,ground(x+dx,z)+1,1,3.25)
finish(zone)
put(zone,0,0)
exec((folder/'vista_approach.py').read_text())
bpy.context.view_layer.update()
(data/'vistaSolids.json').write_text(json.dumps(solids))
bpy.context.preferences.filepaths.save_version=0
out=root/'public/models/vista_hills.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
# Terrain is supplied by the simulation in game. The Blender source includes an identical grid.
zone='Foothill terrain'
for j in range(87):
    for i in range(288):
        pts=[(i+a-12,j+b-430,grid[j+b][i+a]) for a,b in [(0,0),(1,0),(1,1),(0,1)]]
        mesh('moss',pts,[(0,1,3),(1,2,3)])
finish(zone)
put(zone,0,0)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_location=(126,383,10)
        v.region_3d.view_distance=154
        v.shading.color_type='VERTEX'
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'VistaHills.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
print('Reimport',len(bpy.context.scene.objects),len(bpy.data.meshes),out.stat().st_size)
