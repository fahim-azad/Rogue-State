import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraMerritt.blend'))
scene=bpy.context.scene
scene.name='Palmera | Lantern Point'
with bpy.data.libraries.load(str(folder/'Point.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Lantern Point | Beacon Quarter')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
for fn,prefix in [('WestHarborPoint.blend',('Signal pier','Lantern Point')),('Merritt.blend',('Merritt | concrete aprons',))]:
    with bpy.data.libraries.load(str(folder/fn),link=False) as (src,dst):
        names=[name for name in src.objects if name.startswith(prefix)]
        dst.objects=names.copy()
    for name,obj in zip(names,dst.objects):bpy.data.objects[name].data=obj.data
bpy.ops.mesh.primitive_cube_add(location=(-680,237,-2.84))
water=bpy.context.object
water.dimensions=(620,332,4)
water.data.materials.append(bpy.data.materials['Tidal water'])
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('LanternHarbor',(-345,144,160),(-555,32,2),34),('Beacon',(-459,-28,15),(-490,0,10.9),31),('BeaconTerrace',(-562,8,4),(-576,68,5),34),('PointRoad',(-608,-12,8),(-561,12,4),31),('TimberPiers',(-454,9,15),(-527,64,3),31)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='LanternHarbor':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraLantern.blend'))
    bpy.ops.render.render(write_still=True)

