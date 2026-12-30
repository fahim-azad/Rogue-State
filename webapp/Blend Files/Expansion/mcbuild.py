import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraRidge.blend'))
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
M=json.loads((folder/'walkplan.json').read_text())
K=P['kits']
t0=time.time()

from mathutils.bvhtree import BVHTree
ctrl={int(o.name[9:12]):o for o in scene.objects if o.name.startswith('Controls ') and 'Level' in o}
doors=[o for o in scene.objects if 'Open' in o]
print('Controls, doors',len(ctrl),len(doors),flush=True)
def arrays(o):
    m=o.data
    v=np.empty(3*len(m.vertices),dtype='f');m.vertices.foreach_get('co',v)
    M=np.asarray(o.matrix_world)
    return (v.reshape(-1,3)@M[:3,:3].T+M[:3,3]).astype('f')
def ends(m,V):
    ids=np.empty(len(m.loops),dtype=np.int32);m.loops.foreach_get('vertex_index',ids)
    a=np.empty(len(m.polygons),dtype=np.int32);m.polygons.foreach_get('loop_start',a)
    p=V[ids]
    return np.minimum.reduceat(p,a),np.maximum.reduceat(p,a),ids,a

import bmesh, time
def split(poly,k,edge,dir):
 inn=[];out=[]
 p=poly[-1];dp=dir*(p[k]-edge)
 for v in poly:
    dv=dir*(v[k]-edge)
    if dp*dv<0:
        cross=p.lerp(v,dp/(dp-dv))
        inn.append(cross);out.append(cross)
    if dv>=0:inn.append(v)
    if dv<=0:out.append(v)
    p,dp=v,dv
 return inn,out
def subtract(poly,b):
 for j in range(3):
    if all(p[j]<=b[j]+.00005 for p in poly) or all(p[j]>=b[j+3]-.00005 for p in poly):return [poly]
 out=[]
 for j in (2,0,1):
    for edge,direction in [(b[j],1),(b[j+3],-1)]:
        poly,other=split(poly,j,edge,direction)
        if len(other)>=3:out.append(other)
        if len(poly)<3:return out
 return out
def change(o,targets):
 if o.data.users>1:o.data=o.data.copy()
 mesh=o.data;bm=bmesh.new();bm.from_mesh(mesh)
 bm.faces.ensure_lookup_table()
 mx=o.matrix_world.copy();inv=mx.inverted_safe()
 orig=list(bm.faces);old=[]
 for j,boxes in targets.items():
    face=orig[j];old.append(face)
    if boxes is None:continue
    polys=[[mx@v.co for v in face.verts]]
    for b in boxes:
        polys=[p for poly in polys for p in subtract(poly,b)]
    for poly in polys:
        v=[]
        for p in poly:
            if not v or (p-v[-1]).length>.00003:v.append(p)
        if len(v)>2 and (v[-1]-v[0]).length<.00003:v.pop()
        if len(v)<3:continue
        part=bm.faces.new([bm.verts.new(inv@p) for p in v])
        part.material_index=face.material_index;part.smooth=face.smooth
        part.copy_from_face_interp(face,True)
 bmesh.ops.delete(bm,geom=old,context='FACES')
 bm.to_mesh(mesh);bm.free();mesh.update()

# Clear the old solid podium only within its own footprint.
cuts=np.array([[106.98,129.0,.264,145.02,151,8.695]])
count=0;total=0
for o in [scene.objects['Meridian | forecourt']]:
 if o.type!='MESH' or o.hide_render or o.hide_viewport or not o.data.polygons:continue
 pts=np.array([tuple(o.matrix_world@Vector(p)) for p in o.bound_box])
 l,h=pts.min(0),pts.max(0)
 mask=(cuts[:,0]<h[0])&(cuts[:,1]<h[1])&(cuts[:,2]<h[2])&(cuts[:,3]>l[0])&(cuts[:,4]>l[1])&(cuts[:,5]>l[2])
 if not mask.any():continue
 V=arrays(o)
 L,H,_,_=ends(o.data,V)
 targets={}
 for b in cuts[mask]:
    ix=np.where((L[:,0]<b[3]-.00005)&(L[:,1]<b[4]-.00005)&(L[:,2]<b[5]-.00005)&(H[:,0]>b[0]+.00005)&(H[:,1]>b[1]+.00005)&(H[:,2]>b[2]+.00005))[0]
    if not len(ix):continue
    full=((L[ix]>=b[:3]).all(axis=1)&(H[ix]<=b[3:]).all(axis=1))
    for j in ix[full]:targets[int(j)]=None
    for j in ix[~full]:
        group=targets.setdefault(int(j),[])
        if group is not None:group.append(b)
 if targets:
    change(o,targets);total+=len(targets);count+=1
    if count%100==0:print(count,total,round(time.time()-t0,1),flush=True)

