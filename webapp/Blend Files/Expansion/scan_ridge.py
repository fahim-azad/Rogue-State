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


o=scene.objects['Ridgeview bungalows']
V=arrays(o)
for i in [17,19]:
 c,r,f,w,d=coord(A[i-1])
 U=V-np.array(c)
 v=np.stack((U@r,U@f-d/2,U[:,2]),axis=1)
 L,H,*_=ends(o.data,v)
 for j in np.where((L[:,0]<3.12)&(H[:,0]>3.12)&(L[:,1]>-.2)&(H[:,1]<.65)&(H[:,2]<6))[0]:
    print(i,L[j].round(3),H[j].round(3))
