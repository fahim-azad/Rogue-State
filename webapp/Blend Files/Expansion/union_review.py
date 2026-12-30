import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraSummit.blend'))
scene=bpy.context.scene
scene.name='Palmera | Union Rail Yards'
with bpy.data.libraries.load(str(folder/'Union.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Union Station & Foundry Yard')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
for old in list(scene.objects):
    if old.data and old.data.name=='East Ridge contours':old.hide_render=True;old.hide_viewport=True
D={'terrain':json.loads((folder/'unionTerrain.json').read_text())}
g=bpy.data.meshes.new('East Ridge to Union')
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
# Continue the river and bank up to the station approach.
for x,z,w,d,h,col in [(426,-73,22,342,-.04,(.22,.26,.12)),(390,-73,50,342,-.84,(.04,.19,.23))]:
    bpy.ops.mesh.primitive_cube_add(location=(x,z,h-1))
    tile=bpy.context.object
    tile.dimensions=(w,d,2)
    mat=bpy.data.materials.new('Palmera south reach')
    mat.diffuse_color=(*col,1)
    tile.data.materials.append(mat)
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('UnionStation',(452,-149,17),(516,-118,10),34),('RailYards',(373,-253,223),(576,-38,0),29),('Platforms',(582,-199,13),(555,-97,4),35),('Concourse',(515,-114,3.4),(509,-125,5),20)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='UnionStation':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraUnion.blend'))
    bpy.ops.render.render(write_still=True)
