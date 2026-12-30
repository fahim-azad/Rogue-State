import bpy
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'HarborAndDowntown.blend'))
scene=bpy.context.scene
scene.name='Palmera | Mercado'
# Remove the previous generated Mercado shop instances only in the disposable review copy.
for o in list(bpy.data.collections['Existing city context'].objects):
    if o.name.startswith('shop') and o.location.x>168 and -168<o.location.y<252:
        bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.import_scene.gltf(filepath=str(folder.parents[1]/'public/models/mercado.glb'))
new=bpy.data.collections.new('Mercado and street essentials')
scene.collection.children.link(new)
items=list(bpy.context.selected_objects)
for o in items:
    for c in list(o.users_collection):c.objects.unlink(o)
    new.objects.link(o)
print('Imported',len(items),'objects',len(set(o.data for o in items)))
bpy.ops.object.select_all(action='DESELECT')
bpy.context.preferences.filepaths.save_version=0
scene.render.resolution_x=1280
scene.render.resolution_y=760
scene.cycles.samples=5
cam=scene.camera
for name,pos,target,lens in [('MercadoOverview',(366,-108,107),(234,25,7),32),('CitrusGardens',(257,-83,4.2),(281,-66,2.6),29),('MercadoCentral',(184,83,3.6),(209,101,4),28)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='MercadoOverview':
        for area in bpy.context.screen.areas:
            if area.type=='VIEW_3D':
                v=area.spaces.active
                v.region_3d.view_location=(234,25,7)
                v.region_3d.view_distance=200
                v.shading.color_type='VERTEX'
        bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraMercado.blend'))
    bpy.ops.render.render(write_still=True)
