"""Build Grand Avenue in an isolated Blender background process, in city coordinates."""
from pathlib import Path
kit=Path(__file__).with_name('harbor_kit.py')
exec(compile(kit.read_text(encoding='utf-8'),str(kit),'exec'))
plan=json.loads((data/'grand.json').read_text())
material('jade','1b5354',.25,.34)
material('copper','bb773e',.62,.36)
material('ruby','962e31',.25,.32)
material('marquee','ffb65c',0,.37,2)
material('smoke','263741',.4,.19)
material('aqua','396273',.45,.2)
material('mortar','854b40')
material('window','bac7c3',.25,.28)
material('bark','685039')
material('chalk','dedad0')
material('paver','a88b76')
material('flag','177d79')
material('rose','d56846')
def roof(x,z,w,d,h):
    box('slate',x,z,h,w,d,.2)
    for sign in [-1,1]:
        box('concrete',x,z+sign*(d/2-.12),h+.28,w,.25,.58)
        box('concrete',x+sign*(w/2-.12),z,h+.28,.25,d,.58)
    for j in range(2):
        a=x-w*.28+j*3
        box('concrete',a,z,h+.74,2.7,2.1,1.36)
        for k in range(5): box('iron',a,z+1.06,h+.42+k*.17,2.26,.08,.085)
        pole('iron',a,z,h+1.4,.14,.88,n=12)
        pole('slate',a,z,h+1.53,.05,.28)
    box('stone',x+w*.21,z-d*.17,h+1.37,4.7,4.3,2.7)
    box('iron',x+w*.21,z-d*.17,h+2.76,4.95,4.56,.16)
