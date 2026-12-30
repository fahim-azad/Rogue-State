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
M=[M[38]];doors=[o for o in doors if o.parent==ctrl[39]];assert len(doors)==13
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
        if len(pair)!=2 or any(abs(abs((t.location.x+1.36)/t.scale.x)-1.22)>.001 for t in pair):leaves.append((q['id'],k))
    count+=1
    if cab is None or abs(cab.location.z-q['layers'][k][0])>.004:stops.append([q['id'],k])
    if q['id']==35:
        screens35=[o for o in cab.children if o.name.startswith('039 cabin')]
        if len(screens35)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in screens35):stationMotion.append([35,k])
        for dx in [-.32,.32]:
            for ht in [.21,1.75]:
                if scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((-304+dx,-31.73,q['layers'][k][0]+.18+ht)),Vector((0,1,0)),distance=1.88)[0]:stationMotion.append([35,k,'boarding'])
    if q['id']==39:
        screens36=[o for o in cab.children if o.name.startswith('039 cabin')]
        if len(screens36)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in screens36):stationMotion.append([36,k])
        for dx in [-.32,.32]:
            for ht in [.21,1.75]:
                if scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((102.64+dx,-43.67,q['layers'][k][0]+.18+ht)),Vector((0,1,0)),distance=1.88)[0]:stationMotion.append([36,k,'boarding'])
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
                hit,pt,n,face,ob,m=scene.ray_cast(bpy.context.evaluated_depsgraph_get(),Vector((126+dx,137.56,gy+ht)),Vector((0,1,0)),distance=1.82)
                if hit:motion.append([k,'boarding',ob.name])
        for other,(otherY,_,_) in enumerate(q['layers']):
            for leaf in pairs[car.name,round(float(np.float32(otherY)),3)]:
                if abs(abs(leaf.location.x/.83)-(1.22 if other==k else .42))>.001:motion.append([k,other,'interlock'])
    if q['id']==33 and (len(screens)!=2 or any(abs(abs(t.location.x)-1.22)>.001 for t in screens)):motion.append([k,'cab door'])
for v in [.17,.25,.5,.75,.83]:
 ctrl[39]['Level']=v-1;ctrl[39].update_tag();bpy.context.view_layer.update()
 if any(abs(abs(t.location.x)-.42)>.001 for t in screens36) or abs(cars[ctrl[39].name].location.z-(-3.105+3.16*min(max((v-.18)/.64,0),1)))>.001:stationMotion.append([36,v])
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
 for k,(y,h,keys) in enumerate(q['layers']):
    for ht in [.25,1.65]:
        test('hall',k,(0,11 if k else 8,y+ht),(0,-4,y+ht))
        for s in [-1,1]:
            for z in [5.35,1.03,-1.92]:
                for dz in [-.3,0,.3]:test('door',k,(0,z+dz,y+ht),(s*1.36,z+dz,y+ht))
        for x in [-1.36,.77 if not k else 2.05]:test('landing',k,(0,-4,y+ht),(x,-4,y+ht))
 for flight,x in enumerate([.77,2.05]):
    for j in range(9):
        z=-5-(j+.5)*.29 if not flight else -7.61+(j+.5)*.29
        t=-3.105+(9*flight+j+1)*3.16/18
        for dx in [-.34,0,.34]:test('stairs',0,(x+dx,z,t+.03),(x+dx,z,t+2.05))
 for ht in [.15,1.8]:test('turn',0,(.77,-8.1,-1.525+ht),(2.05,-8.1,-1.525+ht))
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
(folder/'checks039.json').write_text(json.dumps(dict(stationMotion=stationMotion,courtMotion=motion,doorCount=len(doors),closed=closed,leaves=leaves,stops=stops,stopCount=count,failed=failed,drivers=invalid,stats=stats,issues=issues)))
