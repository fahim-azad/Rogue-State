import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraPalmBeach.blend'))
scene=bpy.context.scene
scene.name='Palmera | Solana Marina'
with bpy.data.libraries.load(str(folder/'SolanaMarina.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Solana Marina | Breakwater')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
with bpy.data.libraries.load(str(folder/'WestHarborMarina.blend'),link=False) as (src,dst):
    dst.objects=[name for name in src.objects if name in ['Solana iron','Solana salt','Solana brass','Solana wood']]
for obj in dst.objects:
    old=bpy.data.objects[obj.name.split('.')[0]]
    old.data=obj.data
terrain=json.loads((folder/'palmTerrain.json').read_text())
g=bpy.data.meshes['Strand shoreline']
for v in g.vertices:
    if v.co.x < -229 and v.co.y<=-343:v.co.z=terrain[v.index]-.023
g.update()
bpy.ops.mesh.primitive_cube_add(location=(-566,-360,-2.824))
o=bpy.context.object
o.dimensions=(420,61,4)
o.data.materials.append(bpy.data.materials['Tidal water'])
# Match the open harbor water to the beach water in the overview.
for obj in scene.objects:
    if obj.type=='MESH' and obj.dimensions.x>120 and obj.location.z<0 and obj.active_material and ('water' in obj.active_material.name.lower() or 'ocean' in obj.active_material.name.lower()):
        obj.active_material=bpy.data.materials['Tidal water']
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('SolanaMarina',(-309,-562,149),(-425,-419,0),33),('SailclothRow',(-464,-404,5),(-444,-380,5),28),('SeabreezeCourt',(-370,-411,15),(-312,-377,3),36),('MarinaDrive',(-368,-337,11),(-446,-356,4),38)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='SolanaMarina':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraMarina.blend'))
    bpy.ops.render.render(write_still=True)

