from pathlib import Path
import bpy,json,math
from mathutils import Vector
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'PalmeraInteriors.blend'))
library=bpy.data.scenes['Palmera | Interior library']
bpy.context.window.scene=library
plans=json.loads((folder.parents[1]/'src/game/data/interiorPlans.json').read_text())['plans']
assert len(library.collection.children)==len(plans)==411
for i,col in enumerate(library.collection.children):
    assert len(col.children)==len(plans[i]['layers'])
    for f in col.children:
        assert sum(o.name.startswith('Door') for o in f.objects)==6
door=next(o for o in library.collection.children[0].children[0].objects if o.name.startswith('Door'))
master=bpy.data.objects['Lift controls 1']
car=next(o for o in library.collection.children[0].objects if o.name.startswith('Car'))
start=door.location.copy()
door['Slide']=1.
master['Level']=-1.
master.update_tag()
door.update_tag()
bpy.context.view_layer.update()
print('Measured',door.location[:],start[:],car.location[:],flush=True)
assert abs((door.location-start).length-1.53)<.001 and abs(car.location.z+3.22)<.01
assert all(f.driver.is_valid for o in library.objects if o.animation_data for f in o.animation_data.drivers)
print('All floor counts and Blender drivers checked',flush=True)
sc=bpy.data.scenes.new('Gallery')
bpy.context.window.scene=sc
sc.render.engine='CYCLES'
sc.cycles.samples=6;sc.cycles.use_denoising=True;sc.cycles.max_bounces=4
sc.render.resolution_x=1120;sc.render.resolution_y=700
sc.render.resolution_percentage=100
sc.world=bpy.data.worlds.new('Daylight');sc.world.color=(.32,.38,.44)
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
cam=bpy.data.objects.new('Camera',bpy.data.cameras.new('Camera'));sc.collection.objects.link(cam);sc.camera=cam
def light(x,z,y,power,size):
    l=bpy.data.lights.new('Interior fill','AREA');l.energy=power;l.color=(1,.885,.74);l.shape='DISK';l.size=size
    o=bpy.data.objects.new(l.name,l);sc.collection.objects.link(o)
    o.location=(x,-z,y)
for x in [-5.8,5.8]:
    light(x,2.2,2.97,295,4.3)
    light(x,-2.9,2.96,170,3.05)
    light(x*1.48,-3,2.97,85,2.1)
for z in [2,-3.6,-8.7]:light(0,z,2.98,125,2.4)
light(6,-8.99,3.08,120,2.12)
light(0,-2.3,12,2200,14)
for name,use,pos,target,lens in [
 ('ApartmentLiving','Flat',(2.32,3.61,1.58),(7.5,1.87,1.17),19),
 ('ApartmentBed','Flat',(2.93,-1.12,1.56),(5.12,-4.53,1.01),21),
 ('WholeFloor','Flat',(4,-9,35),(0,2.7,0),44),
 ('ShopFloor','Pharmacy',(2.14,.01,1.61),(6.9,2.6,1.23),21),
 ('HomeKitchen','Kitchen',(2.12,4.39,1.61),(6.98,1.46,1.25),21)]:
    if name=='WholeFloor':
        gallery=bpy.data.scenes['01 | Open apartment floor']
        gallery.render.filepath=str(folder/(name+'.png'))
        bpy.ops.render.render(write_still=True,scene=gallery.name)
        continue
    i=next(i for i,p in enumerate(plans) if any(k.startswith(use) for k in p['layers'][-1 if use=='Flat' else -p['base']]))
    p=plans[i];ix=len(p['layers'])-1 if use=='Flat' else -p['base']
    side=1 if p['layers'][ix][1].startswith(use) else -1
    col=library.collection.children[i]
    added=[]
    for orig in list(col.children[ix].objects)+list(col.objects):
        if orig.type!='MESH' or (name=='WholeFloor' and orig.name.startswith('Roof')):continue
        ob=bpy.data.objects.new('Preview',orig.data)
        sc.collection.objects.link(ob);added.append(ob)
        ob.location=orig.location-Vector((i%21*29,-(i//21)*23,(p['base']+ix)*3.22))
        if orig.name.startswith('Car'):ob.location.z=0
        ob.scale=orig.scale;ob.rotation_euler=orig.rotation_euler
    if name!='WholeFloor' and not any(o.name.startswith('Roof') for o in col.children[ix].objects):
        roof=bpy.data.objects.new('Ceiling',bpy.data.meshes['Roof']);sc.collection.objects.link(roof);added.append(roof)
    cam.location=(pos[0]*side,pos[1],pos[2]) if name=='WholeFloor' else (pos[0]*side,-pos[1],pos[2])
    point=Vector((target[0]*side,target[1] if name=='WholeFloor' else -target[1],target[2]))
    cam.rotation_euler=(point-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    sc.render.filepath=str(folder/(name+'.png'))
    bpy.ops.render.render(write_still=True)
    for o in added:bpy.data.objects.remove(o,do_unlink=True)

