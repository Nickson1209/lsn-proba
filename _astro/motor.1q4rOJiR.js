import{C as e,S as t,T as n,_ as r,a,b,c,f,g,h,i,l as ee,m,n as te,p as ne,r as re,s as ie,t as ae,u as oe,v as se,w,y as ce}from"./three.module.V37qd1WA.js";var le=`
uniform vec2 uSA,uSB;uniform vec3 uCurge;
vec2 drum(float q,float T){float w=sin(3.14159*q);w=min(1.,w*w*1.5);
 float x=mix(uSA.x,uSB.x,smoothstep(.24,.76,q))+uCurge.x*w*sign(uSA.x-uSB.x+1e-5)*(sin((q-.2)*10.5+.25*sin(T*.3))+.22*sin(q*19.-T*.4));
 x=mix(x,uCurge.y+uCurge.x*.12*sin(q*19.-T*.5),uCurge.z*smoothstep(.05,.23,q)*smoothstep(.9,.66,q));
 return vec2(x,mix(uSA.y,uSB.y,q));}
`,p=`
vec2 strange(vec3 n){n/=abs(n.x)+abs(n.y)+abs(n.z);return n.z<0.?(1.-abs(n.yx))*(step(0.,n.xy)*2.-1.):n.xy;}
vec3 desface(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*(step(0.,n.xy)*2.-1.);return normalize(n);}
`,ue=`out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}`,de=`
precision highp float;precision highp sampler2D;
layout(location=0) out vec4 oOff;layout(location=1) out vec4 oVel;layout(location=2) out vec4 oPos;layout(location=3) out vec4 oNor;
uniform sampler2D tOff,tVel,tPA,tNA,tPB,tNB;
uniform sampler2D tFluid;uniform mat3 uRA,uRB;uniform mat4 uVP;uniform vec3 uDr,uSus;
uniform vec3 uFir;uniform vec2 uFereastra;uniform float uM,uT,uDt,uIzvor,uAspect,uAmpA,uAmpB,uScara;uniform ivec3 uRunde;

vec3 h3(ivec3 p){uvec3 q=uvec3(p+4096)*uvec3(1597334673u,3812015801u,2798796415u);uint n=q.x^q.y^q.z;uvec3 r=n*uvec3(1597334673u,3812015801u,2798796415u);r^=r>>15;return vec3(r)*(2./4294967295.)-1.;}
float gn(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.);
#define G(a,b,c) dot(h3(i+ivec3(a,b,c)),f-vec3(a,b,c))
return mix(mix(mix(G(0,0,0),G(1,0,0),u.x),mix(G(0,1,0),G(1,1,0),u.x),u.y),mix(mix(G(0,0,1),G(1,0,1),u.x),mix(G(0,1,1),G(1,1,1),u.x),u.y),u.z);}
float fbm(vec3 p,float t){return gn(p+vec3(0,-t,t*.4))+.5*gn(p*2.1+vec3(t*1.3,0,7.))+.25*gn(p*4.3+vec3(3.,t*1.7,0));}
${le}${p}
/* Zgomotul se calculează în trei runde, câte o buclă fiecare. Scris direct, codul lui se copiază de 30 de ori și placa video îl compilează 3,7 s pe Windows.
   Numărul de pași vine din uniform (18, 7, 5), ca bucla să nu fie desfăcută la loc. */
vec3 q_[18];float r_[18];
void runda(int n){for(int i=0;i<n;i++)r_[i]=gn(q_[i]);}
void cere(int k,vec3 x){float T=uT,t=T*.2;vec3 q=x*2.4+vec3(0,-T*.32,0),p=x*1.9;
 q_[k]=x*1.75+vec3(T*.1,-T*.3,T*.16);q_[k+1]=x*4.1+vec3(0,T*.35,9.);q_[k+2]=q+13.;q_[k+3]=q+29.;q_[k+4]=q+47.;
 q_[k+5]=p+vec3(0,-t,t*.4);q_[k+6]=p*2.1+vec3(t*1.3,0,7.);q_[k+7]=p*4.3+vec3(3.,t*1.7,0);}
/* Suprafața e mereu vie: respiră, iar pete întregi se desprind, plutesc și se așază la loc. Aceeași funcție pentru ambele roluri. */
vec3 viu(vec3 x,vec3 n,float A,float s,float s2,vec3 im,int k,out float des){
 float T=uT;des=smoothstep(.02,.42,r_[k]+.3*r_[k+1]);
 vec3 cur=vec3(r_[k+2],r_[k+3],r_[k+4]);
 vec3 orb=vec3(sin(T*(.7+s)+s2*40.),sin(T*(.9+s2)+s*50.),sin(T*(.8+.7*s)+s2*70.));
 return x+n*A*.62*(r_[k+5]+.5*r_[k+6]+.25*r_[k+7])+(im*.9+orb*.35)*A*(.2+.5*s2)+des*A*(cur*2.6+n*(.25+1.5*s2*s2)+im*(1.1+1.2*s2)+orb*.4);}
void main(){
 ivec2 c=ivec2(gl_FragCoord.xy);vec4 a=texelFetch(tPA,c,0),b=texelFetch(tPB,c,0);vec3 na=texelFetch(tNA,c,0).xyz,nb=texelFetch(tNB,c,0).xyz;
 vec4 off=texelFetch(tOff,c,0),vel=texelFetch(tVel,c,0);float s=a.w,s2=fract(s*57.31);
 vec3 imp=vec3(fract(s*91.7),fract(s*37.3),fract(s*173.9))-.5;float dA,dB;
 cere(0,a.xyz);cere(8,b.xyz);q_[16]=a.xyz*1.7+2.7;q_[17]=b.xyz*1.7+2.7;runda(uRunde.x);
 vec3 pa=uRA*viu(a.xyz,na,uAmpA,s,s2,imp,0,dA),pb=uRB*viu(b.xyz,nb,uAmpB,s,s2,imp,8,dB);
 vec3 Na=uRA*na,Nb=uRB*nb;
 /* Izvorul: înainte de primul model, punctele ies din pământ, de sub plante, împrăștiate pe uFir.y. */
 if(uIzvor>.5){pa=vec3((s-.5)*uFir.y*2.,.1,imp.z*.5);Na=vec3(0,0,1);dA=0.;}
 /* Râul: punctele se desprind de jos în sus, curg pe drumul dintre cele două locuri și clădesc modelul următor tot de la bază.
    Sunt aceleași puncte, văzute pe tot drumul. q = cât a parcurs fiecare; ține doar de scroll, deci merge și înapoi. */
 float ma=mix(clamp(.5+.3*a.y+.42*r_[16],0.,1.)*.8+.2*s,s2,uIzvor),mb=clamp(.5+.3*b.y+.42*r_[17],0.,1.)*.8+.2*s;
 float lung=uFereastra.y-uFereastra.x,sA=uFereastra.x+lung*mix(.6,.5,uIzvor)*ma,eB=max(uFereastra.y-lung*.6*(1.-mb),sA+lung*.32);
 float k=clamp((uM-sA)/(eB-sA),0.,1.),q=mix(k,k*k*(3.-2.*k),.7-.7*uIzvor*(1.-k));
 float wA=1.-smoothstep(0.,.27,q),wB=smoothstep(.66,1.,q),rau=1.-wA-wB;
 vec2 S=drum(q,uT);
 vec3 fir=imp*abs(imp)*4.*vec3(uFir.x,uFir.x*.9,uFir.x),X=vec3(S.x*uAspect,S.y,0.)*uScara+fir*1.6;
 /* Zgomotul alunecă în jos, deci și când pagina stă, râul curge. */
 q_[0]=X*1.15+vec3(0,uT*.42,3.);q_[1]=X*1.15+vec3(11.,uT*.4,0);q_[2]=X*1.15+vec3(5.,uT*.38,8.);
 q_[3]=X*3.1+vec3(21.,uT*.9,0);q_[4]=X*3.1+vec3(33.,uT*.8,9.);q_[5]=X*3.1+vec3(7.,47.+uT*.9,0);q_[6]=X*1.7+vec3(0,uT*.75,60.);runda(uRunde.y);
 vec3 fl=vec3(r_[0],r_[1],r_[2])+.5*vec3(r_[3],r_[4],r_[5]);
 vec3 P=pa*wA+pb*wB+rau*(fir+fl*vec3(2.1,1.6,1.5)*uFir.x)+fl*uFir.x*1.3*(wA*(1.-wA)+wB*(1.-wB))*2.;
 float arc=4.*q*(1.-q),g=min(1.,arc*1.6)*smoothstep(-.05,.42,r_[6])*(.25+.6*s2),dd=mix(dA,dB,q);
 float iese=mix(1.,smoothstep(.015,.2,q),uIzvor);
 vec3 N=normalize(mix(Na,Nb,smoothstep(.3,.7,q))+imp*rau*.8+1e-4);
 /* Fluidul pornit de cursor poartă particulele. h trece lin de la un model la altul, ca să nu sară la schimb. */
 vec3 h=mix(mix(a.xyz,b.xyz,uIzvor),b.xyz,smoothstep(.2,.8,q)),Q=P+off.xyz,o=off.xyz,v=vel.xyz;vec4 cl=uVP*vec4(Q,1.);
 q_[0]=h*2.3+17.;q_[1]=h*3.7+31.;q_[2]=Q*2.1+vec3(uT*.25,0,70.);q_[3]=Q*2.1+vec3(80.,uT*.25,0);q_[4]=Q*2.1+vec3(0,90.,uT*.25);runda(uRunde.z);
 vec2 w=texture(tFluid,(cl.xy/cl.w+S)*.5+.5).xy;float lw=length(w),lo=length(o),pata=r_[0],strat=r_[1];
 vec3 vart=vec3(r_[2],r_[3],r_[4]);
 vec3 U=((uDr*w.x+uSus*w.y)*(.85+1.2*strat+.35*(s2-.5))+(vart*1.2+imp*(.14+.5*smoothstep(.0,.45,strat)))*lw)*uScara;
 /* „av” e avântul: cât e proaspăt, punctul plutește liber; pe măsură ce se stinge, casa îl trage tot mai tare.
    Se stinge diferit pe zone, deci nu se opresc toate odată înainte să se întoarcă. */
 float prind=3.6*smoothstep(.06,.7,lw),av=max(vel.w*exp(-uDt*(1.7+2.2*pata+1.4*(s-.5))),smoothstep(.05,.45,lw));
 float om=(3.9+1.2*pata)*mix(1.,.36,av),frana=mix(2.2*om,2.5,av);
 vec3 F=(U-v)*prind-om*om/(1.+1.7*lo)*o-frana*v+(cross(vart,o)*8.+vart*(2.5+9.*av)*lo);
 v+=F*uDt;o+=v*uDt;lo=length(o);
 float tinta=smoothstep(.2,1.35,length(v)+lw*uScara*.35)*smoothstep(.015,.16,lo)*(.25+.75*smoothstep(-.3,.25,pata+strat*.6));
 float en=off.w+(tinta-off.w)*(1.-exp(-uDt*(tinta>off.w?9.:1.25)));
 oOff=vec4(o,en);oVel=vec4(v,av);
 oPos=vec4(P+o,clamp(g+en*(.4+.75*s2)+.2*dd*smoothstep(.55,1.,s2),0.,1.));oNor=vec4(strange(N),(.7+.5*s)*iese*(1.-.12*dd)*(1.-.16*max(rau,smoothstep(.1,.5,lo))),q);
}`,et=`
precision highp sampler2D;uniform sampler2D tPos,tNor;uniform float uR,uT;out vec3 vN,vS;out float vG,vA;out vec3 vP;${le}${p}
void main(){ivec2 c=ivec2(gl_InstanceID&255,gl_InstanceID>>8);vec4 p=texelFetch(tPos,c,0),n=texelFetch(tNor,c,0);
 vN=desface(n.xy);vS=position;vG=p.w;vA=fract(float(gl_InstanceID)*.618034);vP=p.xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(p.xyz+position*uR*n.z,1.);gl_Position.xy+=drum(n.w,uT)*gl_Position.w;}`,tt=`
precision highp float;in vec3 vN,vS,vP;in float vG,vA;out vec4 o;uniform vec3 cUmbra,cCorp,cLumina,cGlow,cBg;uniform vec3 cameraPos;
float w(vec3 n,vec3 l,float k){return max((dot(n,l)+k)/(1.+k),0.);}
void main(){vec3 S=normalize(vS),N=normalize(vN),V=normalize(cameraPos-vP);if(dot(N,V)<0.)N=-N*.35+V*.2;
 vec3 n=normalize(N+S*.62);
 float l1=w(n,normalize(vec3(.62,.8,.3)),.18),l2=w(n,normalize(vec3(-.85,.15,.45)),.45);
 float l=pow(l1,1.25)*.98+l2*.13+.02;l*=.8+.28*vA;l*=mix(.62,1.,smoothstep(-1.2,.35,vP.y));
 vec3 c=mix(cUmbra,cCorp,smoothstep(.0,.6,l));c=mix(c,cLumina,smoothstep(.6,1.15,l)*.75);
 c=mix(c,cBg,smoothstep(.2,-1.4,vP.z)*.3);
 float con=1.-clamp(abs(dot(normalize(vN),V)),0.,1.);c=mix(c,mix(cBg,cCorp,.6),con*con*.2);
 /* Corpul rămâne sub 0,95; doar punctele aprinse trec peste, și din ele se face strălucirea. */
 float g=smoothstep(.04,.85,vG);c=mix(c*.94,cGlow*(.94+.06*max(dot(S,V),0.)),g);
 o=vec4(c,1.);}`,nt=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t;uniform vec2 uPas;void main(){vec3 s=vec3(0);for(int x=0;x<2;x++)for(int y=0;y<2;y++){vec3 c=texture(t,vUv+(vec2(x,y)*2.-1.)*uPas).rgb;s+=c*smoothstep(.945,1.,min(c.r,c.b));}o=vec4(s*.25,1.);}`,rt=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t;uniform vec2 uPas;void main(){vec3 s=texture(t,vUv).rgb*.227;s+=(texture(t,vUv+uPas*1.385).rgb+texture(t,vUv-uPas*1.385).rgb)*.316;s+=(texture(t,vUv+uPas*3.23).rgb+texture(t,vUv-uPas*3.23).rgb)*.0703;o=vec4(s,1.);}`,it=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tB1,tB2;uniform vec3 cHalo;
