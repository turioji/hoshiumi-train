import {T,V,Bag,canvas,mesh,clamp,rnd} from './core.js';
const std=(o)=>new T.MeshStandardMaterial(o);
const phy=o=>new T.MeshPhysicalMaterial(o);export const M={green:phy({color:0x0c3a2b,metalness:.45,roughness:.30}),black:phy({color:0x15171a,metalness:.55,roughness:.48}),steel:std({color:0xaab0b8,metalness:.95,roughness:.26}),brass:std({color:0xd9a447,metalness:1,roughness:.24}),red:std({color:0x7d1714,metalness:.25,roughness:.45}),
 body:phy({vertexColors:true,metalness:.22,roughness:.50}),glass:new T.MeshStandardMaterial({color:0x9fc4e8,metalness:.9,roughness:.06,transparent:true,opacity:.085,depthWrite:false}),
 lamp:new T.MeshBasicMaterial({color:new T.Color(6,4.8,3.0)}),fire:new T.MeshBasicMaterial({color:new T.Color(1.9,.62,.14)}),globe:new T.MeshBasicMaterial({color:new T.Color(2.6,1.9,1.05)}),tail:new T.MeshBasicMaterial({color:new T.Color(4,.18,.1)})};
export const inside=[];
/* 最高画質：塗装の上に透明なニスを重ねる */
export function lacquer(on){for(const[k,c,cr,r,r0]of[['green',.55,.10,.34,.30],['black',.4,.18,.44,.48],['body',.16,.16,.46,.50]]){const m=M[k];m.clearcoat=on?c:0;m.clearcoatRoughness=cr;m.roughness=on?r:r0;m.needsUpdate=true}M.green.color.set(on?0x0e4733:0x0c3a2b);M.brass.roughness=on?.17:.24;M.steel.roughness=on?.20:.26}
const HP=Math.PI/2;
/* ---------- 機関車 ---------- */
function wheel(r,sp=12){const a=new Bag(),b=new Bag();a.add(new T.TorusGeometry(r-.05,.055,8,40),0,0,0,0,HP);a.cyl(r,r,.10,0,0,0,undefined,0,0,HP,40,true);
 b.add(new T.TorusGeometry(r-.12,.045,6,36),0,0,0,0,HP);b.cyl(.15,.15,.2,0,0,0,undefined,0,0,HP,16);for(let i=0;i<sp;i++){const t=i/sp*Math.PI*2;b.box(.05,r-.15,.055,0,Math.cos(t)*(r-.12)/2,Math.sin(t)*(r-.12)/2,undefined,t)}
 if(r>.7)b.add(new T.CylinderGeometry(r-.13,r-.13,.10,20,1,false,-.7,1.4),0,0,0,0,0,HP);const g=new T.Group();mesh(a.geo(),M.steel,g);mesh(b.geo(),M.red,g);return g}
