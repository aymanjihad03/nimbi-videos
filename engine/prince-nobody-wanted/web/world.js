import {THREE,LM,mat,glow,box,rbox,cyl,ball,at,V,R,seed,pick,lerp,lerpV,clamp,eio,eo,ei,hash,scene,camera,canvasTex,RoundedBoxGeometry,look,dof,gradeSet,flash,setTOD,TOD,shadowAt,onReset,overlay,envAt,lineAt,SPOKEN,T,Te,TL,bloom,run} from './core.js';
import {avatar,pose as kpose,POSES,walk,runCycle,OUTFIT,ACC,HAIR,SKIN,SHIRT,HAIRCOL,PANTS} from './kits/characters.js';
import {TEX,pine,tree,house,hills,clouds} from './kits/sets.js';
import {burst,twinkle,confetti,poof,weather,motes,lightning,orb,dust} from './kits/fx.js';
import {throne} from './kits/props.js';
export {THREE,V,lerp,lerpV,clamp,eio,eo,ei,hash,T,Te,TL,SPOKEN,POSES,walk,runCycle,flash,run,bloom,overlay,dof,setTOD,gradeSet,look,camera,scene,ball,box,cyl,mat,glow,at};
// ---------- faces ----------
const FC={};const K='#17101a';
export function faceMat(iris,mood,m,bl,fem){const k=[iris,mood,m,bl,fem].join();if(FC[k])return FC[k];
 const tex=canvasTex(320,320,g=>{g.lineCap=g.lineJoin='round';const ex=[98,222],ey=150;
  const P={smile:[1,0,0],joy:[1.08,-16,0],sad:[.9,-8,18],cry:[.86,-8,20],angry:[.82,16,-20],shock:[1.25,-26,0],scared:[1.16,-14,16],determined:[.86,12,-14],smirk:[.84,2,-6],neutral:[.95,0,0],worried:[1.02,-10,15],sing:[1,-8,6],closed:[1,-6,6],evil:[.8,16,-24],soft:[.92,-4,8]}[mood]||[1,0,0];
  const shut=bl||mood==='closed'||mood==='sing';
  ex.forEach((x,i)=>{const s=i?-1:1,rx=36*Math.min(1.08,P[0]),ry=46*P[0];
   if(shut){g.strokeStyle=K;g.lineWidth=10;g.beginPath();g.arc(x,ey-14,34,Math.PI*.15,Math.PI*.85);g.stroke();if(fem){for(const a of[.2,.5,.8]){g.beginPath();const q=Math.PI*a;g.moveTo(x+Math.cos(q)*34,ey-14+Math.sin(q)*34);g.lineTo(x+Math.cos(q)*46,ey-14+Math.sin(q)*48);g.lineWidth=6;g.stroke();}}}
   else{g.fillStyle='#fff';g.strokeStyle=K;g.lineWidth=7;g.beginPath();g.ellipse(x,ey,rx,ry,0,0,7);g.fill();g.save();g.clip();const ir=mood==='shock'||mood==='scared'?17:25,iy=ey+4;
    g.fillStyle=iris;g.beginPath();g.ellipse(x+s*3,iy,ir,ir*1.15,0,0,7);g.fill();g.fillStyle=K;g.beginPath();g.ellipse(x+s*3,iy,ir*.55,ir*.66,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+s*3-8,iy-10,7,0,7);g.arc(x+s*3+8,iy+9,3.5,0,7);g.fill();
    if(['angry','determined','smirk','evil'].includes(mood)){g.fillStyle=window.SKINLID||'#00000000';}
    g.restore();g.beginPath();g.ellipse(x,ey,rx,ry,0,0,7);g.stroke();g.lineWidth=12;g.beginPath();g.ellipse(x,ey,rx,ry,0,Math.PI*1.12,Math.PI*1.88);g.stroke();
    if(fem){g.lineWidth=7;for(const q of[1.15,1.28]){const a=Math.PI*(s>0?q:3-q);g.beginPath();g.moveTo(x+Math.cos(a)*rx,ey+Math.sin(a)*ry);g.lineTo(x+Math.cos(a)*(rx+15),ey+Math.sin(a)*(ry+13));g.stroke();}}}
   g.strokeStyle='#2a1a16';g.lineWidth=13;g.beginPath();const by=ey-66+P[1]-(P[0]>1.1?8:0);g.moveTo(x-s*34,by+P[2]*.9);g.quadraticCurveTo(x,by-10,x+s*32,by-P[2]*.9);g.stroke();
   if(['smile','joy','soft','sing','closed','cry','sad'].includes(mood)){g.fillStyle='rgba(255,110,110,.28)';g.beginPath();g.ellipse(x-s*26,ey+60,24,13,0,0,7);g.fill();}
   if(mood==='cry'){g.fillStyle='#8fdcff';g.beginPath();g.ellipse(x-s*6,ey+66,9,24,0,0,7);g.fill();}});
  if(mood==='scared'){g.fillStyle='#8fdcff';g.beginPath();g.ellipse(284,90,9,16,0,0,7);g.fill();}
  const X=160,Y=246;g.strokeStyle=K;g.lineWidth=9;
  const open=(w,h,up)=>{g.fillStyle='#5a1420';g.beginPath();if(up){g.moveTo(X-w,Y-h*.4);g.quadraticCurveTo(X,Y-h*.55,X+w,Y-h*.4);g.quadraticCurveTo(X+w*.8,Y+h,X,Y+h);g.quadraticCurveTo(X-w*.8,Y+h,X-w,Y-h*.4);}else g.ellipse(X,Y,w,h,0,0,7);g.fill();g.save();g.clip();g.fillStyle='#fff';g.fillRect(X-w,Y-h-4,w*2,h*.62);g.fillStyle='#ff7f8c';g.beginPath();g.ellipse(X,Y+h,w*.6,h*.5,0,0,7);g.fill();g.restore();g.stroke();};
  const up=['smile','joy','smirk','soft','sing','closed'].includes(mood);
  if(m===2)open(mood==='joy'?44:34,mood==='angry'||mood==='shock'?30:25,up);else if(m===1)open(26,13,up);
  else if(mood==='joy')open(40,22,true);else if(mood==='shock')open(22,26,false);
  else if(mood==='scared'||mood==='worried'){g.beginPath();g.moveTo(X-32,Y+4);for(let i=1;i<5;i++)g.lineTo(X-32+i*16,Y+(i%2?-7:5));g.stroke();}
  else if(mood==='evil'){g.fillStyle='#fff';g.beginPath();g.moveTo(X-46,Y-14);g.quadraticCurveTo(X,Y+38,X+46,Y-14);g.closePath();g.fill();g.stroke();}
  else if(['sad','cry','angry'].includes(mood)){g.beginPath();g.arc(X,Y+30,34,Math.PI*1.22,Math.PI*1.78);g.stroke();}
  else if(mood==='smirk'){g.beginPath();g.moveTo(X-24,Y+2);g.quadraticCurveTo(X+10,Y+10,X+34,Y-14);g.stroke();}
  else if(mood==='neutral'||mood==='determined'){g.beginPath();g.moveTo(X-22,Y);g.lineTo(X+22,Y);g.stroke();}
  else{g.beginPath();g.arc(X,Y-26,36,Math.PI*.2,Math.PI*.8);g.stroke();}
 });return FC[k]=LM({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});}
// ash faces: glowing slit eyes
function ashFace(m,mad){const k='ash'+m+mad;if(FC[k])return FC[k];return FC[k]=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,color:new THREE.Color(2.2,2.2,2.2),polygonOffset:true,polygonOffsetFactor:-2,map:canvasTex(320,320,g=>{g.fillStyle='#ff7a1a';for(const s of[-1,1]){g.beginPath();g.moveTo(160+s*128,86);g.lineTo(160+s*26,mad?148:138);g.lineTo(160+s*44,176);g.lineTo(160+s*116,mad?150:158);g.closePath();g.fill();}
  const h=[10,24,40][m];g.beginPath();g.moveTo(60,224);for(let i=0;i<=8;i++)g.lineTo(60+i*25,226+(i%2?8:-6));for(let i=8;i>=0;i--)g.lineTo(60+i*25,226+h+(i%2?8:-4));g.closePath();g.fill();})});}
