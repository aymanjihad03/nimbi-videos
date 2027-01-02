// Maven 3D core: renderer, post, sky/time-of-day, camera moves, captions, the shot runner.
// Every frame is a pure function of time: window.seek(t). Import from your story.js.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE, RoundedBoxGeometry };

export const W = 1080, H = 1920;
await Promise.all([document.fonts.load('800 84px Pop')]).catch(()=>{});
export const LANG='en';
const PART=+(new URLSearchParams(location.search).get('part')||1);
export const TL=await (await fetch('/tl'+PART+'.json')).json();
export const T=(l,w=0)=>{const L=TL.lines[l];if(!L)throw new Error('no line '+l);const q=w<0?L.words.length+w:w;if(!L.words[q])throw new Error('no word '+l+','+w);return L.words[q].t0;};
export const Te=l=>TL.lines[l].t1;
export const envAt=t=>TL.env[Math.max(0,Math.min(TL.env.length-1,Math.floor(t*30)))]||0;
export const lineAt=t=>TL.lines.find(l=>t>=l.t0-.03&&t<l.t1+.05);
// ---------- helpers ----------
let _seed = 7;
export const seed = s => { _seed = s; };
export const rnd = () => { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; };
export const R = (a, b) => a + (b - a) * rnd();
export const pick = a => a[Math.floor(rnd() * a.length)];
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
export const eo = k => 1 - Math.pow(1 - k, 3);
export const ei = k => k * k * k;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const lerpV = (a, b, k) => V(lerp(a.x, b.x, k), lerp(a.y, b.y, k), lerp(a.z, b.z, k));
export const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  return t;
}
export const LM=(o={})=>{const q={...o};delete q.roughness;delete q.metalness;return new THREE.MeshLambertMaterial(q);};
export const mat = (c, o = {}) => LM({ color: c, ...o });
export const glow = (c, i = 3) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) });
const sh = m => { m.castShadow = m.receiveShadow = true; return m; };
export const box = (w, h, d, m) => sh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m));
export const rbox = (w, h, d, r, m) => sh(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m));
export const cyl = (rt, rb, h, m, seg = 24) => sh(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m));
export const ball = (r, m, d = 1) => sh(new THREE.Mesh(new THREE.IcosahedronGeometry(r, d), m));
export const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
export const group = (...kids) => { const g = new THREE.Group(); kids.forEach(k => g.add(k)); return g; };

