// ---------- faces ----------
const SHC=[.012,.009,.03];
function face(c,f){const e=f.e||'n',m=f.m||'smile',tk=Math.round((f.talk||0)*4),lx=Math.round((f.lx||0)*6)/6,ly=Math.round((f.ly||0)*6)/6,b=f.b||0,bl=f.blink?1:0,sh=c.sh?1:0;
 const key=['F',c.id,e,m,tk,lx,ly,b,bl,f.tear?1:0,f.sweat?1:0].join('|');
 return tex(key,512,440,x=>{const eye=c.eye||'#6b3f1d',ec=c.ec||'#fff';x.lineCap='round';x.lineJoin='round';const cx=[142,370],cy=190;
  if(!sh){x.fillStyle='rgba(255,110,110,.32)';for(const q of[70,442]){x.beginPath();x.ellipse(q,290,44,26,0,0,7);x.fill()}}
  for(let i=0;i<2;i++){const s=i?1:-1;x.save();x.translate(cx[i],cy);
   let w=56,h=70;if(e=='wide'){w=66;h=84}if(e=='half'){h=70}if(sh&&e=='n'){w=54;h=66}
   if(e=='happy'||bl){x.strokeStyle=sh?ec:'#24161a';x.lineWidth=17;x.beginPath();if(e=='happy'&&!bl)x.arc(0,24,50,Math.PI*1.12,Math.PI*1.88);else{x.moveTo(-48,10);x.quadraticCurveTo(0,30,48,10)}x.stroke()}
   else{x.beginPath();x.ellipse(0,0,w,h,0,0,7);x.fillStyle=ec;x.fill();if(!sh){x.strokeStyle='#24161a';x.lineWidth=9;x.stroke()}x.save();x.clip();
    if(!sh){const r=e=='wide'?27:40;x.translate(lx*20,ly*22+3);x.fillStyle=eye;x.beginPath();x.ellipse(0,0,r,r*1.18,0,0,7);x.fill();x.fillStyle='#140c10';x.beginPath();x.ellipse(0,0,r*.58,r*.7,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-r*.35,-r*.45,r*.33,0,7);x.arc(r*.35,r*.45,r*.16,0,7);x.fill();x.translate(-lx*20,-ly*22-3)}
    // lids
    if(e=='half'||e=='angry'||e=='sad'){x.globalCompositeOperation=sh?'destination-out':'source-over';x.fillStyle=c.skin||'#000';x.beginPath();if(e=='half')x.rect(-90,-110,180,88);else{const k=(e=='angry'?1:-1)*s;x.moveTo(-90,-110);x.lineTo(90,-110);x.lineTo(90,-34-k*30);x.lineTo(-90,-34+k*30)}x.fill();x.globalCompositeOperation='source-over';if(!sh){x.strokeStyle='#24161a';x.lineWidth=11;x.beginPath();if(e=='half'){x.moveTo(-90,-22);x.lineTo(90,-22)}else{const k=(e=='angry'?1:-1)*s;x.moveTo(90,-34-k*30);x.lineTo(-90,-34+k*30)}x.stroke()}}
    x.restore();if(c.lash&&!sh){x.strokeStyle='#24161a';x.lineWidth=10;for(const q of[.0,.32]){const a=s>0?-.55-q:-Math.PI+.55+q;x.beginPath();x.moveTo(Math.cos(a)*w,Math.sin(a)*h);x.lineTo(Math.cos(a)*(w+20),Math.sin(a)*(h+19));x.stroke()}}}
   if(!sh){x.strokeStyle=c.brow||'#4a2b18';x.lineWidth=19;x.beginPath();const by=-104-(e=='wide'?18:0);x.moveTo(-46,by+b*s*-22*-1*(-1));x.lineTo(46,by-b*s*-22*-1*(-1));x.stroke()}
   x.restore()}
  // mouth
  const mc=sh?ec:'#3a141a';x.strokeStyle=mc;x.lineWidth=13;x.translate(256,335);
  const open=(w,h,t=1)=>{x.beginPath();x.moveTo(-w,-h*.35);x.quadraticCurveTo(0,-h*.35-6,w,-h*.35);x.quadraticCurveTo(w*.95,h,0,h);x.quadraticCurveTo(-w*.95,h,-w,-h*.35);x.fillStyle=mc;x.fill();if(!sh){x.save();x.clip();x.fillStyle='#ff6f7d';x.beginPath();x.ellipse(0,h*.95,w*.6,h*.55,0,0,7);x.fill();if(t){x.fillStyle='#fff';x.fillRect(-w,-h*.6,2*w,h*.42)}x.restore();x.lineWidth=8;x.stroke()}};
  if(m=='none'){}else if(m=='teeth'){x.fillStyle=sh?ec:'#fff';x.beginPath();x.moveTo(-130,-30);x.quadraticCurveTo(0,40,130,-30);x.quadraticCurveTo(70,78,0,78);x.quadraticCurveTo(-70,78,-130,-30);x.fill();x.strokeStyle=sh?'#05030a':'#3a141a';x.lineWidth=8;if(!sh)x.stroke();x.lineWidth=6;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*32,-22);x.lineTo(i*27,76);x.stroke()}}
  else if(tk>0){m=='frown'||m=='flat'||m=='wavy'?open(34+tk*5,12+tk*11,0):open(42+tk*6,14+tk*14)}
  else if(m=='smile'){x.beginPath();x.moveTo(-46,-8);x.quadraticCurveTo(0,36,46,-8);x.stroke()}
  else if(m=='smirk'){x.beginPath();x.moveTo(-40,8);x.quadraticCurveTo(10,24,48,-16);x.stroke()}
  else if(m=='open')open(66,60);else if(m=='o'){x.beginPath();x.ellipse(0,12,24,32,0,0,7);x.fillStyle=mc;x.fill()}
  else if(m=='frown'){x.beginPath();x.moveTo(-44,22);x.quadraticCurveTo(0,-24,44,22);x.stroke()}
  else if(m=='flat'){x.beginPath();x.moveTo(-34,6);x.lineTo(34,6);x.stroke()}
  else if(m=='wavy'){x.beginPath();x.moveTo(-50,6);x.bezierCurveTo(-30,-22,-18,30,0,6);x.bezierCurveTo(18,-22,32,30,50,6);x.stroke()}
  x.setTransform(1,0,0,1,0,0);
  if(f.tear){x.fillStyle=sh?ec:'#6cc8ff';for(const q of[142,370]){x.beginPath();x.moveTo(q,268);x.quadraticCurveTo(q+26,316,q,322);x.quadraticCurveTo(q-26,316,q,268);x.fill()}}
  if(f.sweat){x.fillStyle='#8fdcff';x.beginPath();x.moveTo(478,60);x.quadraticCurveTo(508,116,478,122);x.quadraticCurveTo(450,116,478,60);x.fill()}
  if(c.glass){x.strokeStyle='#20232b';x.lineWidth=15;x.strokeRect(62,100,162,166);x.strokeRect(288,100,162,166);x.beginPath();x.moveTo(224,170);x.lineTo(288,170);x.stroke()}
  if(c.beard){}
 },false)}
