"""Review the exported downtown model alongside the existing harbor and avenue."""
import bpy,json
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
root=folder.parents[1]
plan=json.loads((root/'src/game/data/downtown.json').read_text())
bpy.ops.wm.open_mainfile(filepath=str(folder/'HarborToDowntown.blend'))
scene=bpy.context.scene
models=root/'public/models'
bpy.ops.import_scene.gltf(filepath=str(models/'downtown_core.glb'))
core=bpy.data.collections.new('Downtown Core')
scene.collection.children.link(core)
for o in list(bpy.context.selected_objects):
    for c in list(o.users_collection): c.objects.unlink(o)
    core.objects.link(o)
context=bpy.data.collections.new('Existing city context')
scene.collection.children.link(context)
def slab(name,x,z,w,d,y,color):
    bpy.ops.mesh.primitive_cube_add(location=(x,-z,y-.14))
    obj=bpy.context.object
    obj.name=name
    obj.dimensions=(w,d,.28)
    m=bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.diffuse_color=(*color,1)
    obj.data.materials.append(m)
    for c in list(obj.users_collection): c.objects.unlink(obj)
    context.objects.link(obj)
slab('Roadway',87.5,0,175,350,-.002,(.049,.065,.08))
slab('Roadway',-87.5,91,175,168,-.002,(.049,.065,.08))
nodes={tuple(p) for p in plan['junctions']}
for x in [-126,-42,42,126]:
    for z in [-126,-42,42,126]:
        if x<0 and z<0: continue
        slab('Paving',x,z,70,70,.18,(.46,.43,.38))
        if (x,z)==(-42,42):
            slab('Lawn',x,z,61,61,.2,(.16,.3,.12))
            slab('Path',x,z,5,61,.21,(.6,.51,.39))
            slab('Path',x,z,61,5,.21,(.6,.51,.39))
        for k in [-.21,.21]:
            for side in [-42,42]:
                if side<0 and x!=-126 and not(x==42 and z<0): continue
                if x==42 and z<0 and side<0: continue
                slab('Gold centerline',x+side+k,z,.135,56,.019,(.91,.57,.06))
        for k in [-.21,.21]:
            if z==42 or (x>0 and z==-126): slab('Gold centerline',x,z-42+k,56,.135,.019,(.91,.57,.06))
            slab('Gold centerline',x,z+42+k,56,.135,.019,(.91,.57,.06))
def place(key,x,z,w,d,h):
    bpy.ops.object.select_all(action='DESELECT')
    bpy.ops.import_scene.gltf(filepath=str(models/(key+'.glb')))
    items=list(bpy.context.selected_objects)
    pts=[o.matrix_world@Vector(v) for o in items if o.type=='MESH' for v in o.bound_box]
    lo=[min(p[i] for p in pts) for i in range(3)]
    size=[max(p[i] for p in pts)-lo[i] for i in range(3)]
    scale=Matrix.Diagonal([w/size[0],d/size[1],h/size[2],1])
    for o in items:
        if not o.parent: o.matrix_world=Matrix.Translation((x,-z,.18-lo[2]*h/size[2]))@scale@o.matrix_world
        for c in list(o.users_collection): c.objects.unlink(o)
        context.objects.link(o)
for x,z,w,d,h in [(42,36,44,32,32),(126,-140,38,20,8),(126,28,44,22,8.5)]: place('bldg_landmark',x,z,w,d,h)
place('bldg_bus_station',-42,120,51,43,11)
for x,z in [(-64,20),(-54,18),(-32,18),(-19,24),(-66,60),(-24,61),(-20,47),(-54,67)]:
    place('tree_oak',x,z,9,9,11)
# Instance the retained neighborhood architecture to show the transition at the district boundaries.
for item in scene.objects:
    if item.name=='Water': item.hide_render=True
