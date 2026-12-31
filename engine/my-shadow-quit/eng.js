// ---------- math ----------
const V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const I4=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
function mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const TR=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],SC=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1];
const RX=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},RY=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},RZ=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]};
const X=(...m)=>m.reduce(mul);
function persp(f,a,n,r){const t=1/Math.tan(f*Math.PI/360);return[t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]}
function ortho(s,n,f){return[1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]}
function look(e,t,roll=0){let z=nm(V(e,t)),x=nm(cr([Math.sin(roll),Math.cos(roll),0],z)),y=cr(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dt(x,e),-dt(y,e),-dt(z,e),1]}
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),3),back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},rnd=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.substr(i,2),16)/255,2.2));const HC={};const col=c=>typeof c==='string'?(HC[c]=HC[c]||hex(c)):c;
// ---------- GL ----------
const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;
const g=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:false});
g.getExtension('EXT_color_buffer_float');
function prog(v,f){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,'#version 300 es\nprecision highp float;precision highp sampler2DShadow;\n'+s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);g.attachShader(p,o)}
 g.bindAttribLocation(p,0,'P');g.bindAttribLocation(p,1,'N');g.bindAttribLocation(p,2,'U');g.linkProgram(p);const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a.replace('[0]','')]=g.getUniformLocation(p,a)}return{p,u}}
const VS=`in vec3 P,N;in vec2 U;uniform mat4 M,VP,LP;out vec3 n,w;out vec2 u;out vec4 l;invariant gl_Position;void main(){vec4 q=M*vec4(P,1.);w=q.xyz;n=mat3(M)*N;u=U;l=LP*q;gl_Position=VP*q;}`;
const main=prog(VS,`in vec3 n,w;in vec2 u;in vec4 l;out vec4 o;uniform vec4 C;uniform vec3 E,SD,SCo,SK,GR,FC,RC;uniform float FD,mode,useT,shO,sp;uniform vec2 rep;uniform sampler2D T;uniform sampler2DShadow S;uniform int NL;uniform vec4 PL[5];uniform vec3 PC[5];
void main(){vec4 c=C;if(useT>.5){vec4 t=texture(T,u*rep);t.rgb=pow(t.rgb,vec3(2.2));c*=t;}
 vec3 v=normalize(E-w);
 if(mode>.5&&mode<1.5){o=vec4(c.rgb,c.a);float f=1.-exp(-length(E-w)*FD);o.rgb=mix(o.rgb,FC,f*.6);return;}
 if(mode>2.5){o=c;return;}
 vec3 N=normalize(n);
 float nl=dot(N,SD),sh=1.;vec3 q=l.xyz/l.w*.5+.5;
 if(shO>.5&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){sh=0.;float b=.0012+.002*(1.-max(nl,0.));for(int i=0;i<4;i++){vec2 d=vec2(i<2?.9:-.9,(i&1)==1?.9:-.9)/1536.;sh+=texture(S,vec3(q.xy+d,q.z-b));}sh/=4.;}
 float df=smoothstep(-.05,.75,nl)*sh;
 vec3 li=mix(GR,SK,N.y*.5+.5)+SCo*df;
 for(int i=0;i<NL;i++){vec3 d=PL[i].xyz-w;float r=length(d);float a=max(0.,1.-r/PL[i].w);li+=PC[i]*(mode>1.5?.12:1.)*a*a*(max(dot(N,d/r),0.)*.8+.2);}
 float fr=pow(1.-max(dot(N,v),0.),3.);
 vec3 hf=normalize(SD+v);float s=pow(max(dot(N,hf),0.),40.)*sp*sh;
 li*=.66;vec3 k=c.rgb*li+RC*fr*(mode>1.5?1.:.35)+SCo*s*.16;
 float f=1.-exp(-pow(length(E-w)*FD,1.5));o=vec4(mix(k,FC,f),c.a);}`);
