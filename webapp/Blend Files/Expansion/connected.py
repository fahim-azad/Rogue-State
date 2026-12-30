from pathlib import Path
import bpy, json, math
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraGrandEast.blend'))
scene=bpy.context.scene
scene.name='Palmera | Connected city'
yard=bpy.data.collections['Union Station & Foundry Yard']
with bpy.data.libraries.load(str(folder/'UnionLinked.blend'),link=False) as (source,dest):dest.objects=source.objects
for old in list(yard.objects):
    if old.data and old.data.name!='East Ridge to Union' and not old.data.name.startswith('Cube'):bpy.data.objects.remove(old,do_unlink=True)
for o in dest.objects:yard.objects.link(o)
for ob in list(scene.objects):
    if ob.name.startswith(('Yucca','Canyon oak','Ridge pine')) and 103<ob.location.y<315 and min(abs(ob.location.x-556),abs(ob.location.x-574))<5:
        bpy.data.objects.remove(ob,do_unlink=True)
terrain=bpy.data.objects.get('East Ridge to Union')
if terrain:
    for p in terrain.data.vertices:
        if 118<=p.co.y<=296 and min(abs(p.co.x-556),abs(p.co.x-574))<4.5:
            p.co.z=max(p.co.z,9.08+(p.co.y-114)*.04)
    import bmesh
    bm=bmesh.new();bm.from_mesh(terrain.data)
    holes=[]
    for face in bm.faces:
        c=face.calc_center_median()
        if min(abs(c.x-556),abs(c.x-574))<3 and (abs(c.y-117)<.5 or abs(c.y-297)<.5):holes.append(face)
    bmesh.ops.delete(bm,geom=holes,context='FACES')
    bm.to_mesh(terrain.data);bm.free()
    terrain.data.update()
for z,end in [(-168,422),(0,449),(252,454)]:
    rx=399+math.sin(z*.0085)*20+math.cos(z*.0042)*10
    bpy.ops.import_scene.gltf(filepath=str(folder.parents[1]/'public/models/prop_bridge_arch.glb'))
    for ob in bpy.context.selected_objects:
        if ob.parent is None:ob.location+=Vector((rx,-z,0))
    for start,stop in [(343,rx-31.9),(rx+31.9,end)]:
        bpy.ops.mesh.primitive_cube_add(location=((start+stop)/2,-z,-.14))
        road=bpy.context.object
        road.dimensions=(stop-start,14,.36)
        mat=bpy.data.materials.new('Bridge approach')
        mat.diffuse_color=(.07,.085,.1,1)
        road.data.materials.append(mat)
portals=bpy.data.collections.new('Building access | sliding panels')
scene.collection.children.link(portals)
def cube(name,color):
    m=bpy.data.materials.new(name);m.diffuse_color=(*color,1)
    bpy.ops.mesh.primitive_cube_add(size=1)
    ob=bpy.context.object;mesh=ob.data;mesh.materials.append(m)
    bpy.data.objects.remove(ob,do_unlink=True)
    return mesh
frame=cube('Brass jamb',(.53,.34,.14))
panel=cube('Enamel',(.025,.18,.15))
glass=cube('Entry glass',(.16,.36,.43))
for i,a in enumerate(json.loads((folder/'doorAudit.json').read_text())):
    x,z,y,nx,nz=(a[k] for k in ['x','z','y','nx','nz'])
    def part(mesh,u,v,h,w,d,t):
        ob=bpy.data.objects.new(a['label']+' '+str(i),mesh)
        portals.objects.link(ob)
        ob.location=(x+nz*u+nx*(v+.25),-z+nx*u-nz*(v+.25),y+h)
        ob.rotation_euler.z=math.atan2(nx,nz)
        ob.scale=(w,d,t)
    part(panel,0,.09,1.22,2.18,.54,2.44)
    for f in [-1,1]:part(frame,.94*f,.4,1.23,.094,.22,2.46)
    part(panel,0,.41,2.49,2.1,.37,.21)
    part(panel,0,.43,1.19,1.8,.12,2.38)
    part(glass,0,.5,1.55,1.54,.04,1.26)
    part(frame,.68,.57,1.04,.05,.11,.62)
cam=scene.camera
scene.cycles.samples=3
bpy.context.preferences.filepaths.save_version=0
cam.data.clip_end=5000
for name,pos,target,lens in [('CityReview',(1370,-1250,1370),(0,45,0),36),('RailConnection',(719,471,165),(463,345,0),27),('UnionApproach',(566,31,10),(556,109,4),32),('BridgeCheck',(284,109,76),(397,171,0),33),('Pharmacy',(218,10,3),(229,16,3),25)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='CityReview':bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraConnected.blend'))
    bpy.ops.render.render(write_still=True)