// ---------- outfits ----------
OUTFIT.tunic=(g,o)=>{g.fillStyle=o.dark;g.beginPath();g.moveTo(84,0);g.lineTo(128,92);g.lineTo(172,0);g.fill();g.fillStyle=o.in||'#e8d8b8';g.beginPath();g.moveTo(98,0);g.lineTo(128,64);g.lineTo(158,0);g.fill();g.strokeStyle='#5a3a1a';g.lineWidth=5;for(const y of[18,36]){g.beginPath();g.moveTo(108,y);g.lineTo(148,y+10);g.stroke();}g.fillStyle='#4a2f1a';g.fillRect(0,186,256,30);g.fillStyle='#e0b040';g.fillRect(110,180,36,42);g.fillStyle='#4a2f1a';g.fillRect(118,190,20,22);if(o.patch){g.fillStyle=o.patch;g.fillRect(24,110,50,46);g.strokeStyle='#fff8';g.setLineDash([8,7]);g.strokeRect(24,110,50,46);g.setLineDash([]);}};
OUTFIT.prince=(g,o)=>{g.fillStyle=o.dark;g.fillRect(0,0,58,256);g.fillRect(198,0,58,256);g.strokeStyle='#ffd24a';g.lineWidth=9;for(const x of[58,198]){g.beginPath();g.moveTo(x,0);g.lineTo(x,256);g.stroke();}g.fillStyle='#ffd24a';for(let y=34;y<180;y+=42){g.beginPath();g.arc(128,y,9,0,7);g.fill();}g.fillRect(0,190,256,22);g.fillStyle='#fff';g.fillRect(60,0,136,16);};
OUTFIT.ash=(g,o)=>{g.strokeStyle='#ff6a1a';g.lineWidth=12;for(const p of[[128,40,90,110,140,150,100,240],[150,90,210,120,190,190],[90,110,40,90,20,150]]){g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke();}g.strokeStyle='#ffd08a';g.lineWidth=4;g.beginPath();[[128,40],[90,110],[140,150],[100,240]].forEach(p=>g.lineTo(...p));g.stroke();};
OUTFIT.gown=(g,o)=>{g.fillStyle=o.dark;g.beginPath();g.moveTo(128,110);g.lineTo(0,256);g.lineTo(256,256);g.fill();g.fillStyle='#ffe08a';g.fillRect(0,100,256,14);g.beginPath();g.arc(128,46,15,0,7);g.fill();};
// ---------- actor ----------
const ALL=[];
export function actor(o){const a=avatar({...o,acc:[]});const u=a.userData;u.cfg=o;u.items={};
 const head=(n,m)=>{m.position.y-=4.02;u.head.add(m);u.items[n]=m;},arm=(n,m,L)=>{(L?u.armL:u.armR).add(m);u.items[n]=m;};
 for(const q of o.acc||[]){const[n,ao]=Array.isArray(q)?q:[q,{}];const m=(X[n]||ACC[n])(ao||{});const nm=(ao&&ao.as)||n;if(m.userData.head)head(nm,m);else if(m.userData.arm)arm(nm,m,m.userData.arm==='L');else{u.hip.add(m);u.items[nm]=m;}}
 if(o.headS)u.head.scale.setScalar(o.headS);u.def=o.def||Object.keys(u.items);a.visible=false;ALL.push(a);return a;}
