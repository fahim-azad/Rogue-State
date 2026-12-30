# Infill keeps each original parcel center and width. Access paths follow the existing mailboxes.
zone='Ridgeview bungalows'
cfg['height']=.18
lots=[b for b in json.loads((folder/'city-context.json').read_text()) if b['style']=='house' and b['x']>0 and b['z']<-252]
for n,b in enumerate(lots):
    x,z,w,d=[b[k] for k in ['x','z','w','d']]
    f=1 if z>-294 else -1
    h=6.27 if b['h']>6.34 else 3.84
    wall=['sand','mint','pale','cool','cream','clay','plaster'][n%7]
    trim=['teal','rust','cobalt','wood','pine'][n%5]
    m=['tile2','slate','walnut','slate','tile2'][n%5]
    def F(c,u,v,y,W,D,H):
        box(c,x+f*u,z+f*v,y,W,D,H)
    F(wall,0,0,h/2,w,d,h)
    F('stone',0,0,.23,w+.14,d+.14,.46)
    F('plaster',0,0,h-.13,w+.25,d+.25,.26)
    # Hip roofs with clay ridge caps
    def hip(cx,cz,W,D,Y,R):
        a=W/2+.5
        r=D/2+.5
        q=W*.24
        v=[(cx+u,cz+t,Y+j) for u,t,j in [(-a,-r,0),(a,-r,0),(a,r,0),(-a,r,0),(-q,0,R),(q,0,R)]]
        mesh(m,v,[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4),(3,2,1,0)])
        for i,j in [(0,4),(1,5),(2,5),(3,4),(4,5)]:tube(m,v[i],v[j],.145,n=7)
        for j in range(1,9):
            t=j/9
            for s in [-1,1]:box(m,cx,cz+s*r*(1-t),Y+t*R,2*(a*(1-t)+q*t),.104,.074)
    hip(x,z,w,d,h,1.96+.31*(n%3))
    front=d/2
    F('iron',-4.19,front+.063,1.54,4.98,.2,3.08)
    for j in range(7):
        F('wood' if n%2 else 'pave' if 'pave' in mats else 'stone',-4.19,front+.2,.26+j*.411,4.63,.18,.38)
    for j in range(4): F('glass',-5.88+j*1.12,front+.31,2.71,.87,.09,.23)
    F('paver',-4.19,(front+16.45)/2,.032,5.21,16.45-front,.051)
    F('plaster',0,front+.07,1.51,1.83,.21,2.94)
    F(trim,0,front+.22,1.48,1.49,.19,2.74)
    F('glass',0,front+.34,2.13,.93,.08,.88)
    F('brass',.55,front+.39,1.36,.09,.08,.32)
    F('stone',0,front+1,.13,3.19,2,.26)
    F('plaster',0,front+.97,3.15,3.68,2.66,.19)
    hip(x,z+f*(front+.94),2.98,2.06,3.25,.65)
    for s in [-1,1]:
        F('plaster',s*1.35,front+1.72,1.67,.18,.18,2.98)
        F('warm',s*1.06,front+.24,2.28,.17,.21,.41)
        for j in [-3,0,3]:
            for y in ([1.96,4.83] if h>5 else [1.95]):
                F('glass',s*w/2,j,y,.14,1.86,1.69)
                F('pale',s*(w/2+.11),j,y,.17,.078,1.7)
                F('plaster',s*(w/2+.09),j,y-.85,.24,2,.14)
    for u,y in [(3,1.91),(5.46,1.91)]+([(-4.2,4.85),(0,4.85),(4.2,4.85)] if h>5 else []):
        F('glass',u,front+.07,y,2.04,.21,1.68)
        F('salt',u,front+.19,y,.075,.08,1.74)
        F('salt',u,front+.19,y+.39,2.11,.08,.07)
        F('pale',u,front+.19,y-.87,2.32,.38,.17)
        for s in [-1,1]: F(trim,u+s*1.13,front+.1,y,.22,.18,1.8)
    F('iron',1.66,front+.15,2.17,.82,.15,.42)
    label(str(620+n),x+1.66*f,z+(front+.25)*f,2.17,f,.69)
    for side in [-1,1]:
        F('pine',side*12.84,-1,.56,1.32,19.86,1.12)
        solids.append([x+side*12.84,z-f,1.32,19.86,1.12])
        F('wood',side*7,-12,.67,13.86,.17,1.32)
        solids.append([x+side*7,z-f*12,13.86,.17,1.32])
    F('grass',0,1,.011,27.62,29.6,.018)
    F('stone',0,14,.033,1.48,5,.038)
    for j in range(4):put('Cleveland sage',x+f*(2.62+j*1.13),z+f*(front+1.04),1,.86)
    put('Coast oak',x+f*9,z+f*9,1,.83)
    solids.append([x+f*9,z+f*9,.43,.43,4])
    for j in range(6):put('Needle grass',x-f*9.41,z+f*(6+j*1.46),1,.76)
    F('grout',-5,-3,h+.6,.9,1.25,3.29)
    F('slate',-5,-3,h+2.26,1.16,1.46,.17)
for x in [0,252]:
    for side in [-1,1]:
        for z in [-316,-294,-272]:
            a=x+side*9.41
            box('stone',a,z,.22,1.82,3.74,.45,True)
            box('soil',a,z,.46,1.61,3.49,.12)
            put('Italian cypress',a,z,1,.68,.5)
            for j in [-1,1]: put('Cleveland sage',a,z+j*1.16,1,.75,.5)
finish(zone)
put(zone,0,0)
cfg['height']=0