// ---------- cast ----------
const C={
 J:{id:'J',skin:'#ffd9b8',hair:'#f2b632',top:'#e8322e',top2:'#b81f22',bot:'#27356b',shoe:'#ffffff',eye:'#1f9d8a',brow:'#a86f14',lash:1,hs:'buns',tie:'#e8322e',hood:1},
 S:{id:'S',sh:1,hs:'buns',ec:'#ffffff',hood:1},
 H:{id:'H',sh:1,hs:'horn',ec:'#c77bff',hollow:1},
 HB:{id:'HB',sh:1,hs:'none',ec:'#c9a2ff',hood:1},
 F:{id:'F',skin:'#f6cfae',hair:'#f2b632',top:'#e8322e',top2:'#b81f22',bot:'#27356b',shoe:'#ffffff',eye:'#a020f0',brow:'#a86f14',lash:1,hs:'buns',tie:'#e8322e',hood:1},
 B:{id:'B',skin:'#8a5534',hair:'#1c1416',top:'#36b35a',top2:'#23883f',bot:'#5b4a3a',shoe:'#f4f4f4',eye:'#4a2a14',brow:'#1c1416',hs:'flat',glass:1},
 T:{id:'T',skin:'#f0c39c',hair:'#8d93a6',top:'#7c4bc9',top2:'#5b329c',bot:'#33343f',shoe:'#5b329c',eye:'#3d6fb5',brow:'#6d7284',lash:1,hs:'topbun'},
 D:{id:'D',skin:'#f3c49b',hair:'#5d3820',top:'#2f7fd0',top2:'#1d5ea3',bot:'#4b4f5c',shoe:'#6b4226',eye:'#5b3a1e',brow:'#4a2b18',hs:'short',beard:1}};
const PAL=[['#ffd9b8','#6b3a1e','#ff8b3d','flat'],['#8a5534','#1c1416','#3fb6e8','short'],['#f0c39c','#d8432f','#8fd14f','short'],['#5f3a24','#120d10','#ff6fae','topbun'],['#ffd9b8','#2a1c18','#f4d03f','long'],['#c98b5e','#3a2015','#5b7cff','flat'],['#ffe0c4','#f0d26a','#20b8a6','long'],['#a86b43','#241512','#e85d75','topbun']];
PAL.forEach((p,i)=>C['x'+i]={id:'x'+i,skin:p[0],hair:p[1],top:p[2],top2:p[2],bot:'#3d4660',shoe:'#eeeeee',eye:'#3a2414',brow:p[1],hs:p[3]});
let AMP=0,TT=0;
function flatM(x,y,z,ry,f,dx,dz){// lay a figure on the ground, f=1 fully flat
 const F=[Math.sin(ry),Math.cos(ry)];const m=[1,F[0]*.03*f,0,0, dx*f,1-f,dz*f,0, 0,F[1]*.03*f,1,0, 0,.045*f,0,1];return X(TR(x,y,z),m,TR(-x,-y,-z))}
