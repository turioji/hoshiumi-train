import {T,V,HS,NZ} from './core.js';
const D=window.DATA,rad=Math.PI/180;
const tex=(k,srgb=true)=>{const t=new T.TextureLoader().load(D.img[k]);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8;return t};
export const bg=new T.Group();
const E=(la,lo)=>V(Math.cos(la)*Math.cos(lo),Math.sin(la),Math.cos(la)*Math.sin(lo)),la=35.6*rad,lo=138.6*rad;
const up=E(la,lo),east=V(-Math.sin(lo),0,Math.cos(lo)),south=E(la-Math.PI/2,lo);
/* 世界の向き → 地球の向き（前=東、右=南） */
export const SUN=V(Math.sin(-.42)*Math.cos(-.34),Math.sin(-.34),-Math.cos(-.42)*Math.cos(-.34)).normalize(),MOON=V(Math.sin(.60)*Math.cos(.30),Math.sin(.30),-Math.cos(.60)*Math.cos(.30)).normalize();
const eM=new T.Matrix3().set(south.x,up.x,-east.x,south.y,up.y,-east.y,south.z,up.z,-east.z);
export const U={neb:{value:null},nk:{value:0},nz:NZ,h:{value:1e-6},air:{value:1},mist:{value:0},mistC:{value:new T.Color(.05,.065,.10)},time:{value:0},px:{value:1},eM:{value:eM},sun:{value:SUN},earthT:{value:tex('earth')},lightT:{value:tex('lights',false)},milky:{value:tex('milky')},rot:{value:new T.Matrix3().setFromMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(.95,2.2,.25)))},town:{value:1}};
const HIT=`uniform float h;float hitE(vec3 d){float b=(1.+h)*d.y,c=2.*h+h*h,q=b*b-c;return(b<0.&&q>0.)?-b-sqrt(q):-1.;}`;
const dome=new T.Mesh(new T.SphereGeometry(50,48,32),new T.ShaderMaterial({side:T.BackSide,transparent:true,blending:T.NoBlending,depthWrite:false,uniforms:U,
vertexShader:`varying vec3 vd;void main(){vd=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}`,
fragmentShader:`precision highp float;varying vec3 vd;uniform float air,mist,time,town;uniform vec3 mistC,sun;uniform mat3 eM,rot;uniform sampler2D earthT,lightT,milky;uniform samplerCube neb;uniform float nk;${HS}${HIT}
vec4 eq(sampler2D t,vec3 e){vec2 u=vec2(atan(e.z,e.x)/6.2831853+.5,asin(clamp(e.y,-1.,1.))/3.14159265+.5);vec2 dx=dFdx(u),dy=dFdy(u);dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);return textureGrad(t,u,dx,dy);}
void main(){vec3 d=normalize(vd);float t=hitE(d);vec3 c;float cs=dot(d,sun);
 vec3 e=d*rot;c=vec3(.0008,.0012,.003);if(t<0.||air>0.){vec3 mw=eq(milky,e).rgb;c+=pow(mw,vec3(1.7))*vec3(.13,.15,.20)*(1.-.55*air);if(nk>0.)c+=textureCube(neb,vec3(-d.x,d.yz)).rgb*nk*(1.-air);}
 float b=(1.+h)*d.y;vec3 tn;float hm;
 if(b<0.){float dd=sqrt(max((1.+h)*(1.+h)-b*b,0.));hm=dd-1.;tn=normalize(vec3(0.,1.+h,0.)-d*b);}else{hm=h;tn=vec3(0.,1.,0.);}
 float sl=dot(tn,sun),SC=.0065;
 vec3 lit=mix(vec3(.85,.26,.08),vec3(.20,.46,1.05),smoothstep(-.10,.10,sl))*smoothstep(-.20,.04,sl);
 float space=smoothstep(.0008,.02,h);
 if(t>0.&&air<1.){vec3 n=vec3(0.,1.+h,0.)+d*t;vec3 g=eM*n;float nl=dot(n,sun),vz=max(-dot(n,d),0.);
  vec3 day=eq(earthT,g).rgb;float li=eq(lightT,g).r;
  vec2 q=vec2(atan(g.z,g.x),g.y)*9.;float cl=smoothstep(.50,.80,fb(q*vec2(1.,1.8)+fb(q*2.3)*1.2));
  float det=mix(1.,.25+1.7*smoothstep(.35,.85,vn(q*160.)),smoothstep(.09,.01,h));
  float dy=smoothstep(-.06,.20,nl);
  vec3 sf=mix(day*1.15,vec3(.92),cl*.85)*dy;
  float nt=1.-smoothstep(-.16,.04,nl);
  sf+=nt*(day*vec3(.05,.075,.13)+cl*vec3(.022,.030,.050)+pow(li,1.35)*vec3(2.3,1.35,.52)*det*(1.-cl*.65));
  sf+=smoothstep(-.12,.02,nl)*smoothstep(.16,.0,nl)*vec3(.5,.17,.05)*(.3+cl);
  float fr=pow(1.-vz,3.5);c=sf*(1.-fr*.75)+fr*(lit*1.1+vec3(.010,.022,.050));
 }else{float g=exp(-max(hm,0.)/SC);c+=g*(lit*1.7*(.35+.65*pow(max(cs*.5+.5,0.),3.))+vec3(.010,.026,.055))*space*step(b,0.);
  float g2=exp(-max(hm,0.)/.022);c+=g2*lit*.16*space*step(b,0.);
  float vis=smoothstep(-.001,.004,hm);c+=vis*(smoothstep(.99985,.99993,cs)*vec3(16.,14.,11.)+pow(max(cs,0.),5000.)*vec3(1.1,.85,.55)+pow(max(cs,0.),260.)*vec3(.12,.08,.045));}
 if(air>0.){float y=max(d.y,0.);vec3 low=vec3(.010,.016,.034)+town*(vec3(.085,.062,.050)*exp(-y*9.)+vec3(.018,.021,.034)*exp(-y*2.6))+vec3(.05,.03,.02)*exp(-y*14.)*pow(max(dot(normalize(d.xz),normalize(sun.xz)),0.),3.);
 float wisp=smoothstep(.45,.85,fb(d.xz/(y+.13)*1.1+time*.002))*smoothstep(.02,.25,y);low+=wisp*vec3(.020,.024,.034)*town;
 c=mix(c,(t>0.?vec3(0.):c*(1.-wisp*.8))+low,air);}
 if(mist>0.)c=mix(c,mistC*(.8+.5*fb(d.xz*2.+d.y+time*.05)),mist);
 gl_FragColor=vec4(c+(h1(gl_FragCoord.xy)-.5)/500.,1.);}`}));
