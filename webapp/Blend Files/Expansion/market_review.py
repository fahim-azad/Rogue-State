import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraLantern.blend'))
scene=bpy.context.scene
scene.name='Palmera | North Market'
with bpy.data.libraries.load(str(folder/'NorthArcade.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('North Market | Produce Arcade')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
for fn,prefix in [('WestHarborMarket.blend',('North Market ',)),('Point.blend',('Headland | seawall',))]:
    with bpy.data.libraries.load(str(folder/fn),link=False) as (src,dst):
        names=[name for name in src.objects if name.startswith(prefix)]
        dst.objects=names.copy()
    for name,obj in zip(names,dst.objects):bpy.data.objects[name].data=obj.data
for obj in scene.objects:
    if obj.name.startswith('Bay fig') and abs(obj.location.y-118)<.1 and abs(obj.location.x+622)<7:
        obj.location.x+=2 if obj.location.x>-622 else -2
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('MarketQuarter',(-748,53,174),(-550,206,0),35),('ProduceArcade',(-610,190,3.22),(-557,190,4.8),24),('MarketStreet',(-615,252,4),(-572,235,4),31),('MarketSquare',(-558,137,14),(-560,192,3),25),('NorthHouses',(-552,245,6),(-596,272,5),35)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='MarketQuarter':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraMarket.blend'))
    bpy.ops.render.render(write_still=True)

