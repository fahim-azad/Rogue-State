"""Palmera linked floor kit. Positive game Z points toward the main exit."""
from pathlib import Path
exec(Path(__file__).with_name('district_kit.py').read_text(encoding='utf8'))
cfg['height']=0
addresses=json.loads((folder/'doorAudit.json').read_text(encoding='utf-8-sig'))
colors=dict(plaster='efe5d2',edge='fffaf0',joint='b5a794', walnut='754633',oak2='b68153',ash='d6a772',birch='e7c69e',paper='fff5db',linen='ece4d2',glaze='94c9da',pool='287475',bay='24515b',ocean='345476',moss='56745a',apricot='cd6745',saffron='f5bc54',claret='963f43',coal='273338',gold='c39755',pot='b66c45',lightbulb='fff2ca',shadow='49352b',milk='f9fbf1',mirror='97adb1',slate2='424f57',jade='38ab8c',sky='adddea')
for k,v in colors.items():material(k,v)
kits={}
def begin(name):
    global zone,parts
    zone=name
    parts=kits[name]=[]
def b(m,x,z,y,w,d,h,solid=False):
    assert min(w,d,h)>0
    box(m,x,z,y,w,d,h)
    parts.append([int(colors[m],16),*[round(t,4) for t in (x,z,y,w,d,h)],int(solid)])
def end():
    finish(zone)
    # Each primitive is a disconnected eight-vertex box. Round only edges
    # whose component can accommodate the radius without collapsing.
    import bmesh
    geo=templates[zone]
    bm=bmesh.new()
    bm.from_mesh(geo)
    bm.verts.ensure_lookup_table()
    selected={.013:[],.054:[],.088:[]}
    for n,(rgb,x,z,y,w,d,h,_) in enumerate(parts):
        thick=min(w,d,h)
        if thick<.052:continue
        r=.013
        if 'Flat' in zone or 'Lounge' in zone:
            if z<-2.15 and x>3.75 and x<6.5 and .47<y<1 and thick>.148:r=.054
            if x>8.7 and z>1 and .48<y<1.22 and thick>.23:r=.088
        if rgb==int(colors['milk'],16) and thick>.28:r=.088
        if rgb==int(colors['lightbulb'],16) and thick>.14:r=.054
        selected[r].extend(set(e for i in range(n*8,n*8+8) for e in bm.verts[i].link_edges))
    for r,edges in selected.items():
        if edges:bmesh.ops.bevel(bm,geom=edges,offset=r,segments=3 if r>.04 else 2,affect='EDGES',clamp_overlap=True)
    bm.normal_update()
    bm.to_mesh(geo)
    bm.free()
    geo.update()
    assert not geo.validate()
def wall(x,z,w,d):
    b('plaster',x,z,1.54,w,d,3.08,True)
    b('edge',x,z,.09,w+.035,d+.035,.18)
    b('edge',x,z,2.99,w+.06,d+.06,.13)
def window(x,z,w):
    b('walnut',x,z,1.75,w,.14,2.14)
    b('sky',x,z-.08,1.75,w-.18,.04,1.93)
    b('milk',x,z-.12,1.75,.066,.07,2)
    b('milk',x,z-.12,2.3,w,.07,.06)
    b('edge',x,z-.13,.7,w+.23,.36,.088)
    for f in [-1,1]:
        for i in range(6):b('linen' if i%2 else 'birch',x+f*(w*.5-.34+i*.092),z-.19-(i%2)*.07,1.64,.106,.11,2.55)
def plant(x,z,s=1):
    b('pot',x,z,.23*s,.52*s,.52*s,.46*s,True)
    b('walnut',x,z,.48*s,.49*s,.49*s,.048*s)
    for i in range(7):
        a=i*2.4
        b('moss' if i%2 else 'jade',x+cos(a)*.18*s,z+sin(a)*.18*s,(.69+.05*i)*s,.17*s,.15*s,(.48+.09*i)*s)
def art(x,z,w,m,y=1.78):
    b('walnut',x,z,y,w,.07,1.36)
    b('paper',x,z+.045,y,w-.14,.04,1.22)
    for i,c in enumerate([m,'saffron','apricot','bay']):
        b(c,x+(i-1.5)*w*.19,z+.074,y-.13+(.19 if i%2 else 0),w*.16,.02,.51+i*.117)
