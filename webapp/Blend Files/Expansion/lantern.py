from pathlib import Path
kit=Path(__file__).with_name('harbor_kit.py')
exec(compile(kit.read_text(encoding='utf-8'),str(kit),'exec'))
def rail(x,z,X,Z):
    count=math.ceil(math.hypot(X-x,Z-z)/3)
    for i in range(count+1):
        a=x+(X-x)*i/count
        b=z+(Z-z)*i/count
        pole('iron',a,b,0,1.1,.055,n=6)
        if i%3==0:
            pole('iron',a,b,-3,.1+3,.27)
            pole('brass',a,b,.06,.07,.29)
    for y in [.24,.51,.78,1.09]:
        tube('iron' if y<1 else 'wood',(x,z,y),(X,Z,y),.025 if y<1 else .068,n=6)
    box('salt',(x+X)/2,(z+Z)/2,.045,abs(X-x)+.25,abs(Z-z)+.25,.09)
for j,(l,r,a,b) in enumerate(cfg['decks']):
    zone=['Esplanade','North terrace','Signal pier','South terrace'][j]
    x,z=(l+r)/2,(a+b)/2
    box('grout',x,z,-.36,r-l,b-a,.68)
    if j==0: box('grout',x,z,-1.7,r-l,b-a,2.1)
    if j==2:
        for i in range(4*(r-l)):
            for k in [-8,0,8]:
                box(rng.choice(['wood','oak','wood']),l+.125+i*.25,k,-.016,.242,7.99,.032)
    for i in range(l,r if j!=2 else l,2):
        for k in range(a,b,4):
            box(rng.choice(['stone','stone','sand']) if j!=2 else rng.choice(['wood','oak']),i+1,k+2,-.016,1.982,3.984,.032)
    if j:
        rail(l,a,r,a)
        rail(l,b,r,b)
    if j==2 and globals().get('point_access'):
        rail(l,a,l,-5.5)
        rail(l,5.5,l,b)
    elif j: rail(l,a,l,b)
    else:
        last=a
        for _,_,p,q in cfg['decks'][1:]:
            rail(l,last,l,p)
            last=q
        rail(l,last,l,b)
        box('sea',-365,0,.007,4,420,.012)
        for k in range(-208,210,4): box('salt',-365,k,.016,.09,1.6,.01)
    if j==2:
        for k in [-4,4]:
            box('brass',x,k,.008,r-l,.15,.012)
        for i in range(l+4,r,8):
            box('iron',i,0,-.8,.54,24,.48)
zone='Gardens'
for z in cfg['gardens']:
    for x in [-372,-383]:
        box('salt',x,z,.27,4,12,.54,True)
        box('soil',x,z,.54,3.6,11.6,.08)
        for i in range(23):
            a=x+rng.uniform(-1.5,1.5)
            b=z+rng.uniform(-5.4,5.4)
            for k in range(4):
                ang=k*2.4
                tube(rng.choice(['leaf','sage','lime']),(a,b,.57),(a+.38*sin(ang),b+.38*cos(ang),rng.uniform(.83,1.4)),.105,.006,4)
        # Salt-tolerant fan palms with arching segmented fronds
        h=rng.uniform(6,10)
        pole('wood',x,z,.56,h-.56,.33,.17)
        for i in range(16):
            ang=i*2.4
            def pt(r,y): return (x+r*sin(ang),z+r*cos(ang),h+y)
            u=1.8-i*.115
            for k in range(5):
                s=(k-2)*.17
                tube('leaf' if i>7 else 'sage',pt(0,0),pt(1.55,u),.045,.074,4) if k==0 else None
                tube('sage' if i%3 else 'leaf',pt(1.55,u),(x+3*sin(ang+s),z+3*cos(ang+s),h+u-.55-abs(s)),.17,.008,4)
zone='Arcades'
for x,z in cfg['shelters']:
    for dx in [-2.6,2.6]:
        for dz in [-5,5]:
            box('sea',x+dx,z+dz,1.84,.24,.24,3.68,True)
            box('iron',x+dx,z+dz,.24,.37,.37,.48)
            for sign in [-1,1]:
                tube('sea',(x+dx,z+dz,2.45),(x+dx,z+dz+sign,3.55),.1,n=6)
        box('iron',x+dx,z,3.62,.26,12,.28)
    for k in range(40): box('oak',x,z-5.85+k*.3,3.85,6.8,.19,.29)
    for dz in [-2.7,2.7]:
        box('iron',x,z+dz,.24,.55,3,.48,True)
        for k in range(6): box('wood',x-.3+k*.12,z+dz,.51,.108,3.3,.08)
        for k in range(4): box('oak',x+.3,z+dz,.61+k*.12,.09,3.3,.1)