const dep=prog(`in vec3 P;uniform mat4 M,VP;invariant gl_Position;void main(){vec4 q=M*vec4(P,1.);gl_Position=VP*q;}`,`out vec4 o;void main(){o=vec4(1);}`);
const FSQ=`out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const bl=prog(FSQ,`in vec2 u;out vec4 o;uniform sampler2D T;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0);float W=0.;for(int i=-4;i<=4;i++){float w=exp(-float(i*i)/8.);vec3 c=min(texture(T,u+d*float(i)).rgb,vec3(4.));if(th>0.)c=c*smoothstep(th,th+.5,max(c.r,max(c.g,c.b)));s+=c*w;W+=w;}o=vec4(s/W,1);}`);
const fin=prog(FSQ,`in vec2 u;out vec4 o;uniform sampler2D T,B;uniform float bm,vg,sat,ex,fl;uniform vec3 tint;
float Lm(vec3 c){return dot(c/(1.+c),vec3(.3,.59,.11));}
vec3 aa(){vec2 p=1./vec2(1080.,1920.);vec3 M=texture(T,u).rgb;float nw=Lm(texture(T,u+vec2(-1,1)*p).rgb),ne=Lm(texture(T,u+p).rgb),sw=Lm(texture(T,u-p).rgb),se=Lm(texture(T,u+vec2(1,-1)*p).rgb),m=Lm(M);float a=min(m,min(min(nw,ne),min(sw,se))),b=max(m,max(max(nw,ne),max(sw,se)));if(b-a<max(.012,b*.08))return M;
 vec2 d=vec2((nw+ne)-(sw+se),(nw+sw)-(ne+se));float r=max((nw+ne+sw+se)*.03,.002);d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*p;
 vec3 A=.5*(texture(T,u+d*(1./3.-.5)).rgb+texture(T,u+d*(2./3.-.5)).rgb),B=A*.5+.25*(texture(T,u-d*.5).rgb+texture(T,u+d*.5).rgb);float lb=Lm(B);return(lb<a||lb>b)?A:B;}
