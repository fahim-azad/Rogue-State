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
for i,a in enumerate(A):
 if i not in [0,5,20,32,40,51,90,95,120,156,161,182,201,239,267,280,291,294,301,320,335,380,401,405]:continue
 c,r,f,w,d=coord(a)
 hits=[]
 for y in [1,3,5,8,11,17,25,45,75,110]:
    ok,p,n,j,o,m=scene.ray_cast(graph,c+up*y+f*(d/2+2.5),-f,distance=d*.65+2.5)
    if ok:hits.append((y,round((p-c).dot(f),2),o.name.split('.')[0]))
 print(i+1,a['label'],round(d/2,1),round(a['height'],1),hits[:5],hits[5:6])
print([(col.name,len(col.objects)) for col in bpy.data.collections if col.objects][:35])