export function loco(){const g=new T.Group(),G=new Bag(),K=new Bag(),B=new Bag(),S=new Bag(),R=new Bag();
 const zc=(b,r1,r2,z0,z1,y=2.28,n=48)=>b.cyl(r2,r1,z1-z0,0,y,(z0+z1)/2,undefined,HP,0,0,n);
 zc(G,.80,.86,-4.05,2.7);zc(K,.84,.84,-5.35,-4.05);zc(K,.90,.90,-5.42,-5.33);K.add(new T.SphereGeometry(1.0,32,12,0,6.3,0,.86),0,2.28,-4.80,-HP);zc(K,.12,.12,-5.86,-5.70);
 for(const z of[-4.02,-2.9,-1.75,-.6,.55,1.7,2.66])B.add(new T.TorusGeometry(.835+(z+4)*.0088,.022,8,48),0,2.28,z);
 S.cyl(.018,.018,.40,0,2.28,-5.86,undefined,0,0,.5);S.cyl(.018,.018,.32,0,2.28,-5.88,undefined,0,0,-1.0);S.add(new T.TorusGeometry(.62,.016,6,40),0,2.28,-5.52);for(const y of[-.28,.28])K.box(.8,.07,.05,-.42,2.28+y,-5.60);
 /* 煙突・ドーム */
 K.cyl(.25,.30,.62,0,3.34,-4.72);K.cyl(.34,.26,.16,0,3.70,-4.72);B.add(new T.TorusGeometry(.33,.035,8,32),0,3.78,-4.72,HP);
 for(const[z,r,m]of[[-2.3,.36,B],[-.1,.33,G]]){m.cyl(r,r+.06,.42,0,3.20,z);m.add(new T.SphereGeometry(r,28,12,0,6.3,0,HP),0,3.41,z)}
 B.cyl(.05,.05,.34,.12,3.32,1.4);B.cyl(.09,.05,.12,.12,3.52,1.4);B.cyl(.045,.045,.3,-.12,3.30,1.4);
 /* 前照灯 */
 K.cyl(.27,.23,.34,0,3.36,-5.32,undefined,HP);B.add(new T.TorusGeometry(.265,.03,8,32),0,3.36,-5.50);K.box(.3,.16,.3,0,3.10,-5.28);
 mesh(new T.CircleGeometry(.235,32).rotateY(Math.PI),M.lamp,g,false).position.set(0,3.36,-5.495);
 /* 火室・運転室 */
 G.box(1.95,1.05,1.3,0,2.02,3.1);G.cyl(.975,.975,1.3,0,2.40,3.1,undefined,HP,0,0,40);
 for(const x of[-1.38,1.38]){G.box(.06,1.05,2.2,x,2.05,4.85);G.box(.06,1.0,.35,x,3.05,3.93);G.box(.06,1.0,.55,x,3.05,5.67);G.box(.06,.16,2.2,x,3.6,4.85);B.box(.075,.035,2.2,x,2.6,4.85);B.box(.075,.035,2.2,x,1.62,4.85)}
 G.box(2.8,1.1,.06,0,2.05,3.78);G.box(.42,1.05,.06,-1.18,3.1,3.78);G.box(.42,1.05,.06,1.18,3.1,3.78);G.box(2.8,.2,.06,0,3.6,3.78);
 for(let i=0;i<12;i++){const a=(i+.5)/12*.98-.49;K.box(.262,.05,2.8,Math.sin(a)*3.05,1.03+Math.cos(a)*3.05,4.95,undefined,0,0,-a)}K.box(2.76,.28,.05,0,3.78,3.80);K.box(2.8,.08,2.4,0,1.48,4.95);
 mesh(new T.BoxGeometry(1.0,.75,.05),M.fire,g,false).position.set(0,2.05,3.85);
 /* 歩み板・台枠・配管 */
 for(const x of[-1,1]){K.box(.52,.05,6.6,x*1.14,1.72,-.55);B.box(.03,.09,6.6,x*1.405,1.71,-.55);K.box(.52,.05,1.35,x*1.14,1.46,-4.4,undefined,.42);S.cyl(.022,.022,6.3,x*.96,2.72,-1.0,undefined,HP,0,0,8);S.cyl(.045,.045,5.2,x*.90,1.98,-1.1,undefined,HP,0,0,10);K.box(.09,.42,9.8,x*.42,1.05,-.4);
  K.cyl(.33,.33,1.15,x*1.17,.98,-4.02,undefined,HP);B.cyl(.34,.34,.05,x*1.17,.98,-4.62,undefined,HP);B.cyl(.34,.34,.05,x*1.17,.98,-3.42,undefined,HP);K.box(.42,.42,1.05,x*1.08,1.42,-4.02);S.cyl(.03,.03,.9,x*1.17,.98,-3.0,undefined,HP,0,0,10);S.box(.05,.05,1.5,x*1.17,1.14,-2.75);
  K.cyl(.27,.27,1.7,x*1.12,1.40,1.35,undefined,HP);R.cyl(.19,.19,.1,x*.86,1.08,-6.14,undefined,HP);S.cyl(.22,.22,.05,x*.86,1.08,-6.21,undefined,HP)}
 for(let i=0;i<9;i++)S.cyl(.02,.02,.16,(i%2?1:-1)*.9,2.72,-3.8+i*.7,undefined,0,0,HP,6);
 R.box(2.7,.40,.12,0,1.08,-6.05);K.box(2.4,.08,1.0,0,1.26,-5.6);for(let i=-5;i<=5;i++)K.box(.05,.62,.05,i*.2,.55,-6.2+Math.abs(i)*.05,undefined,-.35);K.box(2.3,.07,.07,0,.28,-6.30);K.box(.3,.26,.5,0,.95,-6.3);
 /* 番号板 */
 const plate=canvas(256,96,(c,w,h)=>{c.fillStyle='#5b0f12';c.fillRect(0,0,w,h);c.strokeStyle='#e8bd62';c.lineWidth=8;c.strokeRect(7,7,w-14,h-14);c.fillStyle='#f0cd7c';c.font='700 62px "DejaVu Serif",Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('T03',w/2,h/2+4)});
 const pm=std({map:plate,metalness:.4,roughness:.4,emissive:0xffffff,emissiveMap:plate,emissiveIntensity:.10});for(const[x,y,z,ry,w]of[[0,2.985,-5.60,Math.PI,.46],[1.416,2.12,4.85,HP,.8],[-1.416,2.12,4.85,-HP,.8]]){const p=mesh(new T.PlaneGeometry(w,w*.375),pm,g,false);p.position.set(x,y,z);p.rotation.y=ry}
 mesh(G.geo(),M.green,g);mesh(K.geo(),M.black,g);mesh(B.geo(),M.brass,g);mesh(S.geo(),M.steel,g);mesh(R.geo(),M.red,g);
 /* 車輪とロッド */
 const w=[],rods=[],add=(r,z)=>{for(const x of[-1,1]){const k=wheel(r,r>.7?15:9);k.position.set(x*.60,r,z);g.add(k);w.push([k,r,x])}};add(.43,-5.05);add(.43,-3.55);for(const z of[-2.05,-.2,1.65])add(.86,z);add(.52,3.75);
 for(const x of[-1,1]){const c=new Bag();c.box(.05,.13,3.9,0,0,0);for(const z of[-1.85,0,1.85])c.cyl(.12,.12,.12,0,0,z,undefined,0,0,HP,16);const q=mesh(c.geo(),M.steel,g),m=mesh(new Bag().box(.05,.12,2.55,0,0,0).geo(),M.steel,g),h=mesh(new Bag().box(.12,.26,.32,0,0,0).geo(),M.steel,g);rods.push({x,q,m,h})}
 g.userData={turn(d){for(const[k,r]of w)k.rotation.x=-d/r-(r>.7&&k.position.x>0?HP:0);for(const o of rods){const a=d/.86+(o.x>0?HP:0),y=.86+Math.cos(a)*.33,z=-Math.sin(a)*.33;o.q.position.set(o.x*.80,y,z-.2);const pz=z-.2,hz=pz-Math.sqrt(2.45*2.45-(y-.98)**2);o.h.position.set(o.x*1.08,.98,hz);o.m.position.set(o.x*.94,(y+.98)/2,(pz+hz)/2);o.m.rotation.x=Math.atan2(y-.98,-(pz-hz))+Math.PI}}};
 return g}
export function tender(){const g=new T.Group(),G=new Bag(),K=new Bag(),B=new Bag(),S=new Bag();G.box(2.75,1.5,6.2,0,2.05,0);K.box(2.8,.22,6.7,0,1.18,0);K.box(2.3,.1,3.6,0,2.78,-1.0);for(const x of[-1,1]){B.box(.03,.04,6.2,x*1.385,2.72,0);B.box(.03,.04,6.2,x*1.385,1.45,0);G.box(.06,.35,6.2,x*1.35,2.95,0)}G.box(2.7,.35,.06,0,2.95,3.07);
 for(let i=0;i<130;i++){const r=.10+rnd()*.14;K.add(new T.IcosahedronGeometry(r,0),(rnd()-.5)*2.2,2.82+rnd()*.28,-2.7+rnd()*3.6,rnd()*3,rnd()*3)}
 bogie(K,S,-2.0);bogie(K,S,2.0);mesh(G.geo(),M.green,g);mesh(K.geo(),M.black,g);mesh(B.geo(),M.brass,g);mesh(S.geo(),M.steel,g);return g}
function bogie(K,S,z){for(const x of[-1,1]){K.box(.12,.24,2.5,x*.86,.62,z);K.box(.16,.34,.5,x*.88,.50,z);for(const d of[-.95,.95]){K.cyl(.40,.40,.09,x*.56,.43,z+d,undefined,0,0,HP,28);S.add(new T.TorusGeometry(.41,.03,6,32),x*.60,.43,z+d,0,HP);K.box(.18,.24,.26,x*.86,.46,z+d)}}for(const d of[-.95,.95])S.cyl(.07,.07,1.1,0,.43,z+d,undefined,0,0,HP,10)}
/* ---------- 客車（窓は本当に開いた穴） ---------- */
export const CL=19.2,BAY=1.9,NB=9,FL=1.15;
const bays=[...Array(NB)].map((_,i)=>(i-(NB-1)/2)*BAY),WY0=2.02,WY1=3.0,WW=1.28,HW=1.40;
const lamps=[-7.6,-3.8,0,3.8,7.6].map(z=>V(0,3.36,z));
function bake(g,col,k=1){g=g.toNonIndexed();const p=g.attributes.position,n=g.attributes.normal,a=new Float32Array(p.count*3),u=new Float32Array(p.count*2),c=new T.Color(col),v=V(),m=V(),l=V();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);m.fromBufferAttribute(n,i);let e=.07;for(const L of lamps){l.subVectors(L,v);const d=l.length();e+=1.05*Math.max(0,(l.dot(m)/d+.22)/1.22)/(d*d+.55)}e*=k*(.75+.25*clamp((v.y-FL)/1.2,0,1));a[i*3]=c.r*e*1.08;a[i*3+1]=c.g*e*.95;a[i*3+2]=c.b*e*.80;const X=Math.abs(m.x)>.6,Y=Math.abs(m.y)>.6;u[i*2]=X||Y?v.z:v.x;u[i*2+1]=Y?v.x:v.y}
 g.setAttribute('color',new T.BufferAttribute(a,3));g.setAttribute('uv',new T.BufferAttribute(u,2));return g}