def rug(x,z,w,d,m):
    for i,c in enumerate([m,'paper',m]):
        b(c,x,z,.013+i*.005,w-.13*i,d-.13*i,.01)
    for i in range(9):b('birch',x+(i-4)*w*.095,z,.031,.027,d-.45,.008)
def lamp(x,z):
    b('coal',x,z,2.83,.036,.036,.49)
    b('gold',x,z,2.6,.48,.48,.14)
    b('lightbulb',x,z,2.48,.41,.41,.15)
def frame(x,z,side):
    def piece(m,u,y,w,h,d=.21):b(m,x if side else x+u,z+u if side else z,y,d if side else w,w if side else d,h)
    piece('plaster',0,2.68,1.62,.8,.15)
    piece('walnut',0,2.28,1.77,.105)
    for a in [-1,1]:piece('walnut',a*.792,1.15,.089,2.3)
begin('Shell')
# slab cutouts leave room for the stair flight and lift car
for x,z,w,d in [(0,-1.35,21,12.7),(-5.9,-9.15,9.2,2.9),(2.05,-9.15,1.5,2.9),(9.1,-9.15,2.8,2.9)]:
    b('joint',x,z,-.081,w,d,.154)
for x in [-10.5,10.5]:wall(x,-2.8,.18,15.6)
wall(0,-10.6,21,.18)
for f in [-1,1]:
    wall(f*5.75,5,9.5,.18)
    wall(f*1.5,3.9,.16,2.2)
    wall(f*1.5,-2.15,.16,6.7)
    wall(f*6,-5.5,9,.16)
    frame(f*1.5,2,True)
    for a,t in [(1.5,2.4),(4,8),(9.6,10.5)]:wall(f*(a+t)/2,-.55,t-a,.16)
    wall(f*6.7,-3,.16,4.9)
    for u in [3.2,8.8]:frame(f*u,-.55,False)
    wall(f*1.31,-9.15,.13,2.9)
    wall(f*1.075,-7.7,.48,.14)
    for z in [-4,-1.7,.2,4]:b('gold',f*1.39,z,1.68,.14,.19,.48);b('lightbulb',f*1.31,z,1.69,.1,.16,.29)
    for x in [3.5,8.5]:window(f*x,4.89,2.88)
    b('gold',f*.85,-7.64,1.21,.095,.14,2.42)
b('coal',0,-7.72,2.7,1.78,.16,.74)
for i in range(6):
    b('oak2',-5.3+i*.54,-5.66,1.66,.52,.15,1.63)
    for j in range(4):
        b('gold',-5.3+i*.54,-5.755,1.09+j*.38,.47,.05,.33)
        b('coal',-5.3+i*.54,-5.79,1.14+j*.38,.26,.023,.042)
for i in range(3):art(3.86+i*1.72,-7.57,1.46,['ocean','apricot','moss'][i],1.49)

b('lightbulb',0,-7.62,2.65,.64,.07,.06)
b('coal',1.09,-7.58,1.28,.24,.09,.49)
for y in [1.18,1.38]:b('saffron',1.09,-7.52,y,.105,.035,.103)
for i in range(12):b('linen',0,4.49-i,0,2.95,.994,.016)
for f in [-1,1]:b('gold',f*1.16,-1.26,.014,.045,12.43,.01)
for z in [-5,-2,1,4]:b('lightbulb',0,z,3,.82,.43,.04)
wall(5.24,-7.73,5.05,.13)
for i in range(8):
    b('walnut',-6+i*.62,-10.39,1.51,.51,.16,3.02)
b('oak2',-5,-10.1,.32,4,.66,.63,True)
plant(-8.4,-9.68,1.25)
end()
begin('Stair')
for i in range(18):
    u=2.8+(i+.5)*4.9/18
    h=(i+1)*3.22/18
    b('oak2',u,-9.14,h-.095,4.9/18,2.45,.19)
    b('walnut',u-.12,-9.14,h,.036,2.46,.014)
    for z in [-8.04,-10.24]:
        b('coal',u,z,h+.46,.036,.042,.92)
        b('gold',u,z,h+.93,.281,.068,.079)