dome.frustumCulled=false;dome.renderOrder=-10;bg.add(dome);
const bv=b=>{const s=[[-.4,.62,.75,1],[0,.80,.88,1],[.4,1,.98,.95],[.8,1,.91,.74],[1.3,1,.80,.55],[2,1,.62,.38]];let i=0;while(i<4&&b>s[i+1][0])i++;const t=Math.min(1,Math.max(0,(b-s[i][0])/(s[i+1][0]-s[i][0])));return[1,2,3].map(k=>s[i][k]+(s[i+1][k]-s[i][k])*t)};
{const b=Uint8Array.from(atob(D.stars),c=>c.charCodeAt(0)),dv=new DataView(b.buffer),n=b.length/6,p=new Float32Array(n*3),m=new Float32Array(n),c=new Float32Array(n*3);
 for(let i=0;i<n;i++){const r=dv.getUint16(i*6,true)/65535*Math.PI*2,d=dv.getInt16(i*6+2,true)/32767*Math.PI/2;p.set([Math.cos(d)*Math.cos(r),Math.sin(d),-Math.cos(d)*Math.sin(r)],i*3);m[i]=b[i*6+4]/25-1.6;c.set(bv(b[i*6+5]/255*2.4-.4),i*3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('mag',new T.BufferAttribute(m,1));g.setAttribute('col',new T.BufferAttribute(c,3));
 const s=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:U,
 vertexShader:`attribute float mag;attribute vec3 col;uniform mat3 rot;uniform float px,air,mist,time;varying vec3 vc;${HIT}void main(){vec3 d=normalize(rot*position);float f=pow(10.,-.4*(mag-2.2));float s=clamp(1.5+f*.65,1.5,5.2);float tw=1.+air*.35*sin(time*7.+position.x*900.);vc=col*min(f*1.15+.03,5.)*(2.2/(s*.5+1.))*tw*mix(1.,smoothstep(.02,.45,d.y)*step(mag,4.6)*.55,air)*(1.-mist);gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*d*40.,1.);gl_Position.z=gl_Position.w;gl_PointSize=s*px;if(hitE(d)>0.)gl_Position=vec4(9.,9.,9.,1.);}`,
 fragmentShader:`precision highp float;varying vec3 vc;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vc*smoothstep(.5,.08,r),1.);}`}));s.frustumCulled=false;s.renderOrder=-9;bg.add(s)}
export const moon=new T.Mesh(new T.SphereGeometry(1,64,48),new T.ShaderMaterial({depthWrite:false,transparent:true,uniforms:{map:{value:tex('moon')},sun:U.sun,mist:U.mist,air:U.air},
 vertexShader:`varying vec3 n;varying vec2 u;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(modelMatrix*vec4(position,1.)).xyz,1.);gl_Position.z=gl_Position.w;}`,
 fragmentShader:`precision highp float;varying vec3 n;varying vec2 u;uniform sampler2D map;uniform vec3 sun;uniform float mist,air;void main(){vec3 m=texture2D(map,u).rgb;float l=smoothstep(-.03,.5,dot(normalize(n),sun));gl_FragColor=vec4(m*(l*2.3+.022),(1.-mist));}`}));
moon.frustumCulled=false;moon.renderOrder=-8;moon.position.copy(MOON).multiplyScalar(30);moon.scale.setScalar(.55);moon.rotation.set(.1,-2.1,0);bg.add(moon);
