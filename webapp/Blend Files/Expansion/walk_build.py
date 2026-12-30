import bpy,math,json,numpy as np
from pathlib import Path
from mathutils import Vector,Matrix
folder=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder/'WalkShells.blend'))
scene=bpy.context.scene
A=json.loads((folder/'doorAudit.json').read_text(encoding='utf-8-sig'))
P=json.loads((folder.parents[1]/'src/game/data/interiorPlans.json').read_text())

def coord(a):
    x,z=a['cx'],a['cz']
    u,v=a['nx'],a['nz']
    w,d=(a['width'],a['depth']) if not u else (a['depth'],a['width'])
    return Vector((x,-z,a['y'])),Vector((v,u,0)),Vector((u,-v,0)),w,d
up=Vector((0,0,1))

import csv,time,collections
M=json.loads((folder/'walkplan.json').read_text())
K=P['kits']
t0=time.time()
with bpy.data.libraries.load(str(folder/'PalmeraInteriors.blend'),link=False) as (src,dst):dst.meshes=[n for n in src.meshes if n in K]
tpl={o.name:o for o in dst.meshes}
# Low merchandise display in the middle bay, kept below the new sill.
for key,mesh in tpl.items():
    if key.startswith(('Retail','Pharmacy')):
        for vertex in mesh.vertices:
            x,y,z=vertex.co
            if 4.05<x<6.63 and y<-3.68 and z>.035:
                vertex.co.z=.035+(z-.035)*.43
        mesh.update()
def mat(name,color):
    m=bpy.data.materials.new(name)
    m.diffuse_color=tuple((v/255)**2.2 for v in bytes.fromhex(color))+(1,)
    return m
palette={k:mat('Fit | '+k,v) for k,v in dict(wall='efe6d8',edge='f8f3e9',slate='233d42',wood='865030',gold='c9a36b',green='176759',tile='b9b6a6',glass='91cbd6',steel='78848d',cobalt='2d4563').items()}
gl=palette['glass'];gl.use_nodes=True
nt=gl.node_tree
transparent=nt.nodes.new('ShaderNodeBsdfTransparent')
transparent.inputs[0].default_value=(.84,.942,.98,1)
nt.links.new(transparent.outputs[0],nt.nodes.get('Material Output').inputs['Surface'])
gl.diffuse_color=(.34,.62,.66,.19)
def link(mesh,name,p,loc=(0,0,0),scale=(1,1,1),angle=0):
    obj=bpy.data.objects.new(name,mesh);col.objects.link(obj)
    obj.parent=p;obj.location=loc;obj.scale=scale;obj.rotation_euler.z=angle
    if not mesh:obj.empty_display_size=.22
    return obj
def drive(o,ax,src,key,expr):
    d=o.driver_add('location',ax).driver
    var=d.variables.new();var.name='v';var.targets[0].id=src;var.targets[0].data_path='["'+key+'"]'
    d.expression=expr
def slider(o,ax,delta):
    o['Open']=0.
    o.id_properties_ui('Open').update(min=0,max=1)
    drive(o,ax,o,'Open',f'{o.location[ax]:.6f}+v*{delta:.6f}')
    return o
