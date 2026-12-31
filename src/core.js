import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T};
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let seed=7;export const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};export const rr=(a,b)=>a+(b-a)*rnd();
export const hash=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
/* 線路：s は進んだ距離(m)。RAIL で線路が途切れる */
export const RAIL=2300,DS=2,S0=-260,S1=70000;
const N=Math.floor((S1-S0)/DS)+2,tab=new Float64Array(N*3);
const yawAt=s=>s<RAIL?ss(420,900,s)*.36-ss(950,1550,s)*.46:-.10+.16*ss(RAIL+500,RAIL+2600,s)+.20*Math.sin((s-RAIL)/1500)*ss(RAIL+2000,RAIL+6000,s);
const pitchAt=s=>ss(1650,2060,s)*.34-ss(RAIL+4,RAIL+75,s)*.13+ss(RAIL+90,RAIL+480,s)*.20-ss(RAIL+3600,RAIL+6800,s)*.37;
{let x=0,y=0,z=-S0;for(let i=0;i<N;i++){tab[i*3]=x;tab[i*3+1]=y;tab[i*3+2]=z;const s=S0+i*DS,a=yawAt(s+DS/2),p=pitchAt(s+DS/2),c=Math.cos(p);x+=Math.sin(a)*c*DS;y+=Math.sin(p)*DS;z-=Math.cos(a)*c*DS}}
export const alt={f:null};
export const P=(s,o=V())=>{if(alt.f)return alt.f(s,o);if(s>S1-10){const k=(N-6)*3,q=k+12;o.set(tab[q]-tab[k],tab[q+1]-tab[k+1],tab[q+2]-tab[k+2]).multiplyScalar((s-S1+10)/(4*DS));const b=P(S1-10.001);return o.add(b)}const f=clamp((s-S0)/DS,0,N-1.001),i=Math.floor(f),t=f-i,k=i*3;return o.set(lerp(tab[k],tab[k+3],t),lerp(tab[k+1],tab[k+4],t),lerp(tab[k+2],tab[k+5],t))};
const a_=V(),b_=V(),f_=V(),x_=V(),y_=V();
export const frame=(s,hb,m,bank=true)=>{P(s+hb,a_);P(s-hb,b_);f_.subVectors(a_,b_).normalize();x_.crossVectors(f_,y_.set(0,1,0)).normalize();y_.crossVectors(x_,f_);
 if(bank&&s>RAIL){const k=(yawAt(s+30)-yawAt(s-30))/60,r=clamp(k*1100,-.3,.3)*ss(RAIL+150,RAIL+900,s)+Math.sin((s-RAIL)/260)*.03*ss(RAIL,RAIL+300,s),c=Math.cos(r),n=Math.sin(r),X=x_.clone();x_.multiplyScalar(c).addScaledVector(y_,-n);y_.multiplyScalar(c).addScaledVector(X,n)}
 m.makeBasis(x_,y_,f_.negate());a_.add(b_).multiplyScalar(.5);return m.setPosition(a_)};
/* 形をまとめる袋 */
export class Bag{constructor(){this.l=[]}
 add(g,x=0,y=0,z=0,rx=0,ry=0,rz=0,col){g=g.index?g.toNonIndexed():g;g.applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(1,1,1)));if(col!==undefined)paint(g,col);for(const k in g.attributes)if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);this.l.push(g);return this}
 box(w,h,d,x,y,z,col,rx=0,ry=0,rz=0){return this.add(new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz,col)}
 cyl(r1,r2,h,x,y,z,col,rx=0,ry=0,rz=0,n=24,open=false){return this.add(new T.CylinderGeometry(r1,r2,h,n,1,open),x,y,z,rx,ry,rz,col)}
 geo(){const c=this.l.some(g=>g.attributes.color);if(c)for(const g of this.l)if(!g.attributes.color)paint(g,0xffffff);return mergeGeometries(this.l)}}
export function paint(g,col){const c=Array.isArray(col)?new T.Color().setRGB(...col):new T.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)c.toArray(a,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));return g}
export function canvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export const mesh=(g,m,o,sh=true)=>{const k=new T.Mesh(g,m);k.castShadow=k.receiveShadow=sh;o&&o.add(k);return k};
export const HS=`float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}uniform sampler2D nz;float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(nz,(mod(i,256.)+f+.5)/256.,0.).r;}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}`;

export const NZ=(()=>{const n=256,a=new Uint16Array(n*n);let q=99;for(let i=0;i<n*n;i++){q=(Math.imul(q,1664525)+1013904223)>>>0;a[i]=T.DataUtils.toHalfFloat(q/4294967296)}const t=new T.DataTexture(a,n,n,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return{value:t}})();
