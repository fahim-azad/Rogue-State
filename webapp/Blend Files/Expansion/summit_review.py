import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraEastRidge.blend'))
scene=bpy.context.scene
scene.name='Palmera | Summit Drive'
with bpy.data.libraries.load(str(folder/'Summit.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Summit Drive | Overlook')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
D=json.loads((folder/'summitTerrain.json').read_text())
g=bpy.data.meshes.new('East Ridge contours')
verts=[(437+2*(i%168),594-2*(i//168),h-.022) for i,h in enumerate(D['terrain'])]
g.from_pydata(verts,[],[(i,i+168,i+169,i+1) for i in range(len(verts)-168) if i%168<167])
o=bpy.data.objects.new(g.name,g)
collection.objects.link(o)
for name,col in [('Sage',(.205,.252,.096,1)),('Ochre',(.33,.238,.158,1)),('Scrub',(.176,.202,.073,1))]:
    m=bpy.data.materials.new(name)
    m.diffuse_color=col
    g.materials.append(m)
g.update()
for p in g.polygons:
    p.material_index=1 if p.normal.z<.69 else 2 if p.center.z>32 else 0
    p.use_smooth=True
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('SummitDrive',(352,32,313),(588,268,18),32),('Lookout',(732,443,68),(719,473,59),31),('Bends',(553,224,56),(483,269,5),34)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='SummitDrive':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraSummit.blend'))
    bpy.ops.render.render(write_still=True)
