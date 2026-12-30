import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Palmera037.blend'))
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
M=json.loads((folder/'hospitalPlan.json').read_text())
K=P['kits']
t0=time.time()

from mathutils.bvhtree import BVHTree
ctrl={int(o.name[9:12]):o for o in scene.objects if o.name.startswith('Controls ') and 'Level' in o}
doors=[o for o in scene.objects if 'Open' in o]
print('Controls, doors',len(ctrl),len(doors),flush=True)


root=ctrl[38];q=M[37];col=scene.objects['Stair 038'].users_collection[0]
remove=[o for o in scene.objects if (o.name.startswith('L_WinU_') or o.name=='L_Atrium.003') and abs(o.location.x-126)<20 and abs(o.location.y+37)<1]
assert len(remove)==5
bpy.data.batch_remove(ids=remove+[scene.objects['Stair 038']])
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Shop | '+key);m.diffuse_color=(*c,1);palette[key]=m
finish('jade',(.045,.19,.17));finish('bronze',(.65,.325,.08));finish('oak',(.51,.255,.11))
finish('carpet',(.13,.185,.19));finish('ink',(.025,.038,.044))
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
    ob=link(curve,'038 | '+words,root,(x,-z,v));ob.rotation_euler=(math.pi/2,0,angle)

cab=scene.objects['Cab 038']
cab.animation_data.drivers[0].driver.expression='.0936+3.2455*min(max((v-.18)/.64,0),1)'
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.038,.05,2.24)
 leaf=flush('Shop cabin screen',cab)
 leaf.location.y=7.83
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'


N=19;run=(10.2666667-3.7333333)/N;rise=3.2455/N
for j in range(N):
 x=3.7333333+run*(j+.5);t=.0936+(j+1)*rise
 B('tile',x,-7.024,t-rise/2,run,3.20,rise)
 B('bronze',x-run/2+.023,-7.024,t+.002,.046,2.93,.005)
 for z in [-5.75,-8.28]:
    B('slate',x,z,t+.46,.034,.038,.94)
    start=len(vs)
    B('oak',x,z,t+.93,run+.001,.067,.07)
    for i in range(start,len(vs)):
        a,b,c=vs[i];vs[i]=(a,b,c+(a-x)*rise/run)
for z in [-5.48,-8.56]:B('wall',7,z,3.249,6.54,.15,.27)
flush('Stair 038',root)
door=scene.objects['Street door 038']
B('gold',-.79,.15,1.15,.05,.051,.63)
for t in [.87,1.43]:B('gold',-.79,.09,t,.044,.14,.055)
flush('Shop grip',door)
B('jade',0,11.85,2.94,6.7,.24,.85)
lettering('RICO’S   GARAGE',0,11.99,2.94,.48,'paper')
B('bronze',0,11.91,3.4,6.84,.45,.07)
for x in (-15.9,-5.3,5.3,15.9):
 B('jade',x,8.98,3.28,10.59,.38,.27)
 B('bronze',x,9.08,3.45,10.59,.27,.064)
 B('jade',x,-9.02,3.31,10.59,.28,.24)
for k,axis,s,x,w,b,t,_ in q['windows']:
 if axis:
    B('jade',x,9.04,b-.062,w+.42,.58,.12)
    B('jade',x,9.02,t+.084,w+.42,.42,.16)
    for a in [-1,1]:B('jade',x+a*(w/2+.076),9.01,(b+t)/2,.15,.36,t-b)
# Replace laundry equipment with mechanics' storage; keep room shell.
import bmesh
ob=scene.objects['Service0 038']
ob.data=ob.data.copy()
bm=bmesh.new();bm.from_mesh(ob.data)
cut=[]
for v in bm.verts:
 x,d,z=ob.matrix_local@v.co
 if x>9.01 and d>-2.42 and .13<z<2.85:cut.append(v)
bmesh.ops.delete(bm,geom=cut,context='VERTS');bm.to_mesh(ob.data);bm.free()
B('ink',11.5,-2.34,.61,3.85,.96,1.03)
B('oak',11.5,-2.34,1.16,3.99,1.04,.09)
B('slate',11.5,-2.87,1.96,3.87,.07,1.43)
for i in range(3):
 x=10.24+i*1.26
 for j in range(4):
    B('red',x,-1.84,.27+j*.226,1.21,.058,.209)
    B('steel',x,-1.8,.33+j*.226,.68,.04,.028)
 for j in range(5):
    u=x-.44+j*.22
    B('steel',u,-2.79,2.1,.048,.052,.32+j*.066)
    B('gold',u,-2.79,1.88-j*.033,.077,.07,.2)
B('luminous',11.5,-2.67,2.66,3.5,.32,.055)
for k,(y,h,_) in enumerate(q['layers']):
 B('ink',0,-5.31,y+2.493,2.22,.105,.54)
 B('gold',0,-5.247,y+2.251,2.22,.035,.055)
 lettering('G' if not k else '1',0,-5.245,y+2.5,.24,'paper')
 for s,label in zip([-1,1],['OFFICE','SERVICE'] if not k else ['FLAT 01','FLAT 02']):
    B('jade',s*1.977,-5.26,y+1.18,.51,.09,2.36)
    B('jade',s*2.25,-5.46,y+1.18,.07,.46,2.36)
    B('jade',s*1.977,-5.64,y+1.18,.51,.09,2.36)
    B('gold',s*1.977,-5.46,y+2.38,.61,.47,.045)
    B('jade',s*1.87,3.52,y+1.31,.09,1.08,.37)
    lettering(label,s*1.81,3.52,y+1.31,.18,'paper',-s*math.pi/2)
flush('Garage trim 038',root)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Palmera038.blend'),compress=True)
