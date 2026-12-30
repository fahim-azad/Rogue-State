import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Palmera039.blend'))
scene=bpy.context.scene
A=json.loads((folder/'doorAudit.json').read_text(encoding='utf-8-sig'))
P=json.loads((folder.parents[1]/'src/game/data/interiorPlans.json').read_text())

def coord(a):
    x,z=a['cx'],a['cz']
    u,v=a['nx'],a['nz']
    w,d=(a['width'],a['depth']) if not u else (a['depth'],a['width'])
    return Vector((x,-z,a['y'])),Vector((v,u,0)),Vector((u,-v,0)),w,d
up=Vector((0,0,1))

import csv,time,collections
M=json.loads((folder/'plan039.json').read_text())
K=P['kits']
t0=time.time()

from mathutils.bvhtree import BVHTree
ctrl={int(o.name[9:12]):o for o in scene.objects if o.name.startswith('Controls ') and 'Level' in o}
doors=[o for o in scene.objects if 'Open' in o]
print('Controls, doors',len(ctrl),len(doors),flush=True)


root=ctrl[40];q=M[39];col=scene.objects['Stair 040'].users_collection[0]
remove=[scene.objects['warehouse'+('.%03d'%i if i else '')] for i in [84,85,86,89,90,91,92,93,94]]
assert all(abs(o.location.x+298)<21 and abs(o.location.y+118)<13 for o in remove)
bpy.data.batch_remove(ids=remove+[scene.objects['Stair 040']])
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Shop | '+key);m.diffuse_color=(*c,1);palette[key]=m
finish('jade',(.045,.19,.17));finish('bronze',(.65,.325,.08));finish('oak',(.51,.255,.11))
finish('carpet',(.13,.185,.19));finish('ink',(.025,.040,.044))
finish('screen',(.09,.30,.38))
def link(mesh,name,p,loc=(0,0,0),scale=(1,1,1),angle=0):
    obj=bpy.data.objects.new(name,mesh);col.objects.link(obj)
    obj.parent=p;obj.location=loc;obj.scale=scale;obj.rotation_euler.z=angle
    if not mesh:obj.empty_display_size=.22
    return obj
