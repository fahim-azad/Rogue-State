import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraCypress.blend'))
scene=bpy.context.scene
scene.name='Palmera | Laurel Exchange'
for o in list(bpy.data.collections['Existing city context'].objects):
    if o.name.startswith('house') and 84<o.location.x<168 and 168<o.location.y<252:bpy.data.objects.remove(o,do_unlink=True)
yard=bpy.data.collections['Mercado and street essentials']
for o in list(yard.objects):bpy.data.objects.remove(o,do_unlink=True)
new=bpy.data.collections.new('Laurel Exchange')
scene.collection.children.link(new)
for file,col in [('MercadoSpire',yard),('Spire',new)]:
    with bpy.data.libraries.load(str(folder/(file+'.blend')),link=False) as (src,dst):dst.objects=src.objects
    for obj in dst.objects:col.objects.link(obj)
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_location=(126,210,43)
        v.region_3d.view_distance=195
        v.shading.color_type='VERTEX'
for name,pos,target,lens in [('LaurelSkyline',(284,36,104),(119,215,66),26),('LaurelStreet',(87,170,3.8),(134,185,5),29),('LaurelPlaza',(126,206,4),(105,218,6),24)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='LaurelSkyline':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraLaurel.blend'))
    bpy.ops.render.render(write_still=True)

