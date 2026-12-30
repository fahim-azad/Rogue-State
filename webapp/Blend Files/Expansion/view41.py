import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Review041.blend'))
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
M=json.loads((folder/'stationPlan.json').read_text())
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


scene.render.engine='CYCLES';scene.cycles.samples=2;scene.cycles.use_denoising=True
scene.render.resolution_x=176;scene.render.resolution_y=110;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.use_persistent_data=True
light=bpy.data.lights.new('Review','POINT');light.energy=145;light.shadow_soft_size=.53
o=bpy.data.objects.new('Review',light);scene.collection.objects.link(o)

cam=scene.camera
curves=list(cam.animation_data.action.fcurves)
cam.animation_data_clear()
# Limit render evaluation to local camera geometry. Original scene is never saved.
local=bpy.data.scenes.new('Review 041')
local.world=scene.world
for obj in list(scene.objects):
 if obj.type in {'LIGHT','CAMERA'} or (obj.parent and '041' in obj.parent.name) or obj.name=='Controls 041' or (abs(obj.location.x+42)<13 and abs(obj.location.y+123.5)<5):
    local.collection.objects.link(obj)
for ob in local.objects:
 if ob.type=="MESH":
    pts=[ob.matrix_world@Vector(v) for v in ob.bound_box]
    print(ob.name,tuple(round(n,2) for n in (*map(min,*pts),*map(max,*pts))),flush=True)
local.camera=cam
local.render.engine='CYCLES';local.cycles.samples=3;local.cycles.use_denoising=True
local.render.resolution_x=144;local.render.resolution_y=90;local.render.resolution_percentage=100
local.render.use_persistent_data=True
bpy.context.window.scene=local
for n in range(839,854):
 for curve in curves:getattr(cam,curve.data_path)[curve.array_index]=curve.evaluate(n)
 o.location=cam.location+Vector((0,0,.48))
 local.render.filepath=str(folder/('post41%d.png'%n));bpy.ops.render.render(write_still=True,scene=local.name)

for n,p,t in [('Up',(-38.3,-125.3,-1.35),(-42,-125.3,.4)),('Down',(-45.7,-125.3,1.8),(-42,-125.3,-.4)),('Lift',(-34.4,-123.05,1.75),(-34.4,-125,1.46)),('North',(-40,-101,3),(-42,-120,2)),('South',(-44,-146,3),(-42,-127,2))]:
 cam.location=p;cam.rotation_euler=(Vector(t)-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=15 if n in ('Up','Down','Lift') else 24;o.location=cam.location+Vector((0,0,.35))
 local.render.resolution_x=320;local.render.resolution_y=180
 local.render.filepath=str(folder/('post41'+n+'.png'));bpy.ops.render.render(write_still=True,scene=local.name)

