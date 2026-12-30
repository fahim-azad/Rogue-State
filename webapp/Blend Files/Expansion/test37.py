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
def pose(o):return Vector((*o.location,o.rotation_euler.z))
old=[pose(o) for o in doors]
progress=[]
for v in [.25,.5,.75]:
 for o in doors:o['Open']=v;o.update_tag()
 bpy.context.view_layer.update()
 progress.append([(pose(o)-x).length for o,x in zip(doors,old)])
for o in doors:o['Open']=1.;o.update_tag()
cars={o.parent.name:o for o in scene.objects if o.parent and o.name.startswith(('Cab ','Service lift'))}
pairs=collections.defaultdict(list)
for o in scene.objects:
 if o.name.startswith('Lift ') and o.parent:
    pairs[o.parent.name,round(o.location.z,3)].append(o)
leaves=[]
screens=[o for o in scene.objects if o.name.startswith('Court cabin screen')]
pscreens=[o for o in scene.objects if o.name.startswith('Station cabin screen')]
stationMotion=[]
motion=[]
stops=[];count=0
for k in range(max(len(q['layers']) for q in M)):
 active=[q for q in M if k<len(q['layers'])]
 for q in active:
    o=ctrl[q['id']];o['Level']=float(k+q['base']);o.update_tag()
 bpy.context.view_layer.update()
 for q in active:
    cab=cars.get(ctrl[q['id']].name)
    if q['id']!=96:
        pair=pairs[ctrl[q['id']].name,round(float(np.float32(q['layers'][k][0])),3)]
        if len(pair)!=2 or any(abs(abs(t.location.x/t.scale.x)-1.22)>.001 for t in pair):leaves.append((q['id'],k))
    count+=1
    if cab is None or abs(cab.location.z-q['layers'][k][0])>.004:stops.append([q['id'],k])
    if q['id']==35:
        screens35=[o for o in cab.children if o.name.startswith('Shop cabin')]
        if len(screens35)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in screens35):stationMotion.append([35,k])
        for dx in [-.48,.48]:
            for ht in [.21,1.75]:
                if scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((-304+dx,-31.73,q['layers'][k][0]+.18+ht)),Vector((0,-1,0)),distance=1.88)[0]:stationMotion.append([35,k,'boarding'])
    if q['id']==36:
        screens36=[o for o in cab.children if o.name.startswith('Shop cabin')]
        if len(screens36)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in screens36):stationMotion.append([36,k])
        for dx in [-.48,.48]:
            for ht in [.21,1.75]:
                if scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((-214+dx,-40.05,q['layers'][k][0]+.18+ht)),Vector((0,-1,0)),distance=1.88)[0]:stationMotion.append([36,k,'boarding'])
    if q['id']==37:
        screens37=[o for o in cab.children if o.name.startswith('Hospital cabin')]
        if len(screens37)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in screens37):stationMotion.append([37,k])
        for dx in [-.48,.48]:
            for ht in [.21,1.75]:
                if scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((42+dx,-43.08,q['layers'][k][0]+.18+ht)),Vector((0,-1,0)),distance=1.88)[0]:stationMotion.append([37,k,'boarding'])
    if q['id']==34:
        car=ctrl[34];gy=q['layers'][k][0]+.18
        for dx in [-.34,.34]:
            for ht in [.21,1.77]:
                hit,pt,n,face,ob,m=scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((-126+dx,54.44,gy+ht)),Vector((0,1,0)),distance=1.82)
                if hit:stationMotion.append([k,'boarding',ob.name])
        for other,(otherY,_,_) in enumerate(q['layers']):
            for leaf in pairs[car.name,round(float(np.float32(otherY)),3)]:
                if abs(abs(leaf.location.x/.83)-(1.22 if other==k else .42))>.001:stationMotion.append([k,other,'interlock'])
        if len(pscreens)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in pscreens):stationMotion.append([k,'cab door'])
    if q['id']==33:
        car=ctrl[33]
        gy=q['layers'][k][0]+.18
        for dx in [-.34,.34]:
            for ht in [.21,1.77]:
                hit,pt,n,face,ob,m=scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((126+dx,137.56,gy+ht)),Vector((0,-1,0)),distance=1.82)
                if hit:motion.append([k,'boarding',ob.name])
        for other,(otherY,_,_) in enumerate(q['layers']):
            for leaf in pairs[car.name,round(float(np.float32(otherY)),3)]:
                if abs(abs(leaf.location.x/.83)-(1.22 if other==k else .42))>.001:motion.append([k,other,'interlock'])
    if q['id']==33 and (len(screens)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in screens)):motion.append([k,'cab door'])
