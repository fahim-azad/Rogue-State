import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Palmera040.blend'))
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


root=ctrl[41];q=M[40];col=scene.objects['Core 041'].users_collection[0]
cols=[scene.objects[n].users_collection[0] for n in ['Core 041','Core 041.001']]
bpy.data.batch_remove(ids=[o for o in root.children if o.name.startswith(('Core','Room','Service','Office','Lower slab','Landing','Stair'))])
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Shop | '+key);m.diffuse_color=(*c,1);palette[key]=m
finish('jade',(.045,.19,.17));finish('bronze',(.65,.325,.08));finish('oak',(.51,.255,.11))
finish('carpet',(.13,.185,.19));finish('ink',(.025,.041,.044))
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
    ob=link(curve,'041 | '+words,root,(x,-z,v));ob.rotation_euler=(math.pi/2,0,angle)

def drive(o,path,ax,expr,source,key):
    d=o.driver_add(path,ax).driver
    var=d.variables.new();var.name='v';var.targets[0].id=source;var.targets[0].data_path='["'+key+'"]';d.expression=expr

cab=scene.objects['Cab 041'];cab.scale=(.76,.60,.96);cab.location=(-7.6,.96-7.7*.6,.055)
cab.animation_data.drivers[0].driver.expression='-3.105+3.16*min(max((v+.82)/.64,0),1)'
for o in root.children:
 if o.name.startswith('Lift '):
    sign=1 if o.location.x>0 else -1
    o.scale.x=.76;o.location.y=.93
    o.animation_data.drivers[0].driver.expression=f'-7.6+{sign*.76}*(.42+.80*max(0,1-abs(v-({-1 if o.location.z<0 else 0}))*6))'
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.038,.05,2.24)
 leaf=flush('041 cabin screen',cab)
 leaf.location.y=7.89
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'



def rect(m,x,X,z,Z,b,t):B(m,(x+X)/2,(z+Z)/2,(b+t)/2,X-x,Z-z,t-b)

