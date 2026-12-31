import {T,V,clamp,lerp} from './core.js';
import {W} from './world.js';
export const HQ={on:false};const N=4200,p=new Float32Array(N*3),c=new Float32Array(N*4),k=new Float32Array(N*2),v=new Float32Array(N*3),L=new Float32Array(N*8);let i0=0;
const g=new T.BufferGeometry();const aP=new T.BufferAttribute(p,3),aC=new T.BufferAttribute(c,4),aK=new T.BufferAttribute(k,2);for(const a of[aP,aC,aK])a.setUsage(T.DynamicDrawUsage);g.setAttribute('position',aP);g.setAttribute('c',aC);g.setAttribute('k',aK);
const puff=(()=>{const S=128,d=document.createElement('canvas');d.width=d.height=S;const x=d.getContext('2d');for(let i=0;i<90;i++){const a=i*2.4,r=Math.sqrt(i/90)*36,q=22-r*.3,X=64+Math.cos(a)*r,Y=64+Math.sin(a)*r,h=x.createRadialGradient(X-4,Y-5,0,X,Y,q);h.addColorStop(0,'rgba(255,255,255,.17)');h.addColorStop(1,'rgba(150,150,150,0)');x.fillStyle=h;x.fillRect(0,0,S,S)}const t=new T.CanvasTexture(d);return t})();
export const FU={map:{value:puff},px:{value:1},H:{value:800},near:{value:2.4},fogD:W.fogD,fogC:W.fogC};
export const parts=new T.Points(g,new T.ShaderMaterial({uniforms:FU,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
 vertexShader:`attribute vec4 c;attribute vec2 k;uniform float H,near;varying vec4 q;varying vec2 r;void main(){vec4 v=viewMatrix*vec4(position,1.);float d=-v.z;q=c;{float n2=c.r+c.g+c.b>1.5?max(near,6.):near;q.a*=smoothstep(n2,n2*3.,d);}r=vec2(cos(k.y),sin(k.y));gl_PointSize=min(k.x*H*projectionMatrix[1][1]/max(d,.1),620.);gl_Position=projectionMatrix*v;}`,
 fragmentShader:`precision highp float;varying vec4 q;varying vec2 r;uniform sampler2D map;void main(){vec2 u=gl_PointCoord-.5;float add=step(1.5,q.r+q.g+q.b);if(add>.5){float s=smoothstep(.5,0.,length(u));gl_FragColor=vec4(q.rgb*s*s*q.a,0.);return;}u=mat2(r.x,r.y,-r.y,r.x)*u+.5;vec4 m=texture2D(map,u);float a=m.a*q.a;gl_FragColor=vec4(q.rgb*(.45+.75*m.rgb)*a,a);}`}));
parts.frustumCulled=false;parts.renderOrder=3;
/* o: 位置, 速度, 寿命, 大きさ0→1, 色, 濃さ, 浮力, 抵抗 */
export function emit(P,vx,vy,vz,life,s0,s1,r,gg,b,a,buoy=0,drag=.8){
 /* 最高画質：1つの煙を、大きさと濃さのちがう4つに分けてつなげる */
 if(HQ.on&&life>1.5&&r+gg+b<4){const n=4,R3=()=>Math.random()-.5;for(let i=0;i<n;i++){const u=i/n*.30,q=.72+Math.random()*.42,o=s0*.5;emit1({x:P.x-vx*u+R3()*o,y:P.y+R3()*o,z:P.z-vz*u+R3()*o},vx+R3()*.9,vy*(.85+Math.random()*.3),vz+R3()*.9,life*(.95+Math.random()*.55),s0*q,s1*q,r,gg,b,a*.60,buoy,drag)}return}
 emit1(P,vx,vy,vz,life,s0,s1,r,gg,b,a,buoy,drag)}
function emit1(P,vx,vy,vz,life,s0,s1,r,gg,b,a,buoy,drag){const i=i0;i0=(i0+1)%N;p[i*3]=P.x;p[i*3+1]=P.y;p[i*3+2]=P.z;v[i*3]=vx;v[i*3+1]=vy;v[i*3+2]=vz;L.set([life,life,s0,s1,a,buoy,drag,Math.random()-.5],i*8);c.set([r,gg,b,0],i*4);k[i*2]=s0;k[i*2+1]=Math.random()*6.3}
export function stepFx(dt){for(let i=0;i<N;i++){const o=i*8;if(L[o]<=0){c[i*4+3]=0;continue}L[o]-=dt;const t=1-clamp(L[o]/L[o+1]),D=Math.exp(-L[o+6]*dt);v[i*3]*=D;v[i*3+2]*=D;v[i*3+1]=v[i*3+1]*D+L[o+5]*dt;for(let j=0;j<3;j++)p[i*3+j]+=v[i*3+j]*dt;k[i*2]=lerp(L[o+2],L[o+3],Math.pow(t,.6));k[i*2+1]+=L[o+7]*dt;c[i*4+3]=L[o+4]*Math.min(1,t*14)*(1-t)*(1-t)}aP.needsUpdate=aC.needsUpdate=aK.needsUpdate=true}
export const clearFx=()=>{for(let i=0;i<N;i++)L[i*8]=0};
/* 宇宙のちり */
const M=420,dp=new Float32Array(M*3);for(let i=0;i<M*3;i++)dp[i]=Math.random();const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dp,3));
export const DU={o:{value:V()},a:{value:0},H:FU.H};export const dust=new T.Points(dg,new T.ShaderMaterial({uniforms:DU,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform vec3 o;uniform float H;varying float f;void main(){vec3 w=(fract(position-o/160.)-.5)*160.;vec4 v=vec4(mat3(viewMatrix)*w,1.);float d=length(w);f=smoothstep(80.,40.,d)*smoothstep(4.,14.,d);gl_Position=projectionMatrix*v;gl_PointSize=clamp(.09*H/max(-v.z,.1),1.,5.);}`,fragmentShader:`precision highp float;varying float f;uniform float a;void main(){gl_FragColor=vec4(vec3(.65,.8,1.)*f*a*smoothstep(.5,.1,length(gl_PointCoord-.5)),1.);}`}));dust.frustumCulled=false;
