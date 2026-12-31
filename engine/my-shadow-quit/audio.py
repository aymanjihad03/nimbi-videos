import numpy as np,json,wave,subprocess,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000; R=np.random.default_rng(4)
def T(d): return np.arange(int(d*SR))/SR
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
nz=lambda d:R.standard_normal(int(d*SR))
def env(n,a,r): 
  t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
# ---- sfx
def whoosh(d=.4,up=1): 
  n=nz(d);t=np.linspace(0,1,len(n)); return (bp(n,500,2500)*(1-t)+bp(n,1500,6000)*t if up else bp(n,1500,6000)*(1-t)+bp(n,300,1500)*t)*np.sin(np.pi*t)**2*.5
def pop(f=500): t=T(.12); return np.sin(2*np.pi*(f*t+900*t*t*3))*np.exp(-t/.03)*.6
def boom(d=1.4,f=48): t=T(d); return np.tanh(2*(np.sin(2*np.pi*(f*t+60*.05*(1-np.exp(-t/.05))))*np.exp(-t/.4)))*.8+lp(nz(d),300)*np.exp(-t/.12)*.8
def hit(): t=T(.5); return np.tanh(3*np.sin(2*np.pi*(70*t+6*(1-np.exp(-t/.03))))*np.exp(-t/.12))*.7+hp(nz(.5),2000)*np.exp(-t/.02)*.25
def ding(f=1320,d=.9): t=T(d); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t/(.35/k)) for k,a in((1,.4),(2,.2),(3.01,.1)))
def glass(): 
  o=np.zeros(int(.8*SR)); o[:int(.12*SR)]+=hp(nz(.12),2500)*np.exp(-T(.12)/.03)*.9
  for i in range(14): s=ding(R.uniform(2500,7000),.25)*.35; k=int(R.uniform(0,.4)*SR); o[k:k+len(s)]+=s[:len(o)-k]
  t=T(.3); o[:len(t)]+=np.sign(np.sin(2*np.pi*60*t))*np.exp(-t/.05)*.25
  return o
def click(): t=T(.05); return hp(nz(.05),1500)*np.exp(-t/.006)*.6+np.sin(2*np.pi*1800*t)*np.exp(-t/.01)*.3
def clunk(): t=T(.4); return (np.sin(2*np.pi*110*t)*np.exp(-t/.06)+bp(nz(.4),300,2500)*np.exp(-t/.03))*.7
def riser(d=1.5): t=T(d); k=t/d; return (hp(nz(d),800)*.25+np.sin(2*np.pi*np.cumsum(200+900*k**2)/SR)*.18)*k**2
def breath(d=1.6): t=T(d); return bp(nz(d),250,1100)*(np.sin(np.pi*np.clip(t/(d*.45),0,1))**2*.7+np.sin(np.pi*np.clip((t-d*.5)/(d*.5),0,1))**2)*.55
def growl(d=1.4): t=T(d); f=55+8*np.sin(2*np.pi*3*t); return lp(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)*(1+.7*np.sin(2*np.pi*27*t))),900)*np.sin(np.pi*t/d)*.5
def step(): t=T(.09); return lp(nz(.09),900)*np.exp(-t/.02)*.6
def heart(): o=np.zeros(int(.5*SR)); t=T(.2); b=np.sin(2*np.pi*(52*t+2*(1-np.exp(-t/.02))))*np.exp(-t/.06); o[:len(b)]+=b; o[int(.2*SR):int(.2*SR)+len(b)]+=b*.7; return o
def cheer(d=2): t=T(d); n=bp(nz(d),500,3500)*(1+.4*np.sin(2*np.pi*9*t)); return n*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.6)*.35
def boing(): t=T(.4); return np.sin(2*np.pi*(260*t+14*np.sin(2*np.pi*11*t)*np.exp(-t/.15)))*np.exp(-t/.13)*.4
def sparkle(): 
  o=np.zeros(int(1.4*SR))
  for i,f in enumerate([1047,1319,1568,2093,2637,3136]): s=ding(f,.7)*.5; k=int(i*.07*SR); o[k:k+len(s)]+=s
  return o
