import bpy,json
from pathlib import Path
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraUnion.blend'))
scene=bpy.context.scene
scene.name='Palmera | Palm Beach'
with bpy.data.libraries.load(str(folder/'PalmBeach.blend'),link=False) as (src,dst):dst.objects=src.objects
collection=bpy.data.collections.new('Palm Beach | Strand & Pier')
scene.collection.children.link(collection)
for obj in dst.objects: collection.objects.link(obj)
# Use the same updated heights on both sides of the district boundary.
old=bpy.data.meshes['East Ridge to Union']
ys=json.loads((folder/'unionTerrain.json').read_text())
for v,h in zip(old.vertices,ys):
    if v.co.y<=-210:v.co.z=h-.023
old.update()
terrain=json.loads((folder/'palmTerrain.json').read_text())
g=bpy.data.meshes.new('Strand shoreline')
verts=[(-357+2*(i%565),-241-2*(i//565),h-.023) for i,h in enumerate(terrain)]
for i,(x,y,h) in enumerate(verts[:1130]):
    if x>=437:verts[i]=(x,-244,ys[-168+(x-437)//2]-.023)
g.from_pydata(verts,[],[(i,i+565,i+566,i+1) for i,(x,z,h) in enumerate(verts[:-565]) if i%565<564 and (z<=-343 or (x>=343 and (x<437 or i>=565)))])
o=bpy.data.objects.new(g.name,g)
collection.objects.link(o)
for name,col in [('Cove',(.205,.252,.096,1)),('Dry sand',(.82,.64,.39,1)),('Wet sand',(.53,.37,.21,1))]:
    m=bpy.data.materials.new(name)
    m.diffuse_color=col
    g.materials.append(m)
g.update()
for p in g.polygons:
    p.material_index=0 if p.center.y>-343 else (2 if p.center.z<.12 else 1)
    p.use_smooth=True
for x,z,w,d in [(70,709,1700,638),(412,315,58,160)]:
    bpy.ops.mesh.primitive_cube_add(location=(x,-z,-2.82))
    obj=bpy.context.object
    obj.dimensions=(w,d,4)
    m=bpy.data.materials.new('Tidal water')
    m.diffuse_color=(.026,.275,.36,1)
    obj.data.materials.append(m)
cam=scene.camera
scene.cycles.samples=4
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('PalmBeach',(143,-546,76),(52,-417,4),29),('CoralPier',(42,-366,8),(60,-403,5),32),('DuneGardens',(365,-400,102),(550,-288,1),36),('Strand',(107,-346,5),(48,-362,3),31)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='PalmBeach':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraPalmBeach.blend'))
    bpy.ops.render.render(write_still=True)