function ch(id,p={}){const c=C[id],sh=c.sh,s=p.s||1,ho=c.hollow;let R=X(TR(p.x||0,p.y||0,p.z||0),RY(p.ry||0),SC(s*(p.sx||1),s*(p.sy||1),s));
 if(p.tilt)R=X(R,RX(p.tilt));if(p.roll)R=X(R,RZ(p.roll));
 const isF=p.flat!=null&&p.flat>.001;if(isF)R=mul(flatM(p.x||0,p.y||0,p.z||0,p.ry||0,p.flat,p.dx||0,p.dz??-1),R);
 const full=isF&&p.flat>.98,md=sh?(full?1:2):(p.dark?1:0),a=p.a??1,o={mode:md,a,sh:p.cast===false||isF?false:true};const K=(q)=>p.dark||sh||p.sil?SHC:q;const oo=p.sil?{...o,mode:full?1:2}:o;
 const w=p.walk||0,wa=p.wa??.75,sw=Math.sin(w)*wa,bob=Math.abs(Math.cos(w))*.05*(w?1:0);
 const br=Math.sin(TT*2.6+(p.x||0))*.012;
 const B=mul(R,TR(0,bob,0));
 // legs
 const ll=ho?.95:.62;for(const i of[-1,1]){const an=(i<0?(p.lL??0):(p.lR??0))+sw*i;const L=X(B,TR(i*.235,ll+.03,0),RX(-an));D(rbox(.4,ll,.42,.07),mul(L,TR(0,-ll/2,0)),K(c.bot),oo);if(!ho)D(rbox(.44,.2,.56,.08),mul(L,TR(0,-ll+.07,.06)),K(c.shoe),oo)}
 const by=ll-.02,th=ho?1.15:.84;const U=X(B,TR(0,by,0),RX(p.lean||0),RY(p.tw||0),RZ(p.side||0));
 D(rbox(1.0,th,.62,.12),X(U,TR(0,th/2,0),SC(1,1+br,1)),K(c.top),oo);
 if(!sh&&!p.sil){D(rbox(.56,.26,.06,.03),mul(U,TR(0,.22,.31)),K(c.top2),oo);if(c.hood){for(const i of[-1,1])D(rbox(.045,.24,.04,.02),mul(U,TR(i*.12,.62,.325)),'#ffffff',oo)}if(id=='T'){D(rbox(.3,.7,.04,.02),mul(U,TR(0,.45,.31)),'#ffffff',oo)}}
 if(c.hood)D(rbox(.86,.24,.66,.11),mul(U,TR(0,th-.03,-.06)),K(c.top2),oo);
 // arms
 const al=ho?1.75:.52;for(const i of[-1,1]){const fw=(i<0?(p.aL??0):(p.aR??0))-sw*i*.9,ou=(i<0?(p.oL??.12):(p.oR??.12));const A=X(U,TR(i*.62,th-.14,0),RZ(i*ou),RX(-fw));const aw=ho?.24:.33;D(rbox(aw,al,aw+.03,.09),mul(A,TR(0,-al/2+.1,0)),K(c.top),oo);if(!sh&&!p.sil)D(rbox(.37,.11,.4,.04),mul(A,TR(0,-al+.13,0)),K(c.top2),oo);
  D(rbox(ho?.3:.29,.3,.31,.1),mul(A,TR(0,-al-.02,0)),K(c.skin),oo);if(ho)for(const j of[-1,0,1])D(cone(8),X(A,TR(j*.1,-al-.12,.02),RX(Math.PI),SC(.055,.42,.055)),SHC,oo);
  if(p.hold&&((p.hr??1)==i))p.hold(mul(A,TR(0,-al-.05,.1)))}
 // head
 const hd=p.h||[0,0,0];const Hh=ho?1.0:1.06,Hw=ho?1.05:1.24;const Hm=X(U,TR(0,th-.01,0),RY(hd[1]),RX(hd[0]),RZ(hd[2]));
 D(rbox(Hw,Hh,1.06,.17),mul(Hm,TR(0,Hh/2,0)),K(c.skin),oo);const HR=K(c.hair);const hb=(x,y,z,w,h,d,r=.1,rz=0)=>D(rbox(w,h,d,r),X(Hm,TR(x,y,z),RZ(rz)),HR,oo);
 if(c.hs=='buns'){hb(0,1.03,-.06,1.36,.3,1.2,.13);hb(0,.62,-.46,1.36,.95,.36,.12);hb(-.62,.72,-.1,.2,.66,.86);hb(.62,.72,-.1,.2,.66,.86);hb(-.36,.95,.5,.52,.26,.2,.08,.12);hb(.12,.98,.52,.58,.24,.2,.08,-.08);hb(.5,.92,.48,.3,.34,.2,.08,-.15);for(const i of[-1,1]){D(sph(),X(Hm,TR(i*.55,1.36,-.12),SC(.33)),HR,oo);D(lathe('ring',[[.8,0],[1,.3],[1,.7],[.8,1]],16),X(Hm,TR(i*.46,1.1,-.1),RZ(-i*.5),SC(.25,.13,.25)),K(c.tie),oo)}}
 if(c.hs=='flat'){hb(0,1.12,-.04,1.32,.42,1.16,.1);hb(0,.75,-.48,1.3,.6,.22);hb(-.61,.86,-.12,.14,.4,.8,.06);hb(.61,.86,-.12,.14,.4,.8,.06)}
 if(c.hs=='short'){hb(0,1.05,-.05,1.34,.28,1.18,.12);hb(0,.68,-.48,1.32,.7,.26);hb(-.3,1.12,.38,.6,.3,.42,.12,.15);hb(.3,1.14,.36,.62,.3,.42,.12,-.1);hb(-.61,.8,-.14,.16,.5,.76,.07);hb(.61,.8,-.14,.16,.5,.76,.07)}
 if(c.hs=='long'){hb(0,1.04,-.05,1.36,.28,1.2,.12);hb(0,.45,-.48,1.38,1.3,.32);hb(-.64,.5,-.1,.2,1.1,.8);hb(.64,.5,-.1,.2,1.1,.8);hb(-.3,.96,.5,.62,.22,.2,.08,.1);hb(.32,.96,.5,.6,.22,.2,.08,-.1)}
 if(c.hs=='topbun'){hb(0,1.03,-.06,1.35,.28,1.18,.12);hb(0,.66,-.47,1.33,.75,.3);hb(-.62,.8,-.12,.18,.5,.8);hb(.62,.8,-.12,.18,.5,.8);hb(0,1.0,.48,1.1,.2,.2,.08);D(sph(),X(Hm,TR(0,1.42,-.1),SC(.36,.32,.36)),HR,oo)}
 if(c.hs=='horn')for(const i of[-1,1])D(cone(10),X(Hm,TR(i*.38,.85,-.05),RZ(-i*.35),SC(.2,.85,.2)),[.07,.025,.15],{...oo,mode:1});
 if(c.beard)for(const b of[[0,.1,.5,.9,.2,.16],[-.5,.22,.42,.2,.4,.3],[.5,.22,.42,.2,.4,.3]])hb(...b,.07);
 // face
 if(!p.noface&&!p.sil){const f={...(p.f||{})};if(p.talk)f.talk=AMP;const bt=(TT*1.0+rnd((id.charCodeAt(0)+(p.x||0)))*3)%3.1;f.blink=bt<.12&&f.e!='wide'&&!f.nb;
  D(quad(),X(Hm,TR(0,Hh*.47,.545),SC(1.08,.93,1)),sh?[1.7,1.7,1.7]:[1,1,1],{tex:face(c,f),mode:sh?1:0,sh:false,blend:1,a,rep:[1,1],spec:0})}
 return{U,Hm,R}}
