import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraLaurel.blend'))
scene=bpy.context.scene
scene.name='Palmera | Meridian Court'
new=bpy.data.collections.new('Meridian Court')
scene.collection.children.link(new)
for file,col in [('Meridian',new)]:
    with bpy.data.libraries.load(str(folder/(file+'.blend')),link=False) as (src,dst):dst.objects=src.objects
    for obj in dst.objects:col.objects.link(obj)
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_location=(126,140,42)
        v.region_3d.view_distance=195
        v.shading.color_type='VERTEX'
for name,pos,target,lens in [('MeridianSky',(245,22,92),(126,140,65),22),('MeridianCourt',(126,82,3.2),(126,139,12),25),('MeridianCafe',(89,89,3),(105,101,3.4),28)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='MeridianSky':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraMeridian.blend'))
    bpy.ops.render.render(write_still=True)