const X={
 blade:(o={})=>{const g=new THREE.Group(),b=new THREE.Group();const bm=o.glow?glow(o.glow,o.gi||2):mat(o.col||'#dfe8f4',{emissive:'#33404f',emissiveIntensity:.5});const L=o.len||2.7;b.add(at(box(.26,L,.09,bm),0,L/2+.25,0));const tip=new THREE.Mesh(new THREE.ConeGeometry(.184,.45,4),bm);tip.rotation.y=Math.PI/4;tip.scale.z=.4;b.add(at(tip,0,L+.46,0),at(box(.95,.17,.24,mat(o.hilt||'#e0a93a')),0,.2,0),at(box(.18,.55,.18,mat('#5a3418')),0,-.15,0),at(ball(.17,mat(o.gem||'#e0a93a'),1),0,-.48,0));
  if(o.fire){b.userData.fl=[];for(let i=0;i<5;i++){const s=new THREE.Sprite(FIRE);b.add(at(s,0,.5+i*L/4.4,0));b.userData.fl.push(s);}FIRES.push(b);}
  g.add(b);g.position.set(0,-1.72,.12);g.rotation.x=Math.PI/2;g.userData.arm=o.left?'L':'R';return g;},
 broken:()=>X.blade({len:.9}),
 stick:()=>{const g=new THREE.Group();g.add(at(cyl(.1,.12,3.2,mat('#9a6a3a'),8),0,1.2,0));g.position.set(0,-1.72,.12);g.rotation.x=Math.PI/2;g.userData.arm='R';return g;},
 broom:()=>{const g=new THREE.Group();g.add(at(cyl(.09,.09,5,mat('#b07a44'),8),0,-.6,0),at(cyl(.28,.62,1.2,mat('#e8c25a'),10),0,-3.5,0),at(cyl(.3,.3,.18,mat('#b8402a'),10),0,-2.95,0));g.position.set(0,-1.7,.1);g.rotation.x=.9;g.userData.arm='R';return g;},
 helm:()=>{const g=new THREE.Group(),m=mat('#aab4c4',{emissive:'#222831',emissiveIntensity:.6});g.add(at(rbox(1.62,1.5,1.56,.24,m),0,4.75,0),at(box(1.3,.2,.1,mat('#0a0a10')),0,4.86,.77),at(box(.12,.9,.14,m),0,4.72,.8),at(box(.18,.75,1.5,mat('#2fa36a')),0,5.75,-.1));for(let i=-2;i<3;i++)g.add(at(box(.07,.34,.06,mat('#0a0a10')),i*.2,4.4,.78));g.userData.head=true;return g;},
 beard2:(o={})=>{const g=new THREE.Group(),m=mat(o.col);g.add(at(rbox(1.34,.86,.5,.2,m),0,3.68,.5),at(rbox(.9,.5,.4,.16,m),0,3.3,.52));for(const s of[-1,1])g.add(at(rbox(.26,1.05,.9,.1,m),s*.66,4.35,.16),at(rbox(.44,.15,.14,.06,m),s*.24,4.47,.68));g.userData.head=true;return g;},
 patch:()=>{const g=new THREE.Group();g.add(at(box(.46,.46,.06,mat('#1a1414')),.27,4.72,.67),at(box(1.44,.09,1.34,mat('#1a1414')),0,4.96,0));g.userData.head=true;return g;},
 spec:()=>{const g=new THREE.Group(),m=mat('#20242c');for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(.3,.032,6,20),m);g.add(at(r,s*.27,4.68,.69));}g.add(at(box(.1,.05,.05,m),0,4.7,.7));g.userData.head=true;return g;},
 spikes:()=>{const g=new THREE.Group(),m=mat('#1c1a20');for(let i=0;i<9;i++){const a=i/9*Math.PI*2,c=new THREE.Mesh(new THREE.ConeGeometry(.2,1.1+(i%2)*.5,4),m);c.castShadow=true;g.add(at(c,Math.cos(a)*.66,5.55,Math.sin(a)*.62));const e=new THREE.Mesh(new THREE.ConeGeometry(.09,.5,4),glow('#ff5a1a',1.6));g.add(at(e,Math.cos(a)*.7,5.3,Math.sin(a)*.72));}g.add(at(cyl(.78,.78,.3,m,9),0,5.1,0));g.userData.head=true;return g;},
 circlet:()=>{const g=new THREE.Group();g.add(at(box(1.58,.12,1.52,mat('#ffd24a',{emissive:'#6a4a00',emissiveIntensity:.6})),0,5.02,0),at(ball(.13,glow('#8ff5c8',1.3),1),0,5.04,.78));g.userData.head=true;return g;},
 pads:(o={})=>{const g=new THREE.Group(),m=mat(o.col||'#232128');for(const s of[-1,1]){g.add(at(rbox(1.3,.6,1.4,.12,m),s*1.6,4.0,0));const c=new THREE.Mesh(new THREE.ConeGeometry(.22,1,4),m);g.add(at(c,s*1.8,4.6,0));}return g;},
};
const soft=canvasTex(96,96,g=>{const r=g.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,'rgba(255,240,190,1)');r.addColorStop(.3,'rgba(255,150,50,.75)');r.addColorStop(1,'rgba(255,60,10,0)');g.fillStyle=r;g.fillRect(0,0,96,96);});
const FIRE=new THREE.SpriteMaterial({map:soft,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,color:new THREE.Color(1.5,1.1,.9),fog:false});const FIRES=[];
HAIR.messy=(g,m)=>{g.add(at(rbox(1.52,.95,.36,.14,m),0,4.9,-.58));for(const s of[-1,1])g.add(at(rbox(.24,.66,1.2,.1,m),s*.72,4.96,-.06));[[-.5,5.16,.58,.55],[-.12,5.24,.66,.2],[.3,5.2,.64,-.25],[.58,5.1,.54,-.6]].forEach(([x,y,z,r])=>{const f=rbox(.46,.4,.46,.12,m);at(f,x,y,z);f.rotation.set(.3,0,r);g.add(f);});for(const[x,z,r]of[[.1,-.2,.5],[-.35,-.3,-.4],[.45,-.1,.9]]){const f=rbox(.34,.5,.34,.1,m);at(f,x,5.48,z);f.rotation.set(-.4,0,r);g.add(f);}};
const row={skin:'#f5d0a8',hair:'messy',hairCol:'#8a4a22',iris:'#1fb877'};
export const A={};
A.kid=actor({...row,shirt:'#b08a5a',dark:'#7a5a34',kind:'tunic',patch:'#7a9a5a',pants:'#5a4632',shoe:'#3a2a1c',scale:.6,headS:1.34,acc:['broom','stick'],def:[]});
A.teen=actor({...row,shirt:'#9a8a4a',dark:'#6a5c2c',kind:'tunic',patch:'#a86a3a',pants:'#5a4632',shoe:'#3a2a1c',scale:.8,headS:1.14,acc:['stick'],def:['stick']});
A.row=actor({...row,shirt:'#2f9a62',dark:'#1c6a42',kind:'tunic',in:'#f0e0c0',pants:'#4a3a2c',shoe:'#2e2018',scale:.98,acc:['blade',['blade',{glow:'#fff3c0',gi:2.6,as:'star'}],'broken','helm','crown',['cape',{col:'#1f8a58'}]],def:[]});
const dr={skin:'#eec39a',shirt:'#c8322e',dark:'#8a1c1c',kind:'prince',pants:'#3a2030',shoe:'#1e1418',hair:'spiky',hairCol:'#1c1418',iris:'#a8482a'},vi={skin:'#f6d9ba',shirt:'#2f62d0',dark:'#1c3c8c',kind:'prince',pants:'#232c4c',shoe:'#14182a',hair:'swoop',hairCol:'#e6c04a',iris:'#3a7ae0'},fi={skin:'#f8d8b8',shirt:'#f0922a',dark:'#b0601a',kind:'prince',pants:'#5a3a24',shoe:'#2e1e14',hair:'curly',hairCol:'#d8502a',iris:'#8a6a2a'};
A.dK=actor({...dr,scale:.84,headS:1.12,acc:['blade'],def:[]});A.vK=actor({...vi,scale:.74,headS:1.18,acc:['spec','blade'],def:['spec']});A.fK=actor({...fi,scale:.64,headS:1.28,acc:['blade'],def:[]});
A.dr=actor({...dr,scale:1.14,acc:['blade',['cape',{col:'#7a1414'}]],def:['cape']});A.vi=actor({...vi,scale:1.04,acc:['spec','blade',['cape',{col:'#16306e'}]],def:['spec','cape']});A.fi=actor({...fi,scale:.92,headS:1.08,acc:['blade',['cape',{col:'#8a4a12'}]],def:['cape']});
A.king=actor({skin:'#f0cfa8',shirt:'#6a35b8',dark:'#43207a',kind:'king',pants:'#3a1c60',shoe:'#241438',hair:'buzz',hairCol:'#d8d2c8',iris:'#5a7aa0',scale:1.06,acc:['crown',['beard2',{col:'#e4ded4',as:'beard'}],['cape',{col:'#8a1c2c'}]]});
A.bram=actor({skin:'#dca878',shirt:'#7a5a3a',dark:'#4a341e',kind:'tunic',pants:'#3e3226',shoe:'#241a12',hair:'buzz',hairCol:'#a8a49c',iris:'#6a8a3a',scale:1.0,acc:['patch',['beard2',{col:'#a8a49c',as:'beard'}],'stick'],def:['patch','beard']});
A.mom=actor({skin:'#f7d5b0',shirt:'#f4f0ff',dark:'#b8a8ec',kind:'gown',pants:'#d8ccf8',shoe:'#b8a8e0',hair:'long',hairCol:'#8a4a22',iris:'#1fb877',fem:1,scale:1,acc:['circlet','blade'],def:['circlet']});
A.kn=actor({skin:'#eec39a',shirt:'#b8c0cc',kind:'armor',sleeves:'#8a94a4',pants:'#5a6270',shoe:'#3a404a',hair:'buzz',hairCol:'#2a1b14',iris:'#444',scale:1.05,acc:['helm','blade']});
for(let i=0;i<6;i++)A['s'+i]=actor({skin:'#565058',shirt:'#443e46',dark:'#141216',kind:'ash',pants:'#3a343c',shoe:'#161418',hair:'none',hairCol:'#1a181c',scale:1.0,ash:1,acc:[['blade',{col:'#3a3030',glow:'#ff6a22',gi:1.1,hilt:'#1a1618',gem:'#1a1618'}]]});
A.ash=actor({skin:'#4a444e',shirt:'#3a363e',dark:'#111',kind:'ash',sleeves:'#48424c',pants:'#343038',shoe:'#121014',hair:'none',hairCol:'#1a181c',scale:2.7,ash:1,acc:['spikes','pads',['cape',{col:'#3a0f0c'}]]});
{const u=A.ash.userData;const mk=(src,L)=>{const s=src;const f=X.blade({glow:'#ff7426',gi:1.9,len:3,fire:1,hilt:'#141216',gem:'#ff5a1a'});s.add(f);return s;};
 const a3=u.armL.clone(true),a4=u.armR.clone(true);a3.position.set(1.55,3.05,-.25);a4.position.set(-1.55,3.05,-.25);u.hip.add(a3,a4);mk(u.armL);mk(u.armR);mk(a3);mk(a4);u.arm3=a3;u.arm4=a4;}
// pose + place
export function put(a,x,z,ry=0,p={},t=0){a.visible=true;a.position.set(x,p.y||0,z);a.rotation.set(p.rx||0,ry,p.rz||0);const u=a.userData,c=u.cfg;a.scale.setScalar((c.scale||1)*(p.s||1));
 a.rotation.order='YXZ';kpose(a,p);if(p.lean){const L=p.lean;u.hip.position.y+=2-2*Math.cos(L);u.hip.position.z=-2*Math.sin(L);}else u.hip.position.z=0;if(u.cfg.headS)u.head.scale.setScalar(u.cfg.headS);
 const on=p.it||u.def;for(const k in u.items)u.items[k].visible=on.includes(k);
 u.head.children[2].visible=!on.includes('helm');for(const k of['blade','star'])if(u.items[k]&&!c.ash)u.items[k].rotation.x=PI/2*(1+(p.up||0)*.96);const e=p.talk?envAt(t):0,m=p.talk?(e>.5?2:e>.16?1:0):(p.m||0);
 if(c.ash){u.face.material=ashFace(m,p.mad?1:0);if(u.arm3){const q=p.a3||[-.5,0,.5],r=p.a4||[-.5,0,-.5];u.arm3.rotation.set(...q);u.arm4.rotation.set(...r);}}
 else{const bl=!p.noBlink&&((t*.37+hash(c.scale*77+c.skin.length))%1)<.028?1:0;u.face.material=faceMat(c.iris||'#5a4030',p.e||'smile',m,bl,c.fem||0);}
 return a;}