end()
begin('Roof')
b('plaster',0,-2.8,3.13,21,15.6,.11)
end()
begin('Lower slab')
b('joint',5.25,-9.15,-.09,4.9,2.9,.18)
end()
begin('Landing')
wall(0,5,2,.18)
art(0,4.82,1.38,'bay')
end()
begin('Door')
b('walnut',0,0,1.12,1.5,.065,2.24)
for s in [-1,1]:
    for y,h in [(.5,.72),(1.57,1.08)]:b('oak2',0,.044*s,y,1.29,.023,h)
    b('coal',.57,s*.07,1.08,.11,.06,.28)
    b('gold',.47,s*.115,1.1,.32,.05,.05)
end()
begin('Car')
b('coal',0,-9.11,-.04,2.52,2.82,.088)
b('mirror',0,-10.37,1.32,2.52,.14,2.65)
for s in [-1,1]:
    b('slate2',s*1.21,-9.1,1.32,.12,2.56,2.65)
    b('gold',s*1.09,-9.1,1,.07,2.4,.07)
    b('coal',s*1.09,-8.49,1.38,.13,.29,.54)
    for h in [1.28,1.48]:b('lightbulb',1.01*s,-8.49,h,.045,.091,.088)
for i in range(9):
    b('walnut',-1+i*.25,-10.263,1.33,.225,.08,2.57)
b('coal',0,-10.18,1.69,1.67,.11,.66)
b('gold',0,-10.07,.96,2.21,.092,.087)
b('lightbulb',0,-9.1,2.65,2.49,2.65,.105)
end()
begin('Lift leaf')
b('mirror',0,0,1.17,.834,.065,2.34)
b('gold',0,.039,1.14,.029,.02,2.24)
end()
begin('Exit')
b('bay',0,0,1.18,2,.11,2.36)
b('glaze',0,-.084,1.54,1.73,.066,1.22)
b('gold',.66,-.15,1,.045,.058,.72)
end()
begin('Entry trim')
b('plaster',0,5,2.71,2,.18,.74)
b('jade',0,4.81,2.57,1,.14,.28)
for x in [-1,1]:b('gold',x,4.95,1.2,.1,.24,2.4)
end()
def bed(m):
    b('walnut',5.09,-3.77,.27,2.34,2.99,.49,True)
    b(m,5.09,-5.27,.84,2.52,.18,1.6)
    b('linen',5.09,-3.7,.58,2.31,2.83,.33)
    b(m,5.09,-3.27,.77,2.36,2.02,.16)
    b('paper',5.09,-3.93,.88,2.36,.31,.08)
    for x in [4.54,5.65]:b('edge',x,-4.6,.86,.92,.53,.21)
    b('oak2',3.23,-4.94,.39,.83,.71,.76,True)
    b('gold',3.23,-4.94,.98,.08,.08,.41)
    b('lightbulb',3.23,-4.94,1.28,.42,.42,.39)
    for z in [-4.7,-3.68,-2.66]:
        b('birch',1.93,z,1.28,.62,1,2.55,True)
        b('walnut',2.29,z,1.28,.055,.058,.54)
    art(5,-5.35,1.74,m,2.22)
    rug(3.55,-1.56,3.26,1.21,'bay')
def bath():
    for i in range(6):
        for j in range(7):b('mirror' if (i+j)%2 else 'milk',7.14+i*.59,-5.03+j*.63,.013,.58,.625,.028)
    b('glaze',7.67,-4.55,.08,1.53,1.52,.13,True)
    b('pool',7.7,-5.31,1.29,1.63,.087,2.53)
    b('mirror',7.68,-5.19,1.57,.045,.065,1.32)
    b('coal',7.68,-5,2.21,.43,.54,.055)
    b('glaze',8.386,-4.63,1.09,.041,1.38,2.16)
    b('gold',8.386,-3.935,1.09,.05,.053,2.18)
    b('coal',7.68,-4.89,.17,.12,.12,.029)
    b('gold',7.68,-5.09,1.15,.27,.076,.09)
    b('milk',9.48,-4.99,.58,.71,.42,1.14,True)
    b('edge',9.48,-4.47,.27,.76,.87,.51,True)
    b('mirror',9.48,-4.41,.54,.51,.54,.048)
    b('oak2',9.97,-2.01,.48,.81,1.81,.91,True)
    b('milk',9.96,-2.01,.98,.88,1.87,.17)
    b('mirror',9.94,-2.01,1.07,.58,1.03,.07)
    b('coal',10.21,-2.01,1.23,.08,.08,.36)
    b('mirror',10.31,-2.01,1.89,.06,1.68,1.11)