void main(){vec3 c=aa()*ex+texture(B,u).rgb*bm;c*=tint;c=c*(1.+c*.12)/(1.+c*.42)*1.18;c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);vec2 q=u-.5;c*=1.-vg*dot(q,q)*1.7;c=mix(c,vec3(1),fl);o=vec4(c,1);}`);
// ---------- meshes ----------
const MC={};
function mesh(key,fn){if(MC[key])return MC[key];const{p,n,u,i}=fn();const a=g.createVertexArray();g.bindVertexArray(a);[[p,3],[n,3],[u,2]].forEach(([d,k],j)=>{g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);g.enableVertexAttribArray(j);g.vertexAttribPointer(j,k,g.FLOAT,false,0,0)});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),g.STATIC_DRAW);g.bindVertexArray(null);return MC[key]={a,c:i.length}}
function rbox(w,h,d,r){r=Math.min(r,w/2,h/2,d/2);return mesh(`b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r.toFixed(3)}`,()=>{const p=[],n=[],u=[],ix=[];const hs=[w/2,h/2,d/2];const st=r<.004?[-1,1]:null;const K=r>.08?4:3;
 for(let ax=0;ax<3;ax++)for(const sg of[-1,1]){const a=(ax+1)%3,b=(ax+2)%3;const cs=(H)=>{if(st)return[-H,H];const o=[];for(let i=0;i<K;i++){const t=Math.tan((i/(K-1)-1)*Math.PI/4);o.push(-H+r+r*t)}for(let i=0;i<K;i++){const t=Math.tan((i/(K-1))*Math.PI/4);o.push(H-r+r*t)}return o};const A=cs(hs[a]),B=cs(hs[b]),s0=p.length/3;
  for(const y of B)for(const x of A){const q=[0,0,0];q[ax]=sg*hs[ax];q[a]=x;q[b]=y;const c=q.map((v,i)=>cl(v,-hs[i]+r,hs[i]-r));let nn=st?[0,0,0]:nm(V(q,c));if(st)nn[ax]=sg;p.push(...(st?q:c.map((v,i)=>v+nn[i]*r)));n.push(...nn);const uu=ax==0?[-sg*q[2]/d+.5,q[1]/h+.5]:ax==1?[q[0]/w+.5,-sg*q[2]/d+.5]:[sg*q[0]/w+.5,q[1]/h+.5];u.push(...uu)}
  const N=A.length;for(let j=0;j<B.length-1;j++)for(let i=0;i<N-1;i++){const k=s0+j*N+i;sg>0?ix.push(k,k+1,k+N,k+1,k+N+1,k+N):ix.push(k,k+N,k+1,k+1,k+N,k+N+1)}}
 return{p,n,u,i:ix}})}
function lathe(key,pr,seg=20,flat=false){return mesh('l'+key+seg,()=>{const p=[],n=[],u=[],ix=[];for(let j=0;j<pr.length-1;j++){const[a,b]=[pr[j],pr[j+1]];const s0=p.length/3;const nx=b[1]-a[1],ny=a[0]-b[0],L=Math.hypot(nx,ny)||1;for(let i=0;i<=seg;i++){const t=i/seg*2*Math.PI;for(const q of[a,b]){p.push(q[0]*Math.sin(t),q[1],q[0]*Math.cos(t));let N=q[2]?[q[2]*Math.sin(t),q[3],q[2]*Math.cos(t)]:[nx/L*Math.sin(t),ny/L,nx/L*Math.cos(t)];n.push(...N);u.push(i/seg,q[1])}}
 for(let i=0;i<seg;i++){const k=s0+i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}return{p,n,u,i:ix}})}
const sph=()=>{const a=[];for(let i=0;i<=14;i++){const t=i/14*Math.PI-Math.PI/2;a.push([Math.max(1e-4,Math.cos(t)),Math.sin(t),Math.max(1e-4,Math.cos(t)),Math.sin(t)])}return lathe('sph',a,22)};
const cyl=()=>lathe('cyl',[[1e-4,0],[1,0],[1,1],[1e-4,1]],48),cone=(s=24)=>lathe('cone',[[1e-4,0],[1,0],[1e-4,1]],s);
const skyM=()=>mesh('sky',()=>{const p=[],n=[],u=[],i=[];for(let a=0;a<=24;a++)for(let b=0;b<=48;b++){const e=(a/24-.5)*Math.PI,t=b/48*6.28318;p.push(Math.cos(e)*Math.sin(t),Math.sin(e),Math.cos(e)*Math.cos(t));n.push(0,1,0);u.push(b/48,a/24)}for(let a=0;a<24;a++)for(let b=0;b<48;b++){const k=a*49+b;i.push(k,k+1,k+49,k+1,k+50,k+49)}return{p,n,u,i}});
const quad=()=>mesh('q',()=>({p:[-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],n:[0,0,1,0,0,1,0,0,1,0,0,1],u:[0,0,1,0,1,1,0,1],i:[0,1,2,0,2,3]}));
// ---------- textures ----------
const TC={};let TCn=0;
function tex(key,w,h,fn,rep=true){if(TC[key]){TC[key].t=++TCn;return TC[key].x}const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x,w,h);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const wr=rep?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,wr);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,wr);
 TC[key]={x:t,t:++TCn,face:key[0]=='F'};const fs=Object.entries(TC).filter(e=>e[1].face);if(fs.length>160){fs.sort((a,b)=>a[1].t-b[1].t);for(const e of fs.slice(0,60)){g.deleteTexture(e[1].x);delete TC[e[0]]}}return t}
// ---------- FBOs ----------
function fb(w,h,f=g.RGBA16F){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,f,w,h);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const f_=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f_);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{f:f_,t,w,h}}
const ms=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,ms);for(const[a,f]of[[g.COLOR_ATTACHMENT0,g.RGBA16F],[g.DEPTH_ATTACHMENT,g.DEPTH_COMPONENT24]]){const r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorageMultisample(g.RENDERBUFFER,0,f,W,H);g.framebufferRenderbuffer(g.FRAMEBUFFER,a,g.RENDERBUFFER,r)}
const rs=fb(W,H),b1=fb(270,480),b2=fb(270,480);const SN=1536,sT=g.createTexture();g.bindTexture(g.TEXTURE_2D,sT);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,SN,SN);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const sF=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,sF);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,sT,0);
const eVA=g.createVertexArray();
// ---------- scene ----------
let S;function newScene(){S={o:[],b:[],cam:{e:[0,2,6],t:[0,1,0],f:45,r:0},L:{sd:[.4,.8,.6],sc:[2,1.9,1.7],sk:[.75,.85,1.05],gr:[.5,.45,.45],fc:[.6,.8,1],fd:.008,rc:[.3,.35,.45],pl:[],ctr:[0,1,0],ext:8,sh:true},P:{bm:.5,vg:.55,sat:1.15,ex:1,fl:0,tint:[1,1,1]},sky:null,ov:[]}}
// d: {m:mesh,M,c,a,tex,rep,mode(0 lit,1 unlit,2 shadowskin,3 raw),sh:cast,add,spec}
function D(m,M,c,o={}){const d={m,M,c:col(c),a:1,mode:0,sh:true,...o};(d.a<1||d.add||d.blend?S.b:S.o).push(d);return d}
const box=(x,y,z,w,h,d,c,r=.05,o)=>D(rbox(w,h,d,r),TR(x,y,z),c,o);
const N3=m=>m;
function render(){const L=S.L,C=S.cam;const V_=look(C.e,C.t,C.r),VP=mul(persp(C.f,W/H,.08,160),V_);const sd=nm(L.sd);
 const le=[0,1,2].map(i=>L.ctr[i]+sd[i]*25),LP=mul(ortho(L.ext,1,60),look(le,L.ctr));
 g.enable(g.DEPTH_TEST);g.disable(g.BLEND);g.depthMask(true);
 if(L.sh){g.bindFramebuffer(g.FRAMEBUFFER,sF);g.viewport(0,0,SN,SN);g.clear(g.DEPTH_BUFFER_BIT);g.colorMask(false,false,false,false);g.useProgram(dep.p);g.uniformMatrix4fv(dep.u.VP,false,LP);for(const d of S.o)if(d.sh&&d.mode!=1){g.uniformMatrix4fv(dep.u.M,false,d.M);g.bindVertexArray(d.m.a);g.drawElements(g.TRIANGLES,d.m.c,g.UNSIGNED_SHORT,0)}g.colorMask(true,true,true,true)}
 g.bindFramebuffer(g.FRAMEBUFFER,ms);g.viewport(0,0,W,H);g.clearColor(...L.fc,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);const u=main.u;g.useProgram(main.p);
 g.uniformMatrix4fv(u.LP,false,LP);g.uniform3fv(u.E,C.e);g.uniform3fv(u.SD,sd);g.uniform3fv(u.SCo,L.sc);g.uniform3fv(u.SK,L.sk);g.uniform3fv(u.GR,L.gr);g.uniform3fv(u.FC,L.fc);g.uniform3fv(u.RC,L.rc);g.uniform1f(u.FD,L.fd);g.uniform1f(u.shO,L.sh?1:0);g.uniform1i(u.T,0);g.uniform1i(u.S,1);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,sT);g.activeTexture(g.TEXTURE0);
 const pl=new Float32Array(20),pc=new Float32Array(15);for(let i=0;i<5;i++){const q=L.pl[i];pl.set(q?[...q.p,q.r]:[0,-99,0,1],i*4);if(q)pc.set(q.c,i*3)}g.uniform1i(u.NL,Math.min(5,L.pl.length));g.uniform4fv(u.PL,pl);g.uniform3fv(u.PC,pc);
 const one=(d)=>{g.uniformMatrix4fv(u.M,false,d.M);g.uniform4f(u.C,...d.c,d.a);g.uniform1f(u.mode,d.mode);g.uniform1f(u.sp,d.spec??.6);g.uniform1f(u.useT,d.tex?1:0);if(d.tex){g.bindTexture(g.TEXTURE_2D,d.tex);g.uniform2fv(u.rep,d.rep||[1,1])}g.bindVertexArray(d.m.a);g.drawElements(g.TRIANGLES,d.m.c,g.UNSIGNED_SHORT,0)};
 if(S.sky){g.depthMask(false);const sv=V_.slice();sv[12]=sv[13]=sv[14]=0;g.uniformMatrix4fv(u.VP,false,mul(persp(C.f,W/H,.08,160),sv));one({m:skyM(),M:mul(RY(S.skyR||0),SC(50)),c:[1,1,1],a:1,mode:3,tex:S.sky});g.depthMask(true)}
 g.useProgram(dep.p);g.uniformMatrix4fv(dep.u.VP,false,VP);g.colorMask(false,false,false,false);for(const d of S.o){g.uniformMatrix4fv(dep.u.M,false,d.M);g.bindVertexArray(d.m.a);g.drawElements(g.TRIANGLES,d.m.c,g.UNSIGNED_SHORT,0)}g.colorMask(true,true,true,true);
 g.useProgram(main.p);g.uniformMatrix4fv(u.VP,false,VP);g.depthFunc(g.LEQUAL);g.depthMask(false);for(const d of S.o)one(d);g.depthMask(true);
 g.enable(g.BLEND);g.depthMask(false);for(const d of S.b){if(d.cone&&Math.hypot(C.e[0]-d.cone[0],C.e[2]-d.cone[1])<5)continue;g.blendFunc(g.SRC_ALPHA,d.add?g.ONE:g.ONE_MINUS_SRC_ALPHA);one(d)}g.depthMask(true);g.disable(g.BLEND);
 g.bindFramebuffer(g.READ_FRAMEBUFFER,ms);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,rs.f);g.blitFramebuffer(0,0,W,H,0,0,W,H,g.COLOR_BUFFER_BIT,g.NEAREST);
 g.disable(g.DEPTH_TEST);g.bindVertexArray(eVA);g.useProgram(bl.p);g.uniform1i(bl.u.T,0);g.viewport(0,0,270,480);
 const pass=(s,d,x,y,th)=>{g.bindFramebuffer(g.FRAMEBUFFER,d.f);g.bindTexture(g.TEXTURE_2D,s.t);g.uniform2f(bl.u.d,x,y);g.uniform1f(bl.u.th,th);g.drawArrays(g.TRIANGLES,0,3)};pass(rs,b1,1.6/270,0,1.12);pass(b1,b2,0,1.6/480,0);pass(b2,b1,3/270,0,0);pass(b1,b2,0,3/480,0);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.useProgram(fin.p);const f=fin.u,P=S.P;g.uniform1i(f.T,0);g.uniform1i(f.B,1);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,b2.t);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,rs.t);g.uniform1f(f.bm,P.bm);g.uniform1f(f.vg,P.vg);g.uniform1f(f.sat,P.sat);g.uniform1f(f.ex,P.ex);g.uniform1f(f.fl,P.fl);g.uniform3fv(f.tint,P.tint);g.drawArrays(g.TRIANGLES,0,3);
 S.VP=VP}
function proj(p){const m=S.VP,x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(x/w*.5+.5)*W,(.5-y/w*.5)*H,w]}
