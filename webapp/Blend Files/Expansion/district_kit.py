from pathlib import Path
folder=Path(__file__).parent
exec((folder/'harbor_kit.py').read_text(encoding='utf8'))
import numpy as np


for k,c in dict(basalt='303945',nickel='bac2c4',teal='107678',charcoal='192732',chalk='eee9d9',lemon='e9ac35',rose='c85863',purple='9878bf',pink='e5a3bf',tile2='b65035',grass='839756',straw='dcc37c',agave='44938a',orange='e98129',fern='367659',ink='1e3452',pale='f2dfba',cobalt='306ca4').items(): material(k,c)
for axis in ['EW','NS']:
    for hue,c in [('red','fc3221'),('amber','ffb516'),('green','10e895')]:
        material('Signal_'+axis+'_'+hue,c,0,.3,3 if (axis,hue) in [('EW','green'),('NS','red')] else 0)
material('DistrictPaint','ffffff')
paint=mats['DistrictPaint']
node=paint.node_tree.nodes.new('ShaderNodeVertexColor')
node.layer_name='Color'
paint.node_tree.links.new(node.outputs[0],paint.node_tree.nodes.get('Principled BSDF').inputs[0])
# Shared geometry batches use a single vertex-colour material for repeated architectural details.
templates={}
def finish(name):
    vs=[]; fs=[]; colors=[]
    for (part,m),(v,f) in list(groups.items()):
        if part!=name: continue
        base=len(vs)
        vs.extend(v)
        colors.extend([tuple(mats[m].diffuse_color)]*len(v))
        fs.extend(tuple(base+i for i in face) for face in f)
        del groups[part,m]
    geo=bpy.data.meshes.new(name)
    geo.from_pydata(vs,[],fs)
    assert not geo.validate()
    geo.color_attributes.new(name='Color',type='BYTE_COLOR',domain='POINT').data.foreach_set('color',np.asarray(colors,dtype='f').ravel())
    geo.materials.append(paint)
    templates[name]=geo
def put(name,x,z,f=1,s=1,y=0):
    o=bpy.data.objects.new(name,templates[name])
    scene.collection.objects.link(o)
    o.location=(x,-z,y+.18*(1-s))
    o.rotation_euler.z=0 if f==1 else pi
    o.scale=(s,s,s)
    return o
