import json,csv
from pathlib import Path
folder=Path(__file__).resolve().parent
def load(name):return json.loads((folder/name).read_text(encoding='utf-8-sig'))
plan=load('walkplan.json')
check=load('walk_checks.json')
with (folder/'RoomIndex.csv').open(encoding='utf-8-sig') as f:rows=list(csv.DictReader(f))
with (folder/'WalkRegister.csv').open('w',encoding='utf-8-sig',newline='') as f:
 out=csv.writer(f)
 out.writerow(['ID','Label','First frame','Last frame','Floors','Room views','Window count','Added side windows','Ray hits','Review frames rendered'])
 for q in plan:
    i=q['id'];group=[r for r in rows if int(r['Address'])==i]
    out.writerow([i,group[0]['Label'],group[0]['Frame'],group[-1]['Frame'],len(q['layers']),sum(1 for r in group if r['View'].endswith((' front',' back',' washroom'))),len(q['windows']),sum(w[-1]==2 for w in q['windows']),sum(hit[0]==i for hit in check['issues']),' '.join(r['Frame'] for r in group if (folder/('room'+r['Frame']+'.png')).exists())])
print(len(rows),sum(check['stats'].values()),len(check['issues']))