c34=ctrl[34]
for k in [.125,.5,.875,1.125,1.5,1.875]:
 c34['Level']=k;c34.update_tag()
 bpy.context.view_layer.update()
 if abs(cars[c34.name].location.z-(.1232+3.81815*(math.floor(k)+min(max((k%1-.14)/.72,0),1))))>.003 or any(abs(abs(t.location.x)-.42)>.002 for t in pscreens):stationMotion.append([k,'transit'])
for v in [.17,.25,.5,.75,.83]:
 ctrl[35]['Level']=v;ctrl[35].update_tag();bpy.context.view_layer.update()
 if any(abs(abs(t.location.x)-.42)>.001 for t in screens35) or abs(cars[ctrl[35].name].location.z-(.1025+3.6575*min(max((v-.18)/.64,0),1)))>.001:stationMotion.append([35,v])
for v in [.17,.25,.5,.75,.83]:
 ctrl[36]['Level']=v;ctrl[36].update_tag();bpy.context.view_layer.update()
 if any(abs(abs(t.location.x)-.42)>.001 for t in screens36) or abs(cars[ctrl[36].name].location.z-(.1074+4.0373*min(max((v-.18)/.64,0),1)))>.001:stationMotion.append([36,v])
for k in range(6):
 for t in [.17,.25,.5,.75,.83]:
    ctrl[37]['Level']=k+t;ctrl[37].update_tag();bpy.context.view_layer.update()
    if any(abs(abs(o.location.x)-.42)>.002 for o in screens37) or abs(cars[ctrl[37].name].location.z-(.2005+3.4909*(k+min(max((t-.18)/.64,0),1))))>.002:stationMotion.append([37,k,t])
c33=ctrl[33];cab=cars[c33.name]
for k in range(29):
 c33['Level']=k+.5;c33.update_tag()
 bpy.context.view_layer.update()
 y0,y1=M[32]['layers'][k:k+2]
 if abs(cab.location.z-(y0[0]+y1[0])/2)>.003 or any(abs(abs(t.location.x)-.42)>.002 for t in screens):motion.append([k,'transit'])
print('Cabin issues',motion[:4])
print('Stops',count,len(stops),stops[:5],flush=True)
for q in M:
 o=ctrl[q['id']];o['Level']=float(len(q['layers'])-1+q['base']);o.update_tag()
bpy.context.view_layer.update()
failed=[o.name for o,x in zip(doors,old) if (pose(o)-x).length<.3]
for o,x,*p in zip(doors,old,*progress):
 if any(abs(t-(pose(o)-x).length*f)>.002 for t,f in zip(p,[.15625,.5,.84375])):failed.append(o.name)
invalid=[o.name for o in scene.objects if o.animation_data and any(not d.driver.is_valid for d in o.animation_data.drivers)]
print('Slide, driver faults',len(failed),failed[:3],len(invalid),invalid[:3],flush=True)
graph=bpy.context.evaluated_depsgraph_get()
index=collections.defaultdict(list);bvh={};big=[]
def cells(v,w):
 return [(a,b) for a in range(math.floor(v.x/10),math.floor(w.x/10)+1) for b in range(math.floor(v.y/10),math.floor(w.y/10)+1)]
for o in scene.objects:
 if o.type!='MESH' or o.hide_render or o.hide_viewport or not o.data.polygons:continue
 m=o.matrix_world.copy();pts=[m@Vector(a) for a in o.bound_box]
 l,h=Vector(map(min,*pts)),Vector(map(max,*pts));keys=cells(l,h)
 entry=(o,l,h,m.inverted_safe())
 if len(keys)>300:big.append(entry)
 else:
    for k in keys:index[k].append(entry)
