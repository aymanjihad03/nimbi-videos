import json
for p in (1,2,3):
  n=round(json.load(open(f'tl{p}.json'))['dur']*30); c=[0,n//3,2*n//3,n]
  for i in range(3): print(p,c[i],c[i+1],f'r/{p}{i}.mp4')
