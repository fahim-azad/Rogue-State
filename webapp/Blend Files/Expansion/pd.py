import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraCourt.blend'))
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
M=json.loads((folder/'courtPlan.json').read_text())
K=P['kits']
t0=time.time()

from mathutils.bvhtree import BVHTree
ctrl={int(o.name[9:12]):o for o in scene.objects if o.name.startswith('Controls ') and 'Level' in o}
doors=[o for o in scene.objects if 'Open' in o]
print('Controls, doors',len(ctrl),len(doors),flush=True)

root=ctrl[34];q=M[33];root.rotation_euler.z=0
root['Public entrance']='South canopy';root['Staff entrance']='North'
q.update(w=40.56,d=22.6,width=40.56,front=11.3)
cols=[next(c for c in bpy.data.collections if c.name.startswith('034 | '+str(k)+' ·')) for k in range(3)]
pivot=bpy.data.meshes['Oak | jamb pivot']
portal=scene.objects['Street door 034'].data
prev=list(root.children)
remove=[o for o in prev if not o.name.startswith(('Cab ','Lift '))]
for o in scene.objects:
 if o.name in ['L_Main','L_Atrium','L_WinU_8.2','L_WinU_11.0','L_WinU_-8.2','L_WinU_-11.0']:remove.append(o)
bpy.data.batch_remove(ids=remove)
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Station | '+key);m.diffuse_color=(*c,1);palette[key]=m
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
    ob=link(curve,'PS | '+words,root,(x,-z,v));ob.rotation_euler=(math.pi/2,0,angle)
def drive(o,path,ax,expr,source,key):
    d=o.driver_add(path,ax).driver
    var=d.variables.new();var.name='v';var.targets[0].id=source;var.targets[0].data_path='["'+key+'"]';d.expression=expr
def panel(name,mesh,p,x,z,a,ang,turn,shift=0):
    ob=link(mesh,name,root,(x,-z,y+.014),(a,.94,.967 if turn else .995),ang)
    ob['Open']=0.;ob.id_properties_ui('Open').update(min=0,max=1)
    if turn:drive(ob,'rotation_euler',2,f'{ang}+{turn}*v*v*(3-2*v)',ob,'Open')
    else:drive(ob,'location',0,f'{x}+{shift}*v*v*(3-2*v)',ob,'Open')
    return ob
runs=[];windows=[];sizes=[];W=20.28;D=11.3
names=[
['Public reception','Interview suite','Visitor washroom','Records counter','Archive','Staff washroom'],
['Operations office','Case review','Staff washroom','Briefing room','Training supplies','Changing room'],
['Administration','Supervisor office','Staff washroom','Meeting room','Staff break room','Staff washroom']]
q['rooms']=names
for k,(y,h,keys) in enumerate(q['layers']):
 q['layers'][k][2]=[names[k][0],names[k][3]]
 col=cols[k];col.name=f'034 | {k} · '+['Public services','Operations','Administration'][k]
 for s,kind in [(-1,'public'),(1,'staff')]:
    if k:continue
    face=-s
    door=panel('Street door 034' if face>0 else 'Staff door 034',portal,root,0,face*11.84,.98,0 if face>0 else math.pi,0,face*2.14)
    B('gold',-.72,.148,1.16,.053,.062,.64)
    for t in [.89,1.43]:B('gold',-.72,.1,t,.049,.115,.055)
    flush('Station pull '+kind,door)
 # Three independent leaf pairs with a shared car that pauses while doors operate.
 for ob in [ob for ob in root.children if ob.name.startswith('Lift ') and abs(ob.location.z-y)<.01]:
    ob.location.y=6.07;ob.scale.x=.83
    sign=1 if ob.location.x>0 else -1
    ob.animation_data.drivers[0].driver.expression=f'{sign*.83}*(.42+.80*max(0,1-abs(v-{k})*8))'
cab=scene.objects['Cab 034'];cab.scale=(.83,.92,.96);cab.location.y=7.44-9.11*.92
cab.animation_data.drivers[0].driver.expression='.1232+3.81815*(floor(v)+min(max((v-floor(v)-.14)/.72,0),1))'
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.035,.05,2.24)
 leaf=flush('Station cabin screen',cab)
 leaf.location.y=7.66
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'

def rect(m,x,X,z,Z,y,H):
 if X>x and Z>z:B(m,(X+x)/2,(Z+z)/2,y+H/2,X-x,Z-z,H)
def floorplate(x,X,z,Z):rect('tile',x,X,z,Z,y-.16,.16)
def box(m,x,z,h,w,d,t):B(m,x,z,y+h,w,d,t)
def wall(x,X,z,Z,a=0,b=None,m='wall'):
 rect(m,x,X,z,Z,y+a,(H if b==None else b)-a)