names=[['Lockers','Stores','Laundry','Crew lounge','Maintenance','Staff WC'],['Ticketing','Dispatch','West WC','Waiting','Left luggage','East WC']]
for k,(y,h,keys) in enumerate(q['layers']):
 col=cols[k]
 for s in [-1,1]:
    for c in [2.22,5.59,8.86]:
        B('sea' if k else 'jade',0,0,1.06,1.03,.05,2.12)
        for u in [-1,1]:B('gold',-s*.42,u*.043,1.04,.04,.04,.34)
        o=flush('Room 041 · '+str(k-1),root);o.location=(s*c,-.77,y+.015)
        o['Open']=0.;o.id_properties_ui('Open').update(min=0,max=1)
        drive(o,'location',0,f'{s*c}+{s*1.01}*v*v*(3-2*v)',o,'Open')
 def box(m,x,z,t,w,d,H):B(m,x,z,y+t,w,d,H)
 rect('tile',-10.76,10.76,-.88,2.8,y-.16,y)
 for x,X in [(-10.76,-8.72),(-6.48,-2.7),(2.7,10.76)]:rect('tile',x,X,-2.8,-.88,y-.16,y)
 if not k:rect('tile',-2.7,2.7,-2.8,-.88,y-.16,y)
 rect('wall',-10.81,10.81,-2.89,-2.75,y,y+h)
 for x in [-8.72,-6.48]:box('wall',x,-1.81,h/2,.12,1.9,h)
 for x in [-8.47,-6.73]:box('navy',x,-.87,1.115,.48,.08,2.23)
 box('navy',-7.6,-.87,(h+2.23)/2,2.25,.08,h-2.23)
 box('gold',-6.76,-.81,1.17,.12,.04,.24)
 lettering('LIFT   /   '+('G' if k else 'B1'),-7.6,-.82,y+2.52,.19)
 for x in [-9,-6,-3,0,3,6,9]:box('luminous',x,-.04,h-.21,1.17,.38,.07)
 for s in [-1,1]:
    def b(m,x,z,t,w,d,H):box(m,x*s,z,t,w,d,H)
    for x in [1.23,4.65,8]:b('wall',x,1.67,h/2,.11,2.13,h)
    for l,r in [(1.23,1.72),(2.72,5.09),(6.09,8.36),(9.36,10.72)]:b('wall',(l+r)/2,.64,h/2,r-l,.115,h)
    for j,c in enumerate([2.22,5.59,8.86]):
        b('wall',c,.64,(h+2.16)/2,1,.115,h-2.16)
        b('navy',c,.566,2.42,1.55,.04,.33)
        lettering(names[k][j+(3 if s>0 else 0)],s*c,.532,y+2.42,.145,'paper',math.pi)
        b('luminous',c+.44,1.78,h-.22,1.07,.48,.09)
    if k or s>0:
        b('paper',8.96,2.18,.24,.61,.81,.46)
        b('slate',8.96,2.09,.48,.39,.46,.028)
        b('paper',8.96,2.52,.72,.61,.18,.68)
        b('jade',10.34,1.71,.45,.55,1,.89)
        b('paper',10.34,1.71,.93,.61,1.05,.08)
        b('steel',10.34,1.71,.98,.41,.59,.04)
        b('steel',10.52,1.71,1.11,.05,.05,.27)
        b('frost',10.62,1.71,1.78,.05,.93,1.14)
    else:
        for x in [8.93,9.97]:
            b('paper',x,2.23,.56,.96,.81,1.1)
            b('ink',x,1.81,.53,.64,.04,.64)
            b('sea',x,1.78,.53,.49,.04,.49)
        b('oak',9.43,2.45,1.69,2.34,.46,.07)
    if (s<0 and k) or (s>0 and not k):
        b('oak',6.35,2.23,.83,2.85,.72,.09)
        for x in [5.12,7.56]:b('slate',x,2.23,.4,.09,.63,.8)
        if k:
            b('steel',7.31,2.27,1.04,.07,.07,.42)
            b('ink',7.31,2.27,1.39,.85,.1,.53)
            b('screen',7.31,2.21,1.39,.78,.033,.45)
            b('paper',5.61,2.12,.91,.54,.37,.046)
        else:
            b('navy',6.38,2.59,1.63,2.77,.065,1.16)
            for j in range(10):b('gold',5.24+j*.25,2.52,1.59,.052,.07,.38+j*.041)
    else:
        for j in range(3):
            x=5.33+j*.98
            for r in range(2 if k else 3):
                t=.37+r*.63
                b('jade' if k else 'oak',x,2.34,t,.93,.61,.58)
                b('gold' if k else 'paper',x,2.02,t,.29,.036,.096)
    if s>0:
        for j in range(4):
            x=1.79+j*.78
            b('sea' if k else 'red',x,2.21,.48,.7,.68,.15)
            b('navy',x,2.52,.88,.7,.099,.79)
            b('steel',x,2.21,.23,.12,.44,.46)
    elif k:
        b('jade',3.5,1.91,.5,1.96,.58,.98)
        b('oak',3.5,1.91,1.04,2.04,.67,.09)
        b('ink',3.81,1.92,1.27,.51,.31,.37)
        b('paper',3,1.79,1.12,.41,.24,.06)
        b('navy',3.06,2.62,2,2.53,.07,.86)
        for j,t in enumerate(['01   HARBOR','02   MERCADO','03   NORTHGATE']):lettering(t,-3.06,2.57,y+2.25-.25*j,.14,'paper',math.pi)
    else:
        for j in range(5):
            x=1.71+j*.61
            b('sea' if j%2 else 'navy',x,2.35,1.08,.59,.57,2.16)
            b('gold',x+.17,2.04,1.13,.055,.045,.24)
            for r in range(3):b('steel',x,2.05,1.72+r*.08,.33,.04,.022)
 flush('Station rooms 041',root)

col=cols[0]
for j in range(18):
 x=-2.7+.3*(j+.5);t=-3.105+3.16*(j+1)/18
 B('tile',x,-1.82,t-.09,.3,1.87,.18)
 B('gold',x-.13,-1.82,t+.002,.04,1.61,.005)
 for z in [-1.04,-2.58]:
    B('steel',x,z,t+.45,.04,.04,.9)
    n=len(vs);B('oak',x,z,t+.92,.3,.064,.07)
    for v in range(n,len(vs)):
        a,b,c=vs[v];vs[v]=(a,b,c+(a-x)*3.16/5.4)
rect('wall',-2.7,2.7,-.97,-.88,-3.105,.055)
rect('wall',2.62,2.7,-2.76,-.88,-3.105,-.13)
flush('Stair 041',root)
col=cols[1]
for j in range(19):B('steel',-2.7+j*.3,-.92,.6,.04,.04,1.1)
B('oak',0,-.92,1.16,5.45,.09,.075)
B('jade',-2.72,-1.82,.6,.07,1.88,1.1)
B('navy',0,3.86,2.97,7.8,.42,.75)
lettering('PALMERA    /    BUS STATION',0,4.09,2.97,.39)
B('gold',0,3.89,3.39,8,.56,.085)
for k,axis,s,x,w,b,t,_ in q['windows']:
 B('jade',x,3.14,b-.07,w+.3,.32,.135)
 B('jade',x,3.14,t+.07,w+.3,.32,.135)
flush('Station trim 041',root)
q['rooms']=names
(folder/'plan041.json').write_text(json.dumps(M))
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Palmera041.blend'),compress=True)
