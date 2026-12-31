import numpy as np,wave,subprocess,json,re
from lines import L
SR=48000
FX={'J':'atempo=1.10','S':'rubberband=pitch=0.90:tempo=1.12','B':'rubberband=pitch=1.14:tempo=1.10','T':'atempo=1.10','D':'atempo=1.05',
    'H':'rubberband=pitch=0.86:tempo=1.12','F':'rubberband=pitch=0.95:tempo=1.12'}
K={1:1.05,2:1.15,3:1.13}
def FXP(w,p):
  f=FX[w]
  return re.sub(r'(atempo=|tempo=)([\d.]+)',lambda m:m[1]+'%.3f'%(float(m[2])*K[p]),f)
def rd(p,fx):
  r=subprocess.run(['ffmpeg','-v','error','-i',p,'-af',fx,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
  return np.frombuffer(r,'<f4').copy()
def squeeze(a,mx=.17):
  n=int(.01*SR); m=len(a)//n; r=np.sqrt((a[:m*n].reshape(m,n)**2).mean(1)); th=max(.006,r.max()*.035); on=r>th
  # dilate
  k=np.convolve(on,np.ones(7),'same')>0; idx=np.where(k)[0]; s,e=idx[0],idx[-1]+1
  keep=np.zeros(m,bool); run=0
  for i in range(s,e):
    run=0 if k[i] else run+1
    keep[i]= run<=mx*100
  segs=[];i=s
  while i<e:
    if keep[i]:
      j=i
      while j<e and keep[j]: j+=1
      segs.append(a[i*n:j*n].copy()); i=j
    else: i+=1
  f=int(.004*SR);out=segs[0]
  for g in segs[1:]:
    w=np.linspace(0,1,f); out=np.concatenate([out[:-f],out[-f:]*(1-w)+g[:f]*w,g[f:]])
  return out
GAP={'1c':.12,'1d':.18,'1m':.3,'1n':.35,'1o':.55,'1b':.28,'1j':.15,'1l':.1,'2b':.15,'2c':.4,'2d':.15,'2e':.25,'2o':.15,'2q':.3,'2r':.35,'2t':.45,'3h':.35,'3i':.25,'3m':.4,'3p':.35,'3l':.2,'3e':.3}
def go():
  for part in (1,2,3):
    t=.12; tl=[]; clips=[]
    lines=[l for l in L if l[0]==part]
    if part==2:
      clips0=[(2,'a','S','1n',"Don't turn around.")]; lines=clips0+lines
    for p,i,w,f,x in lines:
      a=rd('v/1n.wav' if (part,i)==(2,'a') else f'v/{p}{i}.wav',FXP(w,part)); 
      if (part,i)==(2,'a'):
        b=squeeze(a); a=b[-int(len(b)*.40):]
        # cut at quietest point near start
        n=480; r=np.array([np.abs(a[q*n:(q+1)*n]).mean() for q in range(30)]); a=a[int(r.argmin())*n:]
      a=squeeze(a); a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.16
      a=np.tanh(a*1.1)
      t+=GAP.get(f'{part}{i}',.07 if tl else 0)
      n=480;m=len(a)//n; r=np.sqrt((a[:m*n].reshape(m,n)**2).mean(1)); on=r>r.max()*.06; cv=np.cumsum(on)/on.sum()
      ws=x.split(); wt=np.array([len(re.sub(r'\W','',q))**.8+1.0+(0.5 if re.search(r'[.,!?]$',q) else 0) for q in ws]); c=np.concatenate([[0],np.cumsum(wt)/wt.sum()])
      T=[float(t+np.searchsorted(cv,min(q,.9999))*.01) for q in c]
      tl.append(dict(id=i,who=w,t0=t,t1=t+len(a)/SR,words=[dict(w=ws[q],t0=T[q],t1=T[q+1]) for q in range(len(ws))]))
      clips.append((t,a,w)); t+=len(a)/SR
    dur=t+(1.1 if part<3 else 1.6); dur=round(dur*30)/30
    env=np.zeros(int(dur*30)+2)
    for s,a,w in clips:
      for q in range(len(env)):
        u=int((q/30-s)*SR); 
        if 0<=u<len(a): env[q]=min(1,float(np.sqrt((a[u:u+1600]**2).mean()))/.22)
    np.savez(f'v/part{part}.npz',**{f'{k}_{w}':a for k,(s,a,w) in enumerate(clips)})
    json.dump(dict(dur=dur,lines=tl,env=[round(float(e),2) for e in env]),open(f'tl{part}.json','w'))
    print(part,dur); 
    for l in tl: print('  ',l['id'],l['who'],round(l['t0'],2),round(l['t1'],2),' '.join('%s@%.1f'%(w['w'],w['t0']) for w in l['words']))
if __name__=='__main__': go()