// wisps of dark smoke around shadow people
function wisps(x,y,z,n=10,h=2.4,sp=.5,c=SHC,a=.35,r=.7){for(let i=0;i<n;i++){const k=(TT*sp+rnd(i))%1,an=rnd(i+9)*6.28+TT*.6;D(sph(),X(TR(x+Math.cos(an)*r*(.7+k*.3),y+k*h,z+Math.sin(an)*r*.7),SC(.16*(1-k)+.04)),c,{mode:1,a:a*(1-k),sh:false})}}
// ---------- sets ----------
const sky=(k)=>tex('sky'+k,1024,512,(x,w,h)=>{const G={day:['#2f86e8','#7cc4fb','#dff3ff'],sunset:['#3d2f7d','#e0608a','#ffc06a'],night:['#070a22','#121a48','#2c2f6e'],dawn:['#5a7fd8','#ffb7a0','#ffe9b0']}[k];const q=x.createLinearGradient(0,0,0,h*.55);G.forEach((c,i)=>q.addColorStop(i/2,c));x.fillStyle=q;x.fillRect(0,0,w,h);
 if(k=='night'){for(let i=0;i<420;i++){x.fillStyle=`rgba(255,255,255,${.3+rnd(i)*.7})`;const r=rnd(i+5)>.93?1.9:.9;x.beginPath();x.arc(rnd(i+1)*w,rnd(i+2)*h*.5,r,0,7);x.fill()}}
 const cc={day:'255,255,255',sunset:'255,190,190',night:'70,80,150',dawn:'255,240,230'}[k];for(let i=0;i<26;i++){const X0=rnd(i+40)*w,Y=h*(.14+rnd(i+70)*.3),s=.6+rnd(i+90)*1.2;for(let j=0;j<9;j++){const r=(9+rnd(i*9+j)*15)*s;const gx=X0+(j-4)*13*s,gy=Y+Math.sin(j*2)*4*s;const rg=x.createRadialGradient(gx,gy,0,gx,gy,r);rg.addColorStop(0,`rgba(${cc},${k=='night'?.22:.6})`);rg.addColorStop(1,`rgba(${cc},0)`);x.fillStyle=rg;x.fillRect(gx-r,gy-r,2*r,2*r)}}},true);
