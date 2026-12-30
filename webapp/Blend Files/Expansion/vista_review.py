import bpy
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraMercado.blend'))
scene=bpy.context.scene
scene.name='Palmera | Vista Hills'
for obj in list(bpy.data.collections['Existing city context'].objects):
    if obj.name.startswith('house') and obj.location.x>0 and obj.location.y>252:
        bpy.data.objects.remove(obj,do_unlink=True)
# Refresh the pre-existing yard module in this isolated review copy.
yard=bpy.data.collections['Mercado and street essentials']
for o in list(yard.objects): bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.import_scene.gltf(filepath=str(folder.parents[1]/'public/models/mercado.glb'))
for o in list(bpy.context.selected_objects):
    for c in list(o.users_collection): c.objects.unlink(o)
    yard.objects.link(o)
bpy.ops.object.select_all(action='DESELECT')
with bpy.data.libraries.load(str(folder/'VistaHills.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Vista Hills | Laurel Crest')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
# Continue the north land edge outside the authored terrain patch for the overview.
for x,z,w,d in [(-184,-381,344,96),(310,-381,68,96),(0,-542,710,224)]:
    bpy.ops.mesh.primitive_cube_add(location=(x,-z,-.54))
    ob=bpy.context.object
    ob.dimensions=(w,d,1)
    m=bpy.data.materials.new('North meadow')
    m.diffuse_color=(.18,.24,.092,1)
    ob.data.materials.append(m)
cam=scene.camera
scene.render.resolution_x=1440
scene.render.resolution_y=840
scene.cycles.samples=5
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('VistaOverview',(282,235,112),(145,370,8),30),('LaurelCrest',(177,359,21),(162,397,16),34),('Ridgeview',(246,253,6),(220,280,3),31),('VistaDrive',(64,376,13),(102,383,16),26)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='VistaOverview':
        bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraVista.blend'))
    bpy.ops.render.render(write_still=True)
