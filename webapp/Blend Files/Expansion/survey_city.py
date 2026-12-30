import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraConnected.blend'))
scene=bpy.context.scene
A=json.loads((folder/'doorAudit.json').read_text(encoding='utf-8-sig'))
P=json.loads((folder.parents[1]/'src/game/data/interiorPlans.json').read_text())
for o in bpy.data.collections['Building access | sliding panels'].objects:o.hide_viewport=True;o.hide_render=True
bpy.context.view_layer.update()
graph=bpy.context.evaluated_depsgraph_get()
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
walls=[];tops=[];names=[]
for o in scene.objects:
 if o.type!='MESH' or o.hide_render or o.hide_viewport or not o.data.polygons:continue
 v=arrays(o)
 if v[:,2].max()<1.1:continue
 m=o.data;lo,hi,ids,start=ends(m,v)
 extent=hi-lo
 sel=(extent[:,2]>1.38)&(np.maximum(extent[:,0],extent[:,1])>.48)&(np.minimum(extent[:,0],extent[:,1])<.08)
 sel2=(extent[:,2]<.07)&(extent[:,0]>3)&(extent[:,1]>3)
 if not sel.any() and not sel2.any():continue
 def pack(s):return np.column_stack((lo[s],hi[s],np.full(sum(s),len(names))))
 walls.append(pack(sel));tops.append(pack(sel2));names.append(o.name)
walls=np.vstack(walls);tops=np.vstack(tops)
np.savez(folder/'facades.npz',w=walls,h=tops,n=names)
print(walls.shape,tops.shape)