const tile=(k,a,b,n=1)=>tex('tile'+k,256,256,(x,w)=>{x.fillStyle=a;x.fillRect(0,0,w,w);x.strokeStyle=b;x.lineWidth=5;x.strokeRect(0,0,w,w);x.fillStyle='rgba(255,255,255,.07)';x.fillRect(0,0,w/2,w/2);x.fillRect(w/2,w/2,w/2,w/2)});
const wood=(k,a,b)=>tex('wood'+k,512,512,(x,w)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*64,w,64);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,i*64,w,3);x.fillRect((i*197)%w,i*64,3,64);x.strokeStyle='rgba(0,0,0,.05)';for(let j=0;j<5;j++){x.beginPath();x.moveTo(0,i*64+10+j*11);x.lineTo(w,i*64+8+j*12);x.stroke()}}});
const floor=(t,rep,y=0,w=60,d=60,x=0,z=0)=>D(rbox(w,.1,d,0),TR(x,y-.05,z),'#ffffff',{tex:t,rep,sh:false,spec:.2});
const sign=(k,w,h,fn)=>tex('sg'+k,w,h,fn,false);
const txt=(x,s,X0,Y,f,c)=>{x.font=f;x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.fillText(s,X0,Y)};
function tree(x,z,s=1,c='#4caf50'){D(cyl(),X(TR(x,0,z),SC(.18*s,1.2*s,.18*s)),'#7a4b2a');for(const[a,b,d,r]of[[0,1.9,0,.95],[.5,1.6,.2,.65],[-.5,1.65,-.1,.7],[0,2.5,0,.6]])D(sph(),X(TR(x+a*s,b*s,z+d*s),SC(r*s)),c,{spec:.1})}
function win(x,y,z,w,h,ry=0,lit){const M=X(TR(x,y,z),RY(ry));D(rbox(w+.24,h+.24,.14,.04),M,'#ffffff');D(rbox(w,h,.06,.02),X(M,TR(0,0,.07)),lit?[1.7,1.25,.55]:'#7fc7ee',{mode:lit?1:0,spec:2});D(rbox(.07,h,.05,.01),X(M,TR(0,0,.12)),'#ffffff');D(rbox(w,.07,.05,.01),X(M,TR(0,0,.12)),'#ffffff')}
const E={
day(){Object.assign(S.L,{sd:[.45,.9,.65],sc:[1.75,1.6,1.35],sk:[.66,.8,1.02],gr:[.55,.48,.45],fc:[.62,.82,1],fd:.007});S.sky=sky('day')},
school(){E.day();floor(tile('a','#b9b3ac','#a19a94'),[14,14],0,56,56);
 box(0,3.6,-9,17,7.2,2,'#fff0d8',.12);box(0,7.3,-8.9,17.6,.5,2.6,'#e2533f',.1);box(0,.5,-7.9,17.2,1,.4,'#d9b48c',.05);
 for(const x of[-6.6,-3.9,3.9,6.6])for(const y of[2.2,5.2])win(x,y,-7.95,1.6,1.6);
 box(0,1.9,-7.9,3,3.8,.5,'#e2533f',.06);box(-.66,1.6,-7.6,1.2,3.1,.12,'#3b6fb6',.03);box(.66,1.6,-7.6,1.2,3.1,.12,'#3b6fb6',.03);
 D(rbox(5,1,.2,.06),TR(0,5.1,-7.8),'#ffffff',{tex:sign('sch',640,128,x=>{x.fillStyle='#2b4ea0';x.fillRect(0,0,640,128);txt(x,'MAPLE SCHOOL',320,68,"900 68px Montserrat",'#fff')}),rep:[1,1]});
 for(let i=0;i<3;i++)box(0,.12+i*.2,-6.7-i*.35,4.6-i*.5,.24,1.1,'#e9e4da',.03);
 for(const[x,z,s]of[[-8.5,-4,1.3],[8.7,-4.5,1.4],[-10,1,1.2],[10,2,1.3]])tree(x,z,s)},
crowd(n,z,o={}){for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(o.dx||1.5)+(rnd(i)-.5)*.3;if(Math.abs(x)<(o.gap||0))continue;const j=(o.jump||0)*Math.abs(Math.sin(TT*7+i*1.7));ch('x'+(i+(o.k||0))%8,{x,z:z+(i%2)*-.7,y:(o.y||0)+j,ry:o.ry??-x*.06,f:{e:o.e||'n',m:o.m||'smile',b:o.b||0,ly:o.ly||0},aL:o.arms?2.6+Math.sin(TT*9+i):0,aR:o.arms?2.6+Math.cos(TT*8+i):0,...(o.p||{})})}},
class(){Object.assign(S.L,{sd:[.5,.85,.7],sc:[1.7,1.55,1.3],sk:[.85,.85,.95],gr:[.6,.5,.45],fc:[.9,.88,.8],fd:.004});floor(wood('c','#d29a5e','#c58b50'),[5,5],0,20,20);
 box(0,3,-6,18,7,.3,'#fff3d6',.02);box(0,.5,-5.8,18,1,.2,'#e6c08c',.02);box(0,3.1,-5.75,7,2.9,.12,'#8a5a30',.04);D(rbox(6.6,2.5,.1,.02),TR(0,3.1,-5.68),'#ffffff',{tex:sign('bd',880,340,x=>{x.fillStyle='#22694a';x.fillRect(0,0,880,340);txt(x,'MATH TEST',440,80,"900 76px Montserrat",'#eafff2');txt(x,'7 x 8 = 56',250,200,"700 54px Montserrat",'#bfe8d0');txt(x,'x + 3 = 12',640,215,"700 54px Montserrat",'#ffe28a')}),rep:[1,1],spec:.1});
 box(-8,3,0,.3,7,14,'#fff3d6',.02);for(const z of[-3,0.5])win(-7.8,3.2,z,2.2,2.6,Math.PI/2);box(8,3,0,.3,7,14,'#ffe3bd',.02);
 D(quad(),X(TR(5.6,3.3,-5.8),SC(1.6,2,1)),'#ffffff',{tex:sign('ps',256,320,x=>{x.fillStyle='#ff8b3d';x.fillRect(0,0,256,320);x.fillStyle='#fff';x.beginPath();x.arc(128,140,70,0,7);x.fill();txt(x,'READ!',128,268,"900 58px Montserrat",'#fff')}),rep:[1,1]})},
desk(x,z,c='#f1b768'){box(x,1.12,z,1.7,.12,1,c,.04);for(const i of[-1,1])for(const j of[-1,1])box(x+i*.72,.56,z+j*.38,.09,1.1,.09,'#7d8aa0',.02)},
gym(){Object.assign(S.L,{sd:[.3,1,.6],sc:[1.8,1.65,1.4],sk:[.8,.8,.95],gr:[.65,.5,.38],fc:[.95,.85,.7],fd:.005});floor(wood('g','#e2a65c','#dba055'),[5,5],0,26,26);box(0,4.5,-8,26,9,.3,'#3d7fd6',.02);box(0,1,-7.8,26,2,.2,'#ffffff',.02);
 box(0,.012,-2,5,.02,.12,'#ffffff',0,{sh:false});box(-2.5,.012,-4.5,.12,.02,5,'#ffffff',0,{sh:false});box(2.5,.012,-4.5,.12,.02,5,'#ffffff',0,{sh:false});
 box(0,4.9,-7.2,2.6,1.8,.12,'#ffffff',.04);box(0,4.6,-7.12,.9,.7,.05,'#e8322e',.01);box(0,4.6,-7.09,.72,.52,.05,'#ffffff',.01);box(0,5,-7.6,.3,.3,.8,'#444b5c',.02);
 D(lathe('hoop',[[.9,0],[1,.1],[1,.3],[.9,.4]],24),X(TR(0,4.05,-6.5),SC(.55,.25,.55)),'#ff5a1f');D(lathe('net',[[.98,1],[.6,0]],14),X(TR(0,3.35,-6.5),SC(.5,.72,.5)),'#ffffff',{a:.45,sh:false})},
