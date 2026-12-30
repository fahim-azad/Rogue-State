"""Run in a fresh Blender background process. World coordinates are game X,Z,up."""
import bpy, math, json, random
from pathlib import Path
from mathutils import Vector
from math import sin,cos,pi
root=Path(__file__).resolve().parents[2]
data=root/'src/game/data'
cfg=json.loads((data/'harbor.json').read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
rng=random.Random(17)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
mats={}
groups={}
solids=[]
def material(name,color,metal=0,rough=.73,light=0):
    m=bpy.data.materials.new(name)
    rgb=tuple((c/255)**2.2 for c in bytes.fromhex(color))+(1,)
    m.diffuse_color=rgb
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    for k,v in [('Base Color',rgb),('Roughness',rough),('Metallic',metal),('Emission Color',rgb),('Emission Strength',light)]:
        p.inputs[k].default_value=v
    mats[name]=m
for name,c in dict(stone='c8bca8',sand='dbcdb3',grout='817971',salt='f5eed6',rust='be462d',sea='287878',wood='ae6639',oak='d09058',soil='513f36',sage='819553',leaf='386953',lime='b7b65e').items(): material(name,c)
material('iron','203b42',.55,.39)
material('brass','d89e53',.65,.34)
material('lamp','ffcd76',0,.24,3)
def mesh(mat,vs,fs):
    v,f=groups.setdefault((zone,mat),([],[]))
    start=len(v)
    v.extend((x,-z,y+cfg['height']) for x,z,y in vs)
    f.extend(tuple(start+i for i in reversed(face)) for face in fs)
def box(m,x,z,y,w,d,h,solid=False):
    mesh(m,[(x+a*w/2,z+b*d/2,y+c*h/2) for c in (-1,1) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]],
        [(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)])
    if solid: solids.append([x,z,w,d,y+h/2])
def tube(m,a,b,r,t=None,n=10):
    u=Vector(b)-Vector(a)
    v=u.orthogonal().normalized()
    w=u.normalized().cross(v)
    mesh(m,[Vector(p)+s*(v*cos(i*2*pi/n)+w*sin(i*2*pi/n)) for p,s in [(a,r),(b,t if t!=None else r)] for i in range(n)],
        [list(reversed(range(n))),list(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])
def pole(m,x,z,y,h,r,t=None,n=10): tube(m,(x,z,y),(x,z,y+h),r,t,n)
for key,c in dict(brick='9c5040',clay='bf7152',cream='eedcb9',mint='9cbbb1',blue='4f7986',
                  tar='41494e',slate='62686a',stripe='eab450',tile='953f30',concrete='aca69a').items():
    material(key,c)
material('glass','294854',.28,.19)
material('skyglass','547785',.22,.21)
material('lit','ffd799',0,.39,.42)
def label(word,x,z,y,face,width):
    font=bpy.data.curves.new(word,'FONT')
    font.body=word
    font.align_x='CENTER'
    font.align_y='CENTER'
    font.size=.76
    obj=bpy.data.objects.new(word,font)
    scene.collection.objects.link(obj)
    obj.location=(x,-z,y+cfg['height'])
    obj.rotation_euler=(pi/2,0,pi if face<0 else 0)
    bpy.context.view_layer.update()
    if obj.dimensions.x>width: obj.scale.x=width/obj.dimensions.x
    bpy.context.view_layer.update()
    g=obj.to_mesh()
    mesh('salt',[(v.x,-v.y,v.z-cfg['height']) for v in (obj.matrix_world@p.co for p in g.vertices)],
        [list(reversed(p.vertices[:])) for p in g.polygons])
    obj.to_mesh_clear()
    bpy.data.objects.remove(obj,do_unlink=True)
import bmesh
bm=bmesh.new()
bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1)
bm.verts.index_update()
crown_pts=[tuple(v.co) for v in bm.verts]
crown_faces=[[v.index for v in f.verts] for f in bm.faces]
bm.free()
leaves=random.Random(36)
def crown(x,z,y,r):
    for j in range(4):
        t=j*2.4
        size=r*(.79 if j==0 else .54)
        dx=.51*r*cos(t) if j else 0
        dz=.51*r*sin(t) if j else 0
        dy=leaves.uniform(-.39,.41)*r
        col=leaves.choice(['leaf','sage','olive','laurel']) if j else 'leaf'
        mesh(col,[(x+dx+a*size,z+dz+b*size,y+dy+c*size*.94) for a,b,c in crown_pts],crown_faces)
material('olive','66844a')
material('laurel','447451')
def street(x,z,w,d,y,m):
    box(m,x,z,y,w,d,.008)
