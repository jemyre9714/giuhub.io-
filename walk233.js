import {elevation,lens} from './surfaces233.js'
import * as T from './assets/field/three.js'
import {software} from './soft215.js'

// Half-extents, trim, floor and the three stations in dossier order.
const plans={
 22:[6,5,'#5e9598','#485162',[-4,-2.6],[1,-4],[3.9,.5]],
 23:[4,3.7,'#568080','#414755',[-2.6,-3.45],[.1,-1.4],[2.52,.35]],
 24:[6,6,'#b07b45','#744539',[-4,-2],[0,-.5],[4,-3.5]],
 25:[4.8,6,'#497389','#384855',[2.75,1.7],[-2.42,-1.1],[1.25,-4.6]],
 26:[6,4,'#63998b','#947054',[-3.8,-.3],[.1,-2.4],[4,-3.7]],
 27:[6.5,5,'#af5931','#544843',[-4,-3],[0,.8],[4,-1.65]],
 28:[5.6,6,'#b48555','#624137',[.2,-5.64],[-3.8,1.4],[3.25,-2.5]],
 29:[6,4.8,'#368488','#455a62',[3.77,-3.62],[-.5,-2.2],[-4,.65]],
 1:[5,6,'#bb5737','#48414a',[-2,-4.2],[2.8,-.65],[-3,1.5]],
 3:[6,4,'#429d9a','#384959',[-3.7,.3],[0,-2.51],[4,-1.3]],
 4:[7,4,'#446494','#252a41',[-4,-2.7],[3.5,1],[1,-3]],
 6:[6,5,'#528679','#79695f',[3,-2],[-4,-4.7],[-2,1]],
 11:[5,5,'#986852','#674633',[-3,.7],[2,-3],[3,.8]],
 12:[6,5,'#7b7099','#534964',[-4,-2.4],[3.75,-1.7],[-.5,.34]]
}
const ink='#161d2b',gold='#f5bc62',ivory='#fff4cc',wine='#ab2941',metal='#7f8b99',wood='#663b29'
function furnish(scene,idx,img,person){
 const [W,D,trim,floor,...pts]=plans[idx],walls=[],mats=new Map()
 const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,24)
 function box(x,y,z,w,h,d,c,geo=cube){
  if(!mats.has(c))mats.set(c,typeof c==='string'?new T.MeshStandardMaterial({color:c}):new T.MeshBasicMaterial({map:c,alphaTest:.44}))
  const obj=new T.Mesh(geo,mats.get(c));obj.position.set(x,y,z);obj.scale.set(w,h,d);scene.add(obj);return obj
 }
 function texture(w,h,draw){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;draw(canvas.getContext('2d'))
  const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t
 }
 function solid(x,z,w,d,h,c){walls.push({x,z,w,d});box(x,h/2,z,w,h,d,c)}
 function desk(x,z,w=1.9,h=.94){
  solid(x,z,w-.12,.88,h,wood);box(x,h,z,w,.09,1.02,ink);box(x,h-.06,z+.46,w-.1,.04,.04,gold)
  box(x,h*.49,z+.449,w-.29,h*.74,.021,ink)
  box(x,h*.49,z+.465,w-.38,h*.65,.021,wood)
  for(let f of [-1,1])box(x+f*(w*.5-.11),h/2,z+.45,.044,h,.043,trim)
 }
 function dial(x,y,z,r,c){box(x,y,z,r,.08,r,c,round).rotation.x=Math.PI/2}
 function documentAt(x,z,c,h=1){
  box(x,h,z,.82,.05,.6,c);box(x,h+.034,z,.66,.025,.55,ivory)
  for(let i=0;i<5;i++)box(x,h+.051,z-.19+i*.078,i===4?.22:.5,.01,.017,i?metal:wine)
 }
 function screen(x,z){
  desk(x,z);box(x,1.35,z,.1,.74,.12,metal);box(x,1.65,z,1.52,.94,.12,ink)
  box(x,1.65,z+.073,1.37,.78,.03,trim);box(x,1.03,z+.27,.88,.056,.31,metal)
  for(let j=-2;j<=2;j++)box(x-.1,1.65+j*.1,z+.1,.6+.14*Math.cos(j),.027,.02,ivory)
 }
 const kind=({22:'night',23:'office',24:'wood',25:'file',26:'office',27:'mill',28:'wood',29:'office',1:'mill',3:'mill',4:'night',6:'office',11:'wood',12:'file'})[idx]
 const wall=(w,h,side)=>{const t=new T.CanvasTexture(elevation(w,h,side&&idx===26?'file':kind,trim,idx*3+side));t.colorSpace=T.SRGBColorSpace;return t}
 const ground=texture(768,768,c=>{
  c.fillStyle=floor;c.fillRect(0,0,768,768)
  const shine=c.createLinearGradient(0,0,768,0)
  for(const [offset,color] of [[0,'#100b2088'],[.24,'#100b2022'],[.46,'#fff2c41e'],[.8,'#100b2022'],[1,'#100b2088']])shine.addColorStop(offset,color)
  c.fillStyle=shine;c.fillRect(0,0,768,768)
  for(const [x,z] of pts){
   c.save();c.translate((x/W+1)*384,(z/D+1)*384);c.scale(1,.53)
   const shade=c.createRadialGradient(0,0,30,0,0,125)
   shade.addColorStop(0,'#0d071fc4');shade.addColorStop(1,'#0d071f00')
   c.fillStyle=shade;c.fillRect(-126,-126,252,252);c.restore()
  }
  c.fillStyle='#13152155'
  for(let i=0;i<768;i+=96){c.fillRect(i,0,2,768);c.fillRect(0,i,768,2)}
  if([22,27,1,3,4].includes(idx)){
   c.fillStyle='#fbc065';for(let x of [263,501])c.fillRect(x,0,5,768)
   if(idx===22)for(let i=0;i<768;i+=17)c.fillRect(483,i,14,6)
  }
 })
 const H=Math.min(7,1.22*W)
 box(0,-.07,0,W*2,.14,D*2,ground)
 box(0,H/2,-D-.05,W*2,H,.1,wall(2*W,H,0))
 box(0,H/2,D+.06,2*W,H,.1,wall(2*W,H,3))
 box(0,H+.09,0,W*2,.16,D*2,ink)
 for(const side of [-1,1]){
  box(side*W,H/2,0,.12,H,D*2,ink)
  const mural=wall(D*1.26,H*.97,side===1?1:2)
  box(side*(W-.09),H*.49,-D*.33,D*1.26,H*.97,.04,mural).rotation.y=-side*Math.PI/2
  for(let j=0;j<6;j++)box(side*(W-.14),H/2,D*(.35+j*.116),.19,H,D*.098,j%2?floor:trim)
  for(let j=-2;j<=2;j++)box(side*(W-.18),H/2,D*j*.46,.25,H,.14,trim)
  box(side*(W-.16),.38,0,.26,.76,D*2,trim)
  box(side*(W-.17),.79,0,.29,.024,D*2,gold)
 }
 for(let j=-1;j<=1;j++){
  box(0,H-.3,j*D*.67,2*W,.22,.23,trim)
  box(0,H-.45,j*D*.67,W,.07,.13,ivory)
 }
 // Architecture specific to each location.
 if(idx===22){
  for(let z of [1.3,2.9]){
   solid(-3.45,z,3.1,.6,.49,wood);box(-3.45,.84,z-.28,3.1,.69,.09,trim)
   for(let i=-1;i<=1;i++)box(-3.45+i,.52,z,.94,.06,.62,metal)
  }
  for(let x of [2.6,4.55])box(x,.48,-3.43,.09,.96,.09,metal)
  box(3.58,.97,-3.43,2,.08,.08,gold)
 }else if(idx===23){
  for(let z of [-2.44,.05]){solid(.1,z,.59,.49,.48,ink);box(.1,.79,z+.21,.58,.64,.08,metal)}
  box(0,3.34,-1.4,1.5,.14,.63,ivory)
 }else if(idx===24||idx===28){
  for(let sign of [-1,1])for(let j=0;j<2;j++){
   if(idx===28&&sign<0)continue
   const x=sign*3,z=2.22+j*1.64
   solid(x,z,3.18,.57,.48,wood);box(x,.81,z+.24,3.18,.75,.16,idx===28?'#23547c':wine)
  }
  if(idx===24){solid(0,-4.91,5,1.03,1.32,wood);box(0,1.36,-4.91,5.12,.1,1.12,gold);box(0,.01,2.25,2,.017,7,wine)}
 }else if(idx===25){
  for(let s of [-1,1])for(let j=-2;j<=2;j++){
   const x=s*4.1,z=j*2.13
   solid(x,z,.85,2,3.6,ink)
   for(let k=0;k<5;k++){box(x-s*.45,.42+k*.64,z,.08,.57,1.86,k%2?trim:metal);box(x-s*.52,.42+k*.64,z,.06,.19,.58,ivory)}
  }
 }else if([26,29,12].includes(idx)){
  // Cabinet doors and counter rails, all supported by the back wall.
  for(let x of [-W+.97,W-.97]){
   if(pts.some(([u,v])=>Math.abs(x-u)<2&&v< -D+1.7))continue
   solid(x,-D+.48,1.34,.85,2.28,trim)
   for(let j=0;j<5;j++){box(x,.26+j*.44,-D+.92,1.22,.394,.044,metal);box(x,.31+j*.44,-D+.96,.43,.067,.04,ivory)}
  }
  for(let x of [-2.2,2.2]){solid(x,1.9,.32,.32,1,metal);box(x,.98,1.9,.44,.08,.44,gold)}
 }else if([27,1,3].includes(idx)){
  for(let i=0;i<3;i++)box(0,3.39+i*.24,-D+.18,2*W,.16,.16,i===1?wine:metal)
  for(let j=0;j<3;j++){
   const x=W-.92,z=1.8+j*.86,h=1+j*.34
   solid(x,z,1,.83,h,wood)
   for(let f of [-1,1])box(x,h*.5,z+f*.29,1.04,h+.02,.049,ink)
   box(x-.51,h*.63,z,.03,.22,.29,ivory)
   box(x-.53,h*.64,z,.02,.045,.24,wine)
   box(x,h+.04,z,1.07,.075,.85,metal)
  }
 }else if(idx===6||idx===11){
  for(let i=0;i<5;i++){box(-3,2.94,2+i*.42,3,.18,.41,i%2?ivory:wine)}
 }
 const heights=[]
 pts.forEach(([x,z],i)=>{
  const type=({
   22:['locker','clock','case'],23:['window','recorder','paper'],24:['stand','mic','file'],
   25:['paper','file','screen'],26:['stamp','paper','map'],27:['press','rolls','blade'],
   28:['map','ballot','stand'],29:['vault','paper','ledger'],
   1:['blade','screen','wrench'],3:['valve','paper','file'],4:['screen','bag','recorder'],
   6:['paper','map','mic'],11:['phone','plate','crate'],12:['stand','screen','file']
  })[idx][i]
  let h=1.16
  switch(type){
   case 'locker':
    solid(x,z,2.75,.8,2.43,ink)
    for(let a=-1;a<=1;a++)for(let b=0;b<3;b++){
     box(x+a*.89,.43+b*.79,z+.41,.84,.75,.065,a===0&&b===1?gold:trim)
     box(x+a*.89+.26,.39+b*.79,z+.47,.068,.2,.05,ink)
     for(let j=0;j<2;j++)box(x+a*.89,.66+b*.79-j*.055,z+.46,.42,.018,.04,ink)
    }h=1.4;break
   case 'clock':
    solid(x,z,.19,.2,3.35,ink);dial(x,2.56,z+.15,1.65,ink);dial(x,2.56,z+.21,1.49,ivory)
    for(let j=0;j<12;j++){const a=j*Math.PI/6;box(x+.62*Math.sin(a),2.56+.62*Math.cos(a),z+.27,.04,.12,.02,ink).rotation.z=-a}
    box(x,2.83,z+.3,.045,.59,.02,ink);box(x+.12,2.76,z+.31,.06,.45,.02,wine).rotation.z=-.52;h=2.52;break
   case 'case':case 'bag':
    solid(x,z,1.23,.51,.86,type==='case'?wine:trim)
    for(let f of [-1,1]){box(x+f*.39,.43,z+.01,.09,.88,.53,wood);box(x+f*.39,.59,z+.29,.13,.13,.04,gold);box(x+f*.19,.96,z,.05,.21,.06,metal)}
    box(x,1.07,z,.44,.05,.06,metal);h=.75;break
   case 'window':case 'map':
    solid(x,z,2.47,.17,2.65,wood);box(x,1.6,z+.1,2.26,1.64,.08,type==='map'?ivory:ink)
    for(let j=0;j<6;j++)if(type==='window')box(x,1.14+j*.2,z+.15,2.2,.042,.04,metal)
    else box(x-.76+j*.29,1.61,z+.16,.21,.41+j*.12,.03,j===2?wine:trim).rotation.z=.29
    h=1.71;break
   case 'screen':screen(x,z);h=1.55;break
   case 'stand':
    desk(x,z,2.14,1.25);box(x,1.53,z-.4,2.17,.52,.14,wood);box(x,1.81,z-.4,2.23,.06,.18,gold)
    documentAt(x,z,ink,1.33);h=1.49;break
   case 'vault':
    solid(x,z,2.84,1.42,3,metal);dial(x,1.51,z+.75,2.48,ink);dial(x,1.51,z+.83,2.26,trim)
    for(let j=0;j<4;j++)box(x,1.51,z+.91,1.7,.08,.05,metal).rotation.z=j*Math.PI/4
    dial(x,1.51,z+.98,.45,gold);h=1.58;break
   case 'rolls':
    walls.push({x,z,w:2.45,d:1})
    for(let j=-1;j<=1;j++){const k=1.73+j*.37;box(x+j*.82,k/2,z,.79,k,.79,ivory,round);box(x+j*.82,k+.01,z,.22,.04,.22,wood,round);box(x+j*.82,.63,z,.8,.2,.8,trim,round)}
    h=1.42;break
   case 'blade':case 'press':
    solid(x,z,2.73,1.64,1,trim);box(x,1.03,z,2.92,.13,1.76,metal)
    for(let f of [-1,1])box(x+f*1.2,1.71,z,.24,1.5,.66,ink)
    box(x,2.46,z,2.71,.26,.66,trim)
    if(type==='blade'){box(x,1.98,z,2.12,.45,.11,metal).rotation.z=.13;box(x,1.17,z+.49,2.64,.11,.12,gold)}
    else{for(let j=0;j<2;j++)box(x,1.41+j*.61,z,.62,2.28,.62,j?ink:wood,round).rotation.z=Math.PI/2;dial(x+1.2,1.61,z+.43,.74,gold)}
    h=1.68;break
   case 'valve':
    solid(x,z,1,1,1.45,metal);dial(x,1.45,z+.55,1.5,wine);dial(x,1.45,z+.62,1.21,ink);for(let j=0;j<3;j++)box(x,1.45,z+.7,1.34,.11,.07,wine).rotation.z=j*Math.PI/3;h=1.5;break
   case 'crate':solid(x,z,1.49,1.33,1.35,wood);for(let f of [-1,1])box(x+f*.56,.69,z,.1,1.38,1.36,ink);h=1.38;break
   default:
    desk(x,z)
    if(type==='mic'){
     box(x,1.33,z,.07,.79,.07,metal);box(x,1.77,z,.22,.33,.22,ink,round);box(x,1.69,z,.23,.052,.23,wine,round);h=1.66
    }else if(type==='recorder'||type==='phone'){
     box(x,1.12,z,.85,.23,.51,ink);for(let f of [-1,1])dial(x+f*.2,1.14,z+.28,.24,metal)
     box(x,1.25,z,.69,.06,.19,type==='phone'?wine:trim)
    }else if(type==='ballot'){
     box(x,1.36,z,1.17,.74,.72,trim);box(x,1.75,z,1.25,.07,.81,wood);box(x,1.79,z,.64,.023,.1,ink);h=1.58
    }else if(type==='wrench'||type==='plate'){
     box(x,1.044,z,1.23,.089,type==='plate'?.69:.13,metal).rotation.y=.21
     dial(x+.49,1.13,z,.29,ink)
    }else{
     if(type==='ledger'||type==='file')for(let j=0;j<5;j++)box(x,1+j*.06,z,.97,.06,.68,j%2?ivory:wood)
     documentAt(x,z,wine,type==='ledger'||type==='file'?1.31:1.02)
     if(type==='stamp'){box(x+.54,1.09,z,.21,.19,.24,wine);box(x+.54,1.23,z,.09,.21,.09,ink)}
     if(type==='file')box(x,1.4,z,.93,.07,.72,wine)
    }
  }
  heights.push(h)
 })
 const cast=[]
 if(person!=null){
  const slot=[3,5,4,0,1,2][person]
  const x0=slot%3*512,y0=slot<3?0:512
  const tile=texture(400,510,c=>c.drawImage(img,x0+56,y0,400,510,0,0,400,510))
  const [x,z]=({27:[-1.97,1.3],22:[-.76,-.25],28:[-1.18,.6],24:[-1.29,1.17],29:[.96,-.37]})[idx]||[[.78,-.4],[-.85,-.85],[-1.42,-.68],[1.44,-1.1],[-.6,1.26],[1.4,1.15],[-1.4,1.2]].find(([x,z])=>
   !walls.some(b=>Math.abs(x-b.x)<b.w/2+.48&&Math.abs(z-b.z)<b.d/2+.5)&&
   !pts.some(([u,v])=>Math.hypot(u-x,v+2.14-z)<.83))||[-1.5,1.4]
  const h=[1.7,1.75,1.84,1.75,1.87,1.71][person]
  cast.push(box(x,h/2,z,h*400/510,h,.008,tile))
  box(x,.013,z,.62,.014,.34,'#29212b',round)
  walls.push({x,z,w:.42,d:.32})
  pts.push([x,z]);heights.push(h*.61)
 }
 scene.add(new T.HemisphereLight(0xfffaff,0xc0add3,1.95))
 const sun=new T.DirectionalLight(0xffecd6,1.98);sun.position.set(-4,7,5);scene.add(sun)
 return {W,D,walls,cast,targets:pts.map(([x,z],i)=>new T.Vector3(x,heights[i],z)),dispose(){
  cube.dispose();round.dispose();for(const m of mats.values()){m.map?.dispose();m.dispose()}
 }}
}