export const TK=(t,o={})=>({talk:1,hx:Math.sin(t*5)*.05-.02,hy:Math.sin(t*2.3)*.08,aR:[-.5-Math.sin(t*4.2)*.28,0,-.2],aL:[-.25+Math.sin(t*3.4)*.2,0,.16],...o});
export const ID=(t,o={})=>({hx:Math.sin(t*1.4)*.03,bob:Math.sin(t*2.2)*.03,...o});
// sword arm swing. kinds
export const sw=(k,a=-2.9,b=-.35)=>{const q=k<.45?-(.4)+(a+.4)*eo(k/.45):lerp(a,b,ei(clamp((k-.45)/.25)));return q;};
export const GUARD={aR:[-1.25,0,.35],aL:[-1.1,0,-.45],lL:-.3,lR:.3};
// ---------- merge static groups ----------
export function freeze(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),B={};const rm=[];
 g.traverse(n=>{if(!n.isMesh||n.userData.live)return;let p=n,vis=true;while(p){if(!p.visible&&p!==g)vis=false;if(p.userData&&p.userData.live)return;p=p===g?null:p.parent;}rm.push(n);if(!vis)return;const ms=Array.isArray(n.material)?n.material:[n.material];
  const geo0=n.geometry,idx=geo0.index;const geo=idx?geo0.toNonIndexed():geo0;const pos=geo.attributes.position,nor=geo.attributes.normal,uv=geo.attributes.uv,M=new THREE.Matrix4().multiplyMatrices(inv,n.matrixWorld),NM=new THREE.Matrix3().getNormalMatrix(M);const fl=M.determinant()<0;
  const gr=(ms.length>1&&geo0.groups.length)?geo0.groups:[{start:0,count:pos.count,materialIndex:0}];
  for(const q of gr){const m=ms[q.materialIndex];const plain=m.isMeshLambertMaterial&&!m.map&&!m.transparent&&m.side===0&&m.emissiveIntensity*m.emissive.r+m.emissive.g+m.emissive.b<.001;const key=(plain?'P':m.uuid)+(n.castShadow?1:0);const b=B[key]=B[key]||{m:plain?null:m,p:[],n:[],u:[],c:[],cs:n.castShadow};
   const v=new THREE.Vector3();for(let i=q.start;i<q.start+q.count;i++){const j=fl?q.start+Math.floor((i-q.start)/3)*3+(2-(i-q.start)%3):i;v.fromBufferAttribute(pos,j).applyMatrix4(M);b.p.push(v.x,v.y,v.z);v.fromBufferAttribute(nor,j).applyMatrix3(NM).normalize();b.n.push(v.x,v.y,v.z);b.u.push(uv?uv.getX(j):0,uv?uv.getY(j):0);if(plain)b.c.push(m.color.r,m.color.g,m.color.b);}}});
 rm.forEach(n=>n.parent.remove(n));
 for(const k in B){const b=B[k],q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));if(!b.m)q.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));const m=new THREE.Mesh(q,b.m||LM({vertexColors:true}));m.castShadow=b.cs;m.receiveShadow=true;g.add(m);}
 return g;}
const live=o=>{o.userData.live=true;return o;};
const fl=(w,d,m,y=0)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);p.rotation.x=-Math.PI/2;p.position.y=y;p.receiveShadow=true;return p;};
const nc=m=>{m.castShadow=false;return m;};
const SETS={};const addSet=(n,g)=>{g.visible=false;scene.add(g);SETS[n]=g;return g;};
// ---- castle yard (gate to the south, +z) ----
const YR=46;let doors=[];
{seed(17);const g=new THREE.Group(),st=mat('#fff',{map:TEX.stone('#b4ac9c',5)}),st2=mat('#fff',{map:TEX.stone('#9a94a0',4)}),roof=mat('#3a50b4');
 g.add(fl(1400,1400,mat('#fff',{map:TEX.grass()}),-.02));const d=new THREE.Mesh(new THREE.CircleGeometry(YR+2,48),mat('#fff',{map:TEX.stone('#cfc4b0',12)}));d.rotation.x=-Math.PI/2;d.position.y=.02;d.receiveShadow=true;g.add(d);g.add(fl(12,160,mat('#fff',{map:TEX.dirt()}),.03).translateY(-(YR+78)));
 for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2;const x=Math.cos(a)*(YR+3),z=Math.sin(a)*(YR+3);g.add(at(cyl(5.4,6,31,st,12),x,15.5,z),at(cyl(6.3,6.3,2.4,st2,12),x,31,z));const c=new THREE.Mesh(new THREE.ConeGeometry(7,13,12),roof);c.castShadow=true;g.add(at(c,x,38.6,z));g.add(at(box(.3,6,.3,mat('#6a5a4a')),x,47,z),at(box(3.4,1.8,.1,mat(i%2?'#ffcf3a':'#d8302a')),x+1.8,48.8,z));
  const m=i/8*Math.PI*2,mx=Math.cos(m)*(YR),mz=Math.sin(m)*(YR),ry=-m+Math.PI/2;const S=i===2;
  const wall=(w,off)=>{const b=box(w,20,4,st);b.position.set(mx+Math.cos(ry)*off,10,mz-Math.sin(ry)*off);b.rotation.y=ry;g.add(b);};
  if(S){wall(11,11.5);wall(11,-11.5);const t=box(13,6,4.4,st2);t.position.set(mx,17,mz);g.add(t);for(const s of[-1,1])g.add(at(box(1.6,20.6,5,st2),mx+s*6.6,10.3,mz));}else wall(34,0);
  for(let k=-4;k<=4;k++){const b=box(2,2.2,4.4,st2);b.position.set(mx+Math.cos(ry)*k*3.9,21,mz-Math.sin(ry)*k*3.9);b.rotation.y=ry;g.add(b);}
  if(!S){const bn=box(3.6,9,.15,mat(['#c8322e','#2f62d0','#f0922a','#6a35b8'][i%4]));bn.position.set(mx*.945,12.5,mz*.945);bn.rotation.y=ry;g.add(bn);}}
 // keep behind dais
 g.add(at(box(26,44,14,st),0,22,-YR-12),at(box(10,60,10,st2),0,30,-YR-14));for(const[x,y]of[[-7,26],[0,26],[7,26],[-7,36],[7,36],[0,50]])g.add(at(box(2,4,.3,glow('#ffd98a',1.1)),x,y,-YR-(y>45?8.9:4.9)));const c=new THREE.Mesh(new THREE.ConeGeometry(8.5,16,4),roof);c.rotation.y=Math.PI/4;g.add(at(c,0,68,-YR-14));
 g.add(at(box(16,1.2,10,mat('#8a1f2c')),0,.6,-32),at(box(20,.6,13,st2),0,.3,-32));const th=throne();scene.remove(th);th.position.set(0,1.2,-34);g.add(th);
 for(let i=0;i<26;i++){const a=R(0,6.28),r=R(75,190);if(Math.abs(Math.cos(a)*r)<12)continue;g.add(at(pine({scale:R(1.4,2.6)}),Math.cos(a)*r,0,Math.sin(a)*r));}
 for(let i=0;i<7;i++){const a=i/7*6.28+.4,h=new THREE.Mesh(new THREE.SphereGeometry(R(120,200),20,10),mat(pick(['#57a84a','#4a9a48','#68b454'])));h.scale.y=.4;g.add(at(h,Math.cos(a)*560,-20,Math.sin(a)*560));}
 freeze(g);
 doors=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*5.8,0,YR-.6);const w=mat('#fff',{map:TEX.planks('#8a5a32',1)});const b=box(5.7,14,.8,w);b.position.set(-s*2.9,7,0);p.add(b);for(const y of[3,7,11])p.add(at(box(5.7,.5,1,mat('#3a3840')),-s*2.9,y,0));g.add(p);return p;});addSet('yard',g);}
export const gate=(k,hide)=>doors.forEach((p,i)=>{p.rotation.y=(i?-1:1)*k*1.5;p.visible=!hide;});
// ---- throne hall ----
{const g=new THREE.Group(),w=mat('#fff',{map:TEX.stone('#b0a4b8',4),side:THREE.BackSide});const sh=new THREE.Mesh(new THREE.BoxGeometry(34,24,64),[w,w,mat('#4a3a5a',{side:THREE.BackSide}),mat('#fff',{map:TEX.tiles('#d8c8b8','#c0aca0','#9a8478',4),side:THREE.BackSide}),w,w]);sh.position.set(0,12,0);sh.receiveShadow=true;g.add(live(sh));
 g.add(at(nc(box(6,.1,60,mat('#a82434'))),0,.05,0),at(nc(box(6.8,.06,60,mat('#e0b040'))),0,.03,0));
 for(const s of[-1,1])for(let i=0;i<5;i++){const z=-24+i*12;g.add(at(cyl(1.1,1.3,22,mat('#d8d0e0'),12),s*11,11,z),at(box(3.2,1,3.2,mat('#e0b040')),s*11,.5,z),at(box(3.2,1,3.2,mat('#e0b040')),s*11,21,z));g.add(at(nc(box(.3,10,4,glow('#ffe8b0',1.25))),s*16.8,11,z+6));g.add(at(nc(box(2.4,9,.15,mat(s>0?'#c8322e':'#6a35b8'))),s*9.6,14,z));}
 g.add(at(box(14,1,9,mat('#8a1f2c')),0,.5,-26),at(box(10,1,7,mat('#a82434')),0,1.5,-27));const th=throne();scene.remove(th);th.position.set(0,2,-28);g.add(th);freeze(g);addSet('hall',g);}
