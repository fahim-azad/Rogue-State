def signal(x,z,dx,dz,road):
    # Each corner hosts a single cantilever. The lenses face oncoming traffic.
    nx,nz=-dz,dx
    a=x+dx*12.45+nx*8.48
    b=z+dz*12.45+nz*8.48
    pole('basalt',a,b,0,6.91,.135,.092)
    pole('nickel',a,b,0,.46,.245)
    solids.append([a,b,.32,.32,7])
    tube('basalt',(a,b,6.45),(a-7*nx,b-7*nz,6.45),.11,.076)
    tube('basalt',(a,b,5.29),(a-2.03*nx,b-2.03*nz,6.45),.064)
    axis='EW' if dx else 'NS'
    u=a-5.12*nx
    v=b-5.12*nz
    def crossbox(m,X,Z,y,width,depth,h):
        box(m,X,Z,y,depth if dx else width,width if dx else depth,h)
    crossbox('charcoal',u,v,5.78,.62,.36,1.48)
    crossbox('stripe',u+.17*dx,v+.17*dz,5.78,.68,.037,1.52)
    for j,hue in enumerate(['red','amber','green']):
        y=6.22-.44*j
        tube('iron',(u,v,y),(u-.37*dx,v-.37*dz,y),.195,n=12)
        tube('Signal_'+axis+'_'+hue,(u-.38*dx,v-.38*dz,y),(u-.4*dx,v-.4*dz,y),.15,n=12)
        crossbox('charcoal',u-.42*dx,v-.42*dz,y+.18,.41,.42,.05)
    crossbox('iron',a-.25*dx,b-.25*dz,2.78,.52,.43,.66)
    crossbox('teal',a-2.98*nx,b-2.98*nz,5.94,3.15,.16,.83)
    # Street name text is baked into the same letter batch as the retail signs.
    start=len(groups.get((zone,'salt'),([],[]))[0])
    label(road,a-2.98*nx,b-2.98*nz,5.94,1,2.85)
    letters=groups[(zone,'salt')][0]
    for i in range(start,len(letters)):
        X,Z,H=letters[i]
        delta=(X-(a-2.98*nx))*.86
        letters[i]=(a-2.98*nx+nx*delta-.102*dx,-(b-2.98*nz+nz*delta-.102*dz),6.12+(H-6.12)*.79)
zone='Signals'
ns={-252:'DOCKSIDE',-168:'WESTGATE',-84:'CENTRAL',0:'PARKSIDE',84:'MERCADO',168:'CITRUS',252:'SUNRISE'}
ew={-252:'HILLSIDE',-168:'CYPRESS',-84:'GRAND',0:'PALMERA',84:'SUNSET',168:'MARINA'}
for x,z in plan['junctions']:
    for dx,dz in [(1,0),(-1,0),(0,1),(0,-1)]:
        signal(x,z,dx,dz,ns[x] if dx else ew[z])
        if x==0 and z==-84 and dx!=1: continue
        nx,nz=-dz,dx
        def mark(m,u,v,w,d,h=.045):
            street(x+dx*u+nx*v,z+dz*u+nz*v,w if dx else d,d if dx else w,h-cfg['height'],m)
        for k in range(-6,7):
            mark('chalk',9.54,k,3.36,.49)
        mark('chalk',12.78,-3.51,.36,6.47)
        for side in [-1,1]:
            mark('concrete',26,side*6.77,30,.43,.021)
            for u in [16.5,36.5]:
                mark('iron',u,6.63*side,1.12,.56,.036)
                for k in range(5): mark('slate',u-.4+.2*k,6.63*side,.06,.46,.043)
            for k in range(4):
                mark('chalk',17+k*6,side*5.43,2.75,.1)
                mark('chalk',17+k*6,side*6.11,.088,1.37)
        mark('chalk',21.65,-3.35,3.18,.19)
        tip=[(x+dx*u+nx*v,z+dz*u+nz*v,.046-cfg['height']) for u,v in [(18.45,-3.35),(20.18,-4.24),(20.18,-2.46)]]
        mesh('chalk',tip,[(0,1,2)])
