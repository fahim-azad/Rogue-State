import bpy
from collections import Counter
c=Counter()
for o in bpy.context.scene.objects:
 if o.type=='MESH' and -340<o.location.x<84 and 168<o.location.y<252:
  c[(o.users_collection[0].name,o.name.split('.')[0])]+=1
print(c.most_common(28))
