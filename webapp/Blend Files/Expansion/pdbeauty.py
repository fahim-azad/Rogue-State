import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'StationReview.blend'))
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


scene.render.engine='CYCLES';scene.cycles.samples=2;scene.cycles.use_denoising=True
scene.render.resolution_x=176;scene.render.resolution_y=110;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.use_persistent_data=True
light=bpy.data.lights.new('Review','POINT');light.energy=145;light.shadow_soft_size=.53
o=bpy.data.objects.new('Review',light);scene.collection.objects.link(o)


cam=scene.camera;cam.animation_data_clear()
scene.render.resolution_x=880;scene.render.resolution_y=550;scene.cycles.samples=5
for n,p,target,lens in [('StationSouth',(-119,7,6),(-126,37,5.8),23),('StationLobby',(-126,39.1,1.94),(-126,47,1.78),17),('StationFront',(-129.24,43.45,1.91),(-134.9,41.15,1.7),17),('StationPantry',(-120.65,47.91,9.56),(-118.7,52.8,9.31),18),('StationBrief',(-121.65,39.8,5.74),(-115,46,5.62),18),('StationLift',(-126,51.5,1.9),(-126,55.2,1.66),21),('StationStairs',(-124.29,55.75,1.88),(-120.5,55.75,1.95),17),('StationMeeting',(-119,43,9.62),(-113.6,41.7,9.52),17)]:
 cam.location=p;cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=lens
 o.location=cam.location+Vector((0,0,.54));o.data.energy=0 if n in ['StationSouth'] else 95
 scene.render.filepath=str(folder/(n+'.png'));bpy.ops.render.render(write_still=True)