def structure(idx,lot):
    global zone
    x,z,w,d,f,face,wall,name,kind=lot
    zone=['Wharf','Studios','Exchange','Skyline'][int((x+336)//84)]
    h=5+(f-1)*3.35
    trim=['jade','ruby','iron','blue','wood'][idx%5]
    front=z+face*d/2
    def frontbox(m,u,out,y,W,D,H):
        box(m,x+u,front+face*out,y,W,D,H)
    box(wall,x,z,h/2,w,d,h,True)
    solids[-1][-1]+=8 if kind in ("deco","glass") else 3.5 if kind=="shed" else .6
    box('concrete',x,z,.3,w+.13,d+.13,.6)
    box('stone',x,z,4.89,w+.46,d+.46,.26)
    box('chalk',x,z,h-.16,w+.65,d+.65,.36)
    # Shop bays with transoms, kickplates and paired entry doors
    n=round(w/4)
    pitch=(w-1.3)/n
    for j in range(n):
        u=(j-(n-1)/2)*pitch
        frontbox('iron',u,.06,2.05,pitch-.26,.18,3.9)
        frontbox('smoke' if j==n//2 else 'aqua',u,.17,2,pitch-.51,.09,3.48)
        frontbox('brass',u,.24,3.15,pitch-.33,.08,.095)
        frontbox('iron',u,.25,1.62,.11,.09,3.15)
        if j==n//2:
            for k in [-1,1]: frontbox('brass',u+.19*k,.34,1.26,.06,.14,.64)
        else:
            frontbox('stone',u,.22,.32,pitch-.22,.25,.52)
            frontbox('iron',u,.21,.67,pitch-.19,.37,.09)
        if kind in ['court','loft'] and j!=n//2:
            for k in range(6):
                xx=u+pitch*((k+.5)/6-.5)
                frontbox(trim if k%2==0 else 'chalk',xx,.92,3.42,pitch/6,1.74,.12)
                frontbox(trim if k%2==0 else 'chalk',xx,1.74,3.28,pitch/6,.1,.26)
    frontbox(trim,0,.21,4.24,w-.55,.48,1.15)
    label(name,x,front+.47*face,4.27,face,w-1)
    # Four independent elevations with recessed window bands and varying occupancy
    for axis in [0,1]:
        for side in [-1,1]:
            span,depth=(w,d) if axis==0 else (d,w)
            def panel(m,u,t,y,W,D,H):
                if axis: box(m,x+side*(depth/2+t),z+u,y,D,W,H)
                else: box(m,x+u,z+side*(depth/2+t),y,W,D,H)
            main=axis==0 and side==face
            count=max(3,round((span-1)/3.65))
            step=(span-1)/count
            if kind=='glass':
                panel('aqua',0,.09,h/2+2.5,span-.19,.2,h-5)
                for j in range(count*2+1):
                    panel('window',-span/2+.5+j*step/2,.26,h/2+2.5,.105,.23,h-5)
                for level in range(1,f):
                    panel('smoke',0,.2,5.25+(level-1)*3.35,span,.13,.74)
                    panel('window',0,.32,5.63+(level-1)*3.35,span+.16,.36,.08)
                continue
            for j in range(count+1):
                u=(j-count/2)*step
                if kind=='deco':
                    panel('cream',u,.3,h/2+.52,.78,.68,h+1.04)
                    panel('brass',u,.67,h-.75,.22,.09,3.55)
                elif kind in ['loft','shed']:
                    panel(wall,u,.11,h/2,.4,.26,h)
                    panel('stone',u,.15,h-.63,.56,.43,.55)
            for level in range(1 if main else 0,f):
                y=2.4 if level==0 else 6.62+(level-1)*3.35
                if kind in ['shed','loft']:
                    panel('stone',0,.16,y-1.22,span,.38,.15)
                for j in range(count):
                    u=(j-(count-1)/2)*step
                    width=step-(1.02 if kind=='deco' else .83)
                    tone=rng.choice(['smoke','glass','aqua','glass','skyglass','lit'])
                    panel(tone,u,.055,y,width,.14,2.24)
                    if main or kind=='shed':
                        panel('iron',u,.16,y,.083,.08,2.25)
                        panel('iron',u,.16,y+.46,width,.08,.084)
                        if kind=='shed':
                            for k in [-1,1]: panel('iron',u+k*width*.25,.16,y,.07,.08,2.25)
                    if kind=='court' and main:
                        panel('chalk',u,.75,y-1.23,width+.55,1.5,.21)
                        for k in range(3): panel('iron',u,1.45,y-.93+k*.34,width+.48,.075,.067)
                        for k in [-1,1]:
                            panel('iron',u+k*(width+.48)/2,1.45,y-.69,.07,.08,1.05)
                            panel('iron',u+k*(width+.48)/2,.74,y-.23,.07,1.48,.07)
    if kind=='shed':
        for j in range(3):
            a=x-w/2+w*j/3
            b=a+w/3
            vs=[(u,z+v,h+t) for v in [-d/2,d/2] for u,t in [(a,0),(b,0),(b,3.5)]]
            mesh('slate',vs,[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)])
            box('skyglass',b+.04,z,h+1.8,.12,d-.35,3.12)
            for k in range(1,int(d),2):
                box('iron',b+.12,z-d/2+k,h+1.8,.08,.12,3.25)
                tube('iron',(a,z-d/2+k,h+.04),(b,z-d/2+k,h+3.55),.07,n=5)
        return
    if kind in ['deco','glass']:
        # Stepped crown, fluting and a projecting two-storey entrance frame
        for tier in range(2):
            W=w-4*(tier+1)
            D=d-4*(tier+1)
            box(wall,x,z,h+2,W,D,4)
            for sign in [-1,1]:
                box('smoke',x,z+sign*D/2,h+1.86,W-.8,.22,2.51)
                box('smoke',x+sign*W/2,z,h+1.86,.22,D-.8,2.51)
                for j in range(1,int(W),2):
                    box('cream',x-W/2+j,z+sign*D/2,h+2,.32,.49,3.98)
            h+=4
            box('brass',x,z,h,W+.26,D+.26,.22)
        w,d=W,D
        for sign in [-1,1]:
            frontbox('cream',sign*4,.86,4.62,1.32,1.8,9.24)
            frontbox('brass',sign*4,1.81,4.62,.39,.13,8.8)
        frontbox('cream',0,.86,9.44,9.35,1.81,.64)
        frontbox('jade',0,1.9,4.99,9.48,3.86,.3)
        frontbox('brass',0,3.86,5,9.63,.1,.19)
    if kind=='loft' and f>=4:
        # Galvanized switchback fire escape
        u=-w*.26
        for level in range(f-1):
            y=5+level*3.35
            frontbox('iron',u,1,y,5.65,1.8,.14)
            for off in [.43,1.04]: frontbox('iron',u,1.87,y+off,5.65,.06,.064)
            for k in range(12): frontbox('iron',u-2.75+k*.5,1.87,y+.5,.045,.05,1)
            if level<f-2:
                sign=(-1)**level
                for k in range(13):
                    frontbox('iron',u+sign*(-2.2+.35*k),1.2,y+.25*(k+1),.38,.92,.09)
                tube('iron',(x+u-sign*2.2,front+1.7*face,y+1),(x+u+sign*2.2,front+1.7*face,y+4.35),.06)
    if kind=='cinema':
        frontbox('ruby',0,1.94,4.79,16,3.92,1.98)
        frontbox('iron',0,3.92,4.79,15.55,.12,1.51)
        label('THE ORPHELINE',x,front+face*4.04,4.79,face,14)
        for i in range(31):
            for y in [3.96,5.61]: frontbox('marquee',i*.5-7.5,4.05,y,.12,.13,.12)
        frontbox('ruby',0,1,11.5,3.42,2.12,11.6)
        for j in range(5):
            frontbox('brass',0,1,17.3+j*.24,3.6-.45*j,2.25,.21)
        for sign in [-1,1]:
            for j in range(6): frontbox('marquee',sign*1.72,1,15.7-1.6*j,.08,1.6,.18)
        for i,c in enumerate('CINEMA'): label(c,x,front+face*2.11,15.5-i*1.56,face,3)
        for k in [-1,1]: frontbox('marquee',k*1.53,2.1,11.5,.09,.11,11.3)
    roof(x,z,w,d,h)
for idx,lot in enumerate(plan['lots']): structure(idx,lot)
zone='Grand public realm'
def tree(x,z,r):
    box('iron',x,z,.032,1.76,1.76,.058)
    pole('bark',x,z,0,4.9,.17,.085)
    for j in range(8):
        t=j*2.4
        a=x+r*.59*cos(t)
        b=z+r*.59*sin(t)
        y=rng.uniform(4.25,5.68)
        tube('bark',(x,z,2.7),(a,b,y),.082,.033,5)
        crown(a,b,y,r*.69)
    solids.append([x,z,.42,.42,5])
def bench(x,z,side):
    for dx in [-.96,.96]: box('iron',x+dx,z,.24,.11,.69,.48)
    for j in range(5): box('wood',x,z-.29+j*.145,.5,2.58,.122,.08)
    for j in range(3): box('wood',x,z+side*.32,.66+j*.14,2.58,.075,.12)
    solids.append([x,z,2.58,.72,1])
for bx,bz in plan['blocks']:
    x=-294+84*bx
    z=-294+84*bz
    # Service alley, paving strips and rainwater grates
    if bx<2: street(x,z,60,4,.021,'slate')
    for k in range(-30,31,6):
        for sign in [-1,1]:
            street(x+k,z+sign*31.6,5.96,.39,.021,'paver')
            street(x+sign*31.6,z+k,.39,5.96,.021,'paver')
    if bx<2:
        for dx in [-27,27]:
            for k in range(-2,3): street(x+dx,z+k*.68,1.8,.18,.032,'stripe')
for bx in range(4):
    x=-294+84*bx
    for side in [-1,1]:
        z=-84+side*9.45
        if not (bx==2 and side==1):
            for dx in [-23,-7,12,25]:
                tree(x+dx,z,rng.uniform(1.6,2.15))
            for dx in [-16,19]: bench(x+dx,z,side)
        for j in range(10):
            street(x-27+j*6,-84+side*5.2,2.76,.108,-.146,'chalk')
        for j in range(9):
            a=x-24+j*6
            street(a,-84+side*6.01,.103,1.62,-.145,'chalk')
            street(a,-84+side*6.8,5.97,.32,-.149,'concrete')
        for dx in [-27,27]:
            a=x+dx
            street(a,-84+side*6.6,1.16,.58,-.135,'iron')
            for k in range(6): street(a-.44+k*.18,-84+side*6.6,.06,.49,-.125,'slate')
        # Paired approach lines, full-width crossings and stop bars
        for k in range(-6,7):
            street(x+side*32,-84+k,3.1,.51,-.127,'chalk')
        street(x+side*29.3,-84+side*3.55,.36,6.4,-.125,'chalk')
    for u in [-20,5,21]:
        a=x+u
        for sign in [-1,1]:
            b=-84+sign*8.19
            pole('iron',a,b,0,7.48,.087,.065,7)
            pole('copper',a,b,7.48,.14,.13)
            solids.append([a,b,.22,.22,7.5])
            box('flag' if bx%2 else 'rose',a+.57,b,5.55,.94,.046,2.21)
            for k in [-1,1]: box('brass',a+.55,b,5.55+k*1.1,1.21,.09,.066)
            box('chalk',a+.57,b,5.79,.57,.065,.085)
            box('chalk',a+.57,b,5.47,.57,.065,.085)
        def cable(j):
            t=j/18
            return (a,-92.19+16.38*t,7.38-5.1*t*(1-t))
        for j in range(18):
            tube('iron',cable(j),cable(j+1),.021,n=4)
            if j%2:
                _,b,y=cable(j)
                pole('iron',a,b,y-.17,.17,.036,n=5)
                pole('lamp',a,b,y-.32,.16,.091,.064,6)
for x in [-336,-252,-168,-84,0]:
    for side in [-1,1]:
        for k in range(-6,7): street(x+k,-84+side*9.7,.53,3.09,-.119,'chalk')
        street(x-side*3.6,-84+side*12.35,6.36,.37,-.13,'chalk')
    pole('iron',x+2,-81,-.163,.02,.46, n=16)
    pole('slate',x+2,-81,-.143,.012,.39,n=16)
# Separate batches for frustum culling, sharing one material per finish
for (zone,m),(v,f) in groups.items():
    geo=bpy.data.meshes.new(zone+' '+m)
    geo.from_pydata(v,[],f)
    assert not geo.validate()
    geo.materials.append(mats[m])
    obj=bpy.data.objects.new(geo.name,geo)
    scene.collection.objects.link(obj)
bpy.context.view_layer.update()
out=root/'public/models/grand_avenue.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'grandSolids.json').write_text(json.dumps(solids))
# Existing streets, block pads and police lot are provided by the city at runtime.
def context():
    def slab(name,x,z,w,d,y,m):
        bpy.ops.mesh.primitive_cube_add(location=(x,-z,y-.13))
        o=bpy.context.object
        o.name=name
        o.dimensions=(w,d,.26)
        o.data.materials.append(bpy.data.materials[m])
    slab('Existing asphalt',-168,-84,350,182,0,'tar')
    for i in range(4):
        for z in [-126,-42]:
            x=-294+84*i
            slab('Sidewalk',x,z,70,70,.18,'stone')
        for k in [-.22,.22]: slab('Center stripe',x,-84+k,58,.14,.035,'stripe')
    for x in [-336,-252,-168,-84,0]:
        for z in [-126,-42]:
            for k in [-.22,.22]: slab('Center stripe',x+k,z,.15,58,.035,'stripe')
context()
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        view=area.spaces.active
        view.region_3d.view_location=(-168,84,7)
        view.region_3d.view_distance=225
        view.shading.color_type='MATERIAL'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(Path(__file__).with_name('GrandAvenue.blend')))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
scene=bpy.context.scene
print('Imported',len(scene.objects),sum(len(o.data.polygons) for o in scene.objects))
material('tar','41494e')
material('stripe','eab450')
context()
scene.world=bpy.data.worlds.new('Sky')
scene.world.color=(.6,.72,.91)
bpy.ops.object.light_add(type='SUN',rotation=(.62,-.65,.24))
bpy.context.object.data.energy=3.2
scene.render.engine='CYCLES'
scene.cycles.samples=6
scene.render.resolution_x=1360
scene.render.resolution_y=765
scene.render.resolution_percentage=100
bpy.ops.object.camera_add()
cam=scene.camera=bpy.context.object
for name,pos,target,lens in [('GrandStreet',(-282,86,3.1),(-187,80,10),27),('ArtsRow',(-221,89,3.4),(-196,68,6),27),('Exchange',(-190,32,62),(-73,102,13),32)]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    scene.render.filepath=str(Path(__file__).with_name(name+'.png'))
    bpy.ops.render.render(write_still=True)
