import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'Palmera041.blend'))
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
M=json.loads((folder/'plan041.json').read_text())
K=P['kits']
t0=time.time()

from mathutils.bvhtree import BVHTree
ctrl={int(o.name[9:12]):o for o in scene.objects if o.name.startswith('Controls ') and 'Level' in o}
doors=[o for o in scene.objects if 'Open' in o]
print('Controls, doors',len(ctrl),len(doors),flush=True)

for o in doors:o['Open']=1.;o.update_tag()
lens=bpy.data.cameras.new('Eye level')
lens.lens=16;lens.clip_start=.025;lens.clip_end=1800
cam=bpy.data.objects.new('Room review',lens)
scene.collection.objects.link(cam);scene.camera=cam
poses=[];rows=[]
for q in M:
 i=q['id'];a=A[i-1];c,r,f,_,_=coord(a);sx=q['w']/21;sy=q['d']/15.6
 def view(label,x,z,X,Z):
    p=c+r*x+f*z+up*(y+1.58)
    direction=r*(X-x)+f*(Z-z)-up*.25
    poses.append([*p,*direction.to_track_quat('-Z','Y').to_euler()])
    rows.append([len(poses),i,a['label'],k+q['base'],label,*p])
 for k,(y,h,keys) in enumerate(q['layers']):
    if i==41:
        if k:view('Street',0,6,0,0)
        view('Hall',0,.06,-6,.06)
        for s,j in [(-1,0),(1,3)]:
            for l,x in enumerate([2.22,5.59,8.86]):view(q['rooms'][k][j+l],s*x,.42,s*(x+.64),2.13)
        continue
    if i==39:
        if k:view('Street',0,12,0,5)
        view('Hall',0,7,0,-5)
        for s,j in [(-1,0),(1,3)]:
            for l,z in enumerate([5.35,1.03,-1.92]):view(q['rooms'][k][j+l],s*.86,z,s*2.45,z+(.74 if l==0 else -.25))
        continue
    if i==34:
        r=Vector((1,0,0));f=Vector((0,-1,0))
        if k==0:view('Street',0,15,0,4)
        view('Hall',0,9,0,-6)
        for idx,s in enumerate((-1,1)):
            aa,b,dq=q['rooms'][k][idx*3:idx*3+3]
            view(aa,3.55*s,5.73,10*s,6.41)
            view(b,5*s,1.19,7*s,-2.6)
            view(dq,14*s,1.14,16*s,-2.94)
        continue
    if i==96:view('Beacon landing',-1.24,0,1,0);continue
    if i==156:view('Deck',0,6,0,0);continue
    if k+q['base']==0:view('Street',q['offset'],q['front']+2.2,q['offset'],0)
    view('Hall',0,6.3*sy,0,-5*sy)
    for s,key in zip((-1,1),keys):
        view(('Bookshop' if s<0 else 'Reading room') if i==40 and not k else key+' front',2.18*s*sx,4.8*sy,8*s*sx,5.25*sy)
        view(key+(' exam' if i==37 and k else ' back'),3.2*s*sx,1.36*sy,5.4*s*sx,-1.4*sy)
        view('Tool room' if i==38 and key=='Service0' else key+' washroom',8.8*s*sx,1.36*sy,9.1*s*sx,-1.8*sy)
with (folder/'Index041.csv').open('w',encoding='utf-8-sig',newline='') as fp:
 w=csv.writer(fp);w.writerow(['Frame','Address','Label','Level','View','X','Y','Z']);w.writerows(rows)
act=bpy.data.actions.new('One frame per viewpoint')
cam.animation_data_create().action=act
for j,values in enumerate(zip(*poses)):
 curve=act.fcurves.new('location' if j<3 else 'rotation_euler',index=j%3)
 curve.keyframe_points.add(len(poses))
 curve.keyframe_points.foreach_set('co',np.column_stack((np.arange(1,len(poses)+1),values)).astype('f').ravel())
 for pt in curve.keyframe_points:pt.interpolation='CONSTANT'
 curve.update()
cam.animation_data.action_slot=act.slots[0]
scene.frame_start=1;scene.frame_end=len(poses);scene.frame_set(1)
for area in bpy.context.screen.areas:
 if area.type=='VIEW_3D':
    v=area.spaces.active;v.region_3d.view_perspective='CAMERA';v.overlay.show_overlays=False
    v.shading.color_type='MATERIAL'
for n in (1,2,500,len(poses)):
 scene.frame_set(n)
 assert (cam.location-Vector(poses[n-1][:3])).length<.001
scene.frame_set(839)
print('Views',len(poses))
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Review041.blend'),compress=True)