const grain=canvas(512,512,(c,w,h)=>{c.fillStyle='#e8e8e8';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){const y=rnd()*h;c.strokeStyle=`rgba(${rnd()<.6?'70,60,55':'255,255,255'},${rnd()*.16})`;c.lineWidth=.5+rnd()*2;c.beginPath();c.moveTo(0,y);for(let x=0;x<=w;x+=32)c.lineTo(x,y+Math.sin(x/w*6.283+i%5)*4);c.stroke()}for(let i=0;i<4;i++){c.fillStyle='rgba(20,14,10,.6)';c.fillRect(0,i*128,w,2)}});grain.wrapS=grain.wrapT=T.RepeatWrapping;
const cloth=canvas(256,256,(c,w,h)=>{c.fillStyle='#ddd';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){c.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},.07)`;c.fillRect(rnd()*w,rnd()*h,2,3)}for(let i=0;i<8;i++){c.fillStyle='rgba(0,0,0,.10)';c.fillRect(i*32,0,3,h)}});cloth.wrapS=cloth.wrapT=T.RepeatWrapping;
let SG=.3;const seg=(w,h,d)=>new T.BoxGeometry(w,h,d,...[w,h,d].map(x=>Math.max(1,Math.round(x/SG))));
let CG;function carGeo(){const O=new Bag(),K=new Bag(),S=new Bag(),W=new Bag(),C=new Bag(),L=new Bag(),GL=new Bag(),B=new Bag(),H=CL/2,navy=0x101d3d,cream=0xcdbb8c,roof=0x4a5058;
 const w=(g,x,y,z,col,rx=0,rz=0,k=1,b=W)=>{g.rotateZ(rz).rotateX(rx).translate(x,y,z);b.l.push(bake(g,col,k))};
 const wood=0xb98550,dark=0x7d5230,velvet=0x6f927c;
 for(const x of[-1,1]){O.box(.05,WY0-1.0,CL,x*HW,(WY0+1.0)/2,0,navy);O.box(.05,3.36-WY1,CL,x*HW,(WY1+3.36)/2,0,navy);O.box(.062,.17,CL,x*HW,WY0-.13,0,cream);B.box(.066,.022,CL,x*HW,WY0-.24,0);B.box(.066,.022,CL,x*HW,1.16,0);B.box(.066,.022,CL,x*HW,3.2,0);
  w(seg(.03,WY0-FL,CL-.1),x*(HW-.06),(WY0+FL)/2,0,wood);w(seg(.03,3.40-WY1,CL-.1),x*(HW-.06),(WY1+3.40)/2,0,wood);
  const ed=[-H,...bays.flatMap(z=>[z-WW/2,z+WW/2]),H];for(let i=0;i<ed.length;i+=2){const d=ed[i+1]-ed[i],z=(ed[i]+ed[i+1])/2;O.box(.05,WY1-WY0,d,x*HW,(WY0+WY1)/2,z,navy);w(seg(.03,WY1-WY0,d),x*(HW-.06),(WY0+WY1)/2,z,wood)}
  for(const z of bays){GL.box(.008,WY1-WY0,WW,x*(HW-.01),(WY0+WY1)/2,z);const xi=x*(HW-.085);w(seg(.17,.05,WW+.14),x*(HW-.075),WY0,z,dark);w(seg(.06,.05,WW+.1),xi,WY1,z,dark);w(seg(.06,WY1-WY0,.05),xi,(WY0+WY1)/2,z-WW/2,dark);w(seg(.06,WY1-WY0,.05),xi,(WY0+WY1)/2,z+WW/2,dark);w(seg(.03,.03,WW),x*(HW-.03),(WY0+WY1)/2+.12,z,dark);
   w(seg(.34,.035,.42),x*(HW-.25),WY0-.12,z,dark);
   for(const q of[-1,1]){const zz=z+q*(BAY/2-.24),X=x*.83;w(seg(1.0,.15,.46),X,FL+.40,zz,velvet,0,0,1.15,C);w(seg(1.0,.30,.40),X,FL+.17,zz,dark);w(seg(1.0,.80,.11),X,FL+.86,z+q*(BAY/2-.06),velvet,q*.07,0,1.15,C);w(seg(.05,1.20,.52),x*.315,FL+.62,z+q*(BAY/2-.22),dark);w(seg(1.02,.06,.13),X,FL+1.27,z+q*(BAY/2-.03),dark)}}
  /* 網棚 */{const t=(r,X,y)=>{const g=new T.CylinderGeometry(r,r,CL-1,6,30).rotateX(HP);w(g,X,y,0,0xb98a3c)};t(.014,x*.92,3.13);for(let i=0;i<6;i++)t(.006,x*(.97+i*.06),3.12)}}
 w(seg(2.7,.05,CL-.1),0,FL,0,0x6b4a30);
 for(let i=0;i<10;i++){const a=-1.15+i*.23,a2=a+.23,A=[Math.sin(a)*1.36,3.36+(Math.cos(a)-Math.cos(1.15))*.40],Q=[Math.sin(a2)*1.36,3.36+(Math.cos(a2)-Math.cos(1.15))*.40],dx=Q[0]-A[0],dy=Q[1]-A[1];w(seg(Math.hypot(dx,dy)+.01,.02,CL-.1),(A[0]+Q[0])/2,(A[1]+Q[1])/2,0,0xe6d6b4,0,Math.atan2(dy,dx),1.7);O.box(Math.hypot(dx,dy)*1.08+.01,.04,CL+.2,(A[0]+Q[0])/2*1.06,(A[1]+Q[1])/2+.09,0,roof,0,0,Math.atan2(dy,dx))}
 O.box(.9,.18,CL-2,0,3.80,0,roof);
 for(const q of[-1,1]){O.box(1.0,2.4,.06,-.92,2.2,q*H,navy);O.box(1.0,2.4,.06,.92,2.2,q*H,navy);O.box(.9,.6,.06,0,3.3,q*H,navy);w(seg(1.0,2.3,.03),-.88,2.3,q*(H-.06),wood);w(seg(1.0,2.3,.03),.88,2.3,q*(H-.06),wood);w(seg(.8,1.9,.04),0,2.1,q*(H-.04),dark);w(seg(.9,.5,.03),0,3.25,q*(H-.06),wood);w(seg(1.9,.30,.03),0,3.46,q*(H-.055),wood);K.box(.95,2.1,.5,0,2.2,q*(H+.26));O.box(.06,2.0,.62,-1.41,2.2,q*(H-.5),0x1a2c58);O.box(.06,2.0,.62,1.41,2.2,q*(H-.5),0x1a2c58)}
 K.box(2.7,.18,CL,0,1.02,0);K.box(1.5,.5,3.2,0,.70,-.8);K.box(1.2,.45,1.6,0,.70,2.6);for(const x of[-1,1])K.box(.06,.05,11,x*1.1,.62,0,undefined);bogie(K,S,-6.8);bogie(K,S,6.8);
 for(const l of lamps){L.add(new T.SphereGeometry(.11,16,10),0,3.40,l.z);B.cyl(.14,.14,.03,0,3.52,l.z);B.cyl(.02,.02,.2,0,3.6,l.z)}
 return{O:O.geo(),K:K.geo(),S:S.geo(),W:mg(W),C:mg(C),L:L.geo(),GL:GL.geo(),B:B.geo()}}
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';const mg=b=>mergeGeometries(b.l);
export const inM=new T.MeshBasicMaterial({vertexColors:true,map:grain}),inC=new T.MeshBasicMaterial({vertexColors:true,map:cloth});
let CF;export function car(last,fine){if(!CG){SG=.95;CG=carGeo()}if(fine&&!CF){SG=.3;CF=carGeo()}const g=new T.Group();mesh(CG.O,M.body,g);mesh(CG.K,M.black,g);mesh(CG.S,M.steel,g);mesh(CG.B,M.brass,g);mesh((fine?CF:CG).W,inM,g,false);mesh((fine?CF:CG).C,inC,g,false);mesh(CG.L,M.globe,g,false);const gl=mesh(CG.GL,M.glass,g,false);gl.renderOrder=5;if(last)for(const x of[-1,1]){const t=mesh(new T.SphereGeometry(.09,12,8),M.tail,g,false);t.position.set(x*1.1,1.55,CL/2+.06)}return g}
/* 窓辺の切符 */
export function ticket(){const t=canvas(512,300,(c,w,h)=>{c.fillStyle='#e9dfc0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,150,120,.35)';c.lineWidth=2;for(let y=-20;y<h+20;y+=14){c.beginPath();for(let x=0;x<=w;x+=8)c.lineTo(x,y+Math.sin(x/18)*5);c.stroke()}c.fillStyle='#2a241c';c.textAlign='center';c.font='600 34px serif';c.fillText('星海鉄道　乗車券',w/2,56);c.font='700 56px serif';c.fillText('地球 ▶ 伝説の星',w/2,165);c.font='500 30px serif';c.fillText('途中下車前途有効',w/2,232);c.font='400 26px monospace';c.fillText('No. 0777',w/2,276)});
 const m=new T.Mesh(new T.PlaneGeometry(.15,.088),new T.MeshBasicMaterial({map:t,color:new T.Color(.42,.36,.27)}));m.rotation.set(-HP,0,-HP-.35);m.position.set(HW-.25,WY0-.098,0);return m}
export const SEAT={x:.70,y:FL+1.22,hw:HW};