def crunch(): t=T(.14); return bp(nz(.14),900,5000)*(R.random(len(t))>.6)*np.exp(-t/.05)*.9
def trom(): 
  o=[];
  for f,d in((311,.28),(294,.28),(277,.6)): t=T(d); o.append(lp(np.sign(np.sin(2*np.pi*f*t+.5*np.sin(2*np.pi*6*t))),1200)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)*.25)
  return np.concatenate(o)
# ---- music
mf=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5): t=T(d);f=mf(m); return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t/.08)+.15*np.sin(6*np.pi*f*t)*np.exp(-t/.04))*np.exp(-t/.18)*np.minimum(1,t/.003)
def bass(m,d): t=T(d);f=mf(m); return np.tanh(1.6*np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.03)*.7
def pad(ns,d): 
  t=T(d);o=0
  for m in ns:
    for dt in(-.06,.05): o=o+lp(2*((mf(m+dt)*t+R.random())%1)-1,900)
  return o/len(ns)*np.minimum(1,t/.25)*np.minimum(1,(d-t)/.25)*.25
kick=lambda:(lambda t:np.sin(2*np.pi*(50*t+5*(1-np.exp(-t/.025))))*np.exp(-t/.11))(T(.3))
snare=lambda:(lambda t:(hp(nz(.2),1200)*.5+np.sin(2*np.pi*190*t)*.4)*np.exp(-t/.05))(T(.2))
hat=lambda:(lambda t:hp(nz(.05),7000)*np.exp(-t/.012)*.4)(T(.05))
def add(o,s,t,g=1.):
  k=int(t*SR)
  if k<0: s=s[-k:];k=0
  n=min(len(s),len(o)-k)
  if n>0:o[k:k+n]+=s[:n]*g
def music(dur,sect):
  o=np.zeros(int(dur*SR)+SR)
  for (a,b,mood) in sect:
    bpm={'fun':124,'tense':140,'dark':84,'sad':76,'joy':128,'chase':156}[mood]; bt=60/bpm; bar=4*bt; ch={'fun':[(57,60,64),(53,57,60),(48,52,55),(55,59,62)],'joy':[(60,64,67),(55,59,62),(57,60,64),(53,57,60)],'tense':[(57,60,64),(56,59,62)],'chase':[(57,60,64),(58,61,65)],'dark':[(45,52,57),(44,51,56)],'sad':[(57,60,64),(53,57,60),(48,52,55),(52,55,59)]}[mood]
    s=np.zeros(int((b-a)*SR)); i=0
    while i*bar<b-a:
      c=ch[i%len(ch)]; t0=i*bar
      if mood in('fun','joy'):
        for q in range(8):
          add(s,pluck([c[0],c[1],c[2],c[1]+12,c[2],c[1],c[2],c[0]+12][q]+12),t0+q*bt/2,.20)
          add(s,hat(),t0+q*bt/2+bt/4*0,.35 if q%2 else .15)
        for q in(0,1.5,2,3): add(s,bass(c[0]-24,bt*.45),t0+q*bt,.38)
        for q in(0,2,2.5): add(s,kick(),t0+q*bt,.6)
        for q in(1,3): add(s,snare(),t0+q*bt,.4)
        if mood=='joy': add(s,pad(c,bar),t0,.5)
      elif mood in('tense','chase'):
        for q in range(16 if mood=='chase' else 8): add(s,bass(c[0]-24+(12 if q%4==3 else 0),bt*.2),t0+q*bt*(.25 if mood=='chase' else .5),.42)
        add(s,pad([c[0],c[1],c[2]],bar),t0,.55)
        for q in range(4): add(s,kick(),t0+q*bt,.6); add(s,hat(),t0+(q+.5)*bt,.5)
        if mood=='chase':
          for q in(1,3): add(s,snare(),t0+q*bt,.45)
      elif mood=='dark':
        add(s,pad([c[0]-12,c[1]-12,c[2]],bar),t0,.9); add(s,heart(),t0,.7); add(s,heart(),t0+2*bt,.7); add(s,pluck(c[2]+25,1.2),t0+3*bt,.05)
      else:
        add(s,pad(c,bar),t0,.6)
        for q in range(4): add(s,pluck(c[[0,1,2,1][q]]+12,.9),t0+q*bt,.22)
      i+=1
    n=len(s);f=int(.12*SR);s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f); add(o,s,a)
  return o
