import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Palmera038.blend'))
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


root=ctrl[39];q=M[38];col=scene.objects['Core 039'].users_collection[0]
cols=[scene.objects[n].users_collection[0] for n in ['Core 039','Core 039.001']]
bpy.data.batch_remove(ids=[o for o in root.children if o.name.startswith(('Core','Room','Service','Office','Lower slab','Landing','Stair'))])
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Shop | '+key);m.diffuse_color=(*c,1);palette[key]=m
finish('jade',(.045,.19,.17));finish('bronze',(.65,.325,.08));finish('oak',(.51,.255,.11))
finish('carpet',(.13,.185,.19));finish('ink',(.025,.039,.044))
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
    ob=link(curve,'039 | '+words,root,(x,-z,v));ob.rotation_euler=(math.pi/2,0,angle)

def drive(o,path,ax,expr,source,key):
    d=o.driver_add(path,ax).driver
    var=d.variables.new();var.name='v';var.targets[0].id=source;var.targets[0].data_path='["'+key+'"]';d.expression=expr

cab=scene.objects['Cab 039'];cab.scale=(.76,1,.96);cab.location=(-1.36,5.12-7.7,.055)
cab.animation_data.drivers[0].driver.expression='-3.105+3.16*min(max((v+.82)/.64,0),1)'
for o in root.children:
 if o.name.startswith('Lift '):
    sign=1 if o.location.x>0 else -1
    o.scale.x=.76;o.location.y=5.1
    o.animation_data.drivers[0].driver.expression=f'-1.36+{sign*.76}*(.42+.80*max(0,1-abs(v-({-1 if o.location.z<0 else 0}))*6))'
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.038,.05,2.24)
 leaf=flush('039 cabin screen',cab)
 leaf.location.y=7.83
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'



