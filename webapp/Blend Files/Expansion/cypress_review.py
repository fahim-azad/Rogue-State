import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraMarket.blend'))
scene=bpy.context.scene
scene.name='Palmera | Cypress Boulevard'
for o in list(bpy.data.collections['Existing city context'].objects):
    if o.name.startswith('house') and -336<o.location.x<84 and 168<o.location.y<252:bpy.data.objects.remove(o,do_unlink=True)
yard=bpy.data.collections['Mercado and street essentials']
for o in list(yard.objects):bpy.data.objects.remove(o,do_unlink=True)
new=bpy.data.collections.new('Cypress | Market East to Broadway')
scene.collection.children.link(new)
for file,col in [('MercadoCypress',yard),('Cypress',new)]:
    with bpy.data.libraries.load(str(folder/(file+'.blend')),link=False) as (src,dst):dst.objects=src.objects
    for obj in dst.objects:col.objects.link(obj)
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('CypressOverview',(-385,320,151),(-140,202,0),25),('CypressStreet',(-246,168,4),(-160,183,6),29),('CypressCourt',(-210,240,3),(-210,187,6),23),('CypressTheatre',(-45,253,4),(-28,237,7),23)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='CypressOverview':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraCypress.blend'))
    bpy.ops.render.render(write_still=True)