def kitchen(m):
    for i in range(5):
        x=4.72+i*.66
        b(m,x,-.06,.48,.65,.71,.94,True)
        b('gold',x,.32,.76,.28,.05,.036)
        b('birch',x,-.2,2.18,.64,.45,.96)
    b('edge',6.04,-.06,1,3.36,.79,.11)
    for i in range(4):b('coal',6.41+i%2*.38,-.25+i//2*.37,1.07,.33,.3,.03)
    b('mirror',5,-.06,1.066,.71,.56,.034)
    b('coal',5,-.31,1.21,.059,.08,.32)
    b('coal',5,-.16,1.36,.061,.35,.059)
    b('coal',6.61,.321,.51,1.09,.065,.72)
    b('slate2',6.61,.36,.46,.92,.034,.44)
    b('mirror',6.61,.41,.74,.89,.075,.044)
    for j in range(4):b('mirror',6.23+.25*j,.38,.831,.076,.065,.06)
    for i in range(3):
        b('paper',5.53+i*.21,-.06,1.22,.163,.173,.29)
        b('walnut',5.53+i*.21,-.06,1.38,.181,.19,.042)
    b('slate2',10.02,.27,1.06,.78,1.19,2.11,True)
    b('mirror',9.6,.28,1.61,.07,1.14,.93)
    b('gold',9.53,.74,1.23,.035,.059,.62)
def living(m):
    rug(7.27,2.61,4.14,3.36,m)
    b('walnut',9.55,2.72,.27,1.33,3.26,.42,True)
    b(m,10.07,2.72,.81,.42,3.32,1.02)
    for i in range(3):
        b('linen',9.41,1.67+i*1.05,.56,1.08,1.01,.32)
        b(m,9.74,1.67+i*1.05,.99,.32,1.01,.64)
    for z in [1.33,4.09]:b(m,9.48,z,.66,1.26,.27,.78)
    for z in [1.77,3.65]:b('saffron',9.35,z,.91,.31,.52,.51)
    b('walnut',7.17,2.73,.245,.72,1.44,.42,True)
    b('ash',7.17,2.73,.48,1.02,1.73,.093)
    for i in range(3):b(['bay','milk','apricot'][i],7.17,2.56,.57+.072*i,.42,.54,.067)
    plant(2.05,4.16)
    b('walnut',4.64,4.33,.36,2.6,.57,.66,True)
    b('coal',4.64,4.33,1.55,2.35,.113,1.32)
    b('slate2',4.64,4.26,1.55,2.22,.044,1.19)
    b('coal',4.64,4.32,.79,.22,.08,.21)
    b('coal',4.64,4.32,.695,.83,.25,.06)
    for z in [1.77,3.65]:
        b('paper',9.18,z,.94,.045,.32,.061)
def dining(m):
    b('oak2',6.87,2.75,.77,3.12,1.14,.13,True)
    for x in [5.61,8.13]:
        for z in [2.31,3.19]:b('walnut',x,z,.39,.1,.1,.76)
    for x in [5.94,6.86,7.78]:
        for f in [-1,1]:
            z=2.75+f*.94
            b(m,x,z,.48,.61,.57,.13,True)
            b('walnut',x,z+.27*f,.72,.64,.09,.83)
            for a in [-1,1]:b('walnut',x+.23*a,z,.23,.066,.48,.46)
            b('milk',x,2.75+.29*f,.85,.32,.32,.04)
    plant(2.3,4.24)
def stock(m):
    for j in range(3):
        x=2.47+j*1.63
        b('coal',x,-5.14,1.25,1.56,.36,2.44,True)
        for i in range(3):
            b('ash',x,-4.95,.26+i*.72,1.57,.83,.075)
            for k in [-1,1]:
                b('birch',x+k*.37,-4.89,.58+i*.72,.68,.6,.55)
                b(m,x+k*.37,-4.574,.58+i*.72,.21,.024,.17)
    b('walnut',6.21,-2.62,.42,.74,2.21,.79,True)
    b('linen',6.21,-2.62,.84,.83,2.36,.09)
    b('coal',6.41,-2.63,1.24,.12,.95,.63)
def utility():
    for x in [7.49,9.03]:
        b('edge',x,-4.84,.61,1.23,1.02,1.19,True)
        b('coal',x,-4.3,.58,.82,.06,.8)
        b('mirror',x,-4.25,.58,.59,.06,.55)
        b('jade',x,-4.3,1.08,.44,.06,.08)
    for h in [1.51,2.13]:b('oak2',8.24,-5.04,h,2.99,.63,.08)
def retail(kind,m):
    meds=kind=='Pharmacy'
    for x in [2.77,5.34,7.9]:
        b(m,x,4.44,1.09,2.13,.26,2.18,True)
        for y in [.26,.73,1.2,1.67]:
            b('birch',x,4.18,y,2.11,.69,.06)
            for j in range(7):
                c=(['milk','jade','milk','sky'] if meds else ['apricot',m,'saffron','moss','paper'])[(j+int(y*10))%(4 if meds else 5)]
                u=x- .89+j*.29
                b(c,u,4.11,y+.21,.24,.32,.34)
                b('paper' if c!='milk' else 'pool',u,3.94,y+.22,.18,.02,.095)
    b(m,6.12,1.13,.53,3.45,.81,1.04,True)
    b('edge',6.12,1.13,1.1,3.61,.93,.13)
    b('coal',5.15,1.15,1.43,.69,.13,.54)
    b('glaze',5.15,1.23,1.43,.59,.05,.39)
    b('coal',5.15,1.41,1.19,.57,.22,.045)
    for i in range(6):
        b('gold',4.75+i*.54,1.561,.545,.024,.027,.89)
    if meds:
        b('jade',10.35,2.24,1.74,.12,.39,1.51)
        b('jade',10.35,2.24,1.74,.12,1.51,.39)
    else:
        for i in range(4):
            b('ash',9.91,1.24+i*.82,.43,.86,.76,.84,True)
            for j in range(6):b(['moss','apricot','saffron','claret'][i],9.73+j%2*.34,1.02+i*.82+j//2*.21,.94,.24,.2,.2)
for style,m in enumerate(['bay','moss','claret','ocean']):
    for kind in ['Flat','Lounge','Kitchen','Retail','Pharmacy','Cafe','Service','Office']:
        begin(kind+str(style))
        home=kind in ['Flat','Lounge','Kitchen']
        for j in range(23):
            b((['ash','oak2','birch'][(j*7+style)%3] if home else ['linen','milk','joint','linen'][style]),6,-5.19+j*.437,.002,8.82,.431,.018)
        if kind in ['Flat','Lounge']:
            living(m);bed(m);bath()
            if kind=='Flat':kitchen(m)
            else:art(6,-.43,2.4,m)
        elif kind in ['Kitchen','Cafe']:
            kitchen(m);dining(m);stock(m);utility() if kind=='Kitchen' else bath()
        elif kind=='Office':
            dining(m);stock(m);bath();art(6,-.43,2.03,m)
        elif kind=='Service':
            stock(m);utility()
            for j in range(4):
                x=4.04+j*1.24
                b('walnut',x,4.21,.68,1.17,1.23,1.33,True)
                b('gold',x,3.58,.72,.39,.022,.22)
            b('mirror',9.84,2.61,1.18,.91,2.47,2.34,True)
            for j in range(12):b('coal',9.35,2.61,.81+j*.1,.044,2,.033)
        else:retail(kind,m);stock(m);bath()
        lamp(5.7,2.4);lamp(4,-3.3);lamp(8.6,-3.3)
        end()
# The index ties each address to one specific stack and all its room uses.
plans=[]
for i,e in enumerate(addresses):
    x,z,h=e['cx'],e['cz'],e['height']
    label=e['label'].upper()
    residential=label=='HOUSE'
    if 'PHARMACY' in label or label in ['PALM BEACH MEDICAL','HOSPITAL']:uses=['Pharmacy','Office']
    elif residential:uses=['Kitchen','Lounge']
    elif label in ['APARTMENTS','GARDEN FLATS','ANCHOR LOFTS','VERANDA','THE FIG']:uses=['Flat','Flat']
    elif any(s in label for s in ['CAFE','CAFÉ','CANTINA','TACOS','PANADER','CITRON']):uses=['Cafe','Retail']
    elif label in ['WAREHOUSE','RICO’S GARAGE','AIRPORT FACILITIES','BUS STATION','POLICE STATION']:uses=['Office','Service']
    elif label in ['MERIDIAN COURT','GRAND TRUST','PACIFIC UNION','AURELIA','PALMERA EXCHANGE']:uses=['Office','Office']
    else:uses=['Retail','Retail' if any(a in label for a in ['MERCADO','MARKET','FRUTAS']) else 'Office']
    if abs(z+210) in (14,17) and e['width']==25:uses=['Retail','Cafe' if i%2 else 'Office']
    if z==375 and x<-370:uses=['Retail','Cafe']
    floors=max(1,round(h/3.55))
    if residential:floors=min(3,max(1,int(h/3.18)))
    if x==126 and z==-140:floors=30
    if z==-227 and x in (109,143):floors=37 if x==109 else 26
    if x==191 and z==-110:floors=32
    if x==229 and z==-58:floors=23
    base=-1 if floors==1 else 0
    layers=[]
    for k in range(base,floors):
        main=uses if k==0 else (['Service','Office'] if k<0 else (['Office','Office'] if uses==['Office','Office'] else ['Flat','Flat']))
        layers.append([t+str((i*7+k+j)%4) for j,t in enumerate(main)])
    plans.append(dict(cx=x,cz=z,name=e['label'],base=base,layers=layers))
(data/'interiorPlans.json').write_text(json.dumps(dict(plans=plans,kits=kits),separators=(',',':')))
def link(col,key,x,z,y,mirror=1,angle=0):
    o=bpy.data.objects.new(key,templates[key])
    col.objects.link(o)
    o.location=(x,-z,y)
    o.rotation_euler.z=angle
    o.scale.x=mirror
    return o
def drive(o,ax,master,prop,formula):
    driver=o.driver_add('location',ax).driver
    variable=driver.variables.new();variable.name='v';variable.targets[0].id=master
    variable.targets[0].data_path='["'+prop+'"]'
    driver.expression=formula
# Parking each stack on a separate interior stage avoids changing any city terrain.
for i,p in enumerate(plans):
    name=f"{i+1:03}  {p['name']}  ({p['cx']:.1f}, {p['cz']:.1f})"
    col=bpy.data.collections.new(name)
    scene.collection.children.link(col)
    X=i%21*29;Z=i//21*23
    master=bpy.data.objects.new('Lift controls '+str(i+1),None)
    col.objects.link(master)
    master.location=(X,-Z,0)
    master['Level']=0.0
    master.id_properties_ui('Level').update(min=p['base'],max=p['base']+len(p['layers'])-1)
    car=link(col,'Car',X,Z,0)
    drive(car,2,master,'Level','v*3.22')
    for ix,(left,right) in enumerate(p['layers']):
        level=ix+p['base']
        y=level*3.22
        floor=bpy.data.collections.new(f'{i+1:03} | {level} | {left} - {right}')
        col.children.link(floor)
        link(floor,'Shell',X,Z,y)
        link(floor,'Entry trim' if level==0 else 'Landing',X,Z,y)
        link(floor,'Roof' if ix==len(p['layers'])-1 else 'Stair',X,Z,y)
        if ix==0:link(floor,'Lower slab',X,Z,y)
        for f,key in [(-1,left),(1,right)]:
            link(floor,key,X,Z,y,f)
            leaf=link(floor,'Lift leaf',X+f*.42,Z-7.71,y)
            drive(leaf,0,master,'Level',f'{X+f*.42}+{f*.8}*max(0,1-abs(v-({level}))*6)')
            for u,v,side in [(1.5,2,True),(3.2,-.55,False),(8.8,-.55,False)]:
                panel=link(floor,'Door',X+u*f,Z+v,y,1,pi/2 if side else 0)
                panel['Slide']=0.0;panel.id_properties_ui('Slide').update(min=0,max=1)
                ax=1 if side else 0
                drive(panel,ax,panel,'Slide',f'{panel.location[ax]}+v*{1.53 if side else -1.53*f}')
        if level==0:
            exit_panel=link(floor,'Exit',X,Z+4.93,0)
            exit_panel['Slide']=0.0;exit_panel.id_properties_ui('Slide').update(min=0,max=1)
            drive(exit_panel,0,exit_panel,'Slide',f'{X}+2*v')
    if i%50==0:print('Address',i,flush=True)
# A separate cutaway links the same meshes without the slab above.
import csv
with (folder/'InteriorRegister.csv').open('w',encoding='utf-8-sig',newline='') as stream:
    out=csv.writer(stream)
    out.writerow(['Blender collection','Building','City X','City Z','Lowest level','Highest level','Total levels','Apartment units','Room doors','Ground west','Ground east','Stair flights','Lift stops'])
    for n,p in enumerate(plans,1):
        items=p['layers']
        out.writerow([f'{n:03}',p['name'],round(p['cx'],3),round(p['cz'],3),p['base'],len(items)-1+p['base'],len(items),sum(s.startswith('Flat') for pair in items for s in pair),6*len(items),*[s[:-1] for s in items[-p['base']]],len(items)-1,len(items)])
scene.name='Palmera | Interior library'
gallery=bpy.data.scenes.new('01 | Open apartment floor')
gallery.world=bpy.data.worlds.new('Soft skylight');gallery.world.color=(.38,.44,.53)
gallery.render.engine='CYCLES';gallery.cycles.samples=12;gallery.cycles.use_denoising=True
gallery.render.resolution_x=1440;gallery.render.resolution_y=980;gallery.render.resolution_percentage=100
gc=gallery.collection
def g(key,x=0,z=0,y=0,s=1,angle=0):return link(gc,key,x,z,y,s,angle)
g('Shell');g('Entry trim');g('Exit',0,4.93);g('Car');g('Lower slab');g('Stair')
for f in [-1,1]:
    g('Flat0' if f==1 else 'Flat2',0,0,0,f)
    g('Lift leaf',f*1.17,-7.71)
    for u,v,side in [(1.5,2,True),(3.2,-.55,False),(8.8,-.55,False)]:
        panel=g('Door',u*f,v,0,1,pi/2 if side else 0)
        panel['Slide']=.79 if side else 0.
        panel.id_properties_ui('Slide').update(min=0,max=1)
        ax=1 if side else 0
        drive(panel,ax,panel,'Slide',f'{panel.location[ax]}+v*{1.53 if side else -1.53*f}')
sun=bpy.data.lights.new('Afternoon','SUN');sun.energy=2.4;sun.angle=.19
l=bpy.data.objects.new(sun.name,sun);gc.objects.link(l);l.rotation_euler=(.31,-.41,.2)
cam=bpy.data.objects.new('Apartment plan',bpy.data.cameras.new('Floor plan'));gc.objects.link(cam)
gallery.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=34
cam.location=(5,-10,31)
cam.rotation_euler=(Vector((0,2.8,0))-cam.location).to_track_quat('-Z','Y').to_euler()
bpy.context.window.scene=gallery
guide=bpy.data.texts.new('READ ME | Addresses')
guide.write('Select Palmera | Interior library in the Scene dropdown for 411 building collections. Select a Door object and adjust Slide in Custom Properties. Set Level on each Lift controls empty to a floor between its minimum and maximum. The cutaway is a separate preview.\\n')
for i,p in enumerate(plans):guide.write(f"{i+1:03}  {p['name']}  X {p['cx']}, Z {p['cz']}   {len(p['layers'])} levels\\n")

scene['Instructions']='Collection numbers match the address register. Select a Door and set Slide from 0 to 1. Select Lift controls and set Level to a landing.'
bpy.context.preferences.filepaths.save_version=0
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_location=(0,2,1)
        v.region_3d.view_distance=27
        v.region_3d.view_rotation=cam.rotation_euler.to_quaternion()
        v.region_3d.view_perspective='ORTHO'
        v.shading.color_type='VERTEX'
bpy.context.view_layer.update()
print('Totals',len(plans),sum(len(p['layers']) for p in plans),len(scene.objects),flush=True)
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'PalmeraInteriors.blend'),compress=True)