slab('Ocean',0,0,6000,6000,-1.15,(.042,.165,.245))
slab('Roadway',0,0,686,686,-.019,(.049,.065,.08))
for x in range(-294,295,84):
    for z in range(-294,295,84):
        if abs(z)<168 and x<168 and (z<0 or x>-168): continue
        slab('Paving',x,z,70,70,.18,(.46,.43,.38))
        for k in [-.21,.21]:
            slab('Gold centerline',x+42+k,z,.14,56,.019,(.91,.57,.06))
            slab('Gold centerline',x,z+42+k,56,.14,.019,(.91,.57,.06))
sources={}
for b in json.loads((folder/'city-context.json').read_text()):
    key={'house':'house','warehouse':'warehouse','container':'warehouse','special':'landmark'}.get(b['style'],'shop')
    if key not in sources:
        bpy.ops.object.select_all(action='DESELECT')
        bpy.ops.import_scene.gltf(filepath=str(models/('bldg_'+key+'.glb')))
        items=list(bpy.context.selected_objects)
        parts=[(o.data,o.matrix_world.copy()) for o in items if o.type=='MESH']
        pts=[o.matrix_world@Vector(v) for o in items if o.type=='MESH' for v in o.bound_box]
        lo=[min(p[i] for p in pts) for i in range(3)]
        size=[max(p[i] for p in pts)-lo[i] for i in range(3)]
        sources[key]=parts,lo,size
        for o in items: bpy.data.objects.remove(o,do_unlink=True)
    parts,lo,size=sources[key]
    transform=Matrix.Translation((b['x'],-b['z'],.18-lo[2]*b['h']/size[2]))@Matrix.Diagonal([b['w']/size[0],b['d']/size[1],b['h']/size[2],1])
    for geo,matrix in parts:
        obj=bpy.data.objects.new(key,geo)
        context.objects.link(obj)
        obj.matrix_world=transform@matrix
scene.render.engine='CYCLES'
scene.cycles.samples=7
scene.render.resolution_x=1440
scene.render.resolution_y=900
scene.render.resolution_percentage=100
scene.world.use_nodes=True
nt=scene.world.node_tree
sky=nt.nodes.new('ShaderNodeTexSky')
sky.sky_type='NISHITA'
sky.sun_elevation=.43
sky.sun_rotation=2.3
sky.sun_disc=False
nt.links.new(sky.outputs[0],nt.nodes.get('Background').inputs[0])
nt.nodes.get('Background').inputs[1].default_value=.34
for ob in scene.objects:
    if ob.type=='LIGHT' and ob.data.type=='SUN':
        ob.rotation_euler=(.75,.69,.2)
        ob.data.energy=4
        ob.data.color=(1,.86,.68)
cam=scene.camera
bpy.context.preferences.filepaths.save_version=0
for name,pos,target,lens in [('DowntownSkyline',(325,-281,157),(7,20,69),33),('GrandCrossing',(-38,87,3.5),(30,87,15),24),('CrownSquare',(-145,200,106),(55,88,86),23),('CrownDusk',(293,263,109),(43,90,88),23)]:
    if '--crowns' in __import__('sys').argv and not name.startswith('Crown'): continue
    if '--dusk' in __import__('sys').argv and name!='CrownDusk': continue
    if name=='CrownDusk':
        sky.sun_elevation=-.036
        sky.sun_rotation=.26
        nt.nodes.get('Background').inputs[1].default_value=.55
        scene.view_settings.exposure=.8
        for ob in scene.objects:
            if ob.type=='LIGHT' and ob.data.type=='SUN': ob.data.energy=.13
        for m in bpy.data.materials:
            if m.name.startswith('DT_') and m.use_nodes:
                bs=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
                bs.inputs['Emission Strength'].default_value=1.4
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath='//'+name+'.png'
    if name=='DowntownSkyline':
        bpy.ops.wm.save_as_mainfile(filepath=str(folder/'HarborAndDowntown.blend'))
    bpy.ops.render.render(write_still=True)