hall(n=6,on=()=>1,amb=1){const a=amb;Object.assign(S.L,{sd:[.25,.9,.5],sc:[1.0*a,.95*a,.9*a],sk:[.72*a+.03,.76*a+.03,.85*a+.1],gr:[.45*a+.02,.42*a+.02,.42*a+.06],fc:[.75*a+.004,.8*a+.003,.85*a+.015],fd:.014+.04*(1-a),ctr:[0,1,-2],ext:9});
 floor(tile('h','#cfc8b8','#b3ab98'),[3,15],0,6,30,0,-9);const lk=tex('lock',512,512,(x,w)=>{for(let i=0;i<4;i++){x.fillStyle=['#2f8fd8','#2a83c8','#2f8fd8','#ff9a3d'][i];x.fillRect(i*128,0,128,512);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(i*128,0,6,512);x.fillStyle='rgba(0,0,0,.28)';for(let j=0;j<4;j++)x.fillRect(i*128+34,50+j*18,64,8);x.fillStyle='#e8eef5';x.fillRect(i*128+98,240,12,46)}});
 for(const i of[-1,1]){D(rbox(.3,3.2,30,0),TR(i*3,1.6,-9),'#ffffff',{tex:lk,rep:[7,1]});box(i*3.05,4.2,-9,.3,2.2,30,'#fff1d2',0)}
 box(0,5.2,-9,6.4,.2,30,'#f5f2ea',0,{sh:false});box(0,2.6,-23.9,6,5.2,.2,'#d8d2c2',0);box(0,1.5,-23.7,2,3,.1,'#4a5a78',.02);
 S.L.pl=[];for(let i=0;i<n;i++){const l=on(i),z=3-i*4;D(rbox(1.7,.08,.7,.02),TR(0,5.06,z),l>.02?[2.2*l,2.15*l,1.9*l]:[.05,.05,.07],{mode:1,sh:false})}},
street(k='day',lamps=null){const N=k=='night';E.day();S.sky=sky(k);if(k=='sunset')Object.assign(S.L,{sd:[-.6,.42,.6],sc:[2.3,1.25,.75],sk:[.62,.5,.75],gr:[.5,.35,.4],fc:[.95,.55,.5],fd:.013,rc:[.8,.4,.3]});if(N)Object.assign(S.L,{sd:[.4,.9,.5],sc:[.16,.2,.42],sk:[.13,.16,.36],gr:[.06,.06,.15],fc:[.03,.035,.11],fd:.026,rc:[.25,.3,.7]});if(k=='dawn')Object.assign(S.L,{sd:[-.5,.5,.7],sc:[1.6,1.2,.85],sk:[.75,.7,.85],gr:[.6,.45,.42],fc:[1,.82,.7],fd:.009});
 D(rbox(5.4,.1,80,0),TR(0,-.05,-22),'#4b5060',{sh:false,spec:.15});for(let i=0;i<14;i++)box(0,.012,8-i*4.5,.2,.02,2,'#ffd84d',0,{sh:false});
 for(const s of[-1,1]){D(rbox(3,.22,80,.02),TR(s*4.2,.03,-22),'#ffffff',{tex:tile('s','#c9cbd2','#a9acb8'),rep:[1,26]});D(rbox(30,.1,80,0),TR(s*20.6,0,-22),'#5fae4c',{sh:false,spec:0});
  for(let i=0;i<6;i++){const x=s*9.4,z=4-i*8.5,c=['#ffd9a0','#a8d8f0','#f7b2b2','#c9e6a8','#e3c6f2'][(i+(s>0?2:0))%5];box(x,2,z,5,4,5.4,c,.08);D(cone(4),X(TR(x,3.9,z),RY(Math.PI/4),SC(4.4,2.4,4.6)),['#c8473b','#5b4a9c','#3f7f8c'][(i+(s>0?1:0))%3]);const ry=-s*Math.PI/2;win(x-s*2.52,2.3,z-1.4,1.1,1.2,ry,N&&(i+s)%3!=0);win(x-s*2.52,2.3,z+1.4,1.1,1.2,ry,N&&i%2==0);box(x-s*2.55,1,z,.14,2,1,'#7a4b2a',.03);tree(s*6.1,z-4.2,.95,N?'#2e6e4a':k=='sunset'?'#7f9a3c':'#4caf50')}}
 if(lamps){S.L.pl=[];lamps.forEach((l,i)=>{const z=l.z,x=l.x??2.95;D(cyl(),X(TR(x,0,z),SC(.08,4.6,.08)),'#30364a');box(x-.45,4.6,z,1.1,.1,.12,'#30364a',.03);box(x-.9,4.5,z,.6,.16,.4,'#30364a',.05);const v=l.v;D(rbox(.46,.08,.3,.03),TR(x-.9,4.4,z),v>.02?[3.4*v,2.7*v,1.5*v]:[.05,.05,.06],{mode:1,sh:false});if(v>.02){S.L.pl.push({p:[x-1.0,4.0,z],r:7.5,c:[4.6*v,3.6*v,2*v]});D(cone(28),X(TR(x-.9,0,z),SC(1.9,4.4,1.9)),[1,.8,.4],{add:1,a:.08*v,mode:3,sh:false,cone:[x-.9,z]});D(cyl(),X(TR(x-.9,.02,z),SC(1.9,.01,1.9)),[1,.8,.4],{add:1,a:.22*v,mode:3,sh:false})}})}},
