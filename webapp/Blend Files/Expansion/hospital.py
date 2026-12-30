import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Palmera036.blend'))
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


root=ctrl[37];q=M[36];col=scene.objects['Stair 037'].users_collection[0]
remove=[o for o in root.children if o.name.startswith(('Stair 037','Flat'))]
assert len(remove)==18
remove.extend([o for o in scene.objects if o.name.startswith('L_WinU_') and o.name.endswith('.001') and abs(o.location.x-42)<19])
remove.append(scene.objects['L_Atrium.001'])
bpy.data.batch_remove(ids=remove)
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Shop | '+key);m.diffuse_color=(*c,1);palette[key]=m
finish('jade',(.045,.19,.17));finish('bronze',(.65,.325,.08));finish('oak',(.51,.255,.11))
finish('carpet',(.13,.185,.19));finish('ink',(.025,.037,.044))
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
    ob=link(curve,'037 | '+words,root,(x,-z,v));ob.rotation_euler=(math.pi/2,0,angle)

cab=scene.objects['Cab 037']
cab.animation_data.drivers[0].driver.expression='.2005+3.4909*(floor(v)+min(max((v-floor(v)-.18)/.64,0),1))'
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.037,.05,2.24)
 leaf=flush('Hospital cabin screen',cab)
 leaf.location.y=7.83
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'


for k,(y,h,keys) in enumerate(q['layers'][:-1]):
 col=next(o for o in root.children if o.name.startswith('Core 037') and abs(o.location.z-y)<.01).users_collection[0]
 N=20;run=(10.2666667-3.7333333)/N;rise=3.4909/N
 for j in range(N):
  x=3.7333333+run*(j+.5);t=y+(j+1)*rise
  B('tile',x,-10.175,t-rise/2,run,4.64,rise)
  B('bronze',x-run/2+.023,-10.175,t+.002,.046,4.2,.005)
  for z in [-8.22,-12.1]:
     B('slate',x,z,t+.46,.034,.037,.94)
     start=len(vs)
     B('oak',x,z,t+.93,run+.001,.067,.07)
     for i in range(start,len(vs)):
         a,b,c=vs[i];vs[i]=(a,b,c+(a-x)*rise/run)
 flush('Stair 037',root)
door=scene.objects['Street door 037']
B('gold',-.79,.15,1.15,.05,.051,.63)
for t in [.87,1.43]:B('gold',-.79,.09,t,.044,.14,.055)
flush('Hospital grip',door)

col=door.users_collection[0]
B('navy',0,15,3.13,10,4.5,.25)
B('jade',0,17.2,3.58,10,.24,.87)
lettering('PALMERA   GENERAL   HOSPITAL',0,17.34,3.58,.49,'paper')
for s in [-1,1]:
 B('steel',s*4.65,16.85,1.59,.22,.22,3.18)
 B('luminous',s*2.3,15,2.98,.36,3,.06)
 B('jade',s*16,13,12.3,1,.35,24)
for k,axis,s,x,w,b,t,_ in q['windows']:
 if axis:
    B('jade',x,13.03,b-.07,w+.42,.5,.14)
    B('jade',x,13.03,t+.08,w+.42,.5,.16)
    for j in [-1,1]:B('jade',x+j*(w/2+.08),13,(b+t)/2,.16,.36,t-b)
