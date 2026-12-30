import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraDoors.blend'))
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

q=M[1];s=q['w']/21;t=q['d']/15.6
c,r,f,_,_=coord(A[1]);c.z+=q['layers'][1][0]
door=min((o for o in doors if o.name.startswith('Room 002')),key=lambda o:(o.location-Vector((1.5*s,-4.8*t,.11))).length)
print(door.name,door.data.name,flush=True)
cam=scene.camera
cam.animation_data_clear()
cam.location=c-r*1.12*s+f*4.68*t+up*1.42
cam.rotation_euler=(r*1.7+f*.08-up*.18).to_track_quat('-Z','Y').to_euler()
cam.data.lens=15
scene.render.fps=24;scene.frame_start=1;scene.frame_end=84
for n,v in [(1,0.),(7,0.),(35,1.),(49,1.),(79,0.),(84,0.)]:
 door['Open']=v;door.keyframe_insert(data_path='["Open"]',frame=n)
for curve in door.animation_data.action.fcurves:
 for k in curve.keyframe_points:k.interpolation='LINEAR'
scene.frame_set(1)
scene.render.engine='CYCLES';scene.cycles.samples=2;scene.cycles.use_denoising=True
scene.render.resolution_x=448;scene.render.resolution_y=300;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.use_persistent_data=True
for p in [cam.location+up*.63,c+r*2.5+f*3.4+up*2.4]:
 light=bpy.data.lights.new('Demo','POINT');light.energy=110;light.shadow_soft_size=.5
 o=bpy.data.objects.new('Demo',light);scene.collection.objects.link(o);o.location=p
for a in bpy.context.screen.areas:
 if a.type=='VIEW_3D':a.spaces.active.region_3d.view_perspective='CAMERA'
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'DoorMotion.blend'),compress=True)
for n in [1,21,35,64,84]:
 scene.frame_set(n)
 scene.render.filepath=str(folder/('swing%d.png'%n));bpy.ops.render.render(write_still=True)

