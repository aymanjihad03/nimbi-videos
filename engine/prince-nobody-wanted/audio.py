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
def swish(d=.28): n=nz(d);t=np.linspace(0,1,len(n)); return (bp(n,900,3500)*(1-t)+bp(n,2500,9000)*t)*np.sin(np.pi*np.clip(t*1.2,0,1))**3*.9
def clang(f=1): 
  t=T(.9);o=sum(a*np.sin(2*np.pi*q*f*t+p)*np.exp(-t/r) for q,a,r,p in((1130,.35,.22,0),(1817,.3,.18,1),(2741,.25,.13,2),(3903,.2,.09,3),(5230,.14,.06,4))); o[:int(.05*SR)]+=hp(nz(.05),3000)*np.exp(-T(.05)/.01)*.8; return o*.8
def thud(): t=T(.35); return np.sin(2*np.pi*(62*t+5*(1-np.exp(-t/.03))))*np.exp(-t/.09)*.9+lp(nz(.35),700)*np.exp(-t/.05)*.9
def fire(d=2): t=T(d); return (lp(nz(d),500)*.8+bp(nz(d),900,3000)*(R.random(len(t))>.997)*6*0+bp(nz(d),300,1500)*(.5+.5*np.sin(2*np.pi*(3*t+np.sin(7*t))))*.35)*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.3)*.5
def wind(d=3): t=T(d); return bp(nz(d),250,900)*(.6+.4*np.sin(2*np.pi*.4*t))*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)*.55
def rain(d): t=T(d); return hp(nz(d),2500)*.10*np.minimum(1,t/.3)*np.minimum(1,(d-t)/.3)
def horn(): 
  o=np.zeros(int(1.7*SR))
  for f,s0,d in((233,0,.28),(311,.3,.28),(466,.6,1.0)):
    t=T(d);x=lp(2*((f*t)%1)-1+2*((f*1.5*t)%1)-1,2200)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.12)*.3;k=int(s0*SR);o[k:k+len(x)]+=x
  return o
def thunder(): t=T(2.2); return lp(nz(2.2),240)*np.exp(-t/.7)*1.6+hp(nz(2.2),900)*np.exp(-t/.06)*.5
def cluck(): 
  o=np.zeros(int(.6*SR))
  for s0,f in((0,720),(.14,680),(.28,980)): t=T(.13);x=np.sign(np.sin(2*np.pi*(f*t+300*t*t)))*np.exp(-t/.035)*.25;k=int(s0*SR);o[k:k+len(x)]+=lp(x,3000)
  return o
def neigh(): t=T(.9); f=900-350*t+90*np.sin(2*np.pi*13*t); return bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),500,3000)*np.minimum(1,t/.05)*np.exp(-t/.4)*.3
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
    bpm={'epic':132,'duel':150,'lull':72,'fun':124,'tense':140,'dark':84,'sad':76,'joy':128,'chase':156}[mood]; bt=60/bpm; bar=4*bt; ch={'epic':[(57,60,64),(53,57,60),(60,64,67),(55,59,62)],'duel':[(57,60,64),(57,60,64),(53,57,60),(55,59,62)],'lull':[(60,64,67),(57,60,64),(53,57,60),(55,59,62)],'fun':[(57,60,64),(53,57,60),(48,52,55),(55,59,62)],'joy':[(60,64,67),(55,59,62),(57,60,64),(53,57,60)],'tense':[(57,60,64),(56,59,62)],'chase':[(57,60,64),(58,61,65)],'dark':[(45,52,57),(44,51,56)],'sad':[(57,60,64),(53,57,60),(48,52,55),(52,55,59)]}[mood]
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
      elif mood in('epic','duel'):
        add(s,pad(c,bar),t0,1.1); add(s,pad([x+12 for x in c],bar),t0,.45)
        for q in range(16): add(s,bass(c[0]-24,bt*.2),t0+q*bt/4,.30 if q%4 else .46)
        for q in range(8): add(s,pluck(c[[0,1,2,1,2,1,0,2][q]]+12,.35),t0+q*bt/2,.15)
        for q in((0,.75,1.5,2,2.75,3.5) if mood=='duel' else (0,1.5,2,3.5)): add(s,thud(),t0+q*bt,.55)
        for q in(1,3): add(s,snare(),t0+q*bt,.5)
        for q in range(4): add(s,hat(),t0+(q+.5)*bt,.4)
        mel=[(0,c[2]+12),(1.5,c[1]+12),(2,c[2]+12),(3,c[0]+24)]
        for q,mm in mel:
          t=T(bt*.95); f=mf(mm); x=lp(2*((f*t)%1)-1+2*((f*1.005*t)%1)-1,1900)*np.minimum(1,t/.04)*np.minimum(1,(len(t)/SR-t)/.1)*.16; add(s,x,t0+q*bt,.7)
      elif mood=='lull':
        add(s,pad(c,bar),t0,.45)
        ml=[[76,79,76,74],[72,76,72,69],[69,72,77,76],[74,71,74,79]][i%4]
        for q,mm in enumerate(ml): add(s,pluck(mm,1.3),t0+q*bt,.26); add(s,pluck(mm+12,1.0),t0+q*bt,.07)
        for q in range(8): add(s,pluck(c[[0,1,2,1,0,1,2,1][q]],.6),t0+q*bt/2,.09)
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