export function explorer(host){
 const canvas=host.querySelector('canvas'),pad=host.querySelector('.stick'),use=host.querySelector('.inspect'),guide=host.querySelector('.guide'),pins=[...host.querySelectorAll('.mark')]
 const camera=new T.PerspectiveCamera(65,1,.04,50),p=camera.position
 const gl=canvas.getContext('webgl2',{antialias:true})
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true}):software(canvas)
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.55))
 let yaw=0,pitch=-.1,scene,room,current=-1,raf,previous=0,drag,stick=[0,0],selected=-1,callback,labels,done,active=false,dirty=true,request=0
 const keys=new Set()
 function resize(){
  camera.aspect=innerWidth/innerHeight
  camera.fov=lens(camera.aspect)
  camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);dirty=true
 }
 function clear(x,z){
  return Math.abs(x)<room.W-.42&&Math.abs(z)<room.D-.32&&!room.walls.some(b=>Math.abs(x-b.x)<b.w/2+.21&&Math.abs(z-b.z)<b.d/2+.21)
 }
 function face(i){
  const t=room.targets[i]
  yaw=Math.atan2(p.x-t.x,p.z-t.z)
  pitch=Math.atan2(t.y-p.y,Math.hypot(p.x-t.x,p.z-t.z));dirty=true
 }
 function jump(i){
  if(!active)return
  const t=room.targets[i]
  for(let a of [0,.55,-.55,1,-1,1.57,-1.57,Math.PI]){
   const x=t.x+2.14*Math.sin(a),z=t.z+2.14*Math.cos(a)
   if(clear(x,z)){p.set(x,1.56,z);break}
  }
  face(i);draw()
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)canvas.animate([{opacity:.5},{opacity:1}],{duration:160})
 }
 function draw(){
  camera.rotation.set(pitch,yaw,0,'YXZ');camera.updateMatrixWorld()
  for(const o of room.cast)o.rotation.y=Math.atan2(p.x-o.position.x,p.z-o.position.z)
  renderer.render(scene,camera);dirty=false
  let score=Infinity;selected=-1
  room.targets.forEach((t,i)=>{
   const v=t.clone().project(camera),b=pins[i],dist=p.distanceTo(t)
   b.hidden=v.z>1||v.z<0||Math.abs(v.x)>.96||v.y>.91||v.y<-.95
   b.classList.toggle('near',dist<=2.95);b.classList.toggle('found',done[i])
   if(b.hidden)return
   b.style.left='clamp(var(--gap),'+(v.x+1)*50+'%,calc(100% - var(--gap)))'
   b.style.top='clamp(calc(var(--top) + 123px),'+(1-v.y)*50+'%,calc(100% - 36px))'
   if(i===3)b.style.top='clamp(calc(var(--top) + 125px),'+((1-v.y)*50+16)+'%,calc(100% - 34px))'
   const aim=Math.hypot(v.x*camera.aspect,v.y)
   if(dist<=2.95&&aim<score){score=aim;selected=i}
  })
  use.textContent=selected<0?'靠近調查':selected===3?'交談':'調查'
  use.disabled=selected<0
  guide.textContent=selected<0?'拖曳轉向 · 搖桿或 WASD 移動':(done[selected]?'再次查看':'調查')+'  ·  '+labels[selected]
 }
 function tick(t){
  if(!active)return
  const dt=Math.min(.065,(t-previous)/1000);previous=t
  const k=s=>Number(keys.has(s))
  const h=k('d')-k('a')+stick[0],f=k('w')-k('s')+k('arrowup')-k('arrowdown')-stick[1],turn=k('arrowleft')-k('arrowright')
  if(h||f||turn){
   yaw+=dt*turn*1.06
   const step=dt*2.12/Math.max(1,Math.hypot(h,f))
   const x=p.x+(h*Math.cos(yaw)-f*Math.sin(yaw))*step,z=p.z-(f*Math.cos(yaw)+h*Math.sin(yaw))*step
   if(clear(x,p.z))p.x=x
   if(clear(p.x,z))p.z=z
   dirty=true
  }
  if(dirty)draw()
  raf=requestAnimationFrame(tick)
 }
 const center=()=>{stick=[0,0];pad.firstChild.style.transform=''}
 const stop=()=>{drag=null;keys.clear();center()}
 function pause(){
  request++;active=false;cancelAnimationFrame(raf);stop();host.hidden=true
 }
 function inspect(i){
  if(!active||i<0)return
  if(p.distanceTo(room.targets[i])>2.95)return jump(i)
  callback(i)
 }
 pins.forEach((b,i)=>b.onclick=()=>inspect(i))
 use.onclick=()=>inspect(selected)
 host.querySelector('.next').onclick=()=>jump(Math.max(0,done.indexOf(false)))
 canvas.onpointerdown=e=>{if(!active||drag)return;canvas.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,e.clientY,yaw,pitch]}
 canvas.onpointermove=e=>{
  if(drag?.[0]!==e.pointerId)return
  yaw=drag[3]+(e.clientX-drag[1])*1.88/Math.max(innerWidth,520)
  pitch=Math.max(-.79,Math.min(.61,drag[4]+(e.clientY-drag[2])*.94/Math.max(innerHeight,460)));dirty=true
 }
 canvas.onpointerup=e=>{
  if(drag?.[0]!==e.pointerId)return
  const tap=Math.hypot(e.clientX-drag[1],e.clientY-drag[2])<9;drag=null
  if(tap){
   let hit=-1,d=Infinity
   pins.forEach((b,i)=>{if(!b.hidden){const r=b.getBoundingClientRect(),m=Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2);if(m<Math.min(105,innerHeight*.18)&&m<d){hit=i;d=m}}})
   inspect(hit)
  }
 }
 canvas.onlostpointercapture=e=>{if(drag?.[0]===e.pointerId)drag=null}
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
 pad.onpointermove=e=>{
  if(!pad.hasPointerCapture(e.pointerId))return
  const b=pad.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,l=Math.max(b.width*.32,Math.hypot(x,y))
  stick=[x/l,y/l];pad.firstChild.style.transform='translate('+stick.map(n=>n*78+'%').join(',')+')'
 }
 pad.onlostpointercapture=center
 window.addEventListener('blur',stop)
 window.addEventListener('resize',()=>{stop();if(active)resize()})
 window.addEventListener('keydown',e=>{
  if(!active||e.ctrlKey||e.metaKey||e.altKey)return
  const k=e.key.toLowerCase()
  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){keys.add(k);e.preventDefault()}
  if(!e.repeat&&k==='e')inspect(selected)
  if(!e.repeat&&k==='q')jump(Math.max(0,done.indexOf(false)))
 })
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 return {pause,jump,async open(id,names,seen,fn,person=null){
  pause();const token=request
  const key=id+":"+person
  pins.forEach(b=>b.hidden=true)
  if(current!==key){
   const img=new Image();img.src='people233.webp'
   if(person!=null)await img.decode()
   if(token!==request)return
   room?.dispose();current=-1;scene=new T.Scene()
   room=furnish(scene,id,img,person);p.set(0,1.56,room.D-.55);yaw=0;pitch=-.12;current=key
   if(room.cast.length){
    const t=room.targets[3]
    yaw=Math.atan2(-t.x,p.z-t.z)*.64
   }
  }
  labels=names;callback=fn;done=seen
  pins.forEach((b,i)=>{if(!labels[i])return;b.style.setProperty('--gap',(labels[i].length/2+2.1)+'em');b.textContent=(i===3?'':done[i]?'✓ ': '◇ ')+labels[i];b.setAttribute('aria-label',b.textContent)})
  host.hidden=false;active=true;resize();draw();previous=performance.now();raf=requestAnimationFrame(tick)
 }}
}
