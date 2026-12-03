
(async function(){
let renderer;
try{
const T=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js');
const canvas=document.getElementById('arena');
renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.domElement.id='world3d';
Object.assign(renderer.domElement.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
document.body.insertBefore(renderer.domElement,canvas);
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.10;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=new T.Color('#c2e9f4');scene.fog=new T.Fog('#d6eff4',30,63);
const camera=new T.OrthographicCamera(-8,8,5,-5,.1,80);
camera.position.set(0,12.5,20);camera.lookAt(0,.25,0);
scene.add(new T.HemisphereLight('#fff8dc','#8ca8d2',1.55));
const sun=new T.DirectionalLight('#fff7e2',2.8);sun.position.set(-5,12,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:28});sun.shadow.normalBias=.025;scene.add(sun);
const fill=new T.DirectionalLight('#bdc9ff',.8);fill.position.set(7,4,-5);scene.add(fill);
const mat=(color,roughness=.63,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const M={pink:mat('#f37c9a'),cream:mat('#fff2c4'),teal:mat('#65cbd2'),navy:mat('#24435d'),white:mat('#fffaf1'),skin:mat('#ffd0a4'),hair:mat('#26394d'),red:mat('#df466a'),blue:mat('#5184e5'),purple:mat('#b775d9'),silver:mat('#d6e0e6',.4,.15),gold:mat('#ffc75a'),black:mat('#26303a'),brown:mat('#775039'),bag:mat('#c77a46')};
const sphere=new T.SphereGeometry(1,16,12),box=new T.BoxGeometry(1,1,1);
function mesh(parent,geo,material,x=0,y=0,z=0,sx=1,sy=1,sz=1,shadow=true){const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m}
function ball(g,m,x,y,z,sx,sy=sx,sz=sx){return mesh(g,sphere,m,x,y,z,sx,sy,sz)}
function cube(g,m,x,y,z,sx,sy,sz){return mesh(g,box,m,x,y,z,sx,sy,sz)}
function cyl(g,m,x,y,z,r,h,r2=r,n=40){return mesh(g,new T.CylinderGeometry(r2,r,h,n),m,x,y,z)}
function ring(g,m,x,y,z,r,t){const o=mesh(g,new T.TorusGeometry(r,t,8,64),m,x,y,z);o.rotation.x=-Math.PI/2;return o}
function limb(g,m,a,b,r){const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v);const o=mesh(g,new T.CapsuleGeometry(r,Math.max(.001,d.length()-2*r),4,10),m,...v.clone().add(w).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
const ground=mesh(scene,new T.PlaneGeometry(200,200),mat('#a2d9ed'),0,-1.45,0,1,1,1,false);ground.rotation.x=-Math.PI/2;
const pool=group(scene);const waveMat=mat('#d7f4f4'),poolMat=mat('#8acbdf');
for(let i=0;i<5;i++){const o=ring(pool,i%2?waveMat:poolMat,0,-1.41,0,6.1+i*1.65,.018);o.castShadow=false}
const scenery=group(scene);
const hills=[mat('#8bc9c9'),mat('#b0ded5'),mat('#d0e7e2')];
for(let i=0;i<9;i++){const x=(i-4)*5.0,z=-13-(i%3)*3;const o=ball(scenery,hills[i%3],x,-1.7,z,3.8,1.8+i%3*.65,2.4);o.castShadow=false}
const cloudMat=mat('#f9fffd');
for(let i=0;i<6;i++){const x=(i-2.5)*6.8,z=-18-(i%2)*4,y=5.1+(i%3)*.65;for(let j=0;j<3;j++){const o=ball(scenery,cloudMat,x+(j-1)*.92,y+Math.sin(j)*.25,z,1.35,.55+(j%2)*.22,.65);o.castShadow=false}}
for(let i=0;i<6;i++){const a=i*Math.PI/3+.26,x=Math.cos(a)*7.1,z=Math.sin(a)*7.1;const g=group(scenery,x,-1.41,z);const o=ring(g,i%2?M.pink:M.gold,0,.03,0,.47,.12);o.castShadow=false}
cyl(scene,M.navy,0,-.66,0,5.08,1.15,5.14);
cyl(scene,M.pink,0,-.20,0,5.17,.28);
cyl(scene,M.cream,0,-.035,0,5.1,.10);
ring(scene,M.navy,0,-.88,0,5.07,.08);
ring(scene,M.cream,0,-.33,0,5.13,.036);
for(let i=0;i<32;i++){const a=i*Math.PI/16;const o=ball(scene,i%2?M.teal:M.gold,Math.cos(a)*5.12,-.56,Math.sin(a)*5.12,.15,.13,.15);o.castShadow=false}
const floorMats=[mat('#80d8d6'),mat('#54bccb')];
for(let i=0;i<12;i++){
const part=mesh(scene,new T.CircleGeometry(4.79,12,i*Math.PI/6,Math.PI/6),floorMats[i%2],0,.027,0,1,1,1,false);part.rotation.x=-Math.PI/2;
const a=(i+.5)*Math.PI/6;const o=cube(scene,M.cream,Math.cos(a)*4.42,.045,Math.sin(a)*4.42,.27,.025,.085);o.rotation.y=-a;
}
ring(scene,M.cream,0,.045,0,4.84,.045);
ring(scene,mat('#d2f4ef'),0,.035,0,3.55,.028);
ring(scene,mat('#d2f4ef'),0,.035,0,2.1,.028);
for(let i=0;i<24;i++){let a=i*Math.PI/12;ball(scene,i%2?M.gold:M.white,Math.cos(a)*5.02,.04,Math.sin(a)*5.02,.065,.045,.065)}
const rotor=group(scene);
cyl(rotor,M.navy,0,.10,0,.67,.2);
cyl(rotor,mat('#35566e',.38),0,1.10,0,.49,1.96);
cyl(rotor,M.gold,0,.15,0,.58,.13);
ring(rotor,M.teal,0,.44,0,.49,.046);
ring(rotor,M.pink,0,1.59,0,.49,.046);
ball(rotor,M.navy,0,2.08,0,.49,.15,.49);cyl(rotor,M.gold,0,2.12,0,.29,.12);ball(rotor,M.pink,0,2.23,0,.17,.12,.17);
function textMap(word){const c=document.createElement('canvas');c.width=128;c.height=512;const g=c.getContext('2d');g.fillStyle='#35566e';g.fillRect(0,0,128,512);g.fillStyle='#fff9ed';g.font='900 57px system-ui';g.textAlign='center';g.textBaseline='middle';[...word].forEach((ch,i)=>g.fillText(ch,64,43+i*61));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t})}
for(const [a,word] of [[0,'ZAMURAI'],[Math.PI,'WIPEOUT']]){const g=group(rotor);g.rotation.y=a;const o=mesh(g,new T.CylinderGeometry(.502,.502,1.50,12,1,true,-.55,1.1),textMap(word),0,1.07,0);o.castShadow=false}
function arm(direction,y,base,band){const g=group(rotor,0,y,0);g.rotation.y=direction;const o=cyl(g,base,2.57,0,0,.18,4.38,.18,18);o.rotation.z=Math.PI/2;ball(g,base,4.76,0,0,.19);ball(g,band,.52,0,0,.23);for(let i=0;i<5;i++){const o=cyl(g,band,.9+i*.83,0,0,.184,.042,.184,18);o.rotation.z=Math.PI/2}ball(g,band,4.77,0,0,.12,.17,.17)}
arm(0,.25,mat('#18ada6',.42),mat('#8cf5df'));arm(Math.PI,1.42,mat('#e94f79',.42),mat('#ffb6c8'));
const chars=[];
function makeCharacter(type){
 const root=group(scene),body=group(root),head=group(body,0,.85,0);
 const color=[M.red,M.blue,M.purple][type];
 const feet=[],arms=[];
 const face=ball(head,M.skin,0,0,0,.30,.30,.285);
 ball(head,type===0?M.hair:type===1?M.brown:M.silver,0,.125,-.055,.305,.22,.28);
 for(let d of [-1,1]){
  ball(head,M.skin,d*.30,-.015,0,.07,.095,.075);
  ball(head,M.white,d*.105,.015,.25,.067,.081,.038);
  ball(head,M.black,d*.105,.012,.279,.032,.048,.021);
  ball(head,M.white,d*.105-.012,.032,.293,.012);
  ball(head,M.pink,d*.18,-.075,.23,.053,.025,.016);
 }
 ball(head,M.skin,0,-.052,.286,.048,.05,.04);
 ball(head,M.brown,0,-.13,.263,.073,.025,.012);
 if(type===0){
  const b=mesh(head,new T.CylinderGeometry(.31,.31,.095,24,1,true),M.red,0,.105,0);b.rotation.x=.06;
  ball(head,M.hair,0,.32,-.05,.11,.14,.12);
  for(let d of [-1,1])limb(head,M.red,[0,.10,-.27],[d*.20,.04,-.45],.04);
 }else if(type===1){ball(head,M.brown,-.23,.16,-.18,.13,.18,.13);ring(head,M.gold,0,.12,0,.303,.025)}
 else{
  ball(head,M.silver,0,.245,-.12,.15);
  for(let d of [-1,1]){const r=mesh(head,new T.TorusGeometry(.09,.021,8,20),M.navy,d*.105,.015,.286);r.scale.y=1.1}
  limb(head,M.navy,[-.025,.015,.295],[.025,.015,.295],.018)
 }
 if(type===2){
  const chair=group(body);
  cube(chair,M.navy,0,.26,-.04,.60,.13,.57);
  cube(chair,M.teal,0,.55,-.25,.60,.48,.12);
  for(const d of [-1,1]){
   const w=group(chair,d*.36,.29,-.06);w.rotation.y=Math.PI/2;
   mesh(w,new T.TorusGeometry(.27,.045,8,24),M.black);
   mesh(w,new T.CircleGeometry(.23,24),M.silver,0,0,0);
   for(let i=0;i<6;i++)limb(w,M.navy,[0,0,.015],[Math.cos(i*Math.PI/3)*.22,Math.sin(i*Math.PI/3)*.22,.015],.012);
   feet.push(w);ball(chair,M.black,d*.23,.11,.34,.11,.11,.09);
   limb(chair,M.navy,[d*.3,.48,-.22],[d*.3,.48,.22],.04)
  }
  ball(body,color,0,.52,0,.24,.23,.23);
  limb(body,M.purple,[-.12,.35,.03],[-.12,.23,.30],.09);
  limb(body,M.purple,[.12,.35,.03],[.12,.23,.30],.09);
  for(const d of [-1,1])ball(body,M.black,d*.12,.21,.34,.095,.07,.14);
 }else{
  ball(body,color,0,.47,0,.26,.27,.21);
  if(type===0){limb(body,M.white,[-.17,.63,.17],[.17,.36,.19],.026);ball(body,M.navy,0,.34,0,.255,.057,.21)}
  else{limb(body,M.white,[-.15,.62,.18],[.15,.36,.18],.035);limb(body,M.gold,[.15,.62,.18],[-.15,.36,.18],.023)}
  for(const d of [-1,1]){const l=group(body,d*.125,.33,0);limb(l,type===0?M.navy:color,[0,0,0],[0,-.23,0],.086);ball(l,type===0?M.navy:M.white,0,-.245,.055,.11,.07,.15);feet.push(l)}
 }
 for(const d of [-1,1]){const a=group(body,d*.245,.58,0);limb(a,color,[0,0,0],[d*.08,-.18,.035],.074);ball(a,M.skin,d*.08,-.21,.04,.078);arms.push(a)}
 const weapon=group(arms[1],.08,-.20,.04);
 if(type===0){limb(weapon,M.brown,[0,-.08,0],[0,.13,0],.05);ball(weapon,M.gold,0,.10,0,.13,.035,.075);limb(weapon,M.gold,[0,.14,0],[0,.58,0],.077);limb(weapon,M.white,[-.02,.19,.05],[-.02,.52,.05],.019)}
 if(type===2){ball(weapon,M.bag,0,-.20,.04,.17,.17,.10);const h=mesh(weapon,new T.TorusGeometry(.10,.024,8,18),M.brown,0,-.045,.04);cube(weapon,M.gold,0,-.17,.13,.065,.045,.022)}
 const marker=ring(root,mat('#fff7bd'),0,.045,0,.48,.045);marker.visible=false;
 const effect=group(root,0,.85,0);for(let i=0;i<8;i++){const a=i*Math.PI/4;const q=ball(effect,M.gold,Math.cos(a)*.5,Math.sin(a)*.5,0,.055,.10,.045);q.rotation.z=a}
 return {root,body,head,feet,arms,weapon,marker,effect,type,lastX:0,lastZ:0}
}
for(let i=0;i<3;i++){chars.push([makeCharacter(0),makeCharacter(1),makeCharacter(2)]);}
let width=0,height=0,dead=false;
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;renderer.domElement.style.display='none'});
function labels(ctx,roster,W,H,localId){
 ctx.font='800 12px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 const placed=[];
 for(const p of roster.filter(p=>p.hp&&p.name).sort((a,b)=>a.z-b.z)){
  const v=new T.Vector3(p.x,(p.y||0)+(p.duck?.87:1.77),p.z).project(camera);
  const ax=(v.x+1)*W/2,ay=(1-v.y)*H/2;
  const name=p.name.length>20?p.name.slice(0,19)+'…':p.name;const w=ctx.measureText(name).width+14;
  let x=Math.max(w/2+3,Math.min(W-w/2-3,ax)),y=ay;
  for(let i=0;i<4;i++){if(!placed.some(q=>Math.abs(q.x-x)<(q.w+w)/2+4&&Math.abs(q.y-y)<21))break;y-=23}
  placed.push({x,y,w});
  if(y!==ay){ctx.beginPath();ctx.moveTo(x,y+9);ctx.lineTo(ax,ay+5);ctx.lineWidth=1;ctx.strokeStyle='#26425b99';ctx.stroke()}
  ctx.fillStyle=p.id===localId?'#fff5b9':'#ffffffe6';ctx.beginPath();ctx.roundRect(x-w/2,y-9,w,18,6);ctx.fill();ctx.fillStyle='#26425b';ctx.fillText(name,x,y);
  if(p.hit>0){ctx.save();ctx.font='1000 16px system-ui';ctx.lineWidth=3;ctx.strokeStyle='#69374d';ctx.fillStyle='#fff4a0';const t=p.edge>0?'OUT! -1':'HIT!';ctx.strokeText(t,x,y-21);ctx.fillText(t,x,y-21);ctx.restore()}
 }
}
window.ZW3D={draw(s,now,W,H,localId,mode,ctx,DPR){
 if(dead||W<2||H<2)return false;
 if(W!==width||H!==height){width=W;height=H;renderer.setSize(W,H,false);const wide=W>H;const reserve=wide?2*Math.max(78,W*.12):0;const units=Math.max(10.85*W/Math.max(1,W-reserve), (wide?6.65:7.0)*W/H);const vertical=units*H/W;Object.assign(camera,{left:-units/2,right:units/2,top:vertical/2,bottom:-vertical/2});camera.updateProjectionMatrix()}
 rotor.rotation.y=-(s?.angle??now*.26);
 const roster=s?.players||[{id:'d0',name:'',type:0,x:-2.2,z:.7,y:0,face:0,hp:5},{id:'d1',name:'',type:1,x:2.6,z:-1.6,y:0,face:3,hp:5},{id:'d2',name:'',type:2,x:1.9,z:2.1,y:0,face:3,hp:5}];
 for(let i=0;i<3;i++){const p=roster[i];for(const m of chars[i])m.root.visible=false;if(!p)continue;const m=chars[i][p.type]||chars[i][0];m.root.visible=!!p.hp||mode!=='game';m.root.position.set(p.x,p.y||0,p.z);m.root.rotation.y=Math.PI/2-(p.face||0);m.body.scale.set(1.25,p.duck?.54:1.25,1.25);m.body.rotation.z=p.stun?Math.sin(now*25)*.37:0;m.marker.visible=p.id===localId&&p.hp>0;m.effect.visible=p.hit>0;m.effect.rotation.z=now*3;m.effect.scale.setScalar(1+Math.max(0,.6-(p.hit||0)));const walking=p.walk?Math.sin(p.walk):0;for(let j=0;j<m.feet.length;j++){if(p.type===2)m.feet[j].rotation.z=now*(p.walk?7:0);else m.feet[j].rotation.x=walking*.6*(j?1:-1)}
 m.arms[0].rotation.x=walking*.28;m.arms[1].rotation.x=p.attack>0?-1.5+Math.sin((p.attack/.42)*Math.PI)*2.8:walking*-.28;m.arms[1].rotation.z=p.attack>0?-Math.sin((p.attack/.42)*Math.PI)*1.25:0;if(p.type===1&&p.attack>0)m.feet[1].rotation.x=-1.5*Math.sin(p.attack/.42*Math.PI);if(p.inv>0&&Math.floor(now*13)%2===0)m.body.scale.y*=.94;
 }
 renderer.render(scene,camera);ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);if(mode==='game')labels(ctx,roster,W,H,localId);return true;
},dispose(){renderer.dispose();renderer.domElement.remove()}};
document.querySelector('.version').textContent='ZAMURAI · v0.7.0 · 3D';
}catch(e){console.warn('3D unavailable; using 2.5D',e);if(renderer){renderer.dispose();renderer.domElement.remove()}}
})();
