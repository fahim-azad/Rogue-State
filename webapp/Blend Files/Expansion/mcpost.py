import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'CourtReview.blend'))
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
local=bpy.data.scenes.new('Review 033')
local.world=scene.world
for obj in list(scene.objects):
 if obj.type in {'LIGHT','CAMERA'} or (obj.parent and obj.parent.name=='Controls 033') or 'Meridian' in obj.name:
    local.collection.objects.link(obj)
local.camera=cam
local.render.engine='CYCLES';local.cycles.samples=3;local.cycles.use_denoising=True
local.render.resolution_x=384;local.render.resolution_y=240;local.render.resolution_percentage=100
local.render.use_persistent_data=True
bpy.context.window.scene=local
for n in [481,482,483,484,485,486,487,488,489,496,531,622,671,685,686]:
 for curve in curves:getattr(cam,curve.data_path)[curve.array_index]=curve.evaluate(n)
 o.location=cam.location+Vector((0,0,.48))
 local.render.filepath=str(folder/('post%d.png'%n));bpy.ops.render.render(write_still=True,scene=local.name)
r=ctrl[33]
for k in [0,6,19,26,29]:
 r['Level']=float(k);r.update_tag()
 y=.18+M[32]['layers'][k][0]
 for name,pos,to in [('Lift',(126,140,y+1.55),(126,136,y+1.36)),('Stair',(124.24,136.27,y+1.57),(121,136.27,y+1.28)),('Rear',(124.28,134.94,y+1.55),(121,134.94,y+.98))]:
    cam.location=pos;cam.rotation_euler=(Vector(to)-cam.location).to_track_quat('-Z','Y').to_euler()
    o.location=cam.location+Vector((0,0,.48))
    local.render.filepath=str(folder/(name+str(k)+'.png'));bpy.ops.render.render(write_still=True,scene=local.name)
