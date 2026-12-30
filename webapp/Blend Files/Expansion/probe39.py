import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Palmera038.blend'))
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


for o in ctrl[39].children:
 if o.name.startswith(('Window','Street','Cab','Lift','Core')):
    print(o.name,tuple(round(x,3) for x in o.location),tuple(round(x,3) for x in o.scale),[d.driver.expression for d in o.animation_data.drivers] if o.animation_data else [])
    if o.name.startswith('Window'):
        from collections import Counter
        print(Counter(o.data.materials[p.material_index].name for p in o.data.polygons))
        for p in sorted(o.data.polygons,key=lambda p:-p.area)[:12]:print(round(p.area,1),tuple(round(x,2) for x in p.center))