home(open=0){Object.assign(S.L,{sd:[.4,.8,.8],sc:[1.5,1.28,1.0],sk:[.78,.75,.82],gr:[.6,.48,.42],fc:[1,.9,.8],fd:.003});floor(wood('h','#b97a48','#ad6f3f'),[4,4],0,16,16);box(-5.2,3,-4,8,6.4,.3,'#8fd0c8',.02);box(5.2,3,-4,8,6.4,.3,'#8fd0c8',.02);box(0,5.3,-4,4,2,.3,'#8fd0c8',.02);for(const x of[-5.2,5.2])box(x,.25,-3.8,8,.5,.12,'#ffffff',.02);
 box(-1.25,2.2,-3.9,.2,4.4,.5,'#ffffff',.03);box(1.25,2.2,-3.9,.2,4.4,.5,'#ffffff',.03);box(0,4.35,-3.9,2.7,.2,.5,'#ffffff',.03);
 const P=X(TR(-1.15,0,-3.9),RY(open*1.5));D(rbox(2.3,4.2,.14,.03),mul(P,TR(1.15,2.15,0)),'#e2533f');D(sph(),X(P,TR(2.05,2,.14),SC(.1)),'#ffd84d');D(rbox(1.5,1.2,.05,.02),X(P,TR(1.15,3.1,.07)),'#c8402f');D(rbox(1.5,1.4,.05,.02),X(P,TR(1.15,1.3,.07)),'#c8402f');
 D(quad(),X(TR(0,3,-9),SC(16,10,1)),[1.5,1.5,1.45],{tex:sign('out',512,320,x=>{const q=x.createLinearGradient(0,0,0,320);q.addColorStop(0,'#8fd3ff');q.addColorStop(.6,'#eafaff');q.addColorStop(.6,'#7ecb63');q.addColorStop(1,'#a8dd86');x.fillStyle=q;x.fillRect(0,0,512,320)}),mode:1,rep:[1,1]});
 D(cyl(),X(TR(0,.01,.4),SC(2.6,.03,1.9)),'#f4a83c');D(cyl(),X(TR(0,.02,.4),SC(2.2,.03,1.55)),'#ead2a4');
 box(-3.5,3.2,-3.8,1.4,1.7,.1,'#ffffff',.03);D(quad(),X(TR(-3.5,3.2,-3.73),SC(1.15,1.45,1)),'#ffffff',{tex:photo(),rep:[1,1]});
 box(3.6,.9,-3.3,2.2,1.8,.8,'#d8894a',.05);D(cyl(),X(TR(3.6,1.8,-3.3),SC(.25,.5,.25)),'#4f86d8');for(let i=0;i<5;i++)D(sph(),X(TR(3.6+Math.cos(i*1.3)*.25,2.55+(i%2)*.2,-3.3+Math.sin(i*1.3)*.2),SC(.22)),i%2?'#ff6fae':'#ffd84d')},
kitchen(){Object.assign(S.L,{sd:[-.5,.8,.7],sc:[1.5,1.3,1.0],sk:[.8,.78,.86],gr:[.62,.5,.42],fc:[1,.92,.8],fd:.003});floor(tile('k','#e9cfa6','#d9b586'),[8,8],0,16,16);box(0,3,-4.5,16,6.4,.3,'#ffd98a',.02);
 box(-3.6,1.0,-3.8,5,2,1.2,'#ffffff',.05);box(-3.6,2.05,-3.8,5.2,.14,1.35,'#8a5a30',.04);for(const x of[-5.2,-3.6,-2])box(x,1.05,-3.17,1.3,1.5,.06,'#6fc3b5',.03);box(-3.6,4.7,-4.1,5,1.4,.8,'#6fc3b5',.05);
 box(3.6,2.1,-3.7,1.9,4.2,1.3,'#ecf3f8',.1);box(3.6,2.7,-3.03,1.86,.05,.03,'#9fb0bd',0);box(2.9,3.3,-2.98,.09,.8,.09,'#8d9dac',.03);win(.5,3.5,-4.3,1.9,1.9);},
table(x=0,z=0){D(rbox(4,.16,2,.06),TR(x,1.35,z),'#c98247');for(const i of[-1,1])for(const j of[-1,1])box(x+i*1.75,.65,z+j*.8,.18,1.3,.18,'#a9683a',.03)},
cakes(x,y,z,n=5){D(cyl(),X(TR(x,y,z),SC(.62,.06,.62)),'#ffffff');for(let i=0;i<n;i++)D(cyl(),X(TR(x+(rnd(i)-.5)*.06,y+.06+i*.11,z),SC(.46,.1,.46)),i%2?'#e8a14a':'#d98b36');if(n>0){box(x,y+.1+n*.11,z,.2,.09,.2,'#ffe680',.03);D(sph(),X(TR(x+.16,y+.05+n*.11,z+.1),SC(.24,.05,.2)),'#a8501c',{spec:2})}},
bed(k='night',sun=0){const n=k=='night';if(n)Object.assign(S.L,{sd:[.2,.7,-.35],sc:[.3,.42,.95],sk:[.17,.2,.45],gr:[.1,.09,.22],fc:[.05,.06,.18],fd:.01,rc:[.5,.6,1.2]});if(sun)Object.assign(S.L,{sd:[.25,.6,.5],sc:[.3+sun*2,.4+sun*1.3,.8+sun*.1],sk:[.17+sun*.65,.2+sun*.5,.45+sun*.3],gr:[.1+sun*.5,.09+sun*.35,.22+sun*.2],fc:[.05+sun*.9,.06+sun*.7,.18+sun*.4],fd:.01-.006*sun,rc:[.5,.5,.8]});
 floor(wood('b','#8a5b3c','#7f5235'),[4,4],0,16,16);for(const x of[-5.6,5.6])box(x,3,-4,7.6,6.4,.3,'#5a78c8',.02);box(0,.75,-4,4,1.5,.3,'#5a78c8',.02);box(0,5.7,-4,4,1.2,.3,'#5a78c8',.02);
 D(quad(),X(TR(0,3.4,-6),SC(9,6,1)),n&&!sun?[1.2,1.2,1.3]:[lerp(1.2,1.5,sun),lerp(1.2,1.4,sun),1.3],{tex:sky(sun>.35?'dawn':'night'),rep:[.4,.45],mode:1,sh:false});
 if(!sun)D(sph(),X(TR(.9,4.1,-5.6),SC(.5)),[2.2,2.1,1.7],{mode:1,sh:false});else D(sph(),X(TR(.6,1.2+sun*2.3,-5.6),SC(.62)),[4,2.9,1.3],{mode:1,sh:false});
 box(0,1.55,-3.8,4.2,.16,.6,'#ffffff',.04);box(0,5.1,-3.85,4.2,.16,.3,'#ffffff',.04);for(const x of[-1.95,1.95,0])box(x,3.3,-3.88,x?.16:.09,3.6,.16,'#ffffff',.03);for(const x of[-2.5,2.5])box(x,3.3,-3.7,.85,4.2,.22,'#e8566a',.1);
 box(-3.6,.55,-1.9,2.5,.7,3.8,'#a9683a',.06);box(-3.6,1.0,-1.8,2.4,.5,3.6,'#ffffff',.14);box(-3.6,1.1,-1.1,2.5,.5,2.4,'#e8566a',.15);box(-3.6,1.4,-3.1,1.7,.36,.8,'#ffffff',.15);box(-3.6,1.3,-3.75,2.6,2.2,.2,'#a9683a',.06);
 box(3.7,1.0,-3.2,2,2,1,'#d8894a',.05);D(cyl(),X(TR(0,.01,-.6),SC(2.4,.03,1.8)),'#f4d35e')}};
