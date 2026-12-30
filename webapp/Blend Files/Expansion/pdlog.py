"""Record only the reviewed station frames and retain previous inspections."""
import csv
import json
from pathlib import Path

folder = Path(__file__).resolve().parent

def records(name):
    with (folder / name).open(encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))

tests = json.loads((folder / 'station_checks.json').read_text())
assert not any(tests[key] for key in ('stationMotion','courtMotion','issues','closed','stops','leaves','failed','drivers'))
q = json.loads((folder / 'stationPlan.json').read_text())[33]
assert q['id'] == 34
rows = records('Inspection.csv')
views = [x for x in records('StationIndex.csv') if x['Address']=='34']
assert [int(x['Frame']) for x in views] == list(range(692,714))
for x in views:
    n = int(x['Frame'])
    dest = rows[n-1]
    assert dest['Address']==x['Address'] and dest['Frame']==x['Frame']
    image = f'pdpost{n}.png'
    assert (folder / image).stat().st_size > 500
    dest.update(x)
    dest.update({'Visual review':'StationReview', 'Image':image})
with (folder/'StationFloors.csv').open('w',newline='',encoding='utf-8-sig') as f:
    w = csv.writer(f)
    w.writerow(['Level','Blender elevation (m)','Frames','Left suite','Right suite','Windows','Flights up','Lift stop'])
    for k,(y,h,_) in enumerate(q['layers']):
        group=[x for x in views if int(x['Level'])==k]
        w.writerow([k,round(y+.18,4),group[0]['Frame']+'–'+group[-1]['Frame'],
                    ', '.join(q['rooms'][k][:3]),', '.join(q['rooms'][k][3:]),
                    sum(t[0]==k for t in q['windows']),2 if k<2 else 0,k])
temp = folder/'Inspection.station.tmp'
with temp.open('w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
temp.replace(folder/'Inspection.csv')
print('Station ray checks',sum(n for key,n in tests['stats'].items() if key.startswith('PS ')))
print('Reviewed',sum(r['Visual review']!='Pending' for r in rows))
print('Next', next(r for r in rows if r['Visual review']=='Pending'))