def chair(x,z,s=1):
 box('navy',x,z,.47,.54,.52,.12)
 box('sea',x,z+.238*s,.744,.54,.077,.57)
 for a in (-.206,.206):
    for b in (-.195,.195):box('steel',x+a,z+b,.23,.04,.043,.46)
def desk(x,z,pc=True):
 box('oak',x,z,.764,1.85,.88,.064)
 for a in [-.81,.81]:box('navy',x+a,z,.38,.07,.79,.76)
 chair(x,z+.87)
 if pc:
    box('steel',x,z,1,.087,.08,.45)
    box('ink',x,z,1.22,.74,.075,.48)
    box('screen',x,z+.045,1.22,.67,.024,.409)
    box('ink',x,z+.27,.81,.53,.2,.024)
    box('paper',x+.57,z,.81,.34,.43,.038)
def locker(x,z,count):
 for j in range(count):
    X=x+j*.78
    box('steel',X,z,1.09,.755,.6,2.18)
    for row in range(4):
        t=.302+row*.52
        box('paper',X,z+.31,t,.7,.04,.478)
        box('navy',X,z+.342,t+.078,.25,.042,.058)
        box('steel',X,z+.343,t-.063,.155,.023,.063)
def table(x,z,N):
 box('oak',x,z,.762,N*.83,1.23,.088)
 for e in [-1,1]:
    box('navy',x+e*(N*.415-.35),z,.37,.117,.97,.74)
    for j in range(N):
        v=x+(j-(N-1)/2)*.81
        chair(v,z+e*1.04,e)
        box('paper',v,z+e*.38,.813,.31,.32,.014)
def wash(x):
 # Two enclosed stalls with open passageways, vanity and mirrors.
 for a in [-1,1]:
    u=x+a*1.23
    box('edge',u,-3.67,.424,.68,.81,.82)
    box('edge',u,-3.99,.93,.62,.21,.43)
    box('steel',u,-3.87,1.04,.12,.07,.035)
    # Privacy leaves swing out towards the washroom aisle with a recessed latch.
    front=u-.53
    for edge in [-1,1]:box('sea',u+edge*.859,-1.93,1.14,.62,.072,2.07)
    if vs:flush('Station fit '+str(k)+' fixed',root)
    B('sea',.531,0,1.122,1.062,.054,2.012)
    B('steel',.926,.054,1.09,.123,.071,.115)
    leaf=flush(f'Washroom leaf {k} {u}',root)
    leaf.location=(front,1.93,y)
    leaf['Open']=0.;leaf.id_properties_ui('Open').update(min=0,max=1)
    drive(leaf,'rotation_euler',2,'-1.5707963*v*v*(3-2*v)',leaf,'Open')
 for a in [-2.42,0,2.42]:
    box('sea',x+a,-3.17,1.11,.083,2.47,2.12)
 s=1 if x>0 else -1
 for p in [16.64,18.31]:
    box('navy',s*p,2,.427,1.48,.84,.84)
    box('edge',s*p,2,.876,1.57,.93,.095)
    box('steel',s*p,2.3,1.043,.075,.064,.31)
    box('steel',s*p,2.17,1.178,.078,.26,.071)
    box('frost',s*p,2.49,1.62,1.44,.05,.96)
