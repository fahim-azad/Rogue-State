import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraDoors.blend'))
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
old=[o.location.copy() for o in doors]

cars={o.parent.name:o for o in scene.objects if o.parent and o.name.startswith(('Cab ','Service lift'))}
stops=[];count=0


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

cuts=[]
for q in M:
 i=q['id']
 if not 17<=i<=32:continue
 c,r,f,w,d=coord(A[i-1])
 def remove(u,U,v,V,z,Z):
    p=[c+r*x+f*y+up*h for x,y,h in [(u,v,z),(U,V,Z)]]
    cuts.append([*map(min,*p),*map(max,*p)])
 b=d/2
 # Leave the original structural wall intact beneath the attached shutters and garage.
 remove(-6.72,-1.63,b+.001,b+.42,.001,3.095)
 remove(1.72,6.84,b+.001,b+.43,.81,2.89)
 if q["base"]==0:remove(-5.6,5.6,b+.001,b+.42,3.82,5.86)
 for s in [-1,1]:
    l,h=sorted([s*(w/2+.001),s*(w/2+.29)])
    for y in ([1.96,4.83] if q["base"]==0 else [1.96]):remove(l,h,-4.1,4.1,y-1.01,y+.93)
cuts=np.array(cuts)
count=0;total=0
for o in [scene.objects['Ridgeview bungalows']]:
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
 # Original sill backs were coplanar with the structural wall.
 for i in range(17,33):
    c,r,f,w,d=coord(A[i-1])
    for J in np.where((abs(L[:,1]-(c.y+f.y*d/2))<.002)&(abs(H[:,1]-L[:,1])<.002)&(abs(L[:,0]-c.x)<w/2)&(abs(H[:,2]-L[:,2]-.17)<.002))[0]:
        targets[int(J)]=None
 if targets:
    change(o,targets);total+=len(targets);count+=1
    if count%100==0:print(count,total,round(time.time()-t0,1),flush=True)

# Superseded components on the earlier modular houses. Keep the roof and the solid shell.
for i in range(13,17):
 for j in [2,3,4,5,7,8,9]:
    ob=scene.objects.get('house.%03d'%((i-1)*10+j))
    if ob:ob.hide_render=ob.hide_viewport=True
palette={k:bpy.data.materials['Fit | '+k] for k in ['edge','slate','wood','gold','green','tile','steel','steel']}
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

for q in M:
 i=q['id']
 if not 13<=i<=32:continue
 root=ctrl[i];col=root.users_collection[0];tag=f'{i:03}'
 b=q['front'];sx=q['w']/21;off=q['offset']
 trim=['green','wood','slate','steel'][i%4]
 for k,axis,s,u,width,lo,hi,_ in q['windows']:
    depth=(b if axis else q['width']/2) if i>=17 else ((q['d']/2+.36) if axis else q['w']/2+.24)
    def panel(mat,x,z,h,W,D,H):
        if axis:B(mat,x,z,h,W,D,H)
        else:B(mat,s*z,x,h,D,W,H)
    # Wide sills, casings and a shallow drip edge follow the measured aperture.
    for sign in [-1,1]:
        panel('edge',u+sign*(width/2+.046),depth+.076,(lo+hi)/2,.095,.24,hi-lo+.11)
        if axis:panel(trim,u+sign*(width/2+.165),depth+.085,(lo+hi)/2,.142,.21,hi-lo+.17)
    panel('edge',u,depth+.12,lo-.05,width+.43,.36,.10)
    panel(trim,u,depth+.1,hi+.056,width+.46,.29,.112)
    panel('edge',u,depth+.165,hi+.124,width+.54,.31,.035)
    if axis:
        panel('edge',u,depth+.19,hi-.22,width,.05,.043)
        panel('edge',u,depth+.19,(lo+hi)/2,.045,.055,hi-lo)
 y=q['layers'][-q['base']][0]
 half=min(max(sx,.53),1.04)
 B('slate',off+half,b+.87,y+2.49,4*half+.32,.24,.13)
 B('gold',off+half,b+.997,y+2.48,4*half+.25,.026,.028)
 if i<17:
    B('edge',off,b-.26,y+2.74,half*2+.92,3.02,.16)
    B(trim,off,b-.26,y+2.84,half*2+1.04,3.09,.096)
    if off:
        B('tile',off/2,b+1.28,.018,abs(off)+1.29,1.13,.036)
 flush('Measured casings '+tag,root)
 door=scene.objects['Street door '+tag]
 B('gold',-.68,.163,1.12,.054,.058,.56)
 for z in [.88,1.36]:B('gold',-.68,.096,z,.054,.125,.055)
 B('edge',0,.06,1.75,1.38,.025,.46)
 for z in [1.63,1.76,1.89]:B('slate',0,.081,z,1.33,.023,.101)
 flush('Outer pull '+tag,door)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraRidge.blend'),compress=True)