void main(){vec4 c=texture(t,vUv);vec3 b=min((texture(tB1,vUv).rgb*.8+texture(tB2,vUv).rgb*1.25)*cHalo,1.)*.8;o=vec4(1.-(1.-c.rgb)*(1.-b),1.-(1.-c.a)*(1.-max(b.r,max(b.g,b.b))));}`,d=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D tV,tP;uniform vec2 uPx;uniform float uDt,uAspect;`,at=`${d}uniform vec2 uC0,uC1,uImp;uniform float uRaza;
void main(){vec2 A=vec2(uAspect,1.),v=texture(tV,vUv).xy;v=texture(tV,vUv-v*uDt*.5/A).xy*exp(-uDt*1.55);
 vec2 p=(vUv*2.-1.)*A,ab=uC1-uC0,d=p-uC0-ab*clamp(dot(p-uC0,ab)/max(dot(ab,ab),1e-7),0.,1.);float f=exp(-dot(d,d)/(uRaza*uRaza));
 v+=(uImp-v)*f*(1.-exp(-uDt*16.))*step(1e-4,length(uImp));
 vec2 e=min(vUv,1.-vUv);o=vec4(v*smoothstep(0.,.04,min(e.x,e.y)),0.,1.);}`,ot=`${d}void main(){vec2 x=vec2(uPx.x,0),y=vec2(0,uPx.y);o=vec4((texture(tV,vUv+x).x-texture(tV,vUv-x).x+texture(tV,vUv+y).y-texture(tV,vUv-y).y)*.5,0.,0.,1.);}`,st=`${d}void main(){vec2 x=vec2(uPx.x,0),y=vec2(0,uPx.y);o=vec4((texture(tP,vUv+x).x+texture(tP,vUv-x).x+texture(tP,vUv+y).x+texture(tP,vUv-y).x-texture(tV,vUv).x)*.25,0.,0.,1.);}`,ct=`${d}void main(){vec2 x=vec2(uPx.x,0),y=vec2(0,uPx.y);o=vec4(texture(tV,vUv).xy-.5*.5*vec2(texture(tP,vUv+x).x-texture(tP,vUv-x).x,texture(tP,vUv+y).x-texture(tP,vUv-y).x),0.,1.);}`,lt={adn:{scara:1.12,raza:.0082,zgomot:.034,rotire:`axa`,axa:[Math.sin(.6632),Math.cos(.6632),0]},atom:{scara:1.13,raza:.0102,zgomot:.046,rotire:`plin`,axa:[0,1,0]},"pendul-newton":{scara:.88,raza:.0112,zgomot:.032,rotire:`leagan`,axa:[0,1,0]},cod:{scara:.98,raza:.0098,zgomot:.07,rotire:`leagan`,axa:[0,1,0]}},l=256,ut=2e4,dt=6e4,en=2,tn=(e,t)=>{let n=getComputedStyle(e).getPropertyValue(t).trim().slice(1);return new w(...[0,2,4].map(e=>parseInt(n.slice(e,e+2),16)/255))};function nn({canvas:v,modele:u,numar:sn=dt,baza:dn=`/puncte/`,vedere:rn}){let o=new ae({canvas:v,antialias:!1,alpha:!0,powerPreference:`high-performance`,stencil:!1}),_=o.getContext(),an=!!_.getExtension(`EXT_color_buffer_float`);if(!an&&!_.getExtension(`EXT_color_buffer_half_float`))throw o.dispose(),Error(`Fără texturi float`);o.setClearColor(0,0),o.autoClear=!1,o.info.autoReset=!1;let le=e=>({value:tn(v,e)}),on={value:0},y={uSA:{value:new e},uSB:{value:new e},uCurge:{value:new w}},p=e=>({value:new w(...[16,8,0].map(t=>(e>>t&255)/255))}),d={cUmbra:p(0xe4ede7),cCorp:p(0xffffff),cLumina:p(0xffffff),cGlow:p(0xffffff)},x=new g(30,1,.1,40),cn=new ce,ln=new ce,un=new te,S=new m(new r(2,2));S.frustumCulled=!1,ln.add(S);let C=(e,t,n=ue,r={})=>new b({glslVersion:a,vertexShader:n,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,...r}),nn=()=>new n(l,l,{count:4,type:an?i:ie,minFilter:h,magFilter:h,depthBuffer:!1,generateMipmaps:!1}),s=nn(),T=nn(),E=new re(new Float32Array(l*l*4),l,l,se,i);E.needsUpdate=!0;let D=Object.fromEntries([`tOff`,`tVel`,`tPA`,`tNA`,`tPB`,`tNB`].map(e=>[e,{value:E}]));for(let e of[`uM`,`uDt`,`uIzvor`,`uAmpA`,`uAmpB`,`uScara`])D[e]={value:0};Object.assign(D,{...y,uT:on,uAspect:{value:1},uFir:{value:new w},uFereastra:{value:new e(0,1)},tFluid:{value:E},uRA:{value:new f},uRB:{value:new f},uVP:{value:new ne},uDr:{value:new w},uSus:{value:new w}}),D.uRunde={value:new w(18,7,5)};let er=C(de,D,void 0,{blending:0}),O=()=>new n(96,96,{type:ie,minFilter:oe,magFilter:oe,depthBuffer:!1}),k=O(),A=O(),j=O(),M=O(),tr=O(),N={tV:{value:null},tP:{value:null},uPx:{value:new e(1/96,1/96)},uDt:D.uDt,uAspect:D.uAspect,uC0:{value:new e(9,9)},uC1:{value:new e(9,9)},uImp:{value:new e},uRaza:{value:.2}},[nr,rr,ir,ar]=[at,ot,st,ct].map(e=>C(e,N,void 0,{blending:0})),or=()=>{N.tV.value=k.texture,U(nr,A),N.tV.value=A.texture,U(rr,tr),N.tV.value=tr.texture;for(let e=0;e<10;e++)N.tP.value=j.texture,U(ir,M),[j,M]=[M,j];N.tV.value=A.texture,N.tP.value=j.texture,U(ar,k),D.tFluid.value=k.texture},sr=new c(1,0),P=new ee;P.setAttribute(`position`,sr.getAttribute(`position`)),P.instanceCount=0;let F={...d,...y,uT:on,cBg:le(`--bg`),tPos:{value:E},tNor:{value:E},uR:{value:.01},cameraPos:{value:x.position}},cr=new m(P,C(tt,F,et,{depthTest:!0,depthWrite:!0,blending:0}));cr.frustumCulled=!1,cn.add(cr);let I=(e=!0)=>new n(1,1,{type:e?ie:t,depthBuffer:!1}),L=new n(1,1,{samples:4,type:t}),R=I(),z=I(),B=I(),V=I(),H={t:{value:null},uPas:{value:new e}},lr=C(nt,H),ur=C(rt,H),dr=C(it,{t:{value:L.texture},tB1:{value:R.texture},tB2:{value:B.texture},cHalo:{value:new w(.42,.46,.44)}},void 0,{blending:0}),U=(e,t)=>{S.material=e,o.setRenderTarget(t),o.render(ln,un)},W=Math.min(sn,dt),G=Math.min(devicePixelRatio,1.75),ei=1,ti=1,K=()=>{let e=v.clientWidth,t=v.clientHeight;if(!e||!t)return;ei=e,ti=t,o.setPixelRatio(G),o.setSize(e,t,!1);let n=Math.round(e*G),r=Math.round(t*G);L.setSize(n,r);for(let e of[R,z])e.setSize(n>>2,r>>2);for(let e of[B,V])e.setSize(n>>3,r>>3);let a=rn(),b=Math.tan(Math.PI/12),c=Math.max(2.95/a.inaltime,2.8/a.latime*(a.inalt/e)),f=c/2/b,g=c*t/a.inalt;x.fov=Math.atan(g/2/f)*360/Math.PI,x.aspect=e/t,x.position.set(0,.075*f,f),x.lookAt(0,0,0),x.updateProjectionMatrix(),x.updateMatrixWorld(),D.uVP.value.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),D.uAspect.value=e/t,D.uDr.value.setFromMatrixColumn(x.matrixWorld,0),D.uSus.value.setFromMatrixColumn(x.matrixWorld,1),N.uRaza.value=.46/g*2,D.uScara.value=g/2,y.uCurge.value.set(...a.curge),D.uFir.value.set(a.fir[0],a.fir[1],0)},ni=new Map,q=0,J=!1,ri=async e=>{let t=await Promise.all((sn>ut?[1,2]:[1]).map(t=>fetch(`${dn}${e}-${t}.bin`).then(t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return t.arrayBuffer()}))),n=new Float32Array(l*l*4),r=new Float32Array(l*l*4),a=0;for(let e of t){let t=e.byteLength/8,b=new Int16Array(e,0,t*3),c=new Int8Array(e,t*6);for(let e=0;e<t;e++,a++){for(let t=0;t<3;t++)n[a*4+t]=b[e*3+t]/32767*en;n[a*4+3]=a*.7548777%1;let t=c[e*2]/127,f=c[e*2+1]/127,g=1-Math.abs(t)-Math.abs(f);g<0&&([t,f]=[(1-Math.abs(f))*(t<0?-1:1),(1-Math.abs(t))*(f<0?-1:1)]);let h=Math.hypot(t,f,g)||1;r.set([t/h,f/h,g/h],a*4)}}let b=e=>{let t=new re(e,l,l,se,i);return t.needsUpdate=!0,t};ni.set(e,{p:b(n),n:b(r)})},ii=async()=>{let e=async(e,t)=>{let n=new ce;n.add(e),o.setRenderTarget(t);let r=o.compileAsync(n,x);o.setRenderTarget(null),await r};for(let t of[er,nr,rr,ir,ar,lr,ur,dr]){if(J)return;await e(new m(S.geometry,t),t===dr?null:L)}J||await e(cr.clone(),L)},ai=async()=>{let e=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);if(e){_.flush();for(let t=0;t<300&&!J&&_.getSyncParameter(e,_.SYNC_STATUS)!==_.SIGNALED;t++)await new Promise(e=>setTimeout(e,25));_.deleteSync(e)}},oi=async()=>{for(let e of[()=>U(er,T),or,()=>{P.instanceCount=1,da()}]){if(J)return;e(),o.setRenderTarget(null),await ai()}},si=(async()=>{await ii(),await oi();for(let e of u){if(J)return;if(await ri(e),++q===1)return void(async()=>{for(let e of u.slice(1)){if(J)return;await ri(e),q++}})().catch(console.error)}})(),ci=new e(9,9),Y=new e(9,9),li=0,ui=!0,di=(e,t)=>{let n=v.getBoundingClientRect();ci.set(((e-n.left)/n.width*2-1)*(n.width/n.height),1-(t-n.top)/n.height*2),ui&&=(Y.copy(ci),!1),li=1},X=v.parentElement,ea=new AbortController,Z={passive:!0,signal:ea.signal};X.addEventListener(`pointermove`,e=>e.pointerType===`mouse`&&di(e.clientX,e.clientY),Z);for(let e of[`touchstart`,`touchmove`])X.addEventListener(e,t=>{e===`touchstart`&&(ui=!0),di(t.touches[0].clientX,t.touches[0].clientY)},Z);let ta=()=>{li=0,ui=!0};X.addEventListener(`pointerleave`,e=>e.pointerType===`mouse`&&ta(),Z),X.addEventListener(`touchend`,ta,Z),X.addEventListener(`touchcancel`,ta,Z);let na=-1,Q=NaN,ra=0,ia=!1,aa=0,oa=0,sa=new ne,ca=new w,la=(e,t)=>{let n=lt[e],r=n.rotire===`leagan`?Math.sin(ra*.32)*.5-.12:ra*(n.rotire===`axa`?.3:.2);t.setFromMatrix4(sa.makeRotationAxis(ca.set(n.axa[0],n.axa[1],n.axa[2]),r)).multiplyScalar(n.scara)},ua=e=>{if(ra+=e,on.value=ra,!q)return;let t=Math.min(q-1,na);Number.isNaN(Q)&&(Q=t),Q+=(t-Q)*(1-Math.exp(-e*8)),Math.abs(t-Q)<2e-4&&(Q=t);let n=rn(),r=Math.max(-1,Math.min(Math.floor(Q),u.length-2,q-2)),a=r+1,b=Q-r,c=r<0,f=lt[u[c?0:r]],g=lt[u[a]];y.uSA.value.set(...n.locuri[r+1]),y.uSB.value.set(...n.locuri[a+1]),D.uIzvor.value=+c,c?D.uFereastra.value.set(0,1):D.uFereastra.value.set(.16,.8);let h=ni.get(u[c?0:r]),i=ni.get(u[a]);D.tPA.value=h.p,D.tNA.value=h.n,D.tPB.value=i.p,D.tNB.value=i.n,D.uM.value=b,D.uAmpA.value=f.zgomot,D.uAmpB.value=g.zgomot,la(u[c?0:r],D.uRA.value),la(u[a],D.uRB.value);let ee=Y.x,m=Y.y;Y.lerp(ci,1-Math.exp(-e*16));let te=(Y.x-ee)/e,ne=(Y.y-m)/e;N.uC0.value.set(ee,m),N.uC1.value.copy(Y),N.uImp.value.set(te,ne).multiplyScalar(li*.8).clampLength(0,2.6),N.uImp.value.length()<.05&&N.uImp.value.set(0,0),D.uDt.value=e,or(),D.tOff.value=s.textures[0],D.tVel.value=s.textures[1],U(er,T),[s,T]=[T,s],F.tPos.value=s.textures[2],F.tNor.value=s.textures[3];let re=b*b*(3-2*b);F.uR.value=(f.raza+(g.raza-f.raza)*re)*(dt/W)**.42,P.instanceCount=W},da=()=>{o.setRenderTarget(L),o.clear(),o.render(cn,x),H.t.value=L.texture,H.uPas.value.set(1/L.width,1/L.height),U(lr,R);let e=(e,t,n,r)=>{H.t.value=e.texture,H.uPas.value.set(n/e.width,r/e.height),U(ur,t)};e(R,z,1,0),e(z,R,0,1),e(R,V,1.5,0),e(V,B,0,1.5),e(B,V,2.5,0),e(V,B,0,2.5),U(dr,null)},$=[],eo=0,to=e=>{if(e>1500||($.push(e),(eo+=e)<1200||$.length<8))return;let t=$.sort((e,t)=>e-t)[$.length>>1];$.length=eo=0,t>21&&(G>1.25?(G=Math.max(1,G*.75),K()):W>1e4?W-=1e4:G>.8&&(G*=.85,K()))},no=e=>{aa=requestAnimationFrame(no);let t=e-oa;oa=e,t>0&&to(t),ua(Math.min(Math.max(t,1)/1e3,1/30)),da()};K();let ro=new ResizeObserver(K);return ro.observe(v),{pregatit:si,progres(e){na=e},porneste(){ia||(ia=!0,oa=performance.now(),aa=requestAnimationFrame(no))},opreste(){ia=!1,cancelAnimationFrame(aa),$.length=eo=0},cadre(e){for(let t=0;t<e;t++)ua(1/60);da()},citeste(e){let t=new Float32Array(l*l*4);return o.readRenderTargetPixels(s,0,0,l,l,t,void 0,e),t.subarray(0,W*4)},stare:()=>({buc:W,rezolutie:G,gata:q,acum:Q,latW:ei,inaH:ti}),distruge(){J=!0,this.opreste(),ea.abort(),ro.disconnect();for(let e of[s,T,L,R,z,B,V,E,k,A,j,M,tr])e.dispose();ni.forEach(e=>{e.p.dispose(),e.n.dispose()}),o.dispose()}}}export{nn as creeaza};