for k,(y,H,_) in enumerate(q['layers']):
 col=cols[k];sizes.append((W,D))
 floorplate(-W,W,-6,D)
 floorplate(-W,W,-D,-8.85)
 floorplate(-W,-1.1,-8.85,-6);floorplate(1.1,2.4,-8.85,-6);floorplate(6.63,W,-8.85,-6)
 if not k:floorplate(2.4,6.63,-8.85,-6)
 if k==2:rect('wall',-W,W,-D,D,y+H-.18,.18)
 # Rebuild all four elevations around measured openings, preserving canopy and vertical fins.
 for axis in (0,1):
    span,dep=(W,D) if axis else (D,W)
    for s in (-1,1):
        def p(m,u,t,h,w,d,v):
            if axis:box(m,u,(dep+t)*s,h,w,d,v)
            else:box(m,(dep+t)*s,u,h,d,w,v)
        bays=[]
        if axis:
            for sign in [-1,1]:
                for center,wid in [(3.28,2.85),(6.89,3.16),(9.93,1.95),(13.93,2.38),(18.22,2.4)]:
                    if s<0 and center<7.1:continue
                    if k==0 and s==1 and sign==1 and center==3.28:continue
                    bays.append((center*sign,wid,.94,2.99))
            if not k:bays.append((0,2.04,0,2.39))
            else:bays.append((0,2.15,1.09,2.87))
        else:
            for center in [-9,-6,-2.95,.64,4.48,7.15,9.75]:
                if -4<center<2:continue
                bays.append((center,2.03,.99,2.87))
        cursor=-span
        for u,width,lo,hi in sorted(bays):
            left=u-width/2;right=u+width/2
            p('linen',(cursor+left)/2,0,H/2,left-cursor,.245,H)
            p('linen',u,0,lo/2,width,.245,lo)
            p('linen',u,0,(H+hi)/2,width,.245,H-hi)
            cursor=right
            if lo==0:
                for j in [-1,1]:p('navy',u+j*1.041,.133,1.22,.11,.49,2.44)
                p('navy',s*1.05,.36,2.475,4.38,.59,.14)
                p('gold',s*1.05,.668,2.475,4.39,.03,.033)
                p('tile',0,.52,-.032,2.32,1.23,.064)
                p('steel',0,1.31,-.084,2.44,.41,.067)
                continue
            windows.append([k,axis,s,u,width,y+lo,y+hi,dep])
            p('glass',u,.012,(lo+hi)/2,width,.019,hi-lo)
            for j in [-1,0,1]:p('navy',u+j*(width/2-.031),0,(lo+hi)/2,.066,.196,hi-lo)
            for v in [lo,hi-.32,hi]:p('navy',u,.034,v,width,.15,.072)
            p('edge',u,.074,lo-.054,width+.17,.39,.099)
        p('linen',(span+cursor)/2,0,H/2,span-cursor,.245,H)
        p('navy',0,.09,.26,span*2,.14,.4) if k or not axis else None
        p('steel',0,.12,H-.16,span*2,.21,.21)
 if k==1:
    box('navy',0,11.51,.84,17.55,.41,1.48)
    box('gold',0,11.741,.176,17.55,.06,.052)
    lettering('PALMERA    •    POLICE',0,11.75,.84+y,1.06,'luminous')
 if k==0:
    box('navy',0,-11.51,2.95,5.44,.36,.62)
    lettering('STAFF   ENTRANCE',0,-11.71,y+2.95,.36,'luminous',math.pi)

 # Central corridor and two suites per floor. Pivot clear of the frame.
 for s in (-1,1):
    side=int(s>0);x=s*2.18
    a=6.2
    for l,h in [(-4.51,a-.6),(a+.6,11.22)]:
        wall(x-.083,x+.083,l,h)
        wall(x-.094,x+.094,l,h,0,.16,'navy')
    wall(x-.08,x+.08,a-.6,a+.6,2.226)
    for j in [-1,1]:box('oak',x,a+j*.621,1.11,.21,.052,2.22)
    box('oak',x,a,2.245,.21,1.3,.065)
    panel(f'Room 034 · {k} suite {side}',pivot,root,x,a+.57,.76,math.pi/2,-s*math.pi/2)
    box('navy',x-s*.095,7.85,1.67,.055,1.67,.32)
    lettering(names[k][side*3].upper(),x-s*.129,7.85,y+1.67,.126,'edge',-s*math.pi/2)
    def part(x,X,z,Z,base=0,top=None,m='wall'):
        wall(*sorted((s*x,s*X)),z,Z,base,top,m)
    part(2.1,20.21,-4.58,-4.44)
    part(10.83,10.97,-4.51,2.6)
    for l,h in [(2.18,4.4),(5.6,13.4),(14.6,20.21)]:part(l,h,2.52,2.68)
    for idx,dx in enumerate((5,14)):
        part(dx-.6,dx+.6,2.52,2.68,2.226)
        box('oak',s*dx,2.6,2.244,1.3,.196,.065)
        for j in (-1,1):box('oak',s*dx+j*.621,2.6,1.11,.052,.21,2.22)
        panel(f'Room 034 · {k} {names[k][side*3+1+idx]}',pivot,root,s*dx-.57,2.6,.76,0,math.pi/2)
        box('navy',s*dx,2.696,2.57,2.48,.065,.345)
        lettering(names[k][side*3+idx+1].upper(),s*dx,2.739,y+2.57,.164)
    for dx in [5.35,10.15,15.66,18.86]:
        for z in [-7.66,-.25,4.67,9.19]:
            if z< -6 and dx<8 and s>0:continue
            box('luminous',s*dx,z,H-.23,2.21,.495,.087)
    if k==0:
        # Matching low service bays, forms, queuing seats and visitor information.
        part(6.34,7.14,4.06,9.45,0,.98,'navy')
        part(6.21,7.22,3.99,9.51,.98,1.058,'oak')
        for z in [4.66,7.32]:
            box('ink',s*6.79,z,1.37,.13,.81,.5)
            box('steel',s*6.79,z,1.16,.1,.11,.21)
            box('paper',s*6.45,z+.65,1.08,.32,.51,.034)
        for j in range(4):chair(s*(10+j*.85),9.75)
        if s<0:
            table(-7,-1.05,3)
            desk(-15.6,7.1)
        else:
            locker(6.27,-3.93,5)
            locker(15,3.26,6)
            desk(8.74,-.73)
        box('navy',s*9.34,2.77,1.74,4.5,.102,1.16)
        lettering('VISITOR INFORMATION' if s<0 else 'PUBLIC RECORDS',s*9.34,2.847,y+1.89,.238)
        box('gold',s*9.34,2.856,1.49,3.83,.04,.05)
    elif k==1:
        if s<0:
            for a in [7.9,10.7,16.75]:
                for z in [4.41,8.42]:desk(-a,z)
            table(-6.8,-1,4)
        else:
            for j in range(3):
                for h in range(6):chair(8.3+h*1.04,5.17+j*1.84)
            box('navy',10,2.83,1.88,4.69,.2,2.24)
            box('screen',10,2.95,1.9,4.41,.059,1.94)
            lettering('BRIEFING    /    01',10,3.0,y+1.91,.32)
            locker(2.75,-4,9)
            locker(11.7,-4,10)
            box('oak',16,-.85,.47,4,.58,.14)
            for x in (14.4,17.6):box('steel',x,-.85,.23,.12,.44,.46)
    else:
        if s<0:
            for a in [7.64,10.23,16.41]:
                for z in [4.47,8.53]:desk(-a,z)
            desk(-7,-1.28)
            locker(-9.9,-4,8)
        else:
            table(11,7,8)
            table(7,-.32,3)
            box('oak',7,-3.84,.5,6.31,.89,1)
            box('edge',7,-3.84,1.03,6.34,.94,.074)
            box('steel',9.03,-3.84,1.34,.69,.55,.58)
    if s<0 or k==0:wash(s*15.52)
    elif k==2:
        locker(11.65,-4,10)
        locker(16.24,1.96,4)
    # Perimeter work areas and rear storage keep a clear cross passage.
    for j in range(3):desk(s*(9+3.27*j),-7.24)
 # Service riser and lift.
 startCore=len(vs)
 # Rear shaft and lobby. Cab doors line up with the landing at each numbered stop.
 for s in [-1,1]:
    B('slate',s*1.112,-4.425,y+H/2,.117,2.85,H)
    B('steel',s*.922,-2.962,y+H/2,.45,.09,H)
    B('bronze',s*.716,-2.898,y+1.13,.045,.075,2.26)
 B('steel',0,-3.076,y-.026,1.63,.165,.052)
 B('slate',0,-5.805,y+H/2,2.27,.105,H)
 B('steel',0,-2.96,y+(H+2.24)/2,1.46,.113,H-2.24)
 B('ink',0,-2.89,y+2.48,.62,.063,.296)
 B('bronze',-.92,-2.895,y+1.18,.11,.07,.27)
 # Seven segment landing indicators face the hall.
 for digit,off in zip(f'{k:02}',[-.092,.092]):
    for code,xx,zz in [('a',0,.092),('b',.052,.046),('c',.052,-.046),('d',0,-.092),('e',-.052,-.046),('f',-.052,.046),('g',0,0)]:
        if code in ['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][int(digit)]:
            B('gold',off+xx,-2.85,y+2.48+zz,.014 if xx else .103,.02,.084 if xx else .014)
 # Protected opening with return flight. Rails and nosings follow each tread.
 for z in (-3.04,-5.8):B('wall',4.52,z,y+H/2,4.25,.084,H)
 B('wall',6.58,-4.42,y+H/2,.095,2.8,H)
 if k<2:
    N=math.ceil(H/.37);run=3.11/N;rise=H/(2*N)
    runs.append([k,N,run,rise])
    rect('tile',5.51,6.55,-5.77,-3.08,y+H/2-.14,.14)
    for flight,z in enumerate([-3.75,-5.09]):
        for j in range(N):
            x=2.4+run*(j+.5) if not flight else 5.51-run*(j+.5)
            t=y+rise*(flight*N+j+1)
            B('tile',x,z,t-rise/2,run,1.33,rise)
            B('bronze',x+(-1 if not flight else 1)*(run/2-.017),z,t+.002,.034,1.26,.006)
            for edge in [-.609,.609]:
                B('slate',x,z+edge,t+.45,.036,.036,.91)
                start=len(vs)
                B('wood',x,z+edge,t+.92,run+.008,.061,.066)
                for vi in range(start,len(vs)):
                    xx,zz,hh=vs[vi];vs[vi]=(xx,zz,hh+(xx-x)*rise/run*(1 if flight==0 else -1))
    B('steel',3.96,-4.42,y+H/2,3.12,.05,H)
 if k==2:B('steel',2.38,-3.73,y+.55,.077,1.36,1.1)

 for vi in range(startCore,len(vs)):
    xx,zz,hh=vs[vi];vs[vi]=(xx,zz+3,hh)
 for z in [-10,-4.85,0,4,8.1]:
    box('luminous',0,z,H-.23,.56,1.62,.091)
 box('luminous',1.79,-7.4,H-.23,.51,1.85,.091)
 # Floor directory and a continuous chair rail.
 for s in (-1,1):
    for lo,hi in [(-4.5,5.6),(6.8,11.16)]:
        box('oak',s*2.082,(lo+hi)/2,.943,.04,hi-lo,.083)
    box('navy',s*2.056,1.5,1.84,.069,2.31,1.38)
    for row,words in enumerate(['02   ADMINISTRATION','01   OPERATIONS','00   PUBLIC SERVICES']):
        lettering(words,s*2.01,1.5,y+2.176-row*.34,.159,'gold' if k==2-row else 'edge',-s*math.pi/2)
    if k<2 and s<0:
        box('oak',s*6.73,-4.408,1.76,4.41,.078,1.7)
        box('paper',s*6.73,-4.321,1.76,4.24,.041,1.54)
        for j in range(4):
            box('steel',s*6.73,-4.286,2.19-j*.24,3.84,.016,.01)
    if s>0 and k<2:
        box('navy',6.7,-4.392,2.74,4.18,.082,.42)
        lettering('ARCHIVE    /    A' if not k else 'TRAINING SUPPLIES',6.7,-4.34,y+2.74,.22)
    if k==2 and s==1:
        box('navy',10,2.757,1.88,4.55,.12,1.75)
        box('screen',10,2.837,1.88,4.35,.06,1.56)
        lettering('PALMERA   /   CITY SERVICES',10,2.89,y+1.87,.215)
 # Finish the underside of the unused ground-level return.
 if k==0:
    box('wall',2.47,-8.09,1.63,.12,1.31,3.26)
 box('navy',4.5,-5.94,1.67,3.75,.067,.54)
 lettering('STAIRS   ›   '+str(k).zfill(2),4.5,-5.89,y+1.68,.28)
 for s in [-1,1]:
    for z in [-1,3.51,9.39]:
        box('navy',s*2.055,z,1.97,.12,.16,1.21)
        box('luminous',s*1.976,z,1.97,.065,.134,.81)
 # Flush transition plates on both sides of the main corridor.
 for sign in (-1,1):
    box('steel',sign*2.18,6.2,.005,.24,1.2,.009)
    for xx in (5,14):box('steel',sign*xx,2.6,.005,1.2,.23,.009)
    if k==0:
        # Fixed weather stop on the closing jamb, clear of the sliding return.
        box('navy',-sign*1.021,sign*11.73,1.19,.075,.29,2.38)
        box('steel',0,sign*11.74,.007,2.06,.37,.014)
 if k==2:
    for xx in (5.32,6.76,8.2):
        box('oak',xx,-4.186,2.21,1.418,.485,.97)
        for j in (-1,1):
            box('linen',xx+j*.345,-3.929,2.21,.68,.032,.91)
            box('steel',xx+j*.065,-3.89,2.04,.037,.049,.21)
    box('ink',9.03,-3.547,1.34,.55,.027,.403)
    box('steel',9.22,-3.518,1.34,.027,.034,.28)
    box('steel',5.18,-3.76,1.076,.91,.491,.029)
    box('steel',5.18,-4.04,1.214,.046,.049,.30)
    box('steel',5.18,-3.92,1.353,.046,.27,.046)
 box('carpet',0,2.4,.009,3.8,16.21,.017)
 for s in [-1,1]:box('bronze',s*1.76,0,.019,.041,21.2,.008)
 flush('Station fit '+str(k),root)
q['windows']=windows;q['sizes']=sizes;q['flights']=runs
(folder/'stationPlan.json').write_text(json.dumps(M))
bpy.context.view_layer.update()
print('PS',len(windows),len(runs),len(root.children),flush=True)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraStation.blend'),compress=True)
