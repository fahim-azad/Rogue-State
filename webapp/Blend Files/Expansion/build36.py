import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraShop.blend'))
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
M=json.loads((folder/'stationPlan.json').read_text())
K=P['kits']
t0=time.time()

from mathutils.bvhtree import BVHTree
ctrl={int(o.name[9:12]):o for o in scene.objects if o.name.startswith('Controls ') and 'Level' in o}
doors=[o for o in scene.objects if 'Open' in o]
print('Controls, doors',len(ctrl),len(doors),flush=True)


root=ctrl[36];q=M[35];col=scene.objects['Stair 036'].users_collection[0]
remove=[scene.objects['warehouse'+('.%03d'%i if i else '')] for i in [36,37,38,41,42,43,44,45,46]]
assert all(abs(o.location.x+214)<23 and abs(o.location.y+34)<13 for o in remove)
bpy.data.batch_remove(ids=remove+[scene.objects['Stair 036']])
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Shop | '+key);m.diffuse_color=(*c,1);palette[key]=m
finish('jade',(.045,.19,.17));finish('bronze',(.65,.325,.08));finish('oak',(.51,.255,.11))
finish('carpet',(.13,.185,.19));finish('ink',(.025,.036,.044))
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
    ob=link(curve,'036 | '+words,root,(x,-z,v));ob.rotation_euler=(math.pi/2,0,angle)

cab=scene.objects['Cab 036']
cab.animation_data.drivers[0].driver.expression='.1074+4.0373*min(max((v-.18)/.64,0),1)'
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.036,.05,2.24)
 leaf=flush('Shop cabin screen',cab)
 leaf.location.y=7.83
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'


N=24;run=(10.2666667-3.7333333)/N;rise=4.0373/N
for j in range(N):
 x=3.7333333+run*(j+.5);t=.1074+(j+1)*rise
 B('tile',x,-8.82,t-rise/2,run,4.02,rise)
 B('bronze',x-run/2+.023,-8.82,t+.002,.046,3.72,.005)
 for z in [-7.14,-10.5]:
    B('slate',x,z,t+.46,.034,.036,.94)
    start=len(vs)
    B('oak',x,z,t+.93,run+.001,.067,.07)
    for i in range(start,len(vs)):
        a,b,c=vs[i];vs[i]=(a,b,c+(a-x)*rise/run)
flush('Stair 036',root)
door=scene.objects['Street door 036']
B('gold',-.79,.15,1.15,.05,.051,.63)
for t in [.87,1.43]:B('gold',-.79,.09,t,.044,.14,.055)
flush('Shop grip',door)
B('jade',0,14.35,3.12,6.7,.24,.85)
lettering('BAY   /   GOODS',0,14.49,3.11,.48,'paper')
B('bronze',0,14.41,3.58,6.84,.45,.07)
for x in (-17,-5.67,5.67,17):
 B('jade',x,11.18,4.1,11.32,.38,.27)
 B('bronze',x,11.28,4.27,11.32,.27,.064)
 B('jade',x,-11.19,5.05,11.32,.28,.24)
for k,axis,s,x,w,b,t,_ in q['windows']:
 if axis:
    B('jade',x,11.25,b-.062,w+.42,.58,.12)
    B('jade',x,11.21,t+.084,w+.42,.42,.16)
    for a in [-1,1]:B('jade',x+a*(w/2+.076),11.19,(b+t)/2,.15,.36,t-b)
for x in [-20,-12,0,12,20]:
 B('slate',x,-11.19,2.32,.25,.24,4.64)
for k,(y,h,_) in enumerate(q['layers']):
 B('ink',0,-6.71,y+2.493,2.22,.105,.54)
 B('gold',0,-6.647,y+2.251,2.22,.035,.055)
 lettering('G' if not k else '1',0,-6.645,y+2.5,.24,'paper')
 for s,label in zip([-1,1],['GOODS','OFFICE'] if not k else ['FLAT 01','FLAT 02']):
    B('jade',s*1.977,-6.66,y+1.18,.51,.09,2.36)
    B('jade',s*2.25,-6.86,y+1.18,.07,.46,2.36)
    B('jade',s*1.977,-7.04,y+1.18,.51,.09,2.36)
    B('gold',s*1.977,-6.86,y+2.38,.61,.47,.045)
    B('jade',s*1.87,4.5,y+1.31,.09,1.08,.37)
    lettering(label,s*1.81,4.5,y+1.31,.18,'paper',-s*math.pi/2)
flush('Shop trim 036',root)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Palmera036.blend'),compress=True)
