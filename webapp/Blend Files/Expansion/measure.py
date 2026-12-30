import numpy as np,json,math
from pathlib import Path
folder=Path(__file__).resolve().parent
A=json.loads((folder/'doorAudit.json').read_text(encoding='utf-8-sig'))
P=json.loads((folder.parents[1]/'src/game/data/interiorPlans.json').read_text())
data=np.load(folder/'facades.npz')
V,H,N=data['w'],data['h'],data['n']
def bounds(i,B):
 a=A[i-1];x=a['cx'];z=-a['cz'];u=a['nx'];v=a['nz'];w,d=(a['width'],a['depth']) if v else (a['depth'],a['width'])
 b=B[(abs((B[:,0]+B[:,3])*.5-x)<a['width']/2+1.2)&(abs((B[:,1]+B[:,4])*.5-z)<a['depth']/2+1.2)].copy()
 b[:,[0,3]]-=x;b[:,[1,4]]-=z;b[:,[2,5]]-=a['y']
 r=b[:,[0,3]]*v+b[:,[1,4]]*u
 f=b[:,[0,3]]*u-b[:,[1,4]]*v
 b[:,[0,3]]=np.sort(r,axis=1);b[:,[1,4]]=np.sort(f,axis=1)
 return b,w,d

def find(i):
 a=A[i-1];b,w,d=bounds(i,V)
 def wide(v,k):
    s=1-k
    return v[(v[:,3+s]-v[:,s]>.7*[d,w][k])&(abs(v[:,k])> .31*[w,d][k])&(v[:,2]<1.5)]
 candidates=[wide(b,k) for k in range(2)]
 res=[]
 for k,cs in enumerate(candidates):
    for g in [-1,1]:
        t=cs[g*cs[:,k]>0]
        if len(t):res.append(t[np.argmax(t[:,5]-t[:,2])])
 r=np.array(res)
 return b,w,d,r