function photo(){return tex('photo',230,290,x=>{x.fillStyle='#ffe9b8';x.fillRect(0,0,230,290);x.fillStyle='#8fd3ff';x.fillRect(12,12,206,180);x.fillStyle='#7ecb63';x.fillRect(12,192,206,86);const p=(X0,Y,s,h,t,b)=>{x.fillStyle=t;x.fillRect(X0-24*s,Y,48*s,60*s);x.fillStyle=h;x.fillRect(X0-32*s,Y-58*s,64*s,40*s);if(b){x.beginPath();x.arc(X0-26*s,Y-62*s,15*s,0,7);x.arc(X0+26*s,Y-62*s,15*s,0,7);x.fill()}x.fillStyle='#ffd9b8';x.fillRect(X0-28*s,Y-46*s,56*s,46*s);x.fillStyle='#24161a';x.fillRect(X0-16*s,Y-32*s,8*s,12*s);x.fillRect(X0+8*s,Y-32*s,8*s,12*s);x.fillRect(X0-10*s,Y-12*s,20*s,4*s)};p(82,140,1.25,'#5d3820','#2f7fd0');p(158,190,.95,'#f2b632','#e8322e',1)},false)}
// ---------- 2D overlay ----------
const out=document.createElement('canvas');out.width=W;out.height=H;const c2=out.getContext('2d');
function stroked(x,s,X0,Y,sz,fillc,font='Archivo Black',lw=.24,rot=0,sc=1){x.save();x.translate(X0,Y);x.rotate(rot);x.scale(sc,sc);x.font=`900 ${sz}px "${font}"`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle='#12142b';x.lineWidth=sz*lw;x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=16;x.shadowOffsetY=7;x.strokeText(s,0,0);x.shadowColor='transparent';x.fillStyle=fillc;x.fillText(s,0,0);x.restore()}
function tag(s,Y,k,bg='#12142b',fg='#ffd84d',sz=58){const x=c2;x.save();x.font=`900 ${sz}px "Archivo Black"`;const w=x.measureText(s).width+70;x.translate(W/2,Y);x.rotate(-.03);const q=back(k*3.5);x.scale(q,q);x.fillStyle=bg;x.strokeStyle=fg;x.lineWidth=7;x.beginPath();x.roundRect(-w/2,-sz*.85,w,sz*1.7,24);x.fill();x.stroke();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,4);x.restore()}
function subBtn(t,Y=1500){const x=c2,ck=1.35,p=t>ck,q=back(t*3)*(1-.12*Math.max(0,1-Math.abs(t-ck)/.12));x.save();x.translate(W/2,Y);x.scale(q,q);x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=26;x.shadowOffsetY=10;x.fillStyle=p?'#2b2f42':'#ff2338';x.strokeStyle='#fff';x.lineWidth=8;x.beginPath();x.roundRect(-300,-68,600,136,68);x.fill();x.shadowColor='transparent';x.stroke();x.font='900 66px Montserrat';x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(p?'SUBSCRIBED':'SUBSCRIBE',0,5);x.restore();
 const m=ss(.35,ck-.1,t),cx=lerp(1000,730,m),cy=lerp(Y+330,Y+34,m);x.save();x.translate(cx,cy);x.scale(1.5,1.5);x.rotate(-.1);x.beginPath();x.moveTo(0,0);x.lineTo(0,58);x.lineTo(14,45);x.lineTo(25,69);x.lineTo(36,64);x.lineTo(25,41);x.lineTo(43,41);x.closePath();x.fillStyle='#fff';x.strokeStyle='#12142b';x.lineWidth=5;x.stroke();x.fill();x.restore()}
function speed(a=.5,c='255,255,255'){const x=c2;x.save();x.translate(W/2,H/2);for(let i=0;i<46;i++){const s=Math.floor(TT*15)*50+i,an=rnd(s)*6.283,r=720+rnd(s+3)*260;x.rotate(0);x.fillStyle=`rgba(${c},${a*(.4+rnd(s+7)*.6)})`;x.beginPath();const w=.006+rnd(s+1)*.01;x.moveTo(Math.cos(an)*r,Math.sin(an)*r);x.lineTo(Math.cos(an-w)*1300,Math.sin(an-w)*1300);x.lineTo(Math.cos(an+w)*1300,Math.sin(an+w)*1300);x.fill()}x.restore()}
