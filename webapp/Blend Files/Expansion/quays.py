"""Harbor infill. Executed by lantern.py before material batches are finalized."""
plan=json.loads((data/'quays.json').read_text())
def roadwork(s):
    for i,(l,r,a,b) in enumerate(plan['roads']):
        street((l+r)/2,s*(a+b)/2,r-l,b-a,.014,'tar')
        horizontal=i<2
        def mark(u,v,length,width,m='salt',h=.028):
            if horizontal: street(u,s*((a+b)/2+v),length,width,h,m)
            else: street((l+r)/2+v,s*u,width,length,h,m)
        runs=([(-472,-420),(-400,-346)] if i==0 else [(-472,-420)]) if horizontal else [(262,306)]
        for start,end in runs:
            for side in [-1,1]:
                # Raised granite curb sections end ahead of the level crossing.
                for k in range(start,end,2):
                    t=min(end-k,2)
                    center=k+t/2
                    if horizontal:
                        box('salt',center,s*((a+b)/2+side*5.12),.066,t-.025,.24,.132)
                    else:
                        box('salt',(l+r)/2+side*5.12,s*center,.066,.24,t-.025,.132)
            for side in [-1,1]:
                mark((start+end)/2,.14*side,end-start,.1,'stripe')
                mark((start+end)/2,4.8*side,end-start,.32,'slate')
                for k in range(start+4,end-2,8):
                    mark(k,4.65*side,.78,.35,'iron',.037)
                    for j in range(5): mark(k-.28+.14*j,4.65*side,.04,.29,'slate',.044)
                for k in range(start+6,end-6,6):
                    mark(k,3.65*side,.1,1.65)
                    mark(k,2.85*side,1.2,.08)
            for k in [start-2,end+2]:
                for j in range(-5,6): mark(k,j*.84,3,.43)
                mark(k,0,2,.06,'tar',.035)
    # Quarter-circle corners at each curb ramp.
    for x in [-482,-410]:
        for z in [252,316]:
            for dx in [-1,1]:
                for dz in [-1,1]:
                    if (x==-482 and dx<0) or (z==316 and dx>0) or (z==252 and dz<0) or (z==316 and dz>0): continue
                    for j in range(8):
                        def pt(k):
                            t=k*pi/16
                            return (x+dx*(7-2*cos(t)),s*(z+dz*(7-2*sin(t))),.022)
                        a1,b1,_=pt(j)
                        a2,b2,_=pt(j+1)
                        vs=[(x+dx*5,s*(z+dz*5),.022),pt(j),pt(j+1)]
                        mesh('tar',vs,[(0,1,2) if dx*s*dz>0 else (0,2,1)])
                        tube('salt',(a1,b1,.069),(a2,b2,.069),.079,n=6)
    for x in [-482,-410]:
        for z in [252,316]:
            for dx in [-1,1]:
                for dz in [-1,1]:
                    if z==316 and dz==1: continue
                    a=x+dx*5.9
                    b=s*(z+dz*5.9)
                    pole('iron',a,b,0,3.4,.055)
                    box('sea',a,b,3.25,2.8,.12,.39)
                    box('sea',a,b,2.81,.12,2.25,.35)
                    pole('brass',a,b,3.4,.09,.1)
