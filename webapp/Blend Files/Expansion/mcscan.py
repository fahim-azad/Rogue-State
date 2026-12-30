import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'RidgeReview.blend'))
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
for o in doors:o['Open']=1.;o.update_tag()
cars={o.parent.name:o for o in scene.objects if o.parent and o.name.startswith(('Cab ','Service lift'))}
stops=[];count=0



for ob in scene.objects:
 if 'Meridian' in ob.name and not ob.name.startswith("Meridian | level") or ob.parent==ctrl[33] and abs(ob.location.z)<.21:
    print(ob.name,ob.type,tuple(round(n,2) for n in ob.location),tuple(round(n,2) for n in ob.dimensions))
print('collections',[c.name for c in bpy.data.collections if '033 |' in c.name][:5])
print([m.name for m in bpy.data.materials if m.name.startswith(('jade','ochre','Fit |'))])
