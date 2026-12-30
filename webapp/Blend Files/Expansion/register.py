import csv,json
from pathlib import Path
folder=Path(__file__).resolve().parent
def read(name):return json.loads((folder/name).read_text(encoding='utf-8-sig'))
A=read('doorAudit.json')
M={q['id']:q for q in read('measured.json')}
D=read('alignment_checks.json')
with (folder/'FittedRegister.csv').open('w',encoding='utf-8-sig',newline='') as out:
 w=csv.writer(out)
 w.writerow(['ID','Address label','Blender X','Blender Y','Type','Lowest stop','Highest stop','Fitted windows','Floor elevations (world m)','Layouts from bottom up','Clearance hits'])
 for i,a in enumerate(A,1):
    q=M.get(i)
    kind={39:'Garage annex',41:'Transit office',96:'Beacon and service platform',156:'Parking decks',196:'Fountain',197:'Fountain',198:'Traffic island',233:'Water tank'}.get(i,'Modular')
    row=[f'{i:03}',a['label'],a['cx'],-a['cz'],kind]
    if q:
        row.extend([q['base'],q['base']+len(q['layers'])-1,len(q['windows']),' / '.join(f'{a["y"]+y:.3f}' for y,h,keys in q['layers']),' / '.join(' + '.join(keys) for y,h,keys in q['layers']),sum(t[0]==i for t in D['issues'])])
    w.writerow(row)
print('Checks',sum(D['stats'].values()),'hits',len(D['issues']))
