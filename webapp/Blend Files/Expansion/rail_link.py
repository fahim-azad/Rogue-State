routes=[]
for x in [556,574]:
    R=x-480
    path=[(x,-99,1.953),(x,-114,2.553),(x,-300,9.993),(x,-321,10.833)]
    for j in range(1,41):
        a=j*pi/80
        path.append((480+R*cos(a),-321-R*sin(a),10.833))
    path.extend([(425,-321-R,10.833),(328,-321-R,10.833),(263,-321-R,10.833)])
    routes.append(path)
    zone='Airport link '+str(x)
    for (a,b,h),(u,v,t) in zip(path,path[1:]):
        L=math.hypot(u-a,v-b)
        dx,dz=(v-b)/L,(a-u)/L
        def line(m,k,y,w,d):
            beam(m,(a+k*dx,b+k*dz,h+y),(u+k*dx,v+k*dz,t+y),w,d)
        line('stone',0,-.28,5.6,.84)
        line('rock',0,-.19,3.8,.12)
        for s in [-1,1]:
            line('rail',s*.718,0,.104,.14)
            line('deep',s*2.68,.51,.18,.82)
        for j in range(round(L/.69)):
            f=(j+.5)/round(L/.69)
            p=a+(u-a)*f;q=b+(v-b)*f;y=h+(t-h)*f
            beam('wood',(p-dx*1.23,q-dz*1.23,y-.12),(p+dx*1.23,q+dz*1.23,y-.12),.22,.09)
        if b==-114:
            for s in [-1,1]:line('stone',s*2.73,6,.51,6.55)
            line('stone',0,6.46,6,.54)
            for j in range(13):box('lit',x,-115-15*j,8.31+.6*j,1.4,2,.13)
    # Offset the bents from occupied house plots and interchange lanes.
    bents={9:None,22:None,35:None,43:None} if x==556 else {6:None,17:None,25:(538,-390),32:(519,-411),42:(483,-413)}
    for j,offset in bents.items():
        a,b,h=path[j]
        p,q=offset or (a,b)
        pole('stone',p,q,-1,h,.82)
        if offset:beam('stone',(p,q,h-1),(a,b,h-1),1.95,.95)
        solids.append([p,q,1.64,1.64,9.8])
    for p in [302,326,350,374,400,426,456]:
        pole('stone',p,-321-R,-5,15,.88)
        solids.append([p,-321-R,1.76,1.76,10])
    box('maroon',263,-321-R,11.28,.35,3,1.05)
    done(0)
zone='East Ridge and Northgate stations'
for x,z,side in [(565,-311,False),(298,-406,True)]:
    def part(m,u,v,y,w,d,h):
        if side:box(m,x+v,z+u,y,d,w,h)
        else:box(m,x+u,z+v,y,w,d,h)
    part('stone',0,0,10.14,12,22,1.11)
    for f in [-1,1]:
        part('lemon',f*5.46,0,10.73,.55,22,.1)
        for j in [-9,-3,3,9]:
            part('deep',f*4,j,12.87,.28,.28,4.5)
            part('stone',f*4,j,4.5,1.1,1.1,10.3)
            solids.append([x+(j if side else f*4),z+(f*4 if side else j),1.1,1.1,9.65])
        part('deep',f*3,0,15.2,6.1,23,.32)
        part('lit',f*3,0,14.98,.33,20,.12)
    part('teal',0,0,7,4,4,14)
    solids.append([x,z,4,4,14])
    part('glass',0,2.12,12.2,2.94,.28,3.2)
for x,z,h,title in [(546,-312,0,'EAST RIDGE'),(285,-422,.07,'NORTHGATE'),(547,120,1.725,'UNION')]:
    box('deep',x,z-2,h+3.3,7.7,.25,1.35)
    for a in [-1,1]:
        pole('deep',x+3.36*a,z-2,h,3.41,.112)
        sign(title,x,z-2+a*.15,h+3.46,a,7.15,1.05)
        sign('AIRPORT LINE',x,z-2+a*.15,h+2.99,a,6,.46)
    slab('lemon',x,z,3,.45,h+.05)
done(0)
(data/'railLink.json').write_text(json.dumps(routes))

