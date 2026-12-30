import bpy
from mathutils import Vector
from pathlib import Path
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraNorthgate.blend'))
scene=bpy.context.scene
scene.name='Palmera | East Ridge'
with bpy.data.libraries.load(str(folder/'Eastlink.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Eastlink & Alta Heights')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
cam=scene.camera
bpy.context.preferences.filepaths.save_version=0
scene.cycles.samples=5
def land(name,x,z,w,d,h,col):
    bpy.ops.mesh.primitive_cube_add(location=(x,z,h-2))
    o=bpy.context.object
    o.name=name
    o.dimensions=(w,d,4)
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*col,1)
    o.data.materials.append(m)
land('Eastern shelf',586,443,300,302,-.03,(.235,.304,.121))
land('Palmera river',407,443,61,302,-.84,(.044,.219,.266))
land('West bank',366,443,23,302,-.06,(.235,.304,.121))
for name,pos,target,lens in [('EastRidge',(406,302,168),(541,437,0),31),('AltaHeights',(532,359,4),(579,369,2.6),29),('Eastlink',(323,427,9),(455,438,5),39)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='EastRidge':
        bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraEastRidge.blend'))
    bpy.ops.render.render(write_still=True)
