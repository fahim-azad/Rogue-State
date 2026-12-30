import bpy
from mathutils import Vector
from pathlib import Path
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraVista.blend'))
scene=bpy.context.scene
scene.name='Palmera | Northgate'
with bpy.data.libraries.load(str(folder/'Northgate.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Northgate Airport')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
cam=scene.camera
bpy.context.preferences.filepaths.save_version=0
scene.cycles.samples=5
for name,pos,target,lens in [('NorthgateTerminal',(-74,390,19),(-24,455,6),28),('NorthgateField',(230,143,375),(-20,530,0),24),('NorthgateApron',(-151,591,54),(-25,476,3),32)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='NorthgateTerminal':
        bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraNorthgate.blend'))
    bpy.ops.render.render(write_still=True)
