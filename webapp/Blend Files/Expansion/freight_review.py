import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraMarina.blend'))
scene=bpy.context.scene
scene.name='Palmera | Merritt Harbor'
with bpy.data.libraries.load(str(folder/'Merritt.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Merritt Harbor | Transit sheds')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
with bpy.data.libraries.load(str(folder/'WestHarborFreight.blend'),link=False) as (src,dst):
    dst.objects=[name for name in src.objects if name in ['Solana iron','Solana salt','Solana brass','Solana wood']]
for obj in dst.objects:
    old=bpy.data.objects[obj.name.split('.')[0]]
    old.data=obj.data
bpy.ops.mesh.primitive_cube_add(location=(-685,-122,-2.83))
water=bpy.context.object
water.dimensions=(600,420,4)
water.data.materials.append(bpy.data.materials['Tidal water'])
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('MerrittHarbor',(-858,-301,229),(-582,-127,1),32),('TransitSheds',(-602,-204,12),(-576,-155,5),29),('WharfStreet',(-484,-190,6),(-473,-127,4),35),('CargoPier',(-749,-124,26),(-668,-173,2),36),('Tidewalk',(-424,-205,12),(-450,-162,4),29)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='MerrittHarbor':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraMerritt.blend'))
    bpy.ops.render.render(write_still=True)