def rect(m,x,X,z,Z,b,t):B(m,(x+X)/2,(z+Z)/2,(b+t)/2,X-x,Z-z,t-b)
names=[['Packing','Stock','Laundry','Repair','Records','Staff WC'],['Pantry','Dispatch','WC','Stationery','Accounts','Staff WC']]
for k,(y,h,keys) in enumerate(q['layers']):
 col=cols[k];top=y+h-.16
 for s in [-1,1]:
    for j,c in enumerate([5.35,1.03,-1.92]):
        B('jade' if k else 'sea',s*.79,0,1.065,.055,.99,2.13)
        for side in [-1,1]:B('gold',s*.79+side*.046,-.41,1.02,.038,.036,.35)
        leaf=flush('Room 039 · '+str(k-1),root);leaf.location=(0,-c,y+.012)
        leaf['Open']=0.;leaf.id_properties_ui('Open').update(min=0,max=1)
        drive(leaf,'location',1,f'{-c}-.96*v*v*(3-2*v)',leaf,'Open')
 rect('tile',-2.76,2.76,-5,8.74,y-.16,y)
 rect('wall',-2.76,2.76,-8.84,-8.67,y,y+h)
 rect('wall',-.19,.12,-8.67,-5,y,y+h)
 rect('wall',-2.7,-2.51,-8.67,-5,y,y+h)
 for x,X in [(-2.51,-1.99),(-.73,-.19)]:rect('navy',x,X,-5.05,-4.96,y,y+2.23)
 rect('navy',-2.51,-.19,-5.05,-4.96,y+2.23,y+h)
 B('gold',-.48,-4.94,y+1.15,.13,.04,.22)
 lettering('G' if k else 'B1',-1.36,-4.93,y+2.52,.23)
 if not k:rect('tile',.12,2.71,-8.68,-5,y-.16,y)
 for z in [-4,0,4,7]:B('luminous',0,z,top-.04,.34,.84,.075)
 for s in [-1,1]:
    def box(m,x,z,t,w,d,H):B(m,s*x,z,y+t,w,d,H)
    for z,Z in [(-3.22,-2.4),(-1.44,.55),(1.51,4.87),(5.83,8.63)]:
        B('wall',s*.68,(z+Z)/2,y+h/2,.11,Z-z,h)
    for j,c in enumerate([5.35,1.03,-1.92]):
        box('wall',.68,c,(h+2.16)/2,.11,.96,h-2.16)
        box('luminous',1.6,c,h-.22,.38,.84,.09)
        box('navy',.61,c-.76,1.56,.04,.53,.24)
        lettering(names[k][j+(3 if s>0 else 0)],s*.58,c-.76,y+1.56,.082,'paper',-s*math.pi/2)
    for z in [-3.2,-.42,2.55]:box('wall',1.71,z,h/2,2,.11,h)
    if k or s>0:
        box('paper',1.62,-2.71,.25,.58,.7,.48)
        box('paper',1.62,-3,.72,.58,.2,.75)
        box('slate',1.62,-2.6,.5,.37,.43,.03)
        box('jade',2.39,-.94,.45,.51,.76,.88)
        box('paper',2.39,-.94,.92,.54,.79,.08)
        box('steel',2.39,-.94,.97,.36,.47,.04)
        box('steel',2.58,-.94,1.1,.06,.05,.28)
        box('frost',2.65,-.94,1.68,.04,.74,.94)
    else:
        for z in [-1.12,-2.37]:
            box('paper',2.29,z,.52,.75,.96,1)
            box('ink',1.9,z,.49,.03,.59,.56)
            box('sea',1.87,z,.49,.03,.44,.43)
            box('oak',2.4,z,1.68,.58,1.15,.08)
    if s>0:
        box('oak',2.33,1,.82,.69,1.93,.09)
        for z in [.15,1.85]:box('navy',2.37,z,.41,.52,.07,.82)
        box('steel',2.43,1,1,.06,.05,.34)
        box('ink',2.42,1,1.33,.08,.85,.47)
        box('screen',2.37,1,1.33,.03,.78,.4)
    else:
        for t in [.16,.85,1.54]:
            box('steel',2.4,1,t,.53,2.5,.06)
            for j in range(4):box('oak' if not k else 'jade',2.4,.12+j*.58,t+.28,.49,.52,.5)

    if k:
        for row in range(4):
            t=.19+row*.54
            box('oak',2.41,4.89,t,.5,4.1,.055)
            for j in range(14):
                m=['jade','gold','sea','red','linen'][(j+row+(s>0))%5]
                box(m,2.41,3.04+j*.28,t+.2,.31,.23,.34 if s<0 else .28)
                box('paper',2.25,3.04+j*.28,t+.2,.018,.15,.08)
        box('jade' if s<0 else 'navy',1.78,7.84,.48,1.47,.62,.95)
        box('oak',1.78,7.84,.99,1.56,.69,.08)
        box('ink',1.49,7.84,1.15,.36,.33,.24)
    else:
        box('steel',2.35,5.45,.44,.55,4.8,.86)
        box('oak',2.35,5.45,.9,.6,4.87,.08)
        for j in range(6):
            z=3.52+j*.74
            box('navy',2.06,z,.46,.05,.69,.74)
            box('gold',2.02,z,.67,.05,.29,.05)
            if s<0:box('oak',2.32,z,1.16,.47,.58,.44)
            else:box('steel',2.61,z,1.62,.07,.64,1.04);box('gold',2.54,z,1.62,.08,.09,.55)
 flush('039 fit '+str(k),root)
col=cols[0]
for f,x in enumerate([.77,2.05]):
 for j in range(9):
    z=-5-(j+.5)*.29 if not f else -7.61+(j+.5)*.29
    t=-3.105+(9*f+j+1)*3.16/18
    B('tile',x,z,t-.09,1.27,.29,.18)
    B('gold',x,z+(.124 if not f else -.124),t+.002,1.14,.035,.005)
    for dx in [-.54,.54]:
        B('steel',x+dx,z,t+.45,.035,.035,.9)
        start=len(vs);B('oak',x+dx,z,t+.9,.06,.29,.06)
        for v in range(start,len(vs)):
            a,b,c=vs[v];vs[v]=(a,b,c+(b+z)*3.16/18/.29*(1 if not f else -1))
rect('tile',.12,2.7,-8.67,-7.61,-1.69,-1.525)
B('steel',1.41,-6.31,-1.52,.04,2.62,3.16)
B('wall',2.05,-5.04,-1.62,1.28,.08,2.97)
B('steel',.77,-5.04,.59,1.29,.08,1.07)
flush('Stair 039',root)
col=cols[1]
B('jade',0,9.72,2.88,4.12,.42,.56)
lettering('PAPER   &   PANTRY',0,9.95,2.88,.29)
B('oak',0,9.72,3.21,4.3,.55,.09)
flush('039 fascia',root)
q['rooms']=names
(folder/'plan039.json').write_text(json.dumps(M))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Palmera039.blend'),compress=True)