grand=json.loads((folder.parents[1]/'src/game/data/grand.json').read_text())['lots']
dt=json.loads((folder.parents[1]/'src/game/data/downtown.json').read_text())['sites']
result=[]
for i,a in enumerate(A,1):
 if i in (196,197,198,233):continue
 b,w,d,r=find(i);p=P['plans'][i-1]
 rc=(a['x']-a['cx'])*a['nz']-(a['z']-a['cz'])*a['nx']
 h=float(np.median(r[:,5])) if len(r) else a['height']
 offset=max(0,float(np.median(r[:,2]))) if len(r) else 0
 X=w;D=d
 if len(r):
    X=min(w,abs(r[0,0])*2,abs(r[1,0])*2);D=min(d,abs(r[2,1])*2,abs(r[3,1])*2)
 if i in (39,41,96,156):offset=0
 if i==156:offset=.33
 if i==96:X=D=3.5;h=12
 if i==33:X,D=13.9,11.9
 if i in (402,403):X,D=17.9,13.9
 if i in range(292,308):
    kind=dt[i-292][-2]
    if kind!='shops':
        X,D=dict(sail=(26.4,24.4),oval=(23,19),hotel=(36,21),garden=(20,31),steps=(13,23)).get(kind,(w*.71-1.6,d*.72-1.6))
 if i in [323,325,333,334,326,327] and a['height']>15:X,D=14,16
 x,z=a['cx'],a['cz']
 high={(191,-110):(11.05,29),(229,-58):(4.65,22),(210,-58):(7.85,6),(229,-110):(4.65,8),(275,-110):(4.65,5),(294,-58):(7.85,4)}
 if (x,z) in high:X,D=14,16
 # Floor datums from actual walls, podiums and tower bay pitches.
 h-=offset
 n=max(1,round(h/3.48))
 if h<5.58:n=1
 if i==33:steps=[4.2,4.31]+[3.5]*28
 elif i==96:steps=[3]*4
 elif i==156:steps=[3.37]*4
 elif 268<=i<=291:steps=[4.82]+[3.35]*(grand[i-268][4]-1)
 elif 292<=i<=307:
    k=dt[i-292][-1]
    steps=([5.22]+[3.62]*(k-1)) if kind=='shops' else [5.22,3.62,3.62]+[3.62]*(k+(3 if kind=='oval' else 0))
 elif (x,z) in high:
    bh,count=high[x,z];steps=[4.65]+[3.2]*round((bh-4.65)/3.2);steps[-1]+=1.65;steps+=[3.3]*count
 elif 308<=i<=373 and a['width']==17:steps=[4.65]+[3.2]*round((h-4.65)/3.2)
 elif 382<=i<=401:steps=[4.62]+[3.2]*round((a['height']-5.4)/3.2)
 elif i>=402:steps=[5.06]+[3.6]*({402:36,403:25}.get(i,round((a['height']-5.24)/3.6)))
 else:steps=[h/n]*n
 if i in [39,41]:steps=[3.6]
 if i in [154,155,157,158,159]:steps=[h/round(h/4)]*round(h/4)
 if i in [374,375,376,377,378,379,380,381]:steps=[3.61]
 if i in range(1,17):steps=[h]
 if i==156:X,D=33,27
 if i==41:D=6.1
 # Align the vestibule to the registered entrance. The corridor stays centered for offset entries.
 X-=.48;D-=.5
 W=min(X,28);L=min(D,25)
 if rc and L/2+1.65>d/2:L=d-3.3
 base=-1 if len(steps)==1 else 0
 if base:steps=[3.16]+steps
 y=offset+.055+base*3.16
 layers=[]
 for k,span in enumerate(steps):
    level=k+base
    if level<0:kit=['Service1','Office2']
    else:kit=p['layers'][min(level-p['base'],len(p['layers'])-1)]
    if i in (39,41,156):kit=['Service1','Office2']
    layers.append([round(y,4),round(span,4),kit])
    y+=span
 # Find window rectangles on the original facing plane, preferring the nearest glazed bay.
 windows=[]
 for k,(y,rise,_) in enumerate(layers):
    if k+base<0:continue
    for side in [-1,1]:
        for back in [False,True]:
            if not back and rc*side>0 and k+base==0:continue
            axis=int(not back);other=1-axis
            sign=1 if not back else side
            depth=(D if not back else X)/2+.24
            aim=side*W*.286 if not back else -L*.055
            if back:aim=-L*.092
            mid=y+min(1.58,rise*.48)
            ok=(abs(b[:,axis]-b[:,axis+3])<.06)&(b[:,axis]*sign>depth-.48)&(b[:,axis]*sign<depth+1.1)&(b[:,2]<mid+.25)&(b[:,5]>mid+.08)
            poss=[]
            for t in b[ok]:
                span=t[other+3]-t[other];ht=t[5]-t[2]
                u=(t[other]+t[other+3])*.5
                if span<.65 or span>5.1 or ht>4.4:continue
                if not back and (u*side<W*.134 or u*side>W*.411):continue
                if back and (u< -L*.11 or u>L*.086):continue
                poss.append((abs(u-aim)-.16*span,u,span,t[2],t[5]))
            if poss:
                _,u,size,bot,top=min(poss)
                bot=max(bot+.08,y+.83);top=min(top-.08,y+min(rise-.35,2.65))
                if top-bot<.75:bot=y+.88;top=y+min(2.36,rise-.37)
            else:
                u=aim;size=2.2;bot=y+.92;top=y+min(2.39,rise-.4)
            size=min(size-.2,W*.142 if not back else L*.124,2.66)
            if not back:size=min(size,2*(abs(u)-W*.084-.11))
            if back:
                if abs(u/L+.026)<.043+size/(2*L):u=aim
                size=min(size,L*.064)
                bot=max(bot,y+rise*.39)
                top=max(top,bot+.61)
            if i==153 and axis:bot=max(bot,y+rise*.41);top=max(top,bot+.62)
            # Keep openings away from the sliding leaf, foliage and facing shop walls.
            if i==39 and axis and u>0:u=2.18;size=.68
            if i==117:
                if back:u=aim
                elif side>0 and k==1:u=5.84;size=1.53
            if back and (i,side) in {(180,-1),(181,1),(235,-1),(236,1),(236,-1),(237,1),(237,-1),(238,1)}:continue
            if size<.43:continue
            windows.append([k,axis,sign,round(float(u),3),round(float(size),3),round(float(bot),3),round(float(top),3),int(bool(poss))])
 if i==96:
    windows=[];layers=[[.66,3.92,[]],[4.58,4.28,[]],[8.86,4.28,[]],[13.14,2.1,[]]]
 if i==156:windows=[]
 result.append(dict(id=i,w=round(float(W),4),d=round(float(L),4),base=base,layers=layers,front=round(float(d/2),4),width=w,offset=round(rc,4),windows=windows))
(folder/'measured.json').write_text(json.dumps(result,separators=(',',':')))
for m in result:
 if not 2.65<=min(q[1] for q in m['layers']) or m['w']<7 or m['d']<7:print(m['id'],m['w'],m['d'],m['layers'][0])
print(len(result),sum(len(t['windows']) for t in result),sum(len(t['layers']) for t in result))