// ---- stable interior ----
export const horse=(()=>{const g=new THREE.Group(),m=mat('#c8924a'),d=mat('#5a3418'),w=mat('#f6e8d0');g.add(at(rbox(1.9,2,4,.35,m),0,3.3,0));const n=new THREE.Group();n.position.set(0,4,1.7);g.add(n);const nk=rbox(1.1,2.6,1.2,.25,m);nk.position.set(0,.9,.3);nk.rotation.x=.35;n.add(nk);const h=new THREE.Group();h.position.set(0,2.2,.9);n.add(h);h.add(rbox(1.2,1.25,1.3,.28,m),at(rbox(1,.85,1.3,.25,m),0,-.2,1),at(rbox(1.04,.7,.5,.2,w),0,-.24,1.5),at(box(.3,.9,.06,w),0,.2,.68));for(const s of[-1,1]){h.add(at(ball(.26,mat('#fff'),2),s*.5,.2,.5),at(ball(.16,mat('#1a1010'),2),s*.6,.18,.62),at(ball(.05,glow('#fff',1),1),s*.66,.27,.74),at(ball(.07,mat('#3a1a10'),1),s*.24,-.15,1.76));const e=new THREE.Mesh(new THREE.ConeGeometry(.2,.6,4),m);h.add(at(e,s*.4,.85,-.3));}for(let i=0;i<5;i++)n.add(at(rbox(.4,.75,.6,.12,d),0,2.9-i*.6,.35-i*.28));h.add(at(rbox(.5,.5,.7,.15,d),0,.72,.3));const L=[];for(const[x,z]of[[-.6,1.4],[.6,1.4],[-.6,-1.4],[.6,-1.4]]){const l=new THREE.Group();l.position.set(x,2.5,z);l.add(at(box(.6,2,.6,m),0,-1,0),at(box(.64,.5,.64,d),0,-2.25,0));g.add(l);L.push(l);}const tl=new THREE.Group();tl.position.set(0,3.9,-2);tl.add(at(rbox(.5,2.2,.5,.2,d),0,-.9,-.2));g.add(tl);g.visible=false;scene.add(g);
 g.userData.tick=(t,chew=0)=>{n.rotation.x=Math.sin(t*1.2)*.06+(chew?.25+Math.sin(t*6)*.05:0);h.rotation.z=Math.sin(t*.9)*.08;tl.rotation.z=Math.sin(t*3)*.3;};return g;})();
export const bucket=(()=>{const g=new THREE.Group();const c=cyl(.95,.72,1.6,mat('#8a94a0'),14);g.add(at(c,0,.8,0),at(cyl(.99,.99,.14,mat('#5a626c'),14),0,1.55,0),at(cyl(.85,.85,.06,mat('#3a6a9a'),14),0,1.5,0));const r=new THREE.Mesh(new THREE.TorusGeometry(.85,.05,6,16,Math.PI),mat('#444'));g.add(at(r,0,1.6,0));g.visible=false;scene.add(g);return g;})();
export const chicken=(()=>{const g=new THREE.Group(),w=mat('#fff');g.add(at(rbox(.9,.9,1.2,.25,w),0,.9,0),at(rbox(.6,.7,.55,.18,w),0,1.6,.5),at(box(.25,.3,.5,mat('#e02a2a')),0,2.05,.5),at(box(.28,.18,.35,mat('#ffb02a')),0,1.6,.92),at(box(.16,.25,.1,mat('#e02a2a')),0,1.38,.82));for(const s of[-1,1])g.add(at(ball(.08,mat('#111'),1),s*.3,1.7,.66),at(box(.12,.6,.12,mat('#ffb02a')),s*.22,.3,0),at(rbox(.14,.5,.8,.06,w),s*.5,.95,-.05));g.visible=false;scene.add(g);return g;})();
const hayM=mat('#fff',{map:canvasTex(128,128,g=>{g.fillStyle='#e0b64a';g.fillRect(0,0,128,128);for(let i=0;i<300;i++){g.strokeStyle=['#f4d470','#c89a34','#ecc860','#b88a2a'][i%4];g.lineWidth=2;g.beginPath();const x=(i*37)%128,y=(i*71)%128;g.moveTo(x,y);g.lineTo(x+14,y+(i%7)-3);g.stroke();}})});
const bale=()=>rbox(3.4,2,2.2,.15,hayM);
{seed(4);const g=new THREE.Group(),w=mat('#fff',{map:TEX.planks('#a06a3a',3),side:THREE.BackSide});const sh=new THREE.Mesh(new THREE.BoxGeometry(30,16,26),[w,w,mat('#4a3018',{side:THREE.BackSide}),mat('#fff',{map:TEX.dirt(),side:THREE.BackSide}),w,w]);sh.position.set(0,8,0);sh.receiveShadow=true;g.add(live(sh));
 for(const x of[-14,-5,5,14])g.add(at(box(.9,16,.9,mat('#5a3a1c')),x,8,-12.3));for(const z of[-10,-2,6])g.add(at(nc(box(30,.9,.9,mat('#5a3a1c'))),0,14.5,z));
 g.add(at(nc(box(5,5,.3,mat('#5a3a1c'))),0,9.5,-12.9),at(nc(box(4.2,4.2,.34,glow('#a8c8ff',.9))),0,9.5,-12.85),at(box(.3,4.4,.5,mat('#5a3a1c')),0,9.5,-12.8),at(box(4.4,.3,.5,mat('#5a3a1c')),0,9.5,-12.8));
 for(const[x,y,z,r]of[[-11,1,-9,.1],[-8,1,-10.5,0],[-10,3,-9.8,.2],[11,1,-10,.1],[12,1,-6,1.5],[11.4,3,-8.6,.6]]){const b=bale();at(b,x,y,z);b.rotation.y=r;g.add(b);}
 for(const y of[1.6,3.4])g.add(at(box(9,.5,.4,mat('#7a4e28')),8.5,y,-3));for(const x of[4.2,8.5,12.8])g.add(at(box(.6,4.4,.6,mat('#7a4e28')),x,2.2,-3));
 for(let i=0;i<30;i++){const s=box(.08,.05,R(.5,1.2),hayM);at(s,R(-12,12),.05,R(-10,10));s.rotation.y=R(0,3);g.add(s);}
 g.add(at(cyl(.3,.4,.9,glow('#ffc860',1.6),8),-5,9.6,-11.4),at(cyl(.45,.45,.15,mat('#333'),8),-5,10.1,-11.4));freeze(g);addSet('stable',g);}
