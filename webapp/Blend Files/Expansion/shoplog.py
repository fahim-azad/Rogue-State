"""Record only the reviewed shop frames and retain previous inspections."""
import csv
import json
from pathlib import Path

folder = Path(__file__).resolve().parent

def records(name):
    with (folder / name).open(encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))

tests = json.loads((folder / 'shop_checks.json').read_text())
assert not any(tests[key] for key in ('stationMotion','courtMotion','issues','closed','stops','leaves','failed','drivers'))
q = json.loads((folder / 'stationPlan.json').read_text())[34]
assert q['id'] == 35
rows = records('Inspection.csv')
views = [x for x in records('ShopIndex.csv') if x['Address']=='35']
assert [int(x['Frame']) for x in views] == list(range(714,729))
for x in views:
    n = int(x['Frame'])
    dest = rows[n-1]
    assert dest['Address']==x['Address'] and dest['Frame']==x['Frame']
    image = f'shoppost{n}.png'
    assert (folder / image).stat().st_size > 500
    dest.update(x)
    dest.update({'Visual review':'ShopReview', 'Image':image})
temp = folder/'Inspection.shop.tmp'
with temp.open('w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
temp.replace(folder/'Inspection.csv')
print('Reviewed',sum(r['Visual review']!='Pending' for r in rows))
print('Next', next(r for r in rows if r['Visual review']=='Pending'))
