import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraWalk.blend'))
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

plans={q['id']:q for q in M}
mesh=next(o.data for o in doors if o.name.startswith('Room ')).copy()
mesh.name='Oak | jamb pivot'
mesh.transform(Matrix.Translation((.75,0,0)))
ease='(v*v*(3-2*v))'
counts=collections.Counter()
pocket=next(o.data for o in doors if o.name.startswith('Room ')).copy()
pocket.name='Flush pull | pocket panel'
for v in pocket.vertices:
 if abs(v.co.y)>.055:
    v.co.y=math.copysign(.055+(abs(v.co.y)-.055)*.08,v.co.y)
pocket.update()
# Direction in local coordinates toward the hall along the staggered entrance.
trim=bpy.data.materials.new('Bronze | wayfinding');trim.diffuse_color=(.77,.43,.14,1)
slate=bpy.data.materials['Fit | slate']
for i,q in plans.items():
 u=q['offset']
 if not u or i in [96,156]:continue
 side=-1 if u>0 else 1
 me=bpy.data.meshes.new('Turn plaque')
 pts=[(-.235,-.14),(.235,-.14),(.235,.14),(-.235,.14)]
 arrow=[(-.14,-.019),(.038,-.019),(.01,-.082),(.15,0),(.01,.082),(.038,.019),(-.14,.019)]
 me.from_pydata([(x,0,z) for x,z in pts]+[(side*x,-.006,z) for x,z in arrow],[],[(0,1,2,3),tuple(range(4,11))[::side]])
 me.materials.append(slate);me.materials.append(trim);me.polygons[1].material_index=1
 root=ctrl[i];ob=bpy.data.objects.new(f'Hall turn {i:03}',me)
 root.users_collection[0].objects.link(ob);ob.parent=root
 ob.location=(u,-q['d']/2-.075,q['layers'][-q['base']][0]+1.52)
# Test the swept sector against floor-specific cabinet and furniture boxes.
def free(key,x,z,width,side,sx,sy):
    for rgb,X,Z,y,w,d,h,_ in K[key]:
        if y+h/2<.07 or y-h/2>2.22:continue
        dx=(X-x)*sx;dz=(z-Z)*sy
        a,b=w*sx/2,d*sy/2

        if dx+a<-.065 or dz+b<-.065:continue
        if math.hypot(max(0,dx-a),max(0,dz-b))<width+.08:return False
    return True
for o in doors:
 d=o.animation_data.drivers[0];expr=d.driver.expression
 if o.name.startswith('Room '):
    i=int(o.name[5:8]);q=plans[i];sx=q['w']/21;sy=q['d']/15.6
    x,y,z=o.location;s=1 if x>0 else -1
    key=min(q['layers'],key=lambda l:abs(l[0]-z))[2][int(s>0)]
    side=abs(o.rotation_euler.z)>1.
    width=1.5*o.scale.x
    X=abs(x)/sx-(0 if side else .75);Z=-y/sy-2.8+(.75 if side else 0)
    if width<=(2.17*sx if side else 3.6*sy) and free(key,X,Z,width,side,sx,sy):
        o.driver_remove('location',d.array_index)
        o.data=mesh
        o.location.z+=.017
        o.scale.z*=.987
        if side:o.location.y-=width/2
        else:
            o.location.x-=s*width/2
            o.scale.x*=s
        curve=o.driver_add('rotation_euler',2);drv=curve.driver
        var=drv.variables.new();var.name='v';var.targets[0].id=o;var.targets[0].data_path='["Open"]'
        drv.expression=f'{o.rotation_euler.z:.9f}+{(-s if side else s)*math.pi/2:.9f}*'+ease
        counts['hinged']+=1
        continue
    o.data=pocket
    counts['compact sliding']+=1
 else:
    counts['street sliding']+=1
    if o.name!='Street door 096':o.location.y-=.205
 d.driver.expression=expr.replace('v*',ease+'*')
print('Doors',dict(counts),flush=True)
scene['Door guide']='Animate Open linearly over 1.2 seconds. The driver eases both ends of travel.'
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraDoors.blend'),compress=True)
