import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraConnected.blend'))
scene=bpy.context.scene
A=json.loads((folder/'doorAudit.json').read_text(encoding='utf-8-sig'))
P=json.loads((folder.parents[1]/'src/game/data/interiorPlans.json').read_text())
portals=bpy.data.collections['Building access | sliding panels']
scene.collection.children.unlink(portals)

def coord(a):
    x,z=a['cx'],a['cz']
    u,v=a['nx'],a['nz']
    w,d=(a['width'],a['depth']) if not u else (a['depth'],a['width'])
    return Vector((x,-z,a['y'])),Vector((v,u,0)),Vector((u,-v,0)),w,d
up=Vector((0,0,1))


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
M=json.loads((folder/'measured.json').read_text())
t0=time.time()
# Side windows over the clear end of each front room.
for q in M:
 if q['id'] in (96,156):continue
 for window in q['windows']:
    k,axis,sign,u,width,bot,top,_=window
    if not axis:continue
    y,h,keys=q['layers'][k];key=keys[int(u>0)];sx=q['w']/21
    if key.startswith(('Flat','Lounge')) and abs(u)-width/2<6.06*sx:
        window[3]=math.copysign(7.41*sx,u);window[4]=min(width,2.52*sx)
    elif key.startswith(('Pharmacy','Retail')):
        window[3]=math.copysign(5.34*sx,u);window[4]=min(width,2.44*sx)
        window[5]=max(bot,y+h*.335);window[6]=max(top,window[5]+.72)
    elif key.startswith('Service'):
        window[5]=max(bot,y+h*.46);window[6]=max(top,window[5]+.68)
 for k,(y,h,keys) in enumerate(q['layers']):
    if k+q['base']<0:continue
    for s,key in zip((-1,1),keys):
        if not any(j==k and not axis and sign==s for j,axis,sign,*_ in q['windows']):continue
        sy=q['d']/15.6
        for center in [3.95,3.68,1.62,1.96]:
            width=min(1.42*sy,2.15)
            if width<.55:continue
            if any(x+w/2>10 and abs(z-center)<d/2+width/(2*sy)+.06 and v+t/2>1.15 for _,x,z,v,w,d,t,_ in P['kits'][key]):continue
            q['windows'].append([k,0,s,(center+2.8)*sy,width,y+h*.36,y+min(h*.77,2.52),2]);break
(folder/'walkplan.json').write_text(json.dumps(M))
cuts=[]
for q in M:
 i=q['id'];a=A[i-1];c,r,f,_,_=coord(a);w,d=q['w'],q['d'];offset=q['offset']
 def cut(x1,x2,z1,z2,h,H):
    pts=[c+r*x+f*z+up*y for x,z,y in [(x1,z1,h),(x2,z2,H)]]
    cuts.append([*map(min,*pts),*map(max,*pts)])
 floors=q['layers'];low=floors[0][0];high=sum(floors[-1][:2]);y=floors[-q['base']][0]
 if i==156:
    cut(-1.54,1.54,-2.62,2.62,.37,13.49)
    cut(2.75,8.13,-2.7,-.06,.38,13.49)
    cut(-1.09,1.09,19,22,.34,2.78)
    continue
 if i==96:
    cut(-3.85,.3,-.92,.92,.64,3.28)
    cut(-1.01,1.01,-1.01,1.01,.65,14.74)
    for t in [1.84,5.98,10.26]:
        for g in [-1,1]:cut(-.316,.316,min(0,3.6*g),max(0,3.6*g),t-.53,t+.53)
    continue
 cut(-w/2-.04,w/2+.04,-d/2-.04,d/2+.04,low-.02,high-.025)
 # through openings from the central hall to the street
 door=min(max(w/21,.53),1.04)
 front=q['front']
 cut(offset-door,offset+door,d/2-.15,front+1.25,y-.015,y+2.44)
 if offset:
    cut(min(offset,0)-door,max(offset,0)+door,d/2-.16,d/2+1.52,y-.015,y+2.44)
 for k,axis,sg,u,width,lo,hi,det in q['windows']:
    if axis:cut(u-width/2,u+width/2,d/2-.13,front+.71,lo,hi)
    else:
        l,h=sorted([(w/2-.13)*sg,(q['width']/2+.56)*sg])
        cut(l,h,u-width/2,u+width/2,lo,hi)