// ---- stable yard (training ground) ----
{seed(21);const g=new THREE.Group();g.add(fl(1200,1200,live(mat('#fff',{map:TEX.grass()})).isMaterial?mat('#fff',{map:TEX.grass()}):0,-.02));const c=new THREE.Mesh(new THREE.CircleGeometry(15,40),mat('#fff',{map:TEX.dirt()}));c.rotation.x=-Math.PI/2;c.position.y=.02;c.receiveShadow=true;g.add(c);
 const b=new THREE.Group();b.position.set(-13,0,-24);b.rotation.y=.35;g.add(b);b.add(at(box(20,12,16,mat('#fff',{map:TEX.planks('#a8562e',2)})),0,6,0));const shp=new THREE.Shape([new THREE.Vector2(-11.5,0),new THREE.Vector2(11.5,0),new THREE.Vector2(0,8)]);const rf=new THREE.Mesh(new THREE.ExtrudeGeometry(shp,{depth:18,bevelEnabled:false}),mat('#6a3420'));rf.castShadow=true;b.add(at(rf,0,12,-9),at(box(7,9,.4,mat('#5a3018')),0,4.5,8.1),at(box(7.6,.5,.6,mat('#f0e0c0')),0,9.2,8.2),at(box(3,2.6,.3,glow('#ffc860',1.2)),0,15,9.1));
 for(let x=-22;x<=26;x+=4)g.add(at(box(.6,3,.6,mat('#8a5c34')),x,1.5,-15.5));for(const y of[1.2,2.4])g.add(at(box(50,.35,.3,mat('#9a6a3e')),2,y,-15.5));
 for(let i=0;i<60;i++){const a=R(0,6.28),r=R(34,120);g.add(at(pine({scale:R(1.4,2.8)}),Math.cos(a)*r,0,Math.sin(a)*r-10));}
 const du=new THREE.Group();du.position.set(6.5,0,-7);g.add(du);du.add(at(box(.5,5,.5,mat('#7a4e28')),0,2.5,0),at(box(4.2,.5,.5,mat('#7a4e28')),0,3.8,0),at(rbox(1.7,2.2,1.1,.25,hayM),0,3.2,.1),at(rbox(1.3,1.3,1.2,.3,mat('#e0c890')),0,5.2,.1));for(const[x,z]of[[12,-10],[13.5,-7.4]])g.add(at(bale(),x,1,z));
 // distant castle
 const st=mat('#a8a2b4');for(const[x,h]of[[22,34],[32,50],[42,38]]){g.add(at(cyl(4,4.6,h,st,10),x+30,h/2,-130));const q=new THREE.Mesh(new THREE.ConeGeometry(5.6,11,10),mat('#3a50b4'));g.add(at(q,x+30,h+5.5,-130));}g.add(at(box(40,20,6,st),62,10,-130));
 freeze(g);addSet('field',g);const sn=new THREE.Mesh(new THREE.CircleGeometry(300,40),mat('#e8f0ff'));sn.rotation.x=-Math.PI/2;sn.position.y=.05;sn.receiveShadow=true;g.add(sn);g.userData.snow=sn;}
// ---- secret forest with the statue ----
export const RUNES=[];
{seed(9);const g=new THREE.Group();g.add(fl(1000,1000,mat('#fff',{map:TEX.grass()}),-.02));const sm=mat('#8a96a4');for(let i=0;i<150;i++){const a=R(0,6.28),r=R(19,120);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<11&&z>0)continue;g.add(at(pine({scale:R(1.8,3.4),col:pick(['#1f5a44','#245f3a','#1a4a40'])}),x,0,z));}
 for(let i=0;i<26;i++){const a=R(0,6.28),r=R(12,18);g.add(at(ball(R(.5,1.5),mat('#6a7684'),0),Math.cos(a)*r,.3,Math.sin(a)*r));}
 g.add(at(cyl(4.4,5,1,sm,8),0,.5,-7),at(cyl(3.2,3.6,1.4,mat('#9aa6b4'),8),0,1.6,-7),at(box(13,.9,2.6,sm),0,.45,-1.2));
 const d=new THREE.Mesh(new THREE.CircleGeometry(12,32),mat('#fff',{map:TEX.stone('#6a7a80',5)}));d.rotation.x=-Math.PI/2;d.position.set(0,.02,-3);d.receiveShadow=true;g.add(d);freeze(g);addSet('grove',g);}
export const statue=(()=>{const a=actor({skin:'#a8b4c4',shirt:'#a0acbc',dark:'#8a96a8',kind:'gown',pants:'#98a4b6',shoe:'#8a96a8',hair:'long',hairCol:'#94a0b2',scale:1.55,acc:[['blade',{col:'#b4c0d0',hilt:'#8a96a8'}]]});a.userData.cfg.stone=1;const ms=new Set();a.traverse(n=>{if(n.isMesh&&!n.geometry.type.includes('Plane'))(Array.isArray(n.material)?n.material:[n.material]).forEach(m=>{if(m.emissive){ms.add(m);}});});a.userData.glow=k=>ms.forEach(m=>{m.emissive.set('#7fd8c8');m.emissiveIntensity=k;});return a;})();
export const SW4=['#e0443a','#3f78e8','#f59a30','#2fc07a'].map((c,i)=>{const g=new THREE.Group(),b=new THREE.Group();const bm=mat('#dfe8f4',{emissive:c,emissiveIntensity:0});b.add(at(box(.34,3,.1,bm),0,-1.6,0),at(box(1.2,.22,.3,mat('#e0a93a')),0,0,0),at(box(.22,.9,.22,mat(c)),0,.5,0),at(ball(.24,mat(c),1),0,1.05,0));b.position.y=3.2;g.add(b);
 const nm=['DRAGO','VICTOR','FINN','ROWAN'][i];const p=new THREE.Mesh(new THREE.PlaneGeometry(2.5,.72),LM({map:canvasTex(384,110,x=>{x.fillStyle='#2a3440';x.fillRect(0,0,384,110);x.strokeStyle=c;x.lineWidth=8;x.strokeRect(6,6,372,98);x.fillStyle='#fff';x.font='800 64px Pop';x.textAlign='center';x.fillText(nm,192,78);})}));p.position.set(0,.47,1.34);g.add(p);g.visible=false;scene.add(g);g.userData={b,bm,plate:p};return g;});
// ---- dungeon ----
{const g=new THREE.Group(),w=mat('#fff',{map:TEX.stone('#6a6672',4),side:THREE.BackSide});const sh=new THREE.Mesh(new THREE.BoxGeometry(22,13,50),[w,w,mat('#2a2830',{side:THREE.BackSide}),mat('#fff',{map:TEX.stone('#5a5660',6),side:THREE.BackSide}),w,w]);sh.position.set(0,6.5,5);sh.receiveShadow=true;g.add(live(sh));
 for(const s of[-1,1])for(const z of[-4,8,20]){g.add(at(box(2,13,2,mat('#4e4a56')),s*10.2,6.5,z));if(z>0)g.add(at(nc(cyl(.28,.16,1.4,mat('#5a3a1c'),8)),s*8.9,6.6,z),at(nc(ball(.48,glow('#ffa040',1.9),1)),s*8.9,7.6,z));}
 freeze(g);const bars=new THREE.Group();for(let x=-9;x<=9;x+=1.5)bars.add(at(cyl(.14,.14,13,mat('#8a8a96'),8),x,6.5,-5));for(const y of[2.5,9])bars.add(at(box(20,.35,.35,mat('#7a7a86')),0,y,-5));freeze(bars);g.add(bars);g.userData.bars=bars;addSet('dung',g);}