// ---------- renderer + light post pipeline ----------
export const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: false, preserveDrawingBuffer: true });
renderer.setSize(W, H, false); renderer.setPixelRatio(1);renderer.toneMapping=THREE.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(40, W / H, .3, 2600);
const HF={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};
const rt=new THREE.WebGLRenderTarget(W,H,{...HF,samples:+(new URLSearchParams(location.search).get('aa')||4)});rt.depthTexture=new THREE.DepthTexture(W,H);
const q1=new THREE.WebGLRenderTarget(W/3,H/3,{...HF,depthBuffer:false}),q2=q1.clone(),b1=new THREE.WebGLRenderTarget(W/6,H/6,{...HF,depthBuffer:false}),b2=b1.clone();
const fsScene=new THREE.Scene(),fsCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),fsQ=new THREE.Mesh(new THREE.PlaneGeometry(2,2));fsQ.frustumCulled=false;fsScene.add(fsQ);
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const SM=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:f,depthTest:false,depthWrite:false,toneMapped:false});
const mDown=SM({t:{value:null}},'uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(6.)),1.);}');
const mBlur=SM({t:{value:null},d:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*.2270;c+=(texture2D(t,v+d*1.3846).rgb+texture2D(t,v-d*1.3846).rgb)*.3162;c+=(texture2D(t,v+d*3.2308).rgb+texture2D(t,v-d*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}');
const mBri=SM({t:{value:null},th:{value:.95}},'uniform sampler2D t;uniform float th;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th+.7,l),1.);}');
const U={s:{value:rt.texture},q:{value:q1.texture},b:{value:b1.texture},dz:{value:rt.depthTexture},near:{value:.3},far:{value:2600},foc:{value:10},ap:{value:0},bl:{value:.55},ex:{value:1.05},sat:{value:1.25},con:{value:1.08},vig:{value:.28},flash:{value:0},tint:{value:new THREE.Vector3(1,1,1)},flashCol:{value:new THREE.Vector3(1,1,1)}};
const mOut=SM(U,`uniform sampler2D s,q,b,dz;uniform float near,far,foc,ap,bl,ex,sat,con,vig,flash;uniform vec3 tint,flashCol;varying vec2 v;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(s,v).rgb;float z=texture2D(dz,v).r;float d=near*far/(far-z*(far-near));
float k=clamp(abs(d-foc)/d*ap-.08,0.,1.);c=mix(c,texture2D(q,v).rgb,k);c+=texture2D(b,v).rgb*bl;
c=aces(c*ex*.80+.006);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5;c*=tint;
vec2 e=v-.5;e.x*=.62;c*=1.-vig*smoothstep(.18,.62,length(e));c+=flash*flashCol;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`);
function pass(m,to){fsQ.material=m;renderer.setRenderTarget(to);renderer.render(fsScene,fsCam);}
export const composer={render(){renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.shadowMap.autoUpdate=true;
 mDown.uniforms.t.value=rt.texture;pass(mDown,q1);
 mBri.uniforms.t.value=q1.texture;pass(mBri,b1);
 const B=(m,a,b,w,h,r)=>{mBlur.uniforms.t.value=a.texture;mBlur.uniforms.d.value.set(r/w,0);pass(mBlur,b);mBlur.uniforms.t.value=b.texture;mBlur.uniforms.d.value.set(0,r/h);pass(mBlur,a);};
 if(U.ap.value>0){B(0,q1,q2,W/3,H/3,1.2);B(0,q1,q2,W/3,H/3,2.2);}
 B(0,b1,b2,W/6,H/6,1.3);B(0,b1,b2,W/6,H/6,3.2);pass(mOut,null);}};
export const bloom={set strength(v){U.bl.value=v;}};
export function dof(focus,ap=1){U.foc.value=focus;U.ap.value=ap;}
export function gradeSet(sat=1.25,con=1.08,tint=[1,1,1],vig=.28){U.sat.value=sat;U.con.value=con;U.tint.value.set(...tint);U.vig.value=vig;}
export function flash(v,col=[1,1,1]){if(v>U.flash.value){U.flash.value=v;U.flashCol.value.set(...col);}}
// ---------- sky + time of day ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: V(0, 1, 0) }, sunCol: { value: new THREE.Color() }, stars: { value: 0 } };
export const sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 24, 12), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform vec3 top,hor,sunCol,sunDir;uniform float stars;varying vec3 vP;
  float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  void main(){float h=clamp(vP.y,0.,1.);vec3 c=mix(hor,top,pow(h,.55));float s=max(dot(normalize(vP),normalize(sunDir)),0.);
  c+=sunCol*(pow(s,400.)*3.+pow(s,12.)*.35);vec3 q=floor(vP*260.);float st=step(.9975,h3(q))*smoothstep(.05,.4,vP.y);c+=vec3(st)*stars;gl_FragColor=vec4(c,1.);}`
}));
scene.add(sky);
export const hemi = new THREE.HemisphereLight(0xbfe3ff, 0x6a8f3a, 1.2); scene.add(hemi);
export const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true;
sun.shadow.mapSize.set(1280,1280); Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 500 });
sun.shadow.bias = -.0004; sun.shadow.normalBias = .04; scene.add(sun, sun.target);
export const fill=new THREE.DirectionalLight(0xffffff,.55);scene.add(fill,fill.target);
scene.fog = new THREE.Fog(0x9fd8ff, 160, 900);
// presets: add your own with TOD.name = {...}
export const TOD = {
  day: { top: '#1d63d8', hor: '#a8dcff', sun: '#ffffff', si: 3.1, sd: [.45, .8, .35], hs: '#cfe8ff', hg: '#6f9a40', hi: 1.25, fog: '#b7e2ff', fn: 160, ff: 900, exp: 1.05, cloud: '#ffffff', stars: 0 },
  golden: { top: '#3f6cc4', hor: '#ffc38a', sun: '#ffb46a', si: 2.6, sd: [-.15, .22, -.95], hs: '#ffd7b0', hg: '#6a7a40', hi: 1.0, fog: '#ffcf9e', fn: 160, ff: 900, exp: 1.08, cloud: '#ffe2c8', stars: 0 },
  sunset: { top: '#2b2f7a', hor: '#ff7b4a', sun: '#ff8a3d', si: 2.2, sd: [.9, .12, -.3], hs: '#ffb48a', hg: '#4a3a40', hi: .9, fog: '#ff9a6a', fn: 140, ff: 800, exp: 1.1, cloud: '#ffb0a0', stars: .2 },
  night: { top: '#1b1240', hor: '#6a548f', sun: '#b4a8ff', si: 2.2, sd: [.25, .5, .8], hs: '#9a88e0', hg: '#3a3358', hi: 1.7, fog: '#4a3d6e', fn: 120, ff: 800, exp: 1.35, cloud: '#5a4c78', stars: 1 },
  spooky: { top: '#0d1418', hor: '#3c5a5a', sun: '#9fe0d0', si: 1.4, sd: [-.3, .6, .5], hs: '#6fa8a0', hg: '#1a2420', hi: 1.3, fog: '#2c4444', fn: 15, ff: 140, exp: 1.3, cloud: '#3a4a4a', stars: .4 },
  ice: { top: '#1a1060', hor: '#7a6ad8', sun: '#cfe6ff', si: 2.4, sd: [.3, .7, .4], hs: '#a8c8ff', hg: '#c8d8ff', hi: 1.6, fog: '#8a90e0', fn: 120, ff: 900, exp: 1.2, cloud: '#c0c8ff', stars: .8 },
  storm: { top: '#20242c', hor: '#5a6070', sun: '#c8d0e0', si: 1.2, sd: [.2, .7, .3], hs: '#8890a0', hg: '#30343a', hi: 1.4, fog: '#4a505c', fn: 60, ff: 500, exp: 1.25, cloud: '#4a5060', stars: 0 },
  indoor: { top: '#c9b8a0', hor: '#f0e0c8', sun: '#fff1d8', si: 2.4, sd: [.5, .8, .6], hs: '#fff3e0', hg: '#a08870', hi: 1.5, fog: '#f0e0c8', fn: 200, ff: 1200, exp: 1.1, cloud: '#ffffff', stars: 0 },
};
export const cloudMat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false, fog: false });
export function setTOD(a, b, k = 0) {
  const A = TOD[a], B = TOD[b || a], c = (p, q) => new THREE.Color(p).lerp(new THREE.Color(q), k), L = (p, q) => lerp(p, q, k);
  skyU.top.value.copy(c(A.top, B.top)); skyU.hor.value.copy(c(A.hor, B.hor)); skyU.stars.value = L(A.stars, B.stars);
  const sd = V(L(A.sd[0], B.sd[0]), L(A.sd[1], B.sd[1]), L(A.sd[2], B.sd[2])).normalize();
  skyU.sunDir.value.copy(sd); skyU.sunCol.value.copy(c(A.sun, B.sun)).multiplyScalar(L(A.si, B.si) / 3);
  sun.color.copy(c(A.sun, B.sun)); sun.intensity = L(A.si, B.si); sun.position.copy(sd.clone().multiplyScalar(250)).add(SC); sun.target.position.copy(SC);
  hemi.color.copy(c(A.hs, B.hs)); hemi.groundColor.copy(c(A.hg, B.hg)); hemi.intensity = L(A.hi, B.hi);
  scene.fog.color.copy(c(A.fog, B.fog)); scene.fog.near = L(A.fn, B.fn); scene.fog.far = L(A.ff, B.ff);
  U.ex.value = L(A.exp, B.exp); cloudMat.color.copy(c(A.cloud, B.cloud));
}
// move the shadow box to where the action is (sets far from the origin)
const SC = V(0, 0, 0);
export function shadowAt(x, z, size = 70) { const s = sun.shadow.camera; s.left = s.bottom = -size; s.right = s.top = size; s.updateProjectionMatrix(); const d = sun.position.clone().sub(SC); SC.set(x, 0, z); sun.position.copy(SC).add(d); sun.target.position.copy(SC); }
const FOLLOW = []; export const followCam = o => FOLLOW.push(o);

// ---------- camera ----------
export function look(p, tgt, fov = 40, roll = 0) { camera.position.copy(p); camera.up.set(0, 1, 0); camera.lookAt(tgt); camera.fov = fov; if (roll) camera.rotateZ(roll); }
export const handheld = (t, a = 1) => V(Math.sin(t * 1.7) * .05 + Math.sin(t * 3.1) * .03, Math.sin(t * 2.3) * .04 + Math.sin(t * 4.3) * .015, Math.sin(t * 1.3) * .03).multiplyScalar(a);
// ready-made moves; u is the shot's 0..1 progress
export const CAM = {
  push: (u, from, to, tgt, fov = 40, ease = eo) => look(lerpV(from, to, ease(u)), tgt, fov),
  dolly: (u, from, to, tgtFrom, tgtTo, fov = 40, ease = eio) => look(lerpV(from, to, ease(u)), lerpV(tgtFrom, tgtTo, ease(u)), fov),
  orbit: (u, c, r, a0, a1, y, tgtY = c.y, fov = 40) => { const a = lerp(a0, a1, eio(u)); look(V(c.x + Math.sin(a) * r, y, c.z + Math.cos(a) * r), V(c.x, tgtY, c.z), fov); },
  tiltUp: (u, p, tgtFrom, tgtTo, fov = 50) => look(p, lerpV(tgtFrom, tgtTo, eio(u)), fov),
  punch: (u, face, dist0 = 5.6, dist1 = 4.2, side = .3, fov0 = 36, fov1 = 30) => { const k = eo(u); look(V(face.x + side, face.y - .9, face.z + lerp(dist0, dist1, k)), face, lerp(fov0, fov1, k)); },
  follow: (u, who, back = 7, up = 3, ahead = 6) => { const p = who.position, a = who.rotation.y; look(V(p.x - Math.sin(a) * back, p.y + up, p.z - Math.cos(a) * back), V(p.x + Math.sin(a) * ahead, p.y + 3, p.z + Math.cos(a) * ahead), 46); },
  fly: (u, from, to, tgtFrom, tgtTo, fov = 46) => look(lerpV(from, to, eio(u)), lerpV(tgtFrom, tgtTo, eio(u)), fov, .05 - .1 * u),
};
export const faceOf = (a, dy = 4.7) => V(a.position.x, a.position.y + dy * a.scale.y, a.position.z);

// ---------- captions ----------
const COL={N:'#fff59d',D:'#ff7a6b',V:'#7fc4ff',F:'#ffb64d',K:'#d9a8ff',B:'#9be88a',A:'#ff5a2a',M:'#ffd9f0',R:'#8ff5c8'};
export const SPOKEN=new Set();
const CHK=[];for(const L of TL.lines){let i=0;const w=L.words;while(i<w.length){let s=w[i].w,t0=w[i].t0,j=i+1;while(j<w.length&&!/[.,!?]$/.test(s)&&(s.length+w[j].w.length)<9&&(w[j].w.length<=3||s.length<=2)){s+=' '+w[j].w;j++;}CHK.push([s,t0,w[j-1].t1,L]);i=j;}}
for(let k=0;k<CHK.length;k++){const n=CHK[k+1];CHK[k][4]=Math.min(n?n[1]:1e9,CHK[k][2]+.35);}
const out=document.getElementById('c'),cx=out.getContext('2d');
function caption(t){const c=CHK.find(c=>t>=c[1]-.02&&t<c[4]-.02);if(!c)return;const who=c[3].who==='N'&&SPOKEN.has(c[3].id)?'R':c[3].who;
 cx.font='800 92px Pop';cx.textAlign='center';cx.textBaseline='alphabetic';cx.lineJoin='round';const k=clamp((t-c[1]+.02)/.08),sc=.84+.16*eo(k),m=cx.measureText(c[0]).width,fit=Math.min(1,940/m);
 cx.save();cx.translate(540,1375);cx.scale(sc*fit,sc*fit);cx.shadowColor='rgba(0,0,0,.45)';cx.shadowBlur=10;cx.shadowOffsetY=5;cx.strokeStyle='#0d0a10';cx.lineWidth=20;cx.strokeText(c[0],0,0);cx.shadowColor='transparent';cx.fillStyle=COL[who];cx.fillText(c[0],0,0);cx.restore();}
const OVER=[];export const overlay=f=>OVER.push(f);
const RESET=[];export const onReset=f=>RESET.push(f);
export const extras=()=>{};
// shots: [[t0, fn(t,u,k)], ...] in order
export function run(S){S.sort((a,b)=>a[0]-b[0]);S[0][0]=0;const END=TL.dur;window.END=END;window.SHOTLIST=S.map((s,i)=>[+s[0].toFixed(2),+(S[i+1]?S[i+1][0]:END).toFixed(2)]);
 window.seek=t=>{U.flash.value=0;U.ap.value=0;U.bl.value=.5;RESET.forEach(f=>f(t));let i=S.length-1;while(i>0&&S[i][0]>t+1e-6)i--;const a=S[i][0],b=S[i+1]?S[i+1][0]:END;S[i][1](t,clamp((t-a)/(b-a)),t-a);
  fill.position.copy(camera.position).add(V(0,6,0));fill.target.position.copy(camera.position).add(camera.getWorldDirection(V(0,0,0)).multiplyScalar(20));sky.position.copy(camera.position);FOLLOW.forEach(o=>o.position.set(camera.position.x,0,camera.position.z));camera.updateProjectionMatrix();composer.render();
  cx.drawImage(renderer.domElement,0,0);OVER.forEach(f=>f(cx,t));if(!window.NOCAP)caption(t);};
 window.seek(0);window.READY=true;}
window.DBG={THREE,scene,camera,renderer,composer};
