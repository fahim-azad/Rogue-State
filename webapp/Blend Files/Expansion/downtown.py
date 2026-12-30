"""Build the eastern and southern downtown districts. Run in background Blender."""
from pathlib import Path
kit=Path(__file__).with_name('harbor_kit.py')
exec(compile(kit.read_text(encoding='utf-8'),str(kit),'exec'))
import numpy as np
plan=json.loads((data/'downtown.json').read_text())
folder=kit.parent
for key,c in dict(basalt='303d48',pearl='e0ddd2',cider='ae6748',shale='435766',pave='b8afa1',charcoal='202830',
                  onyx='132735',kelp='215254',palm='4d774f',brickwork='944735',chalk='ebece2',teal='107471').items():
    material(key,c)
material('nickel','b9c8cb',.48,.26)
material('bronze','bd8953',.57,.32)
material('mirror','316074',.37,.17)
material('trimLight','ffe0ac',0,.3,1.7)
material('beacon','ff5335',0,.2,4)
for axis in ['EW','NS']:
    for hue,color in [('red','fa3526'),('amber','ffb311'),('green','13ea95')]:
        material('Signal_'+axis+'_'+hue,color,0,.24,3 if (axis=='EW')==(hue=='green') and hue!='amber' else 0)
# Procedural curtain-wall panels with metal reveals, blinds, ceiling reflections and an occupancy mask.
def texture(name,array):
    h,w=array.shape[:2]
    im=bpy.data.images.new(name,width=w,height=h,alpha=False)
    rgba=np.ones((h,w,4),dtype=np.float32)
    rgba[:,:,:3]=np.clip(array,0,1)
    im.pixels.foreach_set(rgba.ravel())
    im.pack()
    return im