// ---------- crowds (frozen, bobbing) ----------
function mkCrowd(n,fn,pz){seed(n*7+pz);const gs=[];for(let k=0;k<3;k++){const g=new THREE.Group();for(let i=0;i<n/3;i++){const a=avatar({skin:pick(SKIN),shirt:pick(['#8a6a4a','#6a8a5a','#a85a4a','#5a6a9a','#c8a04a','#8a5a8a','#4a8a8a']),dark:'#5a4030',kind:'tunic',pants:pick(['#4a3a2c','#3a3a4a','#5a4632']),hair:pick(['swoop','pony','curly','long','bun','buzz']),hairCol:pick(HAIRCOL),add:false,scale:R(.85,1.02)});const[x,z]=fn(i*3+k);a.position.set(x,0,z);a.rotation.y=Math.atan2(-x,pz-z);kpose(a,k===0?{aL:[-.2,0,2.6],aR:[-.2,0,-2.6]}:k===1?{aR:[-.3,0,-2.7]}:{aL:[-1.2,0,-.3],aR:[-1.2,0,.3]});a.userData.face.material=faceMat(pick(['#5a4030','#3a7ae0','#3a8a4a']),pick(['joy','smile','joy']),0,0,0);g.add(a);}freeze(g);g.visible=false;scene.add(g);gs.push(g);}return gs;}
const CR=mkCrowd(42,i=>{const a=(i/42)*Math.PI*1.5+Math.PI*.75+(hash(i)-.5)*.05,r=24+((i*7)%3)*3.4;const q=a+Math.PI/2+Math.PI*.0;return[Math.cos(q-.0)*r,Math.sin(q)*r-2];},-2);
export const crowd=(t,hap=1)=>CR.forEach((g,i)=>{g.visible=true;g.position.y=Math.abs(Math.sin(t*(hap>1?9:4)+i*1.1))*.35*hap;});
// ---------- fx ----------
export const fx={sp:burst({n:140,radius:7,size:.7,life:.7,gravity:9,seed:5}),sp2:burst({n:140,radius:7,size:.7,life:.7,gravity:9,seed:8}),big:burst({n:900,radius:46,size:1.7,life:2.6}),tw:twinkle({n:50}),tw2:twinkle({n:50,col:0x9ff5d8}),conf:confetti({n:200}),poof:poof(),rain:weather({kind:'rain',n:2200}),snow:weather({kind:'snow',n:1500}),ashf:weather({kind:'snow',n:1700,col:0x6a6468}),emb:motes({n:220,rise:4,col:0xff7a2a,size:.42,radius:22,height:16}),fly:motes({n:90,col:0xbfffd0,size:.4,radius:16,height:9}),bolt:lightning(),orb:orb({col:0xffe9a8}),dust:dust({n:20,col:'#8a8288'}),dst2:dust({n:14,col:'#c8b498',seed:3})};
// slash arcs
const SL=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.RingGeometry(1.9,3.0,26,1,0,2.3),new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color()},k:{value:0}},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'varying float a,r;void main(){a=atan(position.y,position.x)/2.3;r=(length(position.xy)-1.9)/1.1;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float k;varying float a,r;void main(){float q=smoothstep(0.,1.,a)*smoothstep(0.,.5,r)*step(a,clamp(k*3.,0.,1.))*(1.-k);gl_FragColor=vec4(c*q*1.8,q);}'}));m.visible=false;scene.add(m);SL.push(m);}
let sli=0;export function slash(t,t0,x,y,z,rot=[0,0,0],s=1,col='#dff4ff'){const k=(t-t0)/.3;if(k<0||k>1||sli>=5)return;const m=SL[sli++];m.visible=true;m.position.set(x,y,z);m.rotation.set(...rot);m.scale.setScalar(s);m.material.uniforms.k.value=k;m.material.uniforms.c.value.set(col);}
const P1=new THREE.PointLight(0xffa050,0,60,1.3),P2=new THREE.PointLight(0xffa050,0,60,1.3);scene.add(P1,P2);
export const lit=(i,x,y,z,int,c='#ffa050')=>{const p=i?P2:P1;p.position.set(x,y,z);p.intensity=int;p.color.set(c);};
// simple props: rock, apple, crown, flying sword, cradle
const prop=o=>{o.visible=false;scene.add(o);return o;};
export const rock=prop(ball(.45,mat('#7a7f8a'),0));export const apple=prop((()=>{const g=new THREE.Group(),q=[];for(let i=0;i<4;i++){const h=new THREE.Mesh(new THREE.SphereGeometry(.62,12,10,i*Math.PI/2,Math.PI/2),mat('#e0302a',{side:THREE.DoubleSide}));const c=new THREE.Group();c.add(h);g.add(c);q.push(c);}const s=box(.08,.4,.08,mat('#5a3a1c'));s.position.y=.75;q[0].add(s);g.userData.q=q;return g;})());
export const crown=prop((()=>{const g=ACC.crown();g.position.set(0,0,0);const o=new THREE.Group();o.add(g);return o;})());export const fsw=prop((()=>{const g=X.blade({});g.position.set(0,0,0);g.rotation.set(0,0,0);const o=new THREE.Group();o.add(g);return o;})());
export const cradle=prop((()=>{const g=new THREE.Group(),w=mat('#8a5a30');g.add(at(box(2.6,1,1.6,w),0,1.1,0),at(box(2.2,.5,1.3,mat('#f4f0ff')),0,1.6,0),at(rbox(.8,.7,.7,.2,mat('#f5d0a8')),-.6,2,0),at(rbox(.84,.3,.74,.12,mat('#8a4a22')),-.6,2.35,0),at(rbox(1.3,.5,1.1,.2,mat('#8fe0b8')),.4,1.95,0));for(const s of[-1,1])g.add(at(box(.3,.5,2.2,w),s*1,.35,0),at(box(.2,1.6,1.7,w),s*1.3,1.5,0));const f=new THREE.Mesh(new THREE.PlaneGeometry(.66,.62),faceMat('#1fb877','closed',0,0,0));f.position.set(-.6,2,.36);g.add(f);return g;})());
export const moon=prop(new THREE.Mesh(new THREE.SphereGeometry(20,24,16),new THREE.MeshBasicMaterial({color:new THREE.Color(1.25,1.2,1.05),fog:false})));
export const sunb=prop(new THREE.Mesh(new THREE.SphereGeometry(24,24,16),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.6,.7),fog:false})));
export const poop=prop((()=>{const g=new THREE.Group(),m=mat('#6a4420');g.add(at(ball(1.5,m,2),0,.5,0),at(ball(1.1,m,2),0,1.4,0),at(ball(.65,m,2),.1,2.1,0));g.children[0].scale.y=.6;g.children[1].scale.y=.7;return g;})());
export const starsP=[0,1,2,3,4].map(i=>{const g=new THREE.Group(),c=['#ff7a6a','#7ab4ff','#ffc060','#8ff5c8','#ffffff'][i];const sh=new THREE.Shape();for(let k=0;k<10;k++){const a=Math.PI/2+k*Math.PI/5,r=k%2?.42:1;k?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r);}const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(2.2),fog:false,side:THREE.DoubleSide}));g.add(m);return prop(g);});
export const table=prop((()=>{const g=new THREE.Group();g.add(at(box(14,.4,3,mat('#9a6a3e')),0,2.3,0));for(const x of[-6,0,6])g.add(at(box(.5,2.2,2.4,mat('#6a4424')),x,1.1,0));[[-5.5,'#e0a040'],[-3,'#c8502a'],[-.5,'#8ab84a'],[2,'#e0a040'],[4.8,'#c8302a']].forEach(([x,c])=>g.add(at(cyl(.8,.6,.25,mat('#e8e0d0'),14),x,2.6,0),at(rbox(.9,.55,.8,.22,mat(c)),x,2.95,0)));return g;})());
clouds(16);
// ---------- looks ----------
Object.assign(TOD,{
 day:{...TOD.day,sd:[.5,.75,.55],si:2.9,hi:1.5},
 dayb:{...TOD.day,sd:[-.4,.7,.6],si:2.9,hi:1.5},
 gold:{...TOD.golden,sd:[-.5,.55,.7],si:3.3,hi:1.9,hg:'#8a8a60',hor:'#ffd8a8',top:'#4a86dc',fog:'#ffdcb0',sun:'#ffd09a'},
 barn:{top:'#2a2440',hor:'#3a3050',sun:'#ffd9a0',si:2.2,sd:[.45,.8,.7],hs:'#ffcf98',hg:'#8a6a50',hi:1.75,fog:'#3a2a20',fn:60,ff:300,exp:1.1,cloud:'#000',stars:0},
 barnN:{top:'#14122a',hor:'#2a2850',sun:'#9ab4ff',si:1.5,sd:[.3,.8,.7],hs:'#8a90d8',hg:'#5a4a50',hi:1.5,fog:'#1c1a30',fn:60,ff:300,exp:1.2,cloud:'#000',stars:1},
 hall:{top:'#4a3a5a',hor:'#6a5a7a',sun:'#ffe2b0',si:2.3,sd:[-.5,.8,.6],hs:'#e0c8f0',hg:'#8a6a60',hi:1.6,fog:'#6a5a78',fn:40,ff:160,exp:1.08,cloud:'#000',stars:0},
 moonl:{top:'#101a44',hor:'#34508a',sun:'#dbe2ff',si:2.1,sd:[-.4,.75,.6],hs:'#a8bcec',hg:'#2c4048',hi:1.7,fog:'#22386a',fn:30,ff:170,exp:1.25,cloud:'#3a4a78',stars:1},
 dawnb:{...TOD.golden,sd:[-.5,.5,.7],si:3.2,hi:1.8,top:'#5a5ab8',hor:'#ffc09a',fog:'#ffc8a0'},
 storm:{top:'#181c2c',hor:'#4a5268',sun:'#b8c8e8',si:1.5,sd:[.3,.7,.6],hs:'#8a98b8',hg:'#30363a',hi:1.4,fog:'#3c445a',fn:40,ff:240,exp:1.25,cloud:'#3a4054',stars:0},
 snowd:{top:'#8ab0d8',hor:'#dce8f6',sun:'#fff4e8',si:2.3,sd:[.5,.6,.6],hs:'#dcecff',hg:'#b8c8e0',hi:1.5,fog:'#d4e2f2',fn:40,ff:220,exp:1.0,cloud:'#fff',stars:0},
 ash:{top:'#160a10',hor:'#7a2a14',sun:'#ff9a5a',si:2.1,sd:[-.45,.6,.65],hs:'#d08a78',hg:'#5a3432',hi:1.9,fog:'#5a2418',fn:45,ff:260,exp:1.2,cloud:'#3a1a18',stars:0},
 dung:{top:'#0a0a14',hor:'#14141e',sun:'#a8b0e0',si:1.1,sd:[.3,.8,.6],hs:'#8088b8',hg:'#3a3038',hi:1.1,fog:'#14141c',fn:25,ff:90,exp:1.3,cloud:'#000',stars:0},
 dawn:{top:'#4a3a8a',hor:'#ff9a5a',sun:'#ffc080',si:2.7,sd:[.55,.42,.7],hs:'#ffc8b0',hg:'#5a4a50',hi:1.35,fog:'#d8805a',fn:80,ff:600,exp:1.12,cloud:'#ffb8a0',stars:.1},
});
const GR={dawnb:[1.13,1.06,[1.04,1,.97],.3],day:[1.11,1.06,[1.02,1,.97],.24],dayb:[1.11,1.06,[1.02,1,.97],.24],gold:[1.11,1.06,[1.05,.99,.92],.3],barn:[1.09,1.08,[1.05,1,.93],.38],barnN:[1.07,1.08,[.95,.97,1.06],.42],hall:[1.09,1.07,[1.03,.99,1.01],.34],moonl:[1.07,1.08,[.94,1,1.06],.4],storm:[1.02,1.12,[.95,.99,1.06],.42],snowd:[1.07,1.06,[.98,1,1.04],.25],ash:[1.11,1.12,[1.07,.97,.93],.42],dung:[1.04,1.1,[1,.98,1.03],.45],dawn:[1.13,1.07,[1.06,.99,.95],.3]};
// env(set, look, shadow centre x,z, size)
export function env(s,lk,x=0,z=0,size=26,b,k){SETS[s].visible=true;if(b)setTOD(lk,b,k);else setTOD(lk);gradeSet(...GR[k>.5&&b?b:lk]);shadowAt(x,z,size);if(s==='field')SETS.field.userData.snow.visible=lk==='snowd';}
export const bars=v=>SETS.dung.userData.bars.visible=v;
// ---------- camera ----------
let SHK=0;export const shake=(t,t0,a=.5,d=.5)=>{const k=t-t0;if(k>=0&&k<d)SHK=Math.max(SHK,a*(1-k/d));};
const fin=(p,q,f,t,ap,roll=0)=>{const h=V(Math.sin(t*1.7)*.05+Math.sin(t*3.1)*.03,Math.sin(t*2.3)*.04,Math.sin(t*1.3)*.03);if(SHK)h.add(V(Math.sin(t*71)*SHK,Math.cos(t*83)*SHK,0));const P=p.clone().add(h);look(P,q.clone().add(h.multiplyScalar(.4)),f,roll);dof(P.distanceTo(q),ap);SHK=0;};
export const mv=(t,u,p0,p1,q0,q1,f=42,ap=.5,ease=eio,roll=0)=>fin(lerpV(V(...p0),V(...p1),ease(u)),lerpV(V(...q0),V(...(q1||q0)),ease(u)),f,t,ap,roll);
export const fh=a=>a.position.y+(4.02+.62*(a.userData.cfg.headS||1))*a.scale.y;
// close-up in front of an actor. o:{d,to,side,low,f,ap,roll}
export function cls(t,u,a,o={}){const s=a.scale.y,r=a.rotation.y+(o.side??.3),d=1.2*lerp(o.d??5.4,o.to??((o.d??5.4)*.86),eo(u))*Math.max(.72,s),y=fh(a);const q=V(a.position.x,y-d*(o.dn??.13),a.position.z);fin(V(a.position.x+Math.sin(r)*d,y+(o.h??-.02)*d,a.position.z+Math.cos(r)*d),q,o.f??40,t,o.ap??1.1,o.roll||0);}
onReset(t=>{for(const k in SETS)SETS[k].visible=false;ALL.forEach(a=>a.visible=false);[horse,bucket,chicken,rock,apple,crown,fsw,cradle,moon,sunb,poop,table,...starsP,...SW4,...CR,...SL].forEach(o=>{o.visible=false;});[horse,bucket,chicken,rock,apple,crown,fsw,cradle,poop,table].forEach(o=>{o.scale.setScalar(1);o.rotation.set(0,0,0);});sli=0;P1.intensity=P2.intensity=0;gate(0,false);SW4.forEach((g,i)=>{g.userData.b.visible=true;g.userData.b.position.y=3.2;g.userData.bm.emissiveIntensity=0;});bars(true);apple.userData.q.forEach(c=>c.position.set(0,0,0));statue.userData.glow(0);
 FIRES.forEach((b,j)=>b.userData.fl.forEach((s,i)=>{const q=1.15+.3*Math.sin(t*23+i*2.1+j);s.scale.set(q,q*1.35,1);s.position.x=Math.sin(t*17+i*1.7+j)*.12;}));});
