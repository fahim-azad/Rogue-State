earlier=set(range(1,106))|{817,851,2238,3281,5826,*range(8181,8187)}
updated={*range(23,31),38,53,68,83,98,*range(106,361)}
ridge={190,200,219,243,246,250,258,318,*range(361,481)}
import csv
from pathlib import Path
p=Path(__file__).resolve().parent
with (p/'DoorIndex.csv').open(encoding='utf-8-sig') as f:rows=list(csv.DictReader(f))
with (p/'Inspection.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.DictWriter(f,fieldnames=[*rows[0],'Visual review','Image'])
 w.writeheader()
 for row in rows:
    i=int(row['Frame'])
    name=''
    if i in earlier:name=f'room{i}.png'
    if i in updated:name=f'doorroom{i}.png'
    if i in ridge:name=f'newroom{i}.png'
    if name: assert (p/name).exists()
    row.update({'Visual review':('RidgeReview' if i in ridge else 'DoorReview' if i in updated else 'RoomReview') if name else 'Pending','Image':name})
    w.writerow(row)
print(len(earlier|updated|ridge),len(rows))