cuts=np.array(cuts)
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
# Restrict opaque infill to vertical facade faces in the serviced building envelopes.
bounds=[]
for q in M:
 if q['id'] in (96,156):continue
 a=A[q['id']-1];x=a['cx'];y=-a['cz'];w=a['width']/2+.65;d=a['depth']/2+.65
 bounds.append((x-w,y-d,a['y']+.46,x+w,y+d,a['y']+a['height']+.15))
bounds=np.array(bounds)
tones={'glass','skyglass','smoke','mirror','aqua','lit','glazing','darkglass','blueglass'}
colors=[np.array(m.diffuse_color[:3]) for m in bpy.data.materials if m.name.split('.')[0].lower() in tones]
infill=bpy.data.materials.new('Porcelain | opaque rainscreen')
infill.diffuse_color=(.29,.37,.39,1)
infill.use_nodes=True
bs=infill.node_tree.nodes.get('Principled BSDF')
bs.inputs[0].default_value=infill.diffuse_color;bs.inputs['Roughness'].default_value=.84
converted=0
def adapt(o,L,H):
 global converted
 m=o.data
 ids=[i for i,a in enumerate(m.materials) if a and a.name.split('.')[0].lower() in tones]
 c=m.color_attributes.get('Color')
 if not ids and (not c or c.domain!='POINT'):return
 size=H-L
 sel=(size[:,2]>.38)&(np.maximum(size[:,0],size[:,1])>.32)&(np.minimum(size[:,0],size[:,1])<.08)
 if not sel.any():return
 indices=np.zeros(len(L),dtype=np.int32);m.polygons.foreach_get('material_index',indices)
 ok=np.isin(indices,ids)
 if c and c.domain=='POINT':
    rgb=np.empty(len(c.data)*4,dtype='f');c.data.foreach_get('color',rgb)
    starts=np.empty(len(L),dtype=np.int32);m.polygons.foreach_get('loop_start',starts)
    verts=np.empty(len(m.loops),dtype=np.int32);m.loops.foreach_get('vertex_index',verts)
    vals=rgb.reshape(-1,4)[verts[starts],:3]
    for color in np.unique(np.round(colors,4),axis=0):
        ok|=(np.abs(vals-color).max(axis=1)<.004)
 idx=np.where(sel&ok)[0]
 if not len(idx):return
 p=(L[idx]+H[idx])/2
 local=np.zeros(len(p),dtype=bool)
 for b in bounds[((bounds[:,3:]>=p.min(0))&(bounds[:,:3]<=p.max(0))).all(1)]:
    local|=((p>b[:3])&(p<b[3:])).all(1)
 ix=idx[local]
 if len(ix):
    if m.users>1:o.data=m=m.copy()
    indices[ix]=len(m.materials);m.materials.append(infill)
    m.polygons.foreach_set('material_index',indices);converted+=len(ix)
count=0;total=0
for o in list(scene.objects):
 if o.type!='MESH' or o.hide_render or o.hide_viewport or not o.data.polygons:continue
 pts=np.array([tuple(o.matrix_world@Vector(p)) for p in o.bound_box])
 l,h=pts.min(0),pts.max(0)
 mask=(cuts[:,0]<h[0])&(cuts[:,1]<h[1])&(cuts[:,2]<h[2])&(cuts[:,3]>l[0])&(cuts[:,4]>l[1])&(cuts[:,5]>l[2])
 if not mask.any():continue
 V=arrays(o)
 L,H,_,_=ends(o.data,V)
 adapt(o,L,H)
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
print('Opaque faces',converted)
print('Clipped',count,total,round(time.time()-t0,1))
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'WalkShells.blend'))