// ---------- overlays ----------
const PILL=[];export const pill=(t0,t1,txt,col='#15131f',fg='#fff',y=250)=>PILL.push([t0,t1,txt,col,fg,y]);
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
let SUB=null;export const subscribe=(t0,next)=>SUB=[t0,next];
overlay((c,t)=>{c.textBaseline='alphabetic';c.direction='ltr';
 for(const[a,b,x,col,fg,y]of PILL)if(t>=a&&t<b){const k=clamp((t-a)/.18),s=k<1?eo(k)*1.08-.08*k:1,f=clamp((b-t)/.12);c.save();c.globalAlpha=f;c.translate(540,y);c.scale(s,s);c.font='800 58px Pop';c.textAlign='center';const w=c.measureText(x).width+80;c.fillStyle=col;c.strokeStyle='#fff';c.lineWidth=7;rr(c,-w/2,-52,w,104,26);c.fill();c.stroke();c.fillStyle=fg;c.fillText(x,0,21);c.restore();}
 if(SUB&&t>=SUB[0]){const k=clamp((t-SUB[0])/.22),cl=SUB[0]+1.15,on=t>cl,s=(eo(k)*1.06-.06*k)*(Math.abs(t-cl)<.1?.92:1);c.save();c.translate(540,1590);c.scale(s,s);c.font='800 62px Pop';c.textAlign='center';c.fillStyle=on?'#2a2a33':'#f0202c';c.strokeStyle='#fff';c.lineWidth=7;rr(c,-250,-62,500,124,62);c.fill();c.stroke();c.fillStyle='#fff';c.fillText(on?'SUBSCRIBED':'SUBSCRIBE',0,22);c.restore();
  const m=eio(clamp((t-SUB[0]-.35)/.75)),x=lerp(900,690,m),y=lerp(1800,1612,m);c.save();c.translate(x,y);c.scale(1.5,1.5);c.beginPath();[[0,0],[0,44],[11,34],[19,52],[28,48],[20,31],[34,30]].forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=4;c.fill();c.stroke();c.restore();
  if(SUB[1]&&t>SUB[0]+.5){const q=clamp((t-SUB[0]-.5)/.2);c.save();c.translate(540,250);c.scale(eo(q),eo(q));c.font='800 72px Pop';c.textAlign='center';const w=c.measureText(SUB[1]).width+90;c.fillStyle='#ffcf3a';c.strokeStyle='#15131f';c.lineWidth=8;rr(c,-w/2,-62,w,124,26);c.fill();c.stroke();c.fillStyle='#15131f';c.fillText(SUB[1],0,26);c.restore();}}
});

export const show=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o;};
export const KNEEL={lL:-1.5,lR:1.25,y:-1.0};
export const BROOM={it:['broom'],aR:[-1.0,0,.32],aL:[-1.05,0,-.42]};
export const PI=Math.PI;export const q01=(t,a,b)=>clamp((t-a)/(b-a));
// ash king at a spot, with each arm's rotation
export const ASHUP={aL:[-2.5,0,.45],aR:[-2.5,0,-.45],a3:[-1.1,0,.75],a4:[-1.1,0,-.75],mad:1};
export const slam=(k)=>[k<.35?lerp(-2.2,-3.1,eo(k/.35)):lerp(-3.1,-.75,ei(clamp((k-.35)/.3))),0,0];
export function four(y0,t,n,pulse){starsP.slice(0,n).forEach((s,i)=>{show(s,(-1.5+i)*2.1-(n>4?1.05:0),y0+Math.sin(t*1.5+i)*.22,55,0,.62*(pulse?1+.15*Math.sin(t*5+i):1));});}