rand=np.random.default_rng(175)
Y,X=np.mgrid[0:1024,0:1024]
u=(X%64)/64
v=(Y%128)/128
def facade(name,tint,frame):
    shade=rand.uniform(.68,1.14,(8,16))[Y//128,X//64]
    shade*=.75+.33*v+.09*np.sin(X/91+Y/203)
    glass=shade[:,:,None]*np.array(tint)/255
    blind=v>rand.uniform(.57,1.49,(8,16))[Y//128,X//64]
    glass[blind]*=1.31
    glass[v<.22]*=.57
    glass[(v>.82)&(v<.84)&(u>.15)&(u<.85)]*=1.31
    mull=(u<.039)|(v<.021)|(abs(v-.22)<.012)
    glass[mull]=np.array(frame)/255
    glass[(u>=.039)&(u<.063)]*=.38
    glass[(v>=.021)&(v<.049)]*=.32
    lights=(rand.random((8,8))[Y//128,X//128]>.69)&(~mull)&(v>.25)
    glow=lights[:,:,None]*np.array([1,.79,.49])*(.68+.31*v[:,:,None])
    material(name,'ffffff',.28,.23)
    nt=mats[name].node_tree
    shader=nt.nodes.get('Principled BSDF')
    shader.inputs['Emission Strength'].default_value=.075
    for slot,ar in [('Base Color',glass),('Emission Color',glow)]:
        node=nt.nodes.new('ShaderNodeTexImage')
        node.image=texture(name+slot,ar)
        nt.links.new(node.outputs[0],shader.inputs[slot])
facade('DT_Azure',[68,130,161],[153,187,194])
facade('DT_Indigo',[49,78,100],[105,118,126])
facade('DT_Verde',[77,121,124],[193,191,170])
uvs={}
def pane(m,points,coords):
    mesh(m,points,[(0,1,2,3)])
    uvs.setdefault((zone,m),[]).extend(reversed(coords))
def ring(x,z,w,d,kind):
    if kind=='oval':
        return [(x+cos(i*pi/16)*w/2,z+sin(i*pi/16)*d/2) for i in range(32)]
    a=w/2
    b=d/2
    c= min(a,b)*(.34 if kind=='sail' else .09)
    return [(x+i,z+j) for i,j in [(-a+c,-b),(a-c,-b),(a,-b+c),(a,b-c),(a-c,b),(-a+c,b),(-a,b-c),(-a,-b+c)]]
def belt(m,pts,y,h):
    n=len(pts)
    vs=[(a,b,t) for t in [y,y+h] for a,b in pts]
    mesh(m,vs,[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])
def shaft(x,z,w,d,y,levels,kind,glass,trim):
    points=ring(x,z,w,d,kind)
    top=y+levels*3.62
    offset=0
    for i,(a,b) in enumerate(points):
        c,e=points[(i+1)%len(points)]
        span=math.hypot(c-a,e-b)
        bays=max(1,round(span/1.54))
        end=offset+bays/16
        pane(glass,[(a,b,y),(c,e,y),(c,e,top),(a,b,top)],[(offset,0),(end,0),(end,levels/8),(offset,levels/8)])
        offset=end
        if kind!='oval' or i%4==0:
            pole(trim,a,b,y,top-y+.55,.19,n=6)
        if kind in ['steps','hotel','garden'] and span>6:
            for k in range(1,round(span/3.6)):
                t=k/round(span/3.6)
                box(trim,a+(c-a)*t,b+(e-b)*t,(top+y)/2,.47,.47,top-y+.3)
    rim=ring(x,z,w+.47,d+.47,kind)
    belt(trim,rim,top,.46)
    for j in range(6,levels,7):
        belt('basalt',rim,y+j*3.62,.69)
        belt('nickel',rim,y+j*3.62+.69,.11)
    if kind in ['garden','terrace','hotel']:
        for sign in [-1,1]:
            for j in range(levels):
                level=y+j*3.62
                for a in [-1,1]:
                    X=x+a*w*.255
                    if kind=='hotel' and a==sign: continue
                    box('pearl',X,z+sign*(d/2+.63),level+.11,w*.41,1.56,.2)
                    box('mirror',X,z+sign*(d/2+1.34),level+.69,w*.41,.09,.93)
                    box('nickel',X,z+sign*(d/2+1.34),level+1.21,w*.42,.105,.08)
                    if j%3==0:
                        box('palm',X,z+sign*(d/2+.82),level+1,w*.27,.48,.71)
    return top
def plant(x,z,scale=1):
    pole('wood',x,z,0,4.7*scale,.2,.11,7)
    for j in range(6):
        t=j*2.4
        a=x+1.26*cos(t)*scale
        b=z+1.26*sin(t)*scale
        y=(4.55+rng.random()*1.25)*scale
        tube('wood',(x,z,2.85*scale),(a,b,y),.083,.035,5)
        crown(a,b,y,1.65*scale)
def mechanical(x,z,top,w,d):
    box('shale',x,z,top+1.85,w*.46,d*.45,3.7)
    for k in range(6): box('nickel',x,z,top+.45+k*.55,w*.46+.25,d*.45+.25,.095)
    for i in [-1,1]:
        for j in [-1,1]:
            a=x+i*w*.32
            b=z+j*d*.27
            box('concrete',a,b,top+.72,3.3,3.3,1.44)
            pole('iron',a,b,top+1.42,.16,1.32,n=12)
            pole('nickel',a,b,top+1.58,.06,.36)
    pole('iron',x,z,top+3.7,4,.1)
    pole('beacon',x,z,top+7.7,.3,.13)
def podium(x,z,w,d,f,name,kind,floors,index):
    trim=['pearl','shale','cider','kelp','cream','bronze'][index%6]
    shop=kind=='shops'
    base=5.4+(floors-1)*3.62 if shop else 12.64
    box('basalt',x,z,base/2,w,d,base)
    for axis in range(2):
        width,depth=(w,d) if not axis else (d,w)
        count=max(2,round(width/4.5))
        step=width/count
        for side in [-1,1]:
            def panel(m,u,out,y,W,D,H):
                if not axis: box(m,x+u,z+side*(depth/2+out),y,W,D,H)
                else: box(m,x+side*(depth/2+out),z+u,y,D,W,H)
            for k in range(count):
                a=(k+.5-count/2)*step
                panel('mirror',a,.047,2.25,step-.34,.15,4.36)
                panel('nickel',a,.16,2.3,.084,.11,4.43)
                panel('nickel',a,.16,3.44,step-.34,.085,.09)
                panel(trim,a-step/2,.17,base/2,.42,.5,base)
                if not axis and side==f:
                    if k==count//2:
                        for sign in [-1,1]: panel('bronze',a+sign*.17,.28,1.47,.06,.15,1.23)
                    else:
                        panel('stone',a,.2,.33,step-.33,.36,.64)
                for j in range(round((base-5.4)/3.62)):
                    y=7.14+j*3.62
                    panel('glass' if k%4 else 'skyglass',a,.03,y,step-.45,.125,2.77)
                    if not axis:
                        panel('nickel',a,.13,y,.066,.11,2.77)
            panel(trim,0,.21,4.94,width,.48,1.01)
            panel('nickel',0,.3,base-.1,width+.6,.63,.36)
    canopy=min(14,w-.5)
    box('basalt',x,z+f*(d/2+1.52),4.21,canopy,3.2,.34)
    box('bronze',x,z+f*(d/2+3.13),4.22,canopy,.1,.24)
    box('charcoal',x,z+f*(d/2+.5),4.99,canopy,.19,1.19)
    label(name,x,z+f*(d/2+.62),4.98,f,canopy-.6)
    box('slate',x,z,base+.09,w,d,.18)
    for side in [-1,1]:
        box('pearl',x,z+side*(d/2-.21),base+.42,w,.37,.74)
        box('pearl',x+side*(w/2-.21),z,base+.42,.37,d,.74)
    if shop:
        mechanical(x,z,base+.19,w,d)
        return base+.75
    W,D=w*.71,d*.72
    if kind=='sail': W,D=34,31
    if kind=='oval': W,D=39,32
    if kind=='hotel': W,D=39,24
    if kind=='garden': W,D=23,34
    if kind=='steps': W,D=23,35
    for side in [-1,1]:
        box('palm',x+side*(w/2-1.31),z,base+.74,1.34,d-3,1.16)
    if kind=='sail':
        top=shaft(x,z,W,D,base,floors,kind,'DT_Azure','nickel')
        pts=ring(x,z,W,D,kind)
        for i,(a,b) in enumerate(pts):
            c,e=pts[(i+1)%len(pts)]
            y1=top+12+(a-x)*.55
            y2=top+12+(c-x)*.55
            pane('DT_Indigo',[(a,b,top),(c,e,top),(c,e,y2),(a,b,y1)],[(0,0),(1,0),(1,(y2-top)/29),(0,(y1-top)/29)])
            tube('trimLight',(a,b,y1),(c,e,y2),.23,n=6)
            tube('nickel',(a,b,top),(a,b,y1),.29,n=6)
        mesh('shale',[(a,b,top+12+(a-x)*.55) for a,b in pts],[tuple(range(len(pts)))])
        pole('nickel',x+15,z,top+19,17,.38,.11)
        pole('beacon',x+15,z,top+36,.51,.19)
        for k in [-1,1]:
            for j in range(3):
                box('nickel',x+W/2+.25,z+k*(j+1)*2.05,(base+top+20)/2,1,.46,top+20-base)
        return top+12
    if kind=='oval':
        top=shaft(x,z,W,D,base,floors,kind,'DT_Indigo','nickel')
        top=shaft(x,z,W-4,D-4,top,3,kind,'DT_Azure','nickel')
        belt('trimLight',ring(x,z,W-3.7,D-3.7,kind),top+.5,.28)
    elif kind=='steps':
        top=base
        for j,n in enumerate([floors-8,5,3]):
            top=shaft(x,z,W-j*4,D-j*5,top,n,kind,'DT_Indigo','sand')
        W-=8
        D-=10
    else:
        top=shaft(x,z,W,D,base,floors,kind,'DT_Verde' if kind!='hotel' else 'DT_Indigo','pearl')
        if kind=='hotel':
            box('bronze',x,z,top+1,W+2,D+2,.65)
            box('pearl',x,z,top+1.44,W+2,D+2,.23)
            label('S O L S T I C E',x,z-D/2-.51,top-1.72,-1,30)
    mechanical(x,z,top+.53,W,D)
    return top+1
for i,site in enumerate(plan['sites']):
    x,z,w,d=site[:4]
    zone='Crown' if z<0 else 'Garden' if x<0 else 'Arcade'
    height=podium(*site,i)
    solids.append([x,z,w,d,height])
zone='Street gardens'
# Street furniture stays on the lot side of the existing circulation route.
def bed(x,z,w,d):
    box('pearl',x,z,.32,w,d,.64,True)
    box('palm',x,z,.72,w-.46,d-.46,.37)
    for j in [-1,1]:
        plant(x+j*w*.26 if w>d else x,z+j*d*.26 if w<=d else z,1.06)
    if w>d:
        for k in range(3): box('wood',x,z+d/2-.4+.115*k,.69,w-.28,.105,.11)
for rect in [(22,-99,12,3),(61,-99,12,3),(12,-134,3,15),(72,-134,3,15),
             (12,-47,3,13),(72,-47,3,13),(94,-47,3,15),(158,-47,3,15),
             (-158,46,3,16),(-114,43,3,12),(-157,121,3,12),(-95,121,3,12),
             (33,156,13,3),(46.5,134,2.4,10)]:
    bed(*rect)
# A bronze ribbon winds above a shallow reflection pool on the Grand Avenue forecourt.
pole('pearl',42,-100,0,.47,4.85,n=32)
pole('mirror',42,-100,.47,.06,4.51,n=32)
solids.append([42,-100,8.8,8.8,.58])
for j in range(3):
    vs=[]
    for k in range(41):
        phase=k*pi/20
        a=phase+j*2*pi/3
        r=2.22+.67*sin(phase*2)
        y=4.74+4.24*cos(phase)
        for t in [-.15,.15]:
            for s in [-.42,.42]:
                vs.append((42+(r+t)*cos(a)-s*sin(a),-100+(r+t)*sin(a)+s*cos(a),y))
    fs=[]
    for k in range(40):
        for a,b in [(0,1),(1,3),(3,2),(2,0)]:
            fs.append((4*k+a,4*k+b,4*k+b+4,4*k+a+4))
    mesh('bronze',vs,fs)
for dist in plan['districts']:
    for ix,iz in dist['blocks']:
        x,z=-294+84*ix,-294+84*iz
        for sign in [-1,1]:
            street(x,z+sign*30.4,60,.38,.033,'cider')
            street(x+sign*30.4,z,.38,60,.033,'cider')
        for k in range(-30,31,3):
            for sign in [-1,1]:
                street(x+k,z+sign*31.4,.025,6,.028,'slate')
                street(x+sign*31.4,z+k,6,.025,.028,'slate')
exec((folder/'junctions.py').read_text())
# Export world-space batches. Temporary review geometry below is kept out of the GLB.
for (zone,m),(vs,fs) in groups.items():
    geo=bpy.data.meshes.new(zone+' '+m)
    geo.from_pydata(vs,[],fs)
    assert not geo.validate()
    if (zone,m) in uvs:
        coords=uvs[zone,m]
        assert len(coords)==len(geo.loops)
        geo.uv_layers.new(name='Facade').data.foreach_set('uv',np.asarray(coords,dtype=np.float32).ravel())
    geo.materials.append(mats[m])
    o=bpy.data.objects.new(geo.name,geo)
    scene.collection.objects.link(o)
bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        view=area.spaces.active
        view.region_3d.view_location=(14,24,42)
        view.region_3d.view_distance=293
        view.shading.color_type='MATERIAL'
out=root/'public/models/downtown_core.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
(data/'downtownSolids.json').write_text(json.dumps(solids))
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'DowntownCore.blend'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(out))
scene=bpy.context.scene
print('Imported',len(scene.objects),sum(len(o.data.polygons) for o in scene.objects),len(bpy.data.images))
assert all(any(m.name.startswith(k) and any(n.type=='TEX_IMAGE' and n.image for n in m.node_tree.nodes) for m in bpy.data.materials) for k in ['DT_Azure','DT_Indigo','DT_Verde'])