for k,(y,h,keys) in enumerate(q['layers']):
 col=next(o for o in root.children if o.name.startswith('Core 037') and abs(o.location.z-y)<.01).users_collection[0]
 if k:
    for z in [-7.91,-12.44]:B('wall',7,z,y-.086,6.54,.14,.26)
 B('jade',0,-12.98,y+h-.15,42,.28,.19)
 B('slate',0,13,y+h-.14,42,.25,.17)
 B('ink',0,-7.76,y+2.493,2.22,.105,.54)
 B('gold',0,-7.697,y+2.251,2.22,.035,.055)
 lettering('G' if not k else str(k),0,-7.695,y+2.5,.24,'paper')
 for s,label in zip([-1,1],['PHARMACY','OFFICE'] if not k else [f'WARD {k}A',f'WARD {k}B']):
    B('jade',s*1.977,-7.71,y+1.18,.51,.09,2.36)
    B('jade',s*2.25,-7.91,y+1.18,.07,.46,2.36)
    B('jade',s*1.977,-8.09,y+1.18,.51,.09,2.36)
    B('gold',s*1.977,-7.91,y+2.38,.61,.47,.045)
    B('jade',s*1.87,5.2,y+1.31,.09,1.08,.37)
    lettering(label,s*1.81,5.2,y+1.31,.15,'paper',-s*math.pi/2)

    if not k:continue
    keys[int(s>0)]=label
    accent=['jade','sea','navy'][k%3]
    def box(m,x,z,v,w,d,h):B(m,s*x,z,y+v,w,d,h)
    box('tile',8,7.8,.008,11.73,8.11,.016)
    for x in (5.5,10.5):
        box('luminous',x,8.1,3.27,1.8,.53,.08)
    for x in (5.9,11.6):
        box('luminous',x,-.5,3.27,1.4,.45,.08)
    for x,z in [(6,10.33),(12,10.33),(6.85,-2.25)]:
        box('steel',x,z,.42,1.12,2.23,.15)
        box('paper',x,z,.59,1.05,2.14,.2)
        box(accent,x,z+.32,.72,1.09,1.46,.1)
        box('linen',x,z-.78,.77,.83,.41,.16)
        for j in [-1,1]:
            box(accent,x,z+j*1.12,.68,1.17,.07,.61)
            box('steel',x+j*.57,z,.86,.045,1.47,.05)
            for l in [-1,1]:
                box('steel',x+j*.57,z+l*.71,.66,.04,.04,.44)
                box('slate',x+j*.46,z+l*.94,.18,.09,.09,.36)
        box('jade',x-1.09,z-.57,.46,.68,.7,.88)
        box('paper',x-1.09,z-.57,.94,.74,.74,.08)
        box('steel',x-1.09,z-.57,1.18,.055,.06,.48)
        box('ink',x-1.09,z-.57,1.49,.57,.09,.42)
        box('screen',x-1.09,z-.63 if z>0 else z-.51,1.49,.5,.04,.34)
    box('steel',8.5,10.01,3.19,.06,3.61,.07)
    for j in range(14):box('frost',8.5+.035*(-1)**j,11.61-j*.12,1.76,.075,.13,2.8)
    # Exam room storage, work surface and visitor seats.
    for j in range(3):
        x=3.34+j*.65
        box('jade',x,-3.76,.47,.63,.65,.91)
        box('steel',x,-3.42,.75,.28,.035,.043)
        box('paper',x,-3.85,1.99,.63,.44,.84)
        box('slate',x,-3.615,1.75,.21,.035,.035)
    box('linen',4,-3.76,.96,2.04,.74,.07)
    for x,z in [(7.95,1.06),(6.2,4.37),(7.1,4.37),(8,4.37)]:
        box(accent,x,z,.48,.66,.64,.13)
        box(accent,x,z-.3,.86,.66,.095,.73)
        for u in [-.26,.26]:
            for v in [-.23,.23]:box('steel',x+u,z+v,.22,.045,.045,.44)
    box('tile',11.43,-.35,.009,4.69,7.53,.018)
    box('paper',11.7,-3.34,.25,.73,1,.48)
    box('paper',11.7,-3.86,.72,.71,.27,.75)
    box('slate',11.7,-3.17,.5,.48,.6,.027)
    box('jade',13.38,.32,.46,.79,1.88,.88)
    box('paper',13.38,.32,.93,.88,1.94,.08)
    box('steel',13.41,.32,.98,.51,.76,.04)
    box('steel',13.69,.32,1.12,.06,.07,.32)
    box('steel',13.56,.32,1.27,.32,.07,.05)
    box('frost',13.84,.32,1.83,.05,1.48,1.16)
    box('steel',11.7,-4.06,1.16,1.57,.09,.06)
 flush('Hospital floor '+str(k),root)
(folder/'hospitalPlan.json').write_text(json.dumps(M))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Palmera037.blend'),compress=True)