print('Indexed',len(index),len(big),round(time.time()-t0,1),flush=True)
def ray(a,b,skipGlass=False):
 direction=b-a
 L=direction.length
 l,h=Vector(map(min,a,b)),Vector(map(max,a,b))
 hits=[]
 for Set in [big]+[index[k] for k in cells(l,h)]:
    for ob,low,high,inv in Set:
        if l.x>high.x or l.y>high.y or l.z>high.z or h.x<low.x or h.y<low.y or h.z<low.z:continue
        geo=ob.data
        if geo not in bvh:bvh[geo]=BVHTree.FromObject(ob,graph)
        tree=bvh[geo]
        start=inv@a;dr=inv@b-start
        length=dr.length;dr.normalize()
        for j in range(4):
            pt,normal,face,dist=tree.ray_cast(start,dr,length)
            if pt is None:break
            if skipGlass and ob.name.startswith(('Window reveals','Meridian fit','Station fit')) and geo.materials[geo.polygons[face].material_index].name.startswith('Fit | glass'):
                start=pt+dr*.003;length-=dist+.003
                if length<=0:break
                continue
            hits.append((dist,ob.name))
            break
 return min(hits)[1] if hits else ''
issues=[];stats=collections.Counter()
for q in M:
 i=q['id'];tag=f'{i:03}';a=A[i-1];w,d=q['w'],q['d'];sx=w/21;sy=d/15.6
 c,r,f,_,_=coord(a)
 def test(label,j,p,t,window=False):
    def cv(x,z,y):return c+r*x+f*z+up*y
    stats[label]+=1
    hit=ray(cv(*p),cv(*t),window)
    if hit:issues.append([i,label,j,hit])
 y=q['layers'][-q['base']][0]
 if i==34:
    r=Vector((1,0,0));f=Vector((0,-1,0))
    for k,(y,h,keys) in enumerate(q['layers']):
        for ht in [.19,1.12,1.91]:
            def path(l,x,z,X,Z):test('PS '+l,k,(x,z,y+ht),(X,Z,y+ht))
            for x in [-.32,0,.32]:
                path('lobby',x,13 if not k else 10,x,-5.65)
                if not k:path('staff entry',x,-13,x,-9.23)
            path('link',0,-5.22,1.75,-5.22)
            path('landing',1.75,-5.22,1.75,-9.9)
            path('rear',1.75,-9.9,0,-9.9)
            for s in [-1,1]:
                path('front',0,6.2,s*4.35,6.2)
                path('turn',s*4.35,6.2,s*4.35,3.4)
                path('cross',s*4.35,3.4,s*14,3.4)
                if s<0 or k==0:
                    for stall in (-1.23,1.23):
                        x=s*15.52+stall
                        path('stall',x,.16,x,-2.84)
                for x in [5,14]:
                    for delta in [-.28,0,.28]:path('room',s*x+delta,3.4,s*x+delta,.94)
        if k<2:
            _,N,run,rise=q['flights'][k]
            for side,z in enumerate([-6.75,-8.09]):
                for j in range(N):
                    x=2.4+run*(j+.5) if not side else 5.51-run*(j+.5)
                    t=y+rise*(side*N+j+1)
                    for dz in [-.36,0,.36]:
                        test('PS headroom',k,(x,z+dz,t+.03),(x,z+dz,t+2.05))
                test('PS turn',k,(5.98,z,y+h/2+.03),(5.98,z,y+h/2+2.05))
    for k,axis,s,u,width,bot,top,dep in q['windows']:
        for x in (u-width*.26,u+width*.26):
            y=(bot+top)/2
            def point(depth):return (x,depth*s,y) if axis else (s*depth,x,y)
            test('PS pane',(k,axis,s,u),point(dep-.23),point(dep+1.35),True)
    continue
 if i==96:
    test('entrance',0,(-4,0,2),(-1.45,0,2));continue
 if i==156:
    test('entrance',0,(0,22,1.6),(0,18,1.6));continue
 off=q['offset'];front=q['front'];mid=d/2
 for delta in [-.28,0,.28]:
    for v in [.23,1.81]:
        end=mid+.74 if off else mid-.55
        test('entrance',0,(off+delta,front+1.06,y+v),(off+delta,end,y+v))
        if off:
            test('vestibule',0,(off,mid+.74+delta,y+v),(0,mid+.74+delta,y+v))
            test('inner',0,(delta,mid+.74,y+v),(delta,mid-.55,y+v))
 for k,(y,h,keys) in enumerate(q['layers']):
    for s in (-1,1):
        # Traverse the front room from the hall, then branch through each inner door.
        for height in [.48,1.6]:
            def leg(label,x,z,X,Z):
                test(label,k,(s*x*sx,z*sy,y+height),(s*X*sx,Z*sy,y+height))
            leg('front',0,4.8,3.2,4.8)
            aisle=4.8 if keys[int(s>0)].startswith(('Retail','Pharmacy','Service')) else 3.8
            leg('cross',3.2,aisle,8.8,aisle)
            leg('rear',3.2,4.8,3.2,.83)
            leg('bath',8.8,aisle,8.8,.83)
        test('unit',k,(sx*s,4.8*sy,y+1.26),(2.4*sx*s,4.8*sy,y+1.26))
        for dx in [3.2,8.8]:test('room',k,(dx*sx*s,2.75*sy,y+1.26),(dx*sx*s,1.75*sy,y+1.26))
    if i==33:
        W,D=q['sizes'][k]
        if W>7:
            for s in (-1,1):
                test('perimeter access',k,(s*5.6,3.45,y+1.3),(s*(W-.6),3.45,y+1.3))
                test('perimeter aisle',k,(s*(W-.6),3.45,y+1.3),(s*(W-.6),-D+3,y+1.3))
        test('lift lobby',k,(0,0,y+1.35),(0,-2.8,y+1.35))
        test('stair approach',k,(0,-2.5,y+1.2),(1.81,-2.5,y+1.2))
        test('stair landing',k,(1.81,-2.5,y+1.2),(1.81,-5.2,y+1.2))
        if k<29:
            _,N,run,rise=q['flights'][k]
            for side,z in enumerate([-3.75,-5.09]):
                for j in range(N):
                    x=2.4+run*(j+.5) if not side else 5.51-run*(j+.5)
                    t=y+rise*(side*N+j+1)
                    for dz in [-.36,0,.36]:
                        test('court headroom',k,(x,z+dz,t+.03),(x,z+dz,t+2.05))
                test('court landing',k,(5.98,z,y+h/2+.03),(5.98,z,y+h/2+2.05))
        if k==29:test('lift',k,(0,-2.5,y+1.1),(0,-4.5,y+1.1))
        continue
    if k==len(q['layers'])-1:
        test('lift',k,(0,-4.21*sy,y+1.1),(0,-6.21*sy,y+1.1))
    else:
        if i==35:
            for j in range(22):
                for z in [-5.1,-5.79,-6.48]:
                    x=3.733333+(j+.5)*6.533333/22;t=y+h*(j+1)/22
                    test("shop stairs",k,(x,z,t+.03),(x,z,t+2.05))
            continue
        if i==36:
            for j in range(24):
                for z in [-7.38,-8.82,-10.26]:
                    x=3.733333+(j+.5)*6.533333/24;t=y+h*(j+1)/24
                    test("036 stairs",k,(x,z,t+.03),(x,z,t+2.05))
            continue
        if i==37:
            for j in range(20):
                for z in [-8.8,-10.175,-11.55]:
                    x=3.733333+(j+.5)*6.533333/20;t=y+h*(j+1)/20
                    test("037 stairs",k,(x,z,t+.03),(x,z,t+2.05))
            continue
        for j in range(18):
            x=(2.8+(j+.5)*4.9/18)*sx;z=-6.31*sy;t=y+h*(j+1)/18
            test('stairs',k,(x,z,t+.07),(x,z,t+1.91))
 if i==33:
    for k,axis,s,u,width,bot,top,dep in q['windows']:
        for x in (u-.36,u+.36):
            y=(bot+top)/2
            def point(depth):return (x,depth*s,y) if axis else (s*depth,x,y)
            test('court pane',k,point(dep-.22),point(dep+.36),True)
    continue
 for k,axis,s,u,width,bot,top,det in q['windows']:
   for u in [u-width*.22,u+width*.22]:
    y=(bot+top)/2
    if axis:test('glazing',k,(u,d/2-.16,y),(u,q['front']+.65,y),True)
    else:test('glazing',k,(s*(w/2-.16),u,y),(s*(q['width']/2+.57),u,y),True)
 if i%100==0:print(i,len(issues),round(time.time()-t0,1),flush=True)
print(stats)
print(collections.Counter((a[1],a[3].split('.')[0]) for a in issues).most_common(16))
print('Total',len(issues),round(time.time()-t0,1))
for o in doors:o['Open']=0.;o.update_tag()
bpy.context.view_layer.update()
closed=[o.name for o,x in zip(doors,old) if (pose(o)-x).length>.001]
print('Landing and closure faults',len(leaves),len(closed))
(folder/'checks037.json').write_text(json.dumps(dict(stationMotion=stationMotion,courtMotion=motion,doorCount=len(doors),closed=closed,leaves=leaves,stops=stops,stopCount=count,failed=failed,drivers=invalid,stats=stats,issues=issues)))
