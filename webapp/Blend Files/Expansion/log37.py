"""Record only the reviewed hospital frames and retain previous inspections."""
import csv
import json
from pathlib import Path

folder = Path(__file__).resolve().parent

def records(name):
    with (folder / name).open(encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))

tests = json.loads((folder / 'checks037.json').read_text())
assert not any(tests[key] for key in ('stationMotion','courtMotion','issues','closed','stops','leaves','failed','drivers'))
q = json.loads((folder / 'hospitalPlan.json').read_text())[36]
assert q['id'] == 37
rows = records('Inspection.csv')
views = [x for x in records('Index037.csv') if x['Address']=='37']
assert [int(x['Frame']) for x in views] == list(range(744,794))
for x in views:
    n = int(x['Frame'])
    dest = rows[n-1]
    assert dest['Address']==x['Address'] and dest['Frame']==x['Frame']
    image = f'post37{n}.png'
    assert (folder / image).stat().st_size > 500
    dest.update(x)
    dest.update({'Visual review':'Review037', 'Image':image})
temp = folder/'Inspection.shop.tmp'
with temp.open('w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
temp.replace(folder/'Inspection.csv')
print('Reviewed',sum(r['Visual review']!='Pending' for r in rows))
print('Next', next(r for r in rows if r['Visual review']=='Pending'))
from collections import Counter
pending=Counter(int(x['Address']) for x in rows if x['Visual review']=='Pending')
labels={int(x['Address']):x['Label'] for x in rows}
plans=json.loads((folder/'hospitalPlan.json').read_text())
with (folder/'Remaining037.csv').open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(['Building','Name','Levels','Pending views','First pending frame'])
 for i in sorted(pending):
    w.writerow([i,labels[i],len(next(q for q in plans if q['id']==i)['layers']),pending[i],next(x['Frame'] for x in rows if int(x['Address'])==i and x['Visual review']=='Pending')])
print(len(pending),sum(pending.values()),Counter(labels[i] for i in pending).most_common(6))
