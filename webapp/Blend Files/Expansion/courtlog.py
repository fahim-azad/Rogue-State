earlier=set(range(1,106))|{817,851,2238,3281,5826,*range(8181,8187)}
updated={*range(23,31),38,53,68,83,98,*range(106,361)}
ridge={190,200,219,243,246,250,258,318,*range(361,481)}
court=set(range(481,692))
import csv
from pathlib import Path
p=Path(__file__).resolve().parent
with (p/'CourtIndex.csv').open(encoding='utf-8-sig') as f:rows=list(csv.DictReader(f))
with (p/'Inspection.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.DictWriter(f,fieldnames=[*rows[0],'Visual review','Image'])
 w.writeheader()
 for row in rows:
    i=int(row['Frame'])
    name=''
    if i in earlier:name=f'room{i}.png'
    if i in updated:name=f'doorroom{i}.png'
    if i in ridge:name=f'newroom{i}.png'
    if i in court:name=f'verified{i}.png'
    if name: assert (p/name).exists()
    row.update({'Visual review':('CourtReview' if i in court else 'RidgeReview' if i in ridge else 'DoorReview' if i in updated else 'RoomReview') if name else 'Pending','Image':name})
    w.writerow(row)
print(len(earlier|updated|ridge|court),len(rows))
import json
q=json.loads((p/'courtPlan.json').read_text())[32]
tests=json.loads((p/'court_checks.json').read_text())
assert not any(tests[k] for k in ['courtMotion','issues','closed','stops','leaves','failed','drivers'])
print('Ray total',sum(tests['stats'].values()))
with (p/'MeridianFloors.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f)
 w.writerow(['Level','Elevation m','Rise m','Width m','Depth m','First view','Last view','Rooms reviewed','Glazed bays','Stair flights up','Risers per flight','Lift stop'])
 for k,(y,h,keys) in enumerate(q['layers']):
    views=[r for r in rows if int(r['Address'])==33 and int(r['Level'])==k]
    assert all(r['Visual review']=='CourtReview' for r in views)
    w.writerow([k,round(y+.18,4),h,*[2*x for x in q['sizes'][k]],views[0]['Frame'],views[-1]['Frame'],6,sum(win[0]==k for win in q['windows']),2 if k<29 else 0,q['flights'][k][1] if k<29 else '',k])