def building(s,i,lot):
    x,u,w,d,floors,orient=lot
    if s>0:
        floors=[4,2,3,2,4,3,3,4,2,3,3,2][i]
        if i==0: w=32
    front=s*orient
    z=s*u
    h=4+(floors-1)*3.2
    wall=(['brick','cream','clay','brick','mint','cream','brick','blue','clay','mint','cream','brick'] if s<0
          else ['cream','mint','clay','blue','cream','mint','cream','clay','cream','mint','blue','cream'])[i]
    trim=['sea','rust','iron','blue','wood'][i%5]
    def facade(m,dx,out,y,width,depth,height):
        box(m,x+dx,z+front*(d/2+out),y,width,depth,height)
    box(wall,x,z,h/2,w,d,h,True)
    box('concrete',x,z,.25,w+.18,d+.18,.5)
    box('cream',x,z,h-.12,w+.46,d+.46,.27)
    box('slate',x,z,h+.03,w-.2,d-.2,.12)
    for side in [-1,1]:
        facade('cream',0,0 if side==1 else -d,h+.32,w,.24,.62)
        box(wall,x+side*(w/2-.1),z,h+.3,.25,d,.6)
        box('sand',x+side*(w/2-.3),z,h*.5,.55,d+.28,h)
        for j in range(int(d/3.4)):
            for floor in range(floors):
                box('glass',x+side*w/2,z-d/2+2+j*3.4,2+3.2*floor,.1,1.55,1.7)
    for j in range(1+i%3):
        a=x-w/4+j*3
        box('concrete',a,z, h+.62,2.25,2,1.08)
        pole('iron',a,z,h+1.16,.1,.73,n=12)
        for k in range(4): box('slate',a,z-1.01,h+.35+.17*k,1.88,.05,.08)
    bays=int(w/3.5)
    step=(w-1.3)/bays
    for j in range(bays):
        dx=(j-(bays-1)/2)*step
        facade('iron',dx,.055,1.65,step-.25,.14,3.28)
        facade('glass',dx,.14,1.61,step-.47,.06,2.87)
        facade('brass',dx,.19,2.66,step-.31,.07,.08)
        facade('iron',dx,.19,1.48,.095,.08,2.72)
        if j==bays//2:
            facade('brass',dx+.19,.25,1.15,.05,.07,.52)
            facade('salt',dx,.22,.07,step-.2,.43,.14)
        for floor in range(1,floors):
            y=2.31+floor*3.2
            for behind in [False,True]:
                offset=-d-.05 if behind else .05
                facade(rng.choice(['glass','skyglass','glass','lit']),dx,offset,y,2.08,.14,1.98)
                if behind: continue
                facade('cream',dx,.17,y-1,2.4,.36,.16)
                facade('salt',dx,.15,y,.085,.08,2)
                facade('salt',dx,.15,y+.56,2.12,.08,.075)
                if s>0 and (i+j)%3!=1:
                    facade('sand',dx,.69,y-1.35,2.96,1.4,.17)
                    for dy in [-.96,-.47]: facade('iron',dx,1.31,y+dy,2.86,.06,.065)
                    for k in range(7): facade('iron',dx-1.38+.46*k,1.31,y-.9,.042,.05,.9)
                    for side in [-1,1]: facade('iron',dx+side*1.39,.69,y-.47,.05,1.29,.06)
                elif s<0: facade('cream',dx,.13,y+1.02,2.36,.25,.2)
    facade(trim,0,.23,3.67,w-.52,.45,1.06)
    facade('salt',0,.2,4.23,w+.31,.57,.12)
    name=(['NORTH QUAY   •   PUBLIC MARKET','TIDELINE','BAKERY','PRINT WORKS','COFFEE','MARINER HOUSE',
           'CANVAS','NET LOFT','FISH MARKET','FLORIST','PORT EXCHANGE','ROASTERY'] if s<0 else
          ['SOLANA COURT','OLIVE','TERRACE HOUSE','BREAD','SALT & LIME','CASA MIRA','BOOKS','HARBOR VIEW',
           'PALMA','GELATO','THE ARCADE','TERRA'])[i]
    label(name,x,z+front*(d/2+.47),3.68,front,w-2)
    for j in range(bays):
        if (j==bays//2 and i%2): continue
        dx=(j-(bays-1)/2)*step
        for k in range(6):
            a=dx-step/2+(k+.5)*step/6
            m=trim if k%2==0 or i%3==0 else 'salt'
            facade(m,a,.92,3.08,step/6,1.78,.1)
            facade(m,a,1.78,2.95,step/6,.12,.25)
    if s<0 and i in [0,6,7]:
        for k in range(3):
            a=x-w/2+.55+k*(w-1.1)/3
            b=a+(w-1.1)/3
            y=h+.13
            pts=[(xx,z+v,y+dy) for v in [-d/2+.6,d/2-.6] for xx,dy in [(a,0),(b,0),(b,2.6)]]
            mesh('slate',pts,[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)])
            box('skyglass',b+.02,z,y+1.26,.06,d-1.9,2.24)
            for n in range(1,int(d)-1,2): box('iron',b+.06,z-d/2+n,y+1.28,.1,.08,2.5)
for s,(l,r,a,b) in zip([-1,1],plan['land']):
    zone='North Market' if s<0 else 'Solana'
    box('concrete',(l+r)/2,(a+b)/2,-1.65,r-l,b-a,3.26)
    for x in range(l,r,5):
        for z in range(a,b,6):
            w=min(5,r-x)
            box(rng.choice(['stone','stone','sand']),x+w/2,z+3,-.023,w-.017,5.98,.046)
    market=s<0 and globals().get('market_access',False)
    if market:
        rail(l,a,l,-261)
        rail(l,-243,l,b)
    else:rail(l,a,l,b)
    if s>0 and globals().get('marina_access',False):
        for start,end in [(l,-489),(-475,-417),(-403,r)]:rail(start,336,end,336)
    else:
        rail(l,s*336,r,s*336)
    if s>0 and globals().get('freight_access',False):
        rail(l,210,-490,210)
        rail(-474,210,-456,210)
        rail(-448,210,-389,210)
    elif market:
        rail(l,-210,-490,-210)
        rail(-474,-210,-389,-210)
    else:
        rail(l,s*210,-389,s*210)
    roadwork(s)
    for i,lot in enumerate(plan['blocks']): building(s,i,lot)
    # Waterfront walk with shaded seating and raised planting beds
    for u in range(220,336,14):
        x=-497
        z=-242 if market and u==248 else -266 if market and u==262 else s*u
        box('salt',x,z,.31,4,7,.62,True)
        box('sage',x,z,.68,3.74,6.69,.31)
        pole('wood',x,z,.68,5.1,.26,.15)
        for j in range(10):
            t=2.4*j
            crown(x+1.44*cos(t),z+1.44*sin(t),5.6+rng.random(),1.83)
        box('wood',x-2.3,z,.49,.61,4,.18)
        for dz in [-1.7,1.7]: box('iron',x-2.3,z+dz,.22,.18,.18,.44)
    for x in [-467,-439,-420,-395,-375]:
        for u in [243,259]:
            z=s*u
            box('iron',x,z,.042,1.28,1.28,.084)
            pole('wood',x,z,0,4.4,.16,.09)
            solids.append([x,z,.36,.36,4.4])
            for j in range(13):
                t=2.4*j
                r=rng.uniform(.3,1.43)
                y=4.2+rng.random()*1.8
                ax=x+r*cos(t)
                az=z+r*sin(t)
                tube('wood',(x,z,2.6),(ax,az,y),.072,.04,5)
                crown(ax,az,y,1.12)
    for x in [-471,-443,-421,-398,-372]:
        for u in [245,323]:
            z=s*u
            pole('iron',x,z,0,5,.11,.07)
            tube('iron',(x,z,5),(x,z+s*(1 if u==245 else -1)*1.75,5.45),.08)
            box('lamp',x,z+s*(1 if u==245 else -1)*1.75,5.4,.46,.94,.12)
            solids.append([x,z,.22,.22,5])