root=ctrl[33];q=M[32]
prev=list(root.children)
remove=[o for o in scene.objects if o.name.startswith(('Meridian | level','Meridian | setback'))]
remove+=[o for o in prev if not o.name.startswith(('Office','Room ','Street door','Cab ','Lift '))]
# Earlier placeholder under this podium includes a second shell and phantom glazing.
for ob in scene.objects:
 if ob.type=='MESH' and ob.name.startswith('L_'):
    pts=[ob.matrix_world@Vector(v) for v in ob.bound_box]
    if abs(sum(v.x for v in pts)/8-126)<19 and abs(sum(v.y for v in pts)/8-140)<10 and max(v.z for v in pts)<8.3:remove.append(ob)
prev=[o for o in prev if o not in remove]
bpy.data.batch_remove(ids=remove)
palette={k:bpy.data.materials['Fit | '+k] for k in ['wall','wood','edge','glass','gold','slate','steel','tile','green']}
def finish(key,c):
 m=bpy.data.materials.new('Court | '+key);m.diffuse_color=(*c,1);palette[key]=m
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
bs.inputs['Emission Strength'].default_value=4.2
floor=[.2714,4.4714]+[start+j*3.5+.09 for start,n in [(8.69,5),(26.62,13),(72.55,7),(97.48,3)] for j in range(n)]+[108.34]
layers=q['layers'];windows=[];runs=[];sizes=[]
for k,layer in enumerate(layers):
 old,h,keys=layer
 y=round(floor[k]-.18,5);H=round(floor[k+1]-floor[k],5)
 for ob in prev:
    if ob.name.startswith(('Room ','Office','Lift ')) and abs(ob.location.z-old)<.03:
        ob.location.z=y+(.014 if ob.name.startswith('Room ') else 0)
        if ob.name.startswith('Room '):ob.scale.z=.978
        if ob.name.startswith('Office'):ob.scale.z=1
        if ob.name.startswith('Lift '):
            ob.location.y=3.07
            ob.scale.x=.83
            sign=-1 if ob.location.x<0 else 1
            ob.animation_data.drivers[0].driver.expression=f'{sign*.83}*(.42+.80*max(0,1-abs(v-{k})*6))'
 layer[:2]=[y,H]
# Lift stays still for door travel, closes before departure, opens after arrival.
cab=scene.objects['Cab 033'];cab.scale=(.83,.92,.96);cab.location.y=4.44-9.11*.92
root['Travel']=0.
drv=root.driver_add('["Travel"]').driver
var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
drv.expression='floor(v)+min(max((v-floor(v)-.14)/.72,0),1)'
cab.animation_data.drivers[0].driver.variables[0].targets[0].data_path='["Travel"]'
cab.animation_data.drivers[0].driver.expression='0.0914+4.2*v+.1086*max(v-1,0)-.8086*max(v-2,0)+.43*(min(max(v-6,0),1)+min(max(v-19,0),1)+min(max(v-26,0),1))'
for o in prev:
 if o.name.startswith('Lift '):
    drv=o.animation_data.drivers[0].driver
    drv.expression=drv.expression.replace('*6)','*8)')
door=scene.objects['Street door 033']
door.location.y=-10.54
door.scale.x=.92
door.animation_data.drivers[0].driver.expression='1.92*v*v*(3-2*v)'
sx=13.42/21;sy=11.4/15.6
def rect(m,x,X,z,Z,y,H):
 if X>x and Z>z:B(m,(X+x)/2,(Z+z)/2,y+H/2,X-x,Z-z,H)
