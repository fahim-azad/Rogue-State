import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraStation.blend'))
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


for ob in ctrl[35].children:
 print(ob.name,tuple(round(t,3) for t in ob.location),tuple(round(t,3) for t in ob.scale),[d.driver.expression for d in ob.animation_data.drivers] if ob.animation_data else [])
 if ob.name.startswith(('Stair','Cab','Core 035')):
    for j in range(0,len(ob.data.vertices),8):
        pts=[ob.matrix_local@v.co for v in ob.data.vertices[j:j+8]]
        lo=list(map(min,*pts));hi=list(map(max,*pts))
        if ob.name.startswith('Core') and lo[1]<2:continue
        if max(b-a for a,b in zip(lo,hi))>1:print('box',*[round(t,2) for t in lo+hi])