vs=[];fs=[];ms=[]
def B(m,x,z,y,w,d,h):
    if min(w,d,h)<.0003:return
    n=len(vs)
    vs.extend((x+i*w/2,-z-j*d/2,y+k*h/2) for k in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)])
    fs.extend(tuple(n+i for i in reversed(face)) for face in [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    ms.extend([m]*6)
def flush(name,parent):
    geo=bpy.data.meshes.new(name);geo.from_pydata(vs,[],fs)
    ids={k:j for j,k in enumerate(dict.fromkeys(ms))}
    for k in ids:geo.materials.append(palette[k])
    geo.polygons.foreach_set('material_index',np.array([ids[k] for k in ms],dtype=np.int32))
    geo.update();vs.clear();fs.clear();ms.clear()
    return link(geo,name,parent)
def stock(key,strip=False):
    for rgb,x,z,h,w,d,t,_ in K[key]:
        if strip and ((abs(x)>10.3 and d>15) or (z>4.4 and abs(x)>1.6) or (z>4.99 and w>8)):continue
        if strip and z>4.4 and abs(x)>1.52:continue
        if rgb not in palette:palette[rgb]=mat('Core '+str(rgb),f'{rgb:06x}')
        B(rgb,x,z,h,w,d,t)
col=scene.collection
stock('Shell',True)
proto=flush('Continuous core',None)
core=proto.data;bpy.data.objects.remove(proto,do_unlink=True)
def collection(parent,name):
    c=bpy.data.collections.new(name);parent.children.link(c);return c
city=collection(scene.collection,'01 | Fitted interiors')
def surround(axis,s,u,start,end,bottom,top,width):
    # Finished jambs join the internal wall to the outside opening.
    depth=max(.12,end-start)
    def panel(m,x,z,y,w,d,h):
        if axis:B(m,x,z*s,y,w,d,h)
        else:B(m,z*s,x,y,d,w,h)
    for j in [-1,1]:
        panel('wall',u+j*(width/2+.02),start+depth/2,(top+bottom)/2,.055,depth,top-bottom+.1)
        panel('slate',u+j*(width/2-.03),end,(top+bottom)/2,.067,.095,top-bottom)
    for y in [bottom,top]:
        panel('edge',u,start+depth/2,y,width+.18,depth+.12,.07)
    panel('glass',u,end-.023,(top+bottom)/2,width,.018,top-bottom)
    panel('slate',u,end,top-.22,width,.043,.033)
    if width>1.2:panel('slate',u,end,(top+bottom)/2,.039,.045,top-bottom)
def lining(axis,s,plane,start,end,y,H,gaps):
    cursor=start
    def seg(a,b,lo,hi):
        if axis:B('wall',(a+b)/2,plane*s,(lo+hi)/2,b-a,.124,hi-lo)
        else:B('wall',plane*s,(a+b)/2,(lo+hi)/2,.124,b-a,hi-lo)
    for u,width,bot,top in sorted(gaps):
        left=u-width/2;right=u+width/2
        seg(cursor,left,y,H);seg(left,right,y,bot);seg(left,right,top,H)
        cursor=right
    seg(cursor,end,y,H)
def interp(q):
    arr=q['layers'];base=q['base'];s=f'{arr[0][0]}+(v-({base}))*{arr[0][1]}'
    for k,(_,h,_) in enumerate(arr[1:],1):
        diff=h-arr[k-1][1]
        if abs(diff)>.0001:s+=f'+max(v-({k+base}),0)*{diff:.5f}'
    assert len(s)<240
    return s
def shaft(q,z,sx,sy):
    # One moving cab and independent pairs of landing doors.
    expr=interp(q)
    root['Level']=0.
    root.id_properties_ui('Level').update(min=q['base'],max=len(q['layers'])+q['base']-1)
    cabin=link(tpl['Car'],'Cab '+tag,root,(0,z-9.11*sy,0),(sx,sy,.96))
    drive(cabin,2,root,'Level',expr)
    for j,(y,rise,k) in enumerate(q['layers']):
        for f in [-1,1]:
            leaf=link(tpl['Lift leaf'],'Lift '+tag+' · '+str(j+q['base']),root,(0,z-1.4*sy,y),(sx,1,.95))
            drive(leaf,0,root,'Level',f'{f*sx}*(.42+.80*max(0,1-abs(v-({j+q["base"]}))*6))')
def entry(u,z,y,half,axis=0):
    # The sliding exterior leaf is on the street side.
    for j in [-1,1]:
        B('slate',u+j*(half+.042),z,y+1.21,.104,.21,2.46)
        B('gold',u+j*(half+.042),z+.119,y+1.48,.059,.066,.59)
    B('slate',u,z,y+2.47,2*half+.38,.36,.13)
    B('gold',u,z+.18,y+2.53,2*half+.39,.04,.042)
    B('tile',u,z+.22,y-.035,2*half+.25,.64,.068)
    panel=slider(link(tpl['Exit'],'Street door '+tag,root,(u,-z-.05,y),(half,1,1.023)),0,2*half+.1)
    return panel
def access(q,w,d,y,levelH):
    off=q['offset'];l=d/2;z=q['front']+.63
    h=min(max(w/21,.53),1.04)
    if off:
        u0=min(off,0)-h;u1=max(off,0)+h
        for x in [u0,u1]:B('wall',x,l+.76,y+1.21,.07,1.52,2.42)
        a0=off+h if off<0 else -h
        B('wall',(a0+a0+abs(off))/2,l+1.53,y+1.21,abs(off),.07,2.42)
        for v in [y-.047,y+2.48]:B('tile',(u0+u1)/2,l+.76,v,u1-u0,1.56,.093)
        l+=1.52
    for v in [y-.048,y+2.48]:B('tile',off,(l+z)/2,v,2*h+.14,z-l+.08,.1)
    for j in [-1,1]:B('wall',off+j*(h+.035),(l+z)/2,y+1.22,.074,z-l+.03,2.45)
    B('green',0,d/2-.08,y+2.55,min(1.58,w*.085),.17,.19)
    if y>.16:
        steps=math.ceil(y/.16)
        for j in range(steps):
            ht=y*(steps-j)/steps
            B('tile',off,z+.44+j*.26,ht/2,2*h+.27,.275,ht)
    return entry(off,z,y,h)
def main(q):
    w=q['w'];d=q['d'];sx=w/21;sy=d/15.6
    # Keep the central hall, landings, car and stairwell on continuous vertical axes.
    shaft(q,6.31*sy,sx,sy)
    for k,(y,rise,keys) in enumerate(q['layers']):
        lv=k+q['base'];sz=rise/3.22
        global col
        col=collection(building,f'{tag} | {lv} · {keys[0]} + {keys[1]}')
        def kit(name,s=1,factor=1):
            return link(core if name=='Core' else tpl[name],name+' '+tag,root,(0,-2.8*sy,y),(sx*s,sy,sz*factor))
        kit('Core')
        if k==0:kit('Lower slab')
        if k<len(q['layers'])-1:kit('Stair')
        else:kit('Roof')
        if lv!=0:kit('Landing')
        for s,key in [(-1,keys[0]),(1,keys[1])]:
            kit(key,s)
            for u,v,side in [(1.5,2,True),(3.2,-.55,False),(8.8,-.55,False)]:
                panel=link(tpl['Door'],'Room '+tag+' · '+str(lv),root,(s*u*sx,-(v+2.8)*sy,y),((sy if side else sx),.86,sz),math.pi/2 if side else 0)
                slider(panel,1 if side else 0,1.53*sy if side else -1.53*s*sx)
        gaps=collections.defaultdict(list)
        if lv==0:
            gaps[1,1].append((0,min(max(2*sx,1.06),2.08),y,y+2.45))
            access(q,w,d,y,rise)
        for j,axis,s,u,width,bot,top,det in q['windows']:
            if j!=k:continue
            gaps[axis,s].append((u,width,bot,top))
            start=d/2 if axis else w/2
            end=(q['front'] if axis else q['width']/2)+.18
            # Taper the reveal to the actual tower setback rather than the podium.
            depth=frontDepth.get((i,j,axis,s,u),end)
            surround(axis,s,u,start-.03,max(start+.13,depth),bot,top,width)
        for s in [-1,1]:lining(0,s,w/2,-d/2,d/2,y-.012,y+rise,gaps[0,s])
        lining(1,1,d/2,-w/2,w/2,y-.014,y+rise,gaps[1,1])
        if i in [39,41]:
            for s in [-1,1]:
                for at in [y+.2,y+rise-.19]:B('slate',s*w/2,0,at,.24,d,.21)
            if k==len(q['layers'])-1:B('steel',0,0,y+rise,w+.38,d+.38,.134)
        flush('Window reveals | '+tag+' · '+str(lv),root)
    col=building
def parking(q):
    shaft(q,0,1,1)
    for k,(y,h,_) in enumerate(q['layers']):
        B('wall',0,-2.58,y+1.65,3.02,.14,3.33)
        for s in [-1,1]:
            B('steel',1.46*s,0,y+1.65,.13,5.16,3.37)
            B('tile',s*1.11,1.4,y+1.6,.52,.21,3.23)
        B('tile',0,1.97,y-.05,2.86,1.31,.1)
        B('slate',0,1.4,y+2.76,2.8,.17,1.02)
        if k<3:link(tpl['Stair'],'Garage stair',root,(.15,-9.16,y),(1,1,h/3.22))
    entry(0,21.1,.385,1.03)
    flush('Parking core',root)
def lighthouse(q):
    # The beacon has a circular lamp room, not a stack of rectangular flats.
    root['Level']=0.;root.id_properties_ui('Level').update(min=0,max=3)
    B('slate',0,0,.075,1.05,1.05,.14)
    for f in [-1,1]:B('gold',f*.48,0,.61,.04,1,1.1)
    platform=flush('Service lift',root)
    drive(platform,2,root,'Level',interp(q))
    panel=link(tpl['Exit'],'Street door '+tag,root,(-3.56,0,.66),(.9,1,1.1),math.pi/2)
    slider(panel,1,1.9)
    # Climb once around the mast per landing.
    B('wood',0,0,0,.94,.36,.143)
    proto=flush('Tread stock',root);mesh=proto.data;bpy.data.objects.remove(proto,do_unlink=True)
    for k in range(3):
        y,h,_=q['layers'][k]
        for j in range(24):
            ang=math.pi+j*math.pi/12;radius=1.21
            link(mesh,'Spiral '+tag,root,(math.cos(ang)*radius,math.sin(ang)*radius,y+j*h/24-.06),(1,1,1),ang)
    for t in [1.84,5.98,10.26]:
        for s in [-1,1]:B('glass',0,s*(3.12-(t-.83)*.0914),t,.64,.014,1.07)
    B('tile',-2.05,0,.57,3,1.73,.18)
    flush('Light station access',root)
# Probe inward from the original frontage to measure bay recesses before adding trim.
graph=bpy.context.evaluated_depsgraph_get()
frontDepth={}
for q in M:
 i=q['id'];c,r,f,w,d=coord(A[i-1])
 for j,axis,s,u,width,bot,top,det in q['windows']:
    ray=f if axis else r*s
    other=r if axis else f
    start=(q['d'] if axis else q['w'])/2
    cap=(d if axis else w)/2+.61
    origin=c+other*(u+width*.19)+up*(bot-.061)+ray*(start+.02)
    ok,p,*_=scene.ray_cast(graph,origin,ray,distance=cap-start)
    if ok:frontDepth[i,j,axis,s,u]=(p-c).dot(ray)+.06
    elif cap-start>2:frontDepth[i,j,axis,s,u]=start+.17
for q in M:
    i=q['id'];tag=f'{i:03}';a=A[i-1]
    c,r,f,_,_=coord(a)
    col=building=collection(city,tag+' | '+{96:'Light station',156:'Airport parking',39:'Garage annex'}.get(i,a['label']))
    root=link(None,'Controls '+tag,None,c,angle=math.atan2(a['nx'],a['nz']))
    root['Floor range']=str(q['base'])+' to '+str(q['base']+len(q['layers'])-1)
    root['City X']=a['cx'];root['City Z']=a['cz']
    root['Levels']=len(q['layers'])
    if i==156:parking(q)
    elif i==96:lighthouse(q)
    else:main(q)
    if i%50==0:print('Built',i,round(time.time()-t0,1),flush=True)
scene.name='Palmera | In-place interiors'
guide=bpy.data.texts.new('Fitted interiors | Read me')
guide.write('Find the address number under 01 | Fitted interiors. Select Street door or Room and set Open to 1 in Object properties. Select Controls and set Level to a stop to move the car. Fractional values move between floors. Enter Walk Navigation with Shift + grave accent. Original exterior and detached library files are preserved.')
for area in bpy.context.screen.areas:
 if area.type=='VIEW_3D':
    v=area.spaces.active;v.shading.color_type='VERTEX'
    v.region_3d.view_location=(229,18,2)
    v.region_3d.view_distance=14
    v.clip_start=.024;v.clip_end=4500
bpy.context.view_layer.update()
print('Scene',len(scene.objects),round(time.time()-t0,1),flush=True)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraWalk.blend'),compress=True)