def rev(x,d=.7,g=.25): 
  t=T(d); ir=nz(d)*np.exp(-t/(d/5)); ir/=np.sqrt((ir**2).sum()); return x+fftconvolve(x,lp(ir,4500))[:len(x)]*g
def go(p):
  tl=json.load(open(f'tl{p}.json')); D=tl['dur']; z=np.load(f'v/part{p}.npz'); vo=np.zeros(int(D*SR)+SR); fx=np.zeros_like(vo)
  LN={l['id']:l for l in tl['lines']}; at=lambda i,w=0,o=0:LN[i]['words'][w]['t0']+o
  for k,l in enumerate(tl['lines']):
    a=z[f"{k}_{l['who']}"]; w=l['who']
    if w=='S': a=rev(np.pad(a,(0,SR//3)),.5,.18)
    if w=='H': b=np.pad(a,(0,SR//2)); a=rev(b,1.0,.45)*.95
    if w=='F': a=a*.8+np.roll(a,int(.011*SR))*.35
    add(vo,a,l['t0'])
  A=lambda s,t,g=1.:add(fx,s,t,g)
  if p==1:
    A(riser(1.0),.35,.8);A(whoosh(.6),1.0);A(boom(),1.55,.5);A(pop(),at('b'),.6);A(click(),at('b',2));A(boing(),at('b',3),.7);A(clunk(),at('c',4),.8);A(clunk(),at('c',5),.6)
    for i in range(8):A(step(),at('c',6)+i*.2,.7)
    A(whoosh(),at('c',12,-.1),.8);A(hit(),at('c',15),.8);A(trom(),at('c',20,.1),.35);A(whoosh(),at('d',0,-.1));A(pop(700),at('e',0));A(whoosh(.3),at('e',5,-.1));A(hit(),at('e',7),.6);A(ding(500),at('e',8),.3)
    A(whoosh(.3),at('f',6,-.12));A(boing(),at('f',8));A(ding(1568),at('g',0),.7);A(ding(2093),at('g',1),.6);A(cheer(1.2),at('g',2),.4);A(whoosh(.3),at('g',3,-.1),.7)
    for i in range(3):A(pop(600+i*150),at('h',0)+i*.25,.7)
    A(whoosh(.8),at('h',5));A(hit(),at('h',5)+.85);A(cheer(2.4),at('h',9),.8);A(whoosh(.3),at('i',0,-.1));A(hit(),at('i',7),.8);A(hit(),at('i',11));A(boom(2),at('j',4),.5);A(growl(2),at('k',7),.55);A(whoosh(.5),at('k',7,-.1),.8)
    for i in range(7):A(clunk(),at('m',2)-.35+i*.27,.8)
    A(breath(1.8),at('m',9),1.1);A(boom(2,40),at('m',9),.6);A(breath(1.6),at('n',3),.5);A(growl(2.2),at('o',5),.6);A(click(),at('o',0)+1.25,1.2);A(ding(1760),at('o',0)+1.28,.5);A(boom(2.2,42),at('o',9),.9);A(riser(1.2),at('o',6),.7)
    mus=[(0,at('i')-.05,'fun'),(at('i')-.05,at('j',4),'tense'),(at('j',4),D,'dark')]
  if p==2:
    A(boom(1.6,42),.05,.8);A(riser(1.4),at('b',1),.8);A(boom(2.2,40),at('b',4,.2),.9);A(breath(2),at('c'),.7);A(growl(2),at('d'),.5);A(hit(),at('d',6),.8);A(boom(1.5),at('d',12));A(whoosh(.5),at('d',12))
    for i in range(12):A(step(),at('e')+i*.17,.8)
    A(growl(1.4),at('e',4),.8);A(bp(nz(1),3000,8000)*np.exp(-T(1)/.4)*.3,at('e',4));A(sparkle(),at('f'),.5);A(pop(300),at('g'),.6);A(trom(),at('h',1),.4);A(boom(1.4),at('h'),.4);A(whoosh(.3),at('i',0,-.1))
    A(glass(),at('j',6));A(glass(),at('j',8));A(growl(1.2),at('j',8,.2),.6);A(hit(),at('k',4),.6);A(growl(1.8),at('l',2),.5);A(whoosh(.6,0),at('l',9,-.1));A(boom(1.8,40),at('l',9),.7);A(glass(),at('m'))
    A(riser(1.6),at('n',8),.5);A(sparkle(),at('p',3),.25);A(whoosh(.9),at('q'),1.2);A(growl(1.6),at('q',1),.8);A(boom(2.4,38),at('q',3),1);A(glass(),at('q',6)-.28,.8);A(boom(2,40),at('r',6),.6);A(riser(1.1),at('r',2),.5);A(boom(2,38),at('s'),.5);A(hit(),at('s',5),.7)
    for i in range(7):A(step(),at('s',6)+i*.36,.6)
    A(click(),at('t')+1.25,1.2);A(ding(1760),at('t')+1.28,.5);A(hit(),at('t',7),.8);A(riser(1.4),at('t',8),.6)
    mus=[(0,at('d',12),'dark'),(at('d',12),at('f'),'chase'),(at('f'),at('h'),'fun'),(at('h'),at('i'),'sad'),(at('i'),at('o'),'tense'),(at('o'),at('q'),'sad'),(at('q'),at('q',6)-.3,'chase'),(at('r'),at('t',7),'dark'),(at('t',7),D,'tense')]
  if p==3:
    for i in range(9):A(crunch(),.15+i*.31,.9)
    A(whoosh(.3),at('a',6,-.1));A(boing(),at('a',10));A(pop(),at('b'),.5);A(hit(),at('c',4),.5)
    for i in range(3):A(crunch(),at('c',6)+i*.22,.8)
    A(whoosh(.3),at('d',0,-.1));A(lp(cheer(1),500),at('d',3),.5);A(trom(),at('d',10),.35)
    for i in range(6):A(step(),at('d',12)+i*.35,.7)
    for i in range(6):A(hp(nz(.1),3000)*np.exp(-T(.1)/.03)*.35,at('d',16)+i*.14)
    A(hit(),at('d',23),.7);A(boing(),at('d',23,.3),.8);A(whoosh(.7),at('e'),.8);A(sparkle(),at('f'),.6);A(pop(400),at('g'),.5);A(whoosh(.3),at('h',0,-.1));A(hit(),at('h',4),.6);A(boom(1.6),at('h',6),.35);A(ding(880,1.4),at('h',15),.4);A(whoosh(.5,0),at('i',5,-.1),.8);A(ding(700,1.2),at('j',4),.35)
    A(ding(1047),at('k',8),.5);A(sparkle(),at('l',1),.6);A(riser(1.6),at('m',1),.7);A(sparkle(),at('m',5),1);A(boom(1.5),at('m',5),.4);A(boing(),at('m',9),.7);A(cheer(1.6),at('m',12),.5);A(clunk(),at('n'),.6);A(pop(700),at('o'),.7);A(whoosh(.4),at('o',3,-.1));A(ding(1568),at('o',9),.6);A(pop(),at('p',1),.7)
    A(riser(1.1),at('p',5),.4);A(boom(1.6,42),at('p',8)-.35,.7);A(click(),at('p',10)+1.1,1.2);A(ding(1760),at('p',10)+1.13,.6)
    mus=[(0,at('e'),'fun'),(at('e'),at('h',6),'tense'),(at('h',6),at('m',5),'sad'),(at('m',5),at('p',5),'joy'),(at('p',5),at('p',9),'dark'),(at('p',9),D,'joy')]
  mu=music(D,mus)
  # duck music under voice
  e=lp(np.abs(vo),6); e=np.clip(e/.05,0,1); mu*=(1-.55*e)
  n=int(D*SR); L=(vo+fx*.42+mu*.30)[:n]; Rr=(vo+np.roll(fx,int(.009*SR))*.42+np.roll(mu,int(.013*SR))*.30)[:n]
  st=np.stack([L,Rr],1); f=int(.25*SR); st[-f:]*=np.linspace(1,0,f)[:,None]; st=st/np.abs(st).max()*.9
  w=wave.open(f'v/mix{p}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype('<i2').tobytes());w.close()
  rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print(p,D,'voice',rm(vo).round(1),'fx',rm(fx*.42).round(1),'music',rm(mu*.3).round(1))
for p in(1,2,3): go(p)