def floorplate(x,X,z,Z):rect('tile',x,X,z,Z,y-.16,.16)
for k,(y,H,keys) in enumerate(layers):
 col=next(c for c in bpy.data.collections if c.name.startswith(f'033 | {k} ·'))
 W,D=(19,10) if k<2 else (18,9) if k<7 else (15,8) if k<20 else (11,7) if k<27 else (7,6)
 sizes.append((W,D))
 # Continuous slabs with separate 2.2m lift and dogleg stair voids.
 floorplate(-W,W,-3,D)
 floorplate(-W,W,-D,-5.85)
 floorplate(-W,-1.1,-5.85,-3)
 floorplate(1.1,2.4,-5.85,-3)
 floorplate(6.63,W,-5.85,-3)
 if not k:floorplate(2.4,6.63,-5.85,-3)
 if k in (2,7,20,27):
    pw,pd=sizes[k-1]
    for s in [-1,1]:
        B('slate',s*(pw+W)/2,0,y-.123,pw-W,2*pd,.166)
        B('slate',0,s*(pd+D)/2,y-.123,2*W,pd-D,.166)
 if k==29:rect('slate',-W,W,-D,D,y+H-.18,.18)
 # Spandrels and piers follow the original 2m Art Deco grid.
 for axis in [0,1]:
    span,dep=(W,D) if axis else (D,W)
    for s in [-1,1]:
        def wall(m,u,t,v,w,d,h):
            if axis:B(m,u,s*(dep+t),y+v,w,d,h)
            else:B(m,s*(dep+t),u,y+v,d,w,h)
        for j in range(span):
            u=2*j-span+1
            entry=axis and s==1 and not k and abs(u)<.01
            blank=(not axis and W==7 and abs(u)<2) or (axis and s==-1 and abs(u)<1.51) or (k==1 and axis and abs(u)<11)
            blank=blank or (k==1 and not axis and abs(u)==7) or (k==0 and ((axis and s==1 and u==2) or (not axis and abs(u)==7))) or (k>=27 and axis and s==-1 and u>=4)
            if entry:
                wall('slate',u,0,(H+2.44)/2,2,.25,H-2.44)
                continue
            if blank:wall('jade',u,0,H/2,2,.24,H)
            else:
                bot=.84;top=min(3.12,H-.32)
                wall('jade',u,0,bot/2,2,.24,bot)
                wall('jade',u,0,(H+top)/2,2,.24,H-top)
                wall('glass',u,0,(bot+top)/2,1.76,.015,top-bot)
                wall('bronze',u,.16,.675,1.5,.075,.095)
                wall('edge',u,-.082,bot,1.76,.25,.064)
                wall('slate',u,.035,top-.4,1.76,.072,.055)
                windows.append([k,axis,s,u,1.62,y+bot,y+top,dep])
        for j in range(span+1):
            u=2*j-span
            narrow=axis and s==1 and k==0 and abs(u)==1
            wall('jade',u,.07,H/2,.14 if narrow else .38,.41,H)
            if j%3==0 and not narrow:wall('bronze',u,.32,H/2,.075,.11,H)
 if k in (1,6,19,26,29):
    for s in [-1,1]:
        for m,dh,e,h in [('jade',-.36,.70,.42),('bronze',-.15,.81,.12)]:
            B(m,0,s*(D+e/2),y+H+dh,2*W+2*e,e,h)
            B(m,s*(W+e/2),0,y+H+dh,e,2*D,h)
 if k==1:
    for s in [-1,1]:
        B('jade',0,s*10.26,y+2.52,22,.46,2.15)
        for z in [1.57,3.47]:B('bronze',0,s*10.505,y+z,21.97,.07,.047)
        letters=bpy.data.curves.new('Court marquee','FONT')
        letters.body='M E R I D I A N    •    1 9 2 9' if s==1 else 'M E R I D I A N'
        letters.align_x='CENTER';letters.align_y='CENTER';letters.size=1.55;letters.extrude=.034
        letters.materials.append(palette['luminous'])
        obj=link(letters,'Court marquee',root,(0,-s*10.54,y+2.52))
        obj.rotation_euler=(math.pi/2,0,0 if s==1 else math.pi)
 if not k:
    B('bronze',.96,10.35,y+2.49,4.02,.56,.11)
    for s in [-1,1]:B('slate',s*.97,10.3,y+1.22,.075,.32,2.44)
    B('slate',0,10.19,y-.045,2.12,.72,.083)
    for s in [-1,1]:B('bronze',s*.966,10.08,y+1.22,.064,.25,2.44)
    for j in range(3):B('carpet',0,8.3-j*.5,y+.012,1.78,.49,.023)
 # Office partition walls, frames, perimeter desks.

 def part(x,X,z,Z,base=0,top=None,m='wall'):
    rect(m,x,X,z,Z,y+base,(H if top is None else top)-base)
 for s in (-1,1):
    a=s*1.5*sx;mid=4.8*sy;hw=.77*sy
    for lo,hi in [(-2.01,mid-hw),(mid+hw,D-.1)]:
        part(a-.055,a+.055,lo,hi)
        part(a-.07,a+.07,lo,hi,0,.12,'wood')
    part(a-.055,a+.055,mid-hw,mid+hw,2.24)
    for t in [-1,1]:B('wood',a,mid+t*(hw+.025),y+1.13,.143,.05,2.26)
    B('wood',a,mid,y+2.26,.143,2*hw+.09,.065)
    b=2.25*sy
    def section(x,X,z,Z,base=0,top=None,m='wall'):part(*sorted((s*x,s*X)),z,Z,base,top,m)
    for x,X in [(1.5,2.43),(3.97,8.03),(9.57,10.5)]:section(x*sx,X*sx,b-.052,b+.052)
    for dx in [3.2,8.8]:
        section((dx-.77)*sx,(dx+.77)*sx,b-.053,b+.053,2.24)
        B('wood',s*dx*sx,b,y+2.26,1.64*sx,.148,.064)
        for t in [-1,1]:B('wood',s*(dx+t*.81)*sx,b,y+1.13,.05,.148,2.26)
    section(6.7*sx-.05,6.7*sx+.05,-2.01,b)
    section(6.66,6.75,-2.01,b)
    section(.96,6.75,-2.05,-1.95)
    for x,z in [(2.8,.1),(5.5,.12),(4.5,3.85)]:
        B('luminous',s*x,z,y+H-.20,1.05,.45,.089)
    if W>7:
        for j in range(int((W-7.9)/2.2)):
            x=s*(8.23+2.2*j)
            for z in [-D+1.12,D-1.12]:
                B('oak',x,z,y+.748,1.82,.81,.067)
                for u in [-.78,.78]:B('slate',x+u,z,y+.36,.064,.67,.72)
                B('ink',x,z,y+1.09,.72,.065,.45)
                B('steel',x,z,y+.87,.075,.06,.19)
                a=1 if z<0 else -1
                B('screen',x,z+a*.04,y+1.09,.67,.02,.393)
                B('slate',x,z+a*.26,y+.794,.48,.16,.025)
                B('steel',x,z+a*.87,y+.23,.095,.095,.46)
                B('ink',x,z+a*.87,y+.04,.47,.47,.06)
                B('jade',x,z+a*.87,y+.46,.51,.5,.092)
                B('jade',x,z+a*1.1,y+.736,.51,.074,.53)
                B('luminous',x,z+a*.42,y+H-.20,1.5,.36,.086)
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
 if k<29:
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
 if k==29:B('steel',2.38,-3.73,y+.55,.077,1.36,1.1)
 for sign in [-1,1]:
    B('luminous',sign*4.25,4.74,y+H-.214,2.31,.24,.1)
    B('luminous',sign*4.37,-.28,y+H-.214,1.64,.27,.1)
 B('luminous',0,.5,y+H-.20,.48,2.3,.091)
 B('luminous',0,4.5,y+H-.20,.48,1.8,.091)
 B('luminous',1.75,-4.36,y+H-.21,.42,1.62,.08)
 B('luminous',0,7.5 if D>8 else 2.6,y+H-.21,.38,1.1,.085)
 flush(f'Meridian fit {k:02}',root)
# Outside pull and car sill travel with their respective moving objects.
col=root.users_collection[0]
for h in [.82,1.39]:B('gold',-.7,.11,h,.06,.14,.055)
B('gold',-.7,.176,1.105,.055,.06,.63)
flush('Court outside pull',door)
# Cabin safety screens remain shut during travel.
for sign in [-1,1]:
 B('steel',0,0,1.144,.834,.043,2.29)
 B('bronze',sign*.39,0,1.12,.035,.05,2.24)
 leaf=flush('Court cabin screen',cab)
 leaf.location.y=7.66
 drv=leaf.driver_add('location',0).driver
 var=drv.variables.new();var.name='v';var.targets[0].id=root;var.targets[0].data_path='["Level"]'
 drv.expression=f'{sign}*(.42+.80*max(0,1-abs(v-round(v))*8))'
q['windows']=windows;q['sizes']=sizes;q['flights']=runs
(folder/'courtPlan.json').write_text(json.dumps(M))
bpy.context.view_layer.update()
print('Court',len(windows),len(runs),len(root.children),flush=True)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraCourt.blend'),compress=True)