SRC=r"""
# part | time spec | sound | gain
1|0|horn()|.7
1|0|cheer(2.6)|.6
1|0,5|clang(1.1)|.4
1|0,13|pop(300)|.6
1|0,16|boing()|.8
1|1,0|heart()|.8
1|1,7|boom(2,42)|.5
1|1,11|whoosh(.3)|.6
1|1,19|hit()|.6
1|3,1|hit()|.6
1|3,6|ding(1320)|.5
1|3,10|pop(700)|.7
1|4,0|whoosh(.6)|.5
1|4,12|neigh()|.8
1|5,0|whoosh(.4,0)|.4
1|5,13|boom(1.4,44)|.4
1|7,8|sparkle()|.4
1|8,1|swish()|.35
1|8,9|swish()|.35
1|8,17|swish()|.35
1|8,25|sparkle()|.5
1|9,14|whoosh(.35)|.8
1|10,4|swish()|.7
1|10,7|whoosh(.5)|.9
1|10,8|thud()|.5
1|10,11|whoosh(.3)|.7
1|10,14|swish()|.7
1|10,17|whoosh(.5)|.7
1|10,20|swish()|.8
1|10,24|whoosh(.9)|.8
1|10,31|thud()|1.2
1|10,31,.05|boing()|.7
1|12,4|heart()|.8
1|12,7|heart()|.8
1|12,10|boom(1.2)|.4
1|15,5|riser(.7)|.4
1|15,7|swish()|1
1|15,7,.1|clang(1)|.7
1|16,0|hit()|.5
1|16,0,1.05|click()|1.2
1|16,0,1.08|ding(1760)|.5
1|16,9|clang(1.2)|.6
2|0,0|swish()|.9
2|0,0,.2|thud()|1
2|1,5|thud()|.6
2|1,5,.28|thud()|.6
2|1,5,.55|thud()|.6
2|1,5,.83|thud()|.6
2|1,5,1.1|thud()|.6
2|1,5,1.4|thud()|.6
2|1,5,1.68|thud()|.6
2|1,5,1.95|thud()|.6
2|1,16|ding(1568)|.6
2|2,6|whoosh(.4,0)|.5
2|3,0|swish()|.8
2|3,1|swish()|.8
2|3,2|swish()|.8
2|3,3,.1|swish()|1
2|4,4|swish()|.7
2|4,5|clang(.55)|.7
2|4,7|clang(.45)|.9
2|4,9|trom()|.35
2|5,8|sparkle()|.4
2|7,5|horn()|.45
2|7,5|cheer(2.2)|.5
2|8,6|riser(1)|.4
2|8,10|thunder()|.6
2|8,10|rain(1.3)|1
2|8,12|thud()|.6
2|8,15|thud()|.6
2|8,16|hit()|.5
2|8,19|hit()|.6
2|8,22|hit()|.7
2|8,31|swish()|1
2|8,31,.08|swish()|1
2|8,33|ding(1568)|.5
2|9,0|horn()|.8
2|9,0|cheer(2.6)|.7
2|9,12|hit()|.5
2|9,22|clang(.9)|.7
2|10,0,.5|clang(1)|.9
2|10,5,.5|clang(1.15)|.9
2|10,9,.5|clang(.9)|.9
2|10,10|cheer(1.4)|.5
2|10,13|boom(1.6,42)|.7
2|12,0|swish()|.8
2|12,2|clang(1)|.7
2|12,3,.3|swish()|.8
2|12,5|clang(1.1)|.6
2|12,6,.15|swish()|1
2|12,8|clang(.8)|1.1
2|12,8|hit()|.9
2|12,9|whoosh(1.2)|.8
2|12,15,.28|thud()|1.2
2|12,15,.28|clang(.7)|.8
2|13,0|heart()|.9
2|13,4|heart()|.9
2|13,8|heart()|.9
2|15,0,.3|clang(1.3)|.4
2|16,0|riser(.9)|.8
2|16,3|thunder()|1
2|16,3|boom(2.2,38)|.8
2|16,7|thud()|1
2|16,10|thud()|1
2|16,12|growl(2)|.9
2|17,0|hit()|.5
2|17,0,1.05|click()|1.2
2|17,0,1.08|ding(1760)|.5
2|17,6|thud()|1.4
2|17,9|boom(1.8,40)|1
3|0,0|wind(3.4)|.7
3|0,10|boom(1.8,40)|.6
3|1,3|thud()|1
3|1,6|thud()|1.2
3|1,8|swish()|.7
3|1,13|fire(2)|1.2
3|2,0|growl(2.4)|.6
3|3,0|boom(1.6,40)|.8
3|3,2|cheer(1.6)|.6
3|4,12|clang(.9)|.5
3|4,12|fire(1.6)|.7
3|4,19|clang(1)|.7
3|4,22|clang(1.1)|.6
3|4,24|sparkle()|.5
3|7,8|riser(.7)|.8
3|7,11|boom(2.4,36)|1.5
3|7,11|thunder()|.8
3|8,1|swish()|.7
3|8,2,.14|hit()|1.2
3|8,3|whoosh(.8)|.9
3|8,5|ding(1320)|.6
3|8,8,.5|boom(1.2)|1
3|8,13|cluck()|1.2
3|8,16|cluck()|.8
3|9,5|swish()|.8
3|9,7|clang(1)|1.1
3|9,7|fire(1)|.9
3|9,13,.2|swish()|.9
3|9,15|clang(.9)|1.1
3|9,18,.1|swish()|1
3|9,20|clang(1.1)|1.1
3|9,22|riser(.8)|.8
3|9,25|boom(1.8,38)|1
3|10,0|growl(2)|.5
3|11,0|swish()|.9
3|11,2|clang(1.4)|1.2
3|11,2|glass()|.6
3|11,2|hit()|1
3|11,3,.27|thud()|1.6
3|11,7|growl(1.8)|.7
3|12,7|boom(1.8,40)|.8
3|13,7|hit()|.9
3|15,2|thud()|1.4
3|15,0|rain(8.5)|1
3|15,12|thunder()|.7
3|17,0,1.05|click()|1.2
3|17,0,1.08|ding(1760)|.5
3|17,2|sparkle()|.5
4|0,0|rain(3.6)|1
4|0,8|thunder()|.6
4|1,0|wind(3)|.4
4|1,16|sparkle()|.4
4|1,21|boom(1.6,44)|.4
4|2,4|ding(1047)|.4
4|2,16|clang(1)|.45
4|2,17|clang(1.12)|.45
4|2,18|clang(1.26)|.45
4|2,20|clang(1.5)|.5
4|3,2|riser(1.3)|.4
4|3,5|sparkle()|.7
4|5,3|whoosh(.4)|.6
4|5,9|clang(1.2)|.5
4|5,15|trom()|.3
4|6,0|whoosh(.5)|.6
4|6,4|clang(.5)|.5
4|6,15|growl(1.4)|.6
4|7,0,.3|swish()|1
4|7,2,.1|hit()|1
4|7,2,.25|clang(1)|.7
4|7,5,.3|swish()|1
4|7,7,.05|hit()|1
4|7,7,.2|clang(.9)|.7
4|7,10|swish()|1.1
4|7,12|hit()|1.1
4|7,12,.15|clang(1.15)|.7
4|7,16|pop(800)|.7
4|7,18|boing()|.7
4|7,19|whoosh(.6)|.6
4|10,1|whoosh(.5)|.8
4|10,3|clang(1.2)|.6
4|11,6|sparkle()|.35
4|15,3|riser(1)|.6
4|15,6|clang(1.1)|.8
4|15,6|sparkle()|.7
4|16,5|hit()|.6
4|16,7|hit()|.6
4|16,9|growl(1.2)|.9
4|16,9|boom(1.4,40)|.7
4|16,11,1.05|click()|1.2
4|16,11,1.08|ding(1760)|.5
5|0,0|wind(2.4)|.5
5|0,6|boom(1.6,40)|.6
5|0,12|fire(2.4)|1.1
5|0,12|growl(2)|.6
5|2,0|hit()|.7
5|3,0|boom(1.8,44)|.8
5|3,4|thud()|.5
5|5,0|clang(1.1)|.5
5|6,0|hit()|.6
5|7,0,.1|swish()|1
5|7,0,.32|boom(1.2)|1.2
5|8,0|hit()|.6
5|9,0,.1|swish()|1
5|9,0,.32|boom(1.2)|1.2
5|10,0|hit()|.5
5|11,8|whoosh(.6)|.7
5|11,13|whoosh(.8)|1
5|12,0|riser(2.4)|.9
5|12,6,.05|boom(2.6,36)|1.6
5|12,6,.05|clang(.7)|1.2
5|12,6,.05|thunder()|.8
5|13,0|sparkle()|.8
5|13,11|glass()|.9
5|13,13|glass()|.8
5|13,16|glass()|.7
5|16,0|wind(2)|1.4
5|16,0|lp(nz(1.5),800)*np.exp(-T(1.5)/.5)|.5
5|17,4|sparkle()|.5
5|17,19|ding(1320)|.5
5|17,28|sparkle()|.8
5|17,28|ding(2093)|.4
5|19,7|cheer(2.2)|.35
5|21,7|sparkle()|.4
5|22,0|horn()|.5
5|22,8|cheer(2.4)|.7
5|22,18|neigh()|.9
5|22,20|ding(1568)|.5
5|23,19|sparkle()|.5
5|24,0|hit()|.5
5|24,0,1.05|click()|1.2
5|24,0,1.08|ding(1760)|.5
5|24,4|sparkle()|.8
"""
MUS={1:[((0,),'epic'),((1,0),'sad'),((3,0),'fun'),((5,0),'sad'),((7,0),'lull'),((9,8),'tense'),((10,3),'fun'),((12,4),'dark'),((15,0),'tense'),((16,0),'epic')],
2:[((0,),'fun'),((2,6),'lull'),((3,0),'fun'),((5,0),'sad'),((8,6),'epic'),((10,0),'duel'),((12,11),'tense'),((13,0),'dark'),((14,2),'sad'),((16,0),'dark'),((17,0),'tense')],
3:[((0,),'dark'),((3,0),'tense'),((4,0),'sad'),((4,12),'epic'),((5,0),'sad'),((7,7),'tense'),((8,0),'duel'),((10,0),'dark'),((11,0),'duel'),((12,0),'dark'),((13,0),'sad'),((17,0),'epic')],
4:[((0,),'sad'),((1,0),'dark'),((1,16),'lull'),((5,0),'epic'),((5,10),'sad'),((6,0),'tense'),((7,0),'duel'),((8,0),'sad'),((11,0),'lull'),((15,3),'epic')],
5:[((0,),'dark'),((2,0),'epic'),((6,0),'duel'),((14,0),'dark'),((15,0),'sad'),((17,0),'lull'),((19,0),'epic'),((20,0),'sad'),((22,0),'joy'),((23,0),'lull'),((24,0),'epic')]}
def go(p):
  tl=json.load(open(f'tl{p}.json')); D=tl['dur']; z=np.load(f'v/part{p}.npz'); vo=np.zeros(int(D*SR)+2*SR); fx=np.zeros_like(vo)
  at=lambda *a:0. if len(a)==1 else tl['lines'][a[0]]['words'][a[1]]['t0']+(a[2] if len(a)>2 else 0)
  for l in tl['lines']:
    a=z[f"{l['id']}_{l['who']}"]; w=l['who']
    if w=='A': a=np.pad(a,(0,SR)); sub=lp(np.tanh(a*3),220)*.5; a=rev(a+sub,1.2,.4)*.95
    if w=='M' : a=rev(np.pad(a,(0,SR)),1.6,.42)
    if (p,l['id']) in ((1,8),(4,15)): a=rev(np.pad(a,(0,SR)),1.1,.28)
    add(vo,a,l['t0'])
  for q in SRC.strip().split('\n'):
    if q[0]=='#':continue
    P,w,f,g=q.split('|')
    if int(P)!=p:continue
    tt=at(*[float(x) if '.' in x else int(x) for x in w.split(',')]); 
    dl=.12 if f.startswith(('whoosh','swish')) else 0
    add(fx,eval(f),max(0,tt-dl),float(g))
  m=MUS[p]; sec=[(at(*a) if len(a)>1 else 0.,at(*m[i+1][0]) if i+1<len(m) else D,k) for i,(a,k) in enumerate(m)]
  mu=music(D,sec)
  mu=np.pad(mu,(0,max(0,len(vo)-len(mu))))[:len(vo)]
  e=lp(np.abs(vo),6); e=np.clip(e/.05,0,1); mu*=(1-.5*e); fx*=(1-.25*e)
  bed=fx*.40+mu*.34; ev=np.sqrt(np.maximum(0,lp(vo**2,12,1)))+1e-5; eb=np.sqrt(np.maximum(0,lp(bed**2,18,1)))+1e-5
  g=np.where(ev>.03,np.minimum(1,ev/(eb*2.9)),1.); g=np.clip(lp(np.pad(g[1200:],(0,1200),mode='edge'),14,1),.12,1); fx*=g; mu*=g
  n=int(D*SR); L=(vo+fx*.40+mu*.34)[:n]; Rr=(vo+np.roll(fx,int(.009*SR))*.40+np.roll(mu,int(.013*SR))*.34)[:n]
  st=np.stack([L,Rr],1); f=int(.3*SR); st[-f:]*=np.linspace(1,0,f)[:,None]; st=np.tanh(st/np.abs(st).max()*1.3)*.85
  w=wave.open(f'v/mix{p}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype('<i2').tobytes());w.close()
  on=np.abs(vo[:n])>.02; rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); 
  N=4800;K=n//N;va=np.sqrt((vo[:K*N].reshape(K,N)**2).mean(1));ba=np.sqrt(((fx*.4+mu*.34)[:K*N].reshape(K,N)**2).mean(1));act=va>.05;r=20*np.log10(va[act]/(ba[act]+1e-6));print(p,round(D,1),'voice-vs-bed median',r.median() if 0 else np.median(r).round(1),'p5',np.percentile(r,5).round(1),'min',r.min().round(1))
for p in range(1,6): go(p)