vs=[];fs=[];ms=[]
def B(m,x,z,y,w,d,h):
    if min(w,d,h)<.0003:return
    n=len(vs)
    vs.extend((x+i*w/2,-z-j*d/2,y+k*h/2) for k in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)])
    fs.extend(tuple(n+i for i in reversed(face)) for face in [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    ms.extend([m]*6)
def flush(name,parent):
    geo=bpy.data.meshes.new(name);geo.from_pydata(vs,[],fs)
    ids={k:j for j,k in enumerate(dict.fromkeys(ms))}
    for k in ids:geo.materials.append(palette[k])
    geo.polygons.foreach_set('material_index',np.array([ids[k] for k in ms],dtype=np.int32))
    geo.update();vs.clear();fs.clear();ms.clear()
    return link(geo,name,parent)

finish('luminous',(.98,.93,.83))
light=palette['luminous'];light.use_nodes=True
bs=light.node_tree.nodes.get('Principled BSDF')
bs.inputs['Emission Color'].default_value=(1,.91,.77,1)
bs.inputs['Emission Strength'].default_value=6.5

finish('navy',(.023,.063,.123));finish('sea',(.05,.24,.31));finish('paper',(.73,.77,.76))
finish('linen',(.56,.57,.49));finish('red',(.59,.089,.046))
finish('frost',(.31,.47,.51))
def lettering(words,x,z,v,height,mat='edge',angle=0):
    curve=bpy.data.curves.new('Enamel letters','FONT')
    curve.body=words;curve.align_x='CENTER';curve.align_y='CENTER';curve.size=height
    curve.extrude=.005;curve.bevel_depth=.0015;curve.materials.append(palette[mat])
    ob=link(curve,'040 | '+words,root,(x,-z,v));ob.rotation_euler=(math.pi/2,0,angle)

cab=scene.objects['Cab 040']
cab.animation_data.drivers[0].driver.expression='.1035+3.7353*min(max((v-.18)/.64,0),1)'
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.040,.05,2.24)
 leaf=flush('Shop cabin screen',cab)
 leaf.location.y=7.83
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'


N=22;run=(10.2666667-3.7333333)/N;rise=3.7353/N
for j in range(N):
 x=3.7333333+run*(j+.5);t=.1035+(j+1)*rise
 B('tile',x,-8.89,t-rise/2,run,4.06,rise)
 B('bronze',x-run/2+.023,-8.89,t+.002,.046,3.72,.005)
 for z in [-7.21,-10.57]:
    B('slate',x,z,t+.46,.034,.040,.94)
    start=len(vs)
    B('oak',x,z,t+.93,run+.001,.067,.07)
    for i in range(start,len(vs)):
        a,b,c=vs[i];vs[i]=(a,b,c+(a-x)*rise/run)
for z in [-6.93,-10.85]:B('wall',7,z,3.75,6.54,.14,.24)
flush('Stair 040',root)
door=scene.objects['Street door 040']
B('gold',-.79,.15,1.15,.05,.051,.63)
for t in [.87,1.43]:B('gold',-.79,.09,t,.044,.14,.055)
flush('Shop grip',door)
B('jade',0,14.46,3.12,6.7,.24,.85)
lettering('TIDEPOOL   BOOKS',0,14.6,3.11,.48,'paper')
B('bronze',0,14.52,3.58,6.84,.45,.07)
for x in (-15.15,-5.05,5.05,15.15):
 B('jade',x,11.28,3.81,10.095,.38,.27)
 B('bronze',x,11.38,3.98,10.095,.27,.064)
 B('jade',x,-11.29,4.99,10.095,.28,.24)
for k,axis,s,x,w,b,t,_ in q['windows']:
 if axis:
    B('jade',x,11.35,b-.062,w+.42,.58,.12)
    B('jade',x,11.31,t+.084,w+.42,.42,.16)
    for a in [-1,1]:B('jade',x+a*(w/2+.076),11.29,(b+t)/2,.15,.36,t-b)
for x in [-18,-10,0,10,18]:
 B('slate',x,-11.29,2.12,.25,.24,4.24)
for k,(y,h,_) in enumerate(q['layers']):
 B('ink',0,-6.76,y+2.493,2.22,.105,.54)
 B('gold',0,-6.697,y+2.251,2.22,.035,.055)
 lettering('G' if not k else '1',0,-6.695,y+2.5,.24,'paper')
 for s,label in zip([-1,1],['BOOKS','READING'] if not k else ['FLAT 01','FLAT 02']):
    B('jade',s*1.977,-6.71,y+1.18,.51,.09,2.36)
    B('jade',s*2.25,-6.91,y+1.18,.07,.46,2.36)
    B('jade',s*1.977,-7.09,y+1.18,.51,.09,2.36)
    B('gold',s*1.977,-6.91,y+2.38,.61,.47,.045)
    B('jade',s*1.87,4.5,y+1.31,.09,1.08,.37)
    lettering(label,s*1.81,4.5,y+1.31,.18,'paper',-s*math.pi/2)
flush('Shop trim 040',root)
import bmesh
for name in ('Retail1 040','Office2 040'):
 ob=scene.objects[name];ob.data=ob.data.copy()
 bm=bmesh.new();bm.from_mesh(ob.data)
 cut=[]
 for v in bm.verts:
    x,d,z=ob.matrix_local@v.co
    if d<-3.31 and .15<z<3.08:cut.append(v)
 stack=cut[:];seen=set(cut)
 while stack:
    v=stack.pop()
    for e in v.link_edges:
        u=e.other_vert(v)
        if u not in seen:seen.add(u);stack.append(u)
 cut=list(seen)
 bmesh.ops.delete(bm,geom=cut,context='VERTS');bm.to_mesh(ob.data);bm.free()
y=.1035
def box(m,x,z,t,w,d,h):B(m,x,z,y+t,w,d,h)
def books(x,z,rows):
 for j in [-1,1]:box('oak',x+j*1.1,z,rows*.2,.07,.48,rows*.4)
 for r in range(rows+1):
    box('oak',x,z,r*.4+.05,2.26,.46,.064)
    if r==rows:break
    for i in range(18):
        t=.23+.026*((i*7+r)%4);u=x-1.01+i*.118
        box(['jade','linen','red','navy','sea','bronze'][(i*5+r)%6],u,z,r*.4+.085+t/2,.108,.36,t)
        box('paper',u,z-.184,r*.4+.15,.079,.012,.026)
for x in [-9.3,-6.85,6.85,9.3]:books(x,3.56,5)
for x in [-8,8]:
 box('luminous',x,6.7,3.46,2.2,.53,.095)
for x in [-6.7,-10]:
 books(x,8.9,2)
 box('navy',x,8.9,.95,1.68,.14,.25)
 lettering('FICTION' if x>-8 else 'LOCAL',x,8.81,y+.95,.15,'paper',math.pi)
box('jade',-12.75,7.4,.52,.86,3.35,1.04)
box('oak',-12.75,7.4,1.08,.98,3.49,.1)
box('ink',-12.74,7.5,1.31,.32,.45,.39)
for x in [6.35,10.45]:
 box('carpet',x,7.64,.035,3.48,4.14,.035)
 box('oak',x,7.65,.77,1.3,2.28,.08)
 for j in [-1,1]:
    box('navy',x,7.65+j*.91,.4,.93,.09,.75)
    box('paper',x+.2,7.65+j*.64,.834,.36,.44,.041)
    for u in [-1,1]:
        X=x+j*1.14;Z=7.65+u*.65
        box('sea',X,Z,.48,.62,.62,.13)
        box('jade',X+j*.28,Z,.8,.09,.62,.72)
        for dx in [-.23,.23]:
            for dz in [-.23,.23]:box('oak',X+dx,Z+dz,.23,.046,.046,.44)
 box('gold',x,7.65,1.08,.05,.05,.55)
 box('luminous',x,7.65,1.35,.51,.34,.14)
flush('040 bookshop',root)
col=scene.objects['Flat2 040'].users_collection[0]
y=3.8388
for s in [-1,1]:
 for i in range(3):
    box('oak',s*8.78,-2.22+i*1.32,1.84,.1,1.19,1.02)
    box((['bronze','red','linen'] if s<0 else ['sea','navy','jade'])[i],s*8.71,-2.22+i*1.32,1.84,.05,1.04,.88)
flush('040 bedroom prints',root)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Palmera040.blend'),compress=True)
