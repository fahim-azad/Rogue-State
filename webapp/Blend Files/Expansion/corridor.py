"""Assemble the two editable district sources for review without duplicating the city in the game."""
import bpy
from mathutils import Vector,Matrix
from pathlib import Path
folder=Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
for name in ['WestHarbor','GrandAvenue']:
    collection=bpy.data.collections.new(name)
    scene.collection.children.link(collection)
    with bpy.data.libraries.load(str(folder/(name+'.blend')),link=False) as (src,dst):
        dst.objects=src.objects
    for obj in dst.objects:
        collection.objects.link(obj)
def slab(name,loc,dims,color):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    obj=bpy.context.object
    obj.name=name
    obj.dimensions=dims
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*color,1)
    obj.data.materials.append(m)
slab('Water',(-715,0,-1.4),(718,1600,1.16),(.036,.159,.209))
slab('City quay',(-351,0,-.52),(16,686,1.4),(.35,.36,.35))
# Station retained by the existing city layout
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.import_scene.gltf(filepath=str(folder.parents[1]/'public/models/bldg_landmark.glb'))
items=list(bpy.context.selected_objects)
pts=[o.matrix_world@Vector(v) for o in items if o.type=='MESH' for v in o.bound_box]
lo=[min(p[i] for p in pts) for i in range(3)]
size=[max(p[i] for p in pts)-lo[i] for i in range(3)]
scale=Matrix.Diagonal([42/size[0],28/size[1],15/size[2],1])
for o in items:
    if not o.parent: o.matrix_world=Matrix.Translation((-126,49,.18-lo[2]*15/size[2]))@scale@o.matrix_world
scene.world=bpy.data.worlds.new('Pacific light')
scene.world.color=(.55,.69,.85)
bpy.ops.object.light_add(type='SUN',rotation=(.51,-.58,.38))
bpy.context.object.data.energy=3.45
bpy.ops.object.camera_add(location=(-572,-106,208))
cam=scene.camera=bpy.context.object
cam.rotation_euler=(Vector((-270,78,19))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=30
cam.data.clip_end=3000
scene.render.engine='CYCLES'
scene.cycles.samples=6
scene.render.resolution_x=1600
scene.render.resolution_y=900
scene.render.resolution_percentage=100
scene.render.filepath='//HarborToDowntown.png'
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        view=area.spaces.active
        view.clip_end=4000
        view.region_3d.view_perspective='CAMERA'
        view.region_3d.view_location=(-270,78,19)
        view.region_3d.view_distance=355
        view.shading.color_type='MATERIAL'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'HarborToDowntown.blend'))
bpy.ops.render.render(write_still=True)

