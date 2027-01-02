import json,re,subprocess,difflib,numpy as np,glob
SR=48000; TR='/root/.claude/projects/-home-claude-nimbi-videos/21f52bf0-aae5-58f0-b097-133460b6f015/tool-results/mcp-Speko-audio_synthesize-%s.txt'
SRC={'N1':'fcvyylzztode','N2':'edxvxlgyjqtf','N3':'mjgcfgnbflam','N4':'vmquwidkbdsu','N5':'xfjrsmicrryj','D':'oycjecwmtkil','K':'jzrdptocjgfb','V':'vdwtypunjnoa','F':'jtpchjdvntuc','M':'tvozilqqfndo','B':'oaupctmrvhpb','A':'pszwxoffgqsr'}
FX={'N':'atempo=1.10','D':'rubberband=pitch=0.94:tempo=1.10','K':'atempo=1.10','B':'rubberband=pitch=0.97:tempo=1.10','V':'rubberband=pitch=1.06:tempo=1.05','F':'rubberband=pitch=1.13:tempo=1.05','M':'atempo=1.02','A':'rubberband=pitch=0.80:tempo=1.06'}
KID={(1,15):1.24,(2,7):1.16}
GAPB={(1,7):.3,(1,8):.35,(1,9):.3,(1,11):.15,(2,1):.15,(2,13):.35,(2,15):.35,(2,17):.4,(3,1):.25,(3,2):.3,(3,5):.25,(3,17):.35,(4,4):.35,(4,10):.3,(4,16):.3,(4,18):.3,(5,9):.25,(5,15):.25,(5,17):.3,(5,18):.3,(5,21):.35,(5,24):.35}
nm=lambda s:re.sub(r'[^a-z0-9]','',s.lower().replace('17','seventeen').replace('400','fourhundred').replace('1001','x'))
S={};p=0
for l in open('script.txt'):
  if l[0]=='#':p=int(l[1]);S[p]=[];continue
  a,b=l.strip().split(' ',1);S[p].append((a,b))
cache={}
def load(k):
  if k in cache:return cache[k]
  d=json.load(open(TR%SRC[k])); wav=re.search(r'saved to (\S+\.wav)',d[0]['text'])[1]; W=json.loads(d[1]['text'])['words']
  r=subprocess.run(['ffmpeg','-v','error','-i',wav,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
  cache[k]=(np.frombuffer(r,'<f4').copy(),W);return cache[k]
seg={}
def split(k,items):
  a,W=load(k); sw=[];own=[]
  for id,t in items:
    for j,w in enumerate(t.split()): sw.append(w);own.append((id,j))
  A=[nm(w) for w in sw];B=[nm(w['text']) for w in W]
  m=[None]*len(A);bad=0
  for o,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
    if o=='equal':
      for q in range(i2-i1):m[i1+q]=(W[j1+q]['start'],W[j1+q]['end'])
    else:
      print(k,o,sw[i1:i2],[w['text'] for w in W[j1:j2]])
      if i2>i1 and j2>j1:
        s,e=W[j1]['start'],W[j2-1]['end'];n=i2-i1
        for q in range(n):m[i1+q]=(s+(e-s)*q/n,s+(e-s)*(q+1)/n)
  assert all(m),[sw[i] for i in range(len(m)) if not m[i]]
  n=480;r=np.sqrt((a[:len(a)//n*n].reshape(-1,n)**2).mean(1)); r=np.convolve(r,np.ones(5)/5,'same')
  ids=[i for i,_ in items];cut=[0]
  for x in range(1,len(ids)):
    f=[q for q in range(len(own)) if own[q][0]==ids[x]][0]; lo=int(m[f-1][1]*100)-8;hi=int(m[f][0]*100)+8
    cut.append((lo+int(np.argmin(r[lo:hi])))*n)
  cut.append(len(a))
  for x,id in enumerate(ids): seg[id]=(a[cut[x]:cut[x+1]],[(m[q][0]-cut[x]/SR,m[q][1]-cut[x]/SR) for q in range(len(own)) if own[q][0]==id])
for p in S: split(f'N{p}',[((p,i),t) for i,(s,t) in enumerate(S[p]) if s=='N'])
for c in 'DKVFMBA': split(c,[((p,i),t) for p in S for i,(s,t) in enumerate(S[p]) if s==c])
def proc(a,ws,fx,mx):
  b=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','highpass=70,'+fx,'-f','f32le','-'],input=a.astype('<f4').tobytes(),capture_output=True,check=True).stdout
  b=np.frombuffer(b,'<f4').copy();k=len(b)/len(a);ws=[(s*k,e*k) for s,e in ws]
  n=480;M=len(b)//n;r=np.sqrt((b[:M*n].reshape(M,n)**2).mean(1));on=np.convolve(r>max(.004,r.max()*.03),np.ones(7),'same')>0
  ix=np.where(on)[0];s,e=max(0,ix[0]-2),min(M,ix[-1]+4);keep=np.zeros(M,bool);run=0
  for i in range(s,e):
    run=0 if on[i] else run+1; keep[i]=run<=mx*100
  out=None;i=s;f=192
  while i<e:
    if keep[i]:
      j=i
      while j<e and keep[j]:j+=1
      g=b[i*n:j*n].copy()
      if out is None: out=g
      else:
        w=np.linspace(0,1,f);out=np.concatenate([out[:-f],out[-f:]*(1-w)+g[:f]*w,g[f:]])
      i=j
    else:i+=1
  c=np.concatenate([[0],np.cumsum(keep)])*.01; mp=lambda t:float(c[min(M,max(0,int(round(t*100))))])
  return out,[(mp(x),mp(y)) for x,y in ws]
for p in S:
  t=.10;tl=[];clips={}
  for i,(s,x) in enumerate(S[p]):
    a,ws=seg[(p,i)];fx=FX[s]
    if (p,i) in KID: fx='rubberband=pitch=%s:tempo=1.10'%KID[(p,i)]
    a,ws=proc(a,ws,fx,.26 if s in 'NDB' else .34); a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.16
    a=np.tanh(a*1.15)
    if i:t+=GAPB.get((p,i),.13)
    W=x.split();tl.append(dict(id=i,who=s,t0=round(t,3),t1=round(t+len(a)/SR,3),words=[dict(w=W[q],t0=round(t+ws[q][0],3),t1=round(t+ws[q][1],3)) for q in range(len(W))]))
    clips[f'{i}_{s}']=a;t+=len(a)/SR
  D=round((t+(1.3 if p<5 else 1.8))*30)/30;env=np.zeros(int(D*30)+2)
  for l in tl:
    a=clips[f"{l['id']}_{l['who']}"]
    for q in range(len(env)):
      u=int((q/30-l['t0'])*SR)
      if 0<=u<len(a):env[q]=min(1,float(np.sqrt((a[u:u+1600]**2).mean()))/.2)
  np.savez(f'v/part{p}.npz',**clips);json.dump(dict(dur=D,lines=tl,env=[round(float(e),2) for e in env]),open(f'tl{p}.json','w'))
  print('PART',p,D);print(' '.join(f"{l['id']}{l['who']}@{l['t0']:.1f}" for l in tl))
