import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraMeridian.blend'))
scene=bpy.context.scene
scene.name='Palmera | Grand East'
new=bpy.data.collections.new('Grand East')
scene.collection.children.link(new)
for file,col in [('GrandEast',new)]:
    with bpy.data.libraries.load(str(folder/(file+'.blend')),link=False) as (src,dst):dst.objects=src.objects
    for obj in dst.objects:col.objects.link(obj)
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_location=(224,84,32)
        v.region_3d.view_distance=195
        v.shading.color_type='VERTEX'
for name,pos,target,lens in [('GrandEastSky',(341,-16,81),(191,90,45),27),('GrandEastStreet',(171,84,3.2),(228,99,6),26),('GrandEastMarket',(317,87,3),(283,101,4),31)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='GrandEastSky':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraGrandEast.blend'))
    bpy.ops.render.render(write_still=True)