for z in range(-200,201,20):
    if z==0: continue
    x=-360.5
    pole('iron',x,z,0,4.6,.12,.066)
    solids.append([x,z,.28,.28,4.6])
    pole('lamp',x,z,4.6,.52,.16,.29)
    pole('iron',x,z,5.12,.18,.39,.06)
zone='Lantern Point'
x,z=cfg['beacon']
solids.append([x,z,7.8,7.8,21])
def ring(m,y,h,r,t=None): pole(m,x,z,y,h,r,t,32)
ring('grout',0,.65,3.9)
ring('salt',.65,14,3.12,1.84)
for y in [3,9]: ring('rust',y,2.6,3.15-(y-.65)*.0914,2.92-(y-.65)*.0914)
ring('iron',14.65,.72,1.9,3)
ring('salt',15.37,.26,3.12)
ring('sea',15.63,1,1.74)
if globals().get('point_access'):
    ring('lamp',16.63,2,.61)
    for j in range(17):
        radius=1.16-.03*abs(8-j)
        ring('lamp' if j%3==1 else 'brass',16.67+j*.111,.086,radius,radius-.063)
else:
    ring('lamp',16.63,2,1.48)
ring('iron',18.63,.25,1.96)
ring('rust',18.88,1.46,2.15,.23)
ring('brass',20.34,1.68,.12,.045)
for i in range(24):
    a=i*pi/12
    b=a+pi/12
    pole('iron',x+2.94*cos(a),z+2.94*sin(a),15.63,1.15,.046)
    tube('iron',(x+2.94*cos(a),z+2.94*sin(a),16.78),(x+2.94*cos(b),z+2.94*sin(b),16.78),.05)
    if i%2==0: pole('iron',x+1.48*cos(a),z+1.48*sin(a),16.62,2.05,.09)
for y in [2,7,13]:
    for sign in [-1,1]:
        a=x+sign*(3.12-(y-.65)*.0914)
        tube('brass',(a-.13,z,y),(a+.13,z,y),.45,n=16)
        tube('iron',(a-.15,z,y),(a+.15,z,y),.34,n=16)
quays=Path(__file__).with_name('quays.py')
exec(compile(quays.read_text(encoding='utf-8'),str(quays),'exec'))
for (zone,m),(v,f) in groups.items():
    geo=bpy.data.meshes.new(zone+' '+m)
    geo.from_pydata(v,[],f)
    assert not geo.validate()
    geo.materials.append(mats[m])
    obj=bpy.data.objects.new(geo.name,geo)
    scene.collection.objects.link(obj)
bpy.context.view_layer.update()
scene.cursor.location=(-440,0,0)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        view=area.spaces.active
        view.region_3d.view_location=(-440,0,0)
        view.region_3d.view_distance=136
        view.shading.color_type='MATERIAL'
bpy.context.preferences.filepaths.save_version=0
scene.render.filepath='//Lantern.png'
bpy.ops.wm.save_as_mainfile(filepath=str(Path(__file__).with_name('WestHarborMarket.blend' if globals().get('market_access') else 'WestHarborPoint.blend' if globals().get('point_access') else 'WestHarborFreight.blend' if globals().get('freight_access') else 'WestHarborMarina.blend' if globals().get('marina_access') else 'WestHarbor.blend')))
out=root/'public/models/lantern_point.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'harborSolids.json').write_text(json.dumps(solids))
if globals().get('marina_access'): raise SystemExit(0)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
scene=bpy.context.scene
print('Imported',len(scene.objects),sum(len(o.data.polygons) for o in scene.objects))
scene.world=bpy.data.worlds.new('Sky')
scene.world.color=(.42,.55,.68)
bpy.ops.object.light_add(type='SUN',rotation=(.65,-.52,.3))
bpy.context.object.data.energy=3
bpy.ops.mesh.primitive_plane_add(size=1500,location=(-400,0,-.82))
material('water','246679')
bpy.context.object.data.materials.append(mats['water'])
bpy.ops.object.camera_add(location=(-521,161,78))
cam=scene.camera=bpy.context.object
cam.rotation_euler=(Vector((-435,265,3))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=31
scene.render.engine='CYCLES'
scene.cycles.samples=8
scene.render.resolution_x=1280
scene.render.resolution_y=720
scene.render.resolution_percentage=100
# Context strip for the existing city quay, excluded from the export.
bpy.ops.mesh.primitive_cube_add(location=(-343,0,-.52))
bpy.context.object.dimensions=(32,686,1.4)
bpy.context.object.data.materials.append(bpy.data.materials['concrete'])
scene.render.filepath=str(Path(__file__).with_name('NorthMarket.png'))
bpy.ops.render.render(write_still=True)


cam.location=(-467,-244,8)
cam.rotation_euler=(Vector((-416,-258,4))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=25
scene.render.filepath=str(Path(__file__).with_name('Solana.png'))
bpy.ops.render.render(write_still=True)

