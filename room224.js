import * as T from './assets/field/three.js'
const $=s=>document.querySelector(s)
export async function build(use,radio=false){
 const canvas=$('#world'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
 const r=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false}):(await import('./soft215.js')).software(canvas)
 const s=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.022,40),p=cam.position
 r.setPixelRatio(Math.min(devicePixelRatio,1.6))
 const resize=()=>{cam.aspect=innerWidth/Math.max(1,innerHeight);cam.fov=Math.max(60,Math.min(82,2*Math.atan(.62/Math.min(1,cam.aspect))*180/Math.PI));cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight,false)}
 resize()
 const load=async name=>{let img=new Image;img.src=name+'.webp';await img.decode();return img}
 const [art,cast,close,cen,panels]=await Promise.all([load('rooms214'),load('cast216'),load('close216'),load('cen220'),load('scenes222')])
 function crop(img,x,y,w,h,key=false){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const a=c.getContext('2d');a.drawImage(img,x,y,w,h,0,0,w,h)
  if(key){
   const data=a.getImageData(0,0,w,h),d=data.data
   // Discard the neutral matte and keep coat tails within their own sprite.
   for(let i=0;i<d.length;i+=4){
    const px=(i/4)%w+x,py=Math.floor(i/4/w)+y
    const delta=Math.max(Math.abs(d[i]-201),Math.abs(d[i+1]-201),Math.abs(d[i+2]-213))
    const cut=py<630?402:335
    if((key===1&&px>=cut)||(key===2&&px<cut))d[i+3]=0
    else if(delta<16)d[i+3]=Math.max(0,Math.min(255,(delta-5)*24))
   }
   a.putImageData(data,0,0)
  }
  return c
 }
 function tex(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 const standing=[crop(cast,17,44,389,1200,1),crop(cast,364,9,470,1237,2),crop(cen,45,0,492,1254)]
 const sheets=Array.from({length:6},(_,i)=>{
   const boundaries=[0,410,842,1254],j=i%3
   if(j===2)return crop(cen,i<3?596:625,i<3?0:617,600,i<3?607:619)
   return crop(close,boundaries[j],i<3?0:630,boundaries[j+1]-boundaries[j],i<3?621:616)
 })
 if(radio){
  const [art2,standingTang,tape,recoil]=await Promise.all([load('hosts221'),load('tang224-stand'),load('tang224-tape'),load('tang224-recoil')])
  standing[1]=crop(art2,75,0,241,623);standing[2]=crop(standingTang,0,0,368,1024)
  sheets[1]=crop(art2,330,0,489,620);sheets[4]=crop(art2,819,0,435,620)
  sheets[2]=crop(tape,0,0,592,1017);sheets[5]=crop(recoil,0,0,633,1016)
 }
 const [dusk,shelf,poster,wood]=[0,1,2,3].map(i=>tex(crop(art,i%2*art.width/2+4,Math.floor(i/2)*art.height/2+4,art.width/2-8,art.height/2-8)))
 const sky=radio?tex(crop(panels,2,514,764,508)):dusk
 const rack=tex(crop(panels,770,514,250,508)),meters=tex(crop(panels,771,515,761,163))
 const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,12),mats=new Map(),walls=[],zones=[],figures=[]
 function block(x,y,z,w,h,d,color,rot=0,geometry=cube){
  if(!mats.has(color))mats.set(color,typeof color==='string'?new T.MeshStandardMaterial({color,roughness:.88}):new T.MeshBasicMaterial({map:color,alphaTest:.4}))
  const obj=new T.Mesh(geometry,mats.get(color));obj.scale.set(w,h,d);obj.position.set(x,y,z);obj.rotation.y=rot;s.add(obj);return obj
 }
 const tube=(x,y,z,w,h,c)=>block(x,y,z,w,h,w,c,0,round)
 const solid=(x,z,w,d,id='')=>walls.push({x,z,w,d,id})
 const zone=(id,x,y,z,w,h,d)=>zones.push({id,x,y,z,w,h,d})
 const ink='#251d39',gold='#f9b964',red='#c53750',cream='#ffe0b3',dark='#45263f',sea='#23707e',oak='#965345'
 s.add(new T.HemisphereLight(0xfff6ff,0xb5a0ea,1.72))
 const sun=new T.DirectionalLight(0xffdfad,2.1);sun.position.set(-6,8,-4);s.add(sun)
 for(let i=0;i<2;i++){
  const z=i?-7:0,l=i?6:8
  for(let a of [-2,2])for(let b of [-1,1])block(a,-.06,z+b*l/4,4,.12,l/2,radio?(i?"#37475b":"#3d344a"):wood)
  block(0,3.46,z,8,.1,l,ink)
  for(let side of [-1,1]){
   block(side*4.06,1.7,z,.13,3.4,l,radio?'#212443':i?'#406079':'#b84853')
   block(side*3.97,.5,z,.09,1,l,dark);block(side*3.9,1,z,.13,.08,l,gold)
   for(let j=0;j<l;j++)block(side*3.91,.5,z-l/2+j,.08,1,.06,ink)
  }
  for(let j=-2;j<=2;j++)block(j*1.65,3.35,z,.11,.23,l,oak)
  for(let j of [-1,1])block(j*1.1,3.28,z,.11,.05,2.4,cream)
 }
 const wall=(x,z,w,c)=>{block(x,1.7,z,w,3.4,.15,c);block(x,.41,z,w+.01,.82,.19,dark);block(x,.83,z,w,.05,.22,gold);solid(x,z,w,.19)}
 wall(0,4,8,sea);wall(-1.6,-4,4.8,'#375269');wall(3.2,-4,1.6,'#375269');wall(0,-10,8,ink)
 block(1.6,3,-4,1.6,.8,.18,ink)
 for(let x of [.8,2.4])block(x,1.32,-4,.105,2.64,.25,oak)
 const door=new T.Group();door.position.set(2.39,0,-4);s.add(door)
 function panel(x,y,w,h,c,z=.0){let o=block(x,y,z,w,h,.07,c);door.add(o)}
 panel(-.8,1.3,1.57,2.6,oak);panel(-.8,1.31,1.38,2.4,ink,.025);panel(-.8,1.31,1.32,2.34,sea,.048)
 for(let j=0;j<5;j++)panel(-.8,1.7+j*.15,1.15,.07,gold,.065)
 panel(-1.27,1,.25,.07,gold,.14);solid(1.6,-4,1.6,.2,'door');zone('door',1.6,1.3,-4,1.55,2.6,.3)
 function windowAt(x,z,w,side=false){
  const pane=(dx,y,dz,a,b,c,col)=>side?block(x+dz,y,z+dx,c,b,a,col):block(x+dx,y,z+dz,a,b,c,col)
  pane(0,1.92,0,w+.22,2.54,.11,ink);pane(0,1.92,.07,w,2.3,.03,sky)
  for(let n=-1;n<=1;n++)pane(n*w/4,1.92,.12,.05,2.3,.06,ink)
  pane(0,2.65,.12,w,.06,.06,ink);pane(0,.72,.14,w+.24,.12,.34,oak)
 }
 const drawer=new T.Group();drawer.position.set(1.55,.78,-8.38);s.add(drawer)
 if(!radio){
 windowAt(-3.75,.25,3.75,true);windowAt(-1.65,-3.82,3.65);windowAt(1.55,-9.78,4)
 function bookcase(x,z,w){
  block(x,1.45,z,w,2.9,.54,ink);block(x,1.48,z+.285,w-.18,2.66,.035,shelf)
  block(x,2.92,z,w+.12,.1,.65,oak);solid(x,z,w,.65)
 }
 bookcase(3.22,-3.52,1.32);bookcase(-2.35,-9.52,2.76)
 zone('shelf',-2.35,1.48,-9.21,2.8,2.8,.1)
 function print(x,y,z,w,side=false){
  block(x,y,z,w+.16,w+.16,.09,ink,side?Math.PI/2:0)
  block(x-(side?.061:0),y,z+(side?0:.061),w,w,.035,poster,side?Math.PI/2:0)
 }
 print(3.955,1.97,-.5,1.45,true);print(3.955,2,-6.7,1.62,true);// Frame sits on an oak cradle fixed to the proofing bench.
 for(const dx of [-.29,.29]){
  block(-2.08+dx,1.225,-7.82,.08,.35,.19,oak)
  block(-2.08+dx,1.09,-7.82,.14,.08,.61,ink)
 }
 block(-2.08,1.405,-7.82,1.03,.09,.21,oak)
 print(-2.08,1.91,-7.82,.76)
 zone('print',3.87,1.97,-.5,.12,1.55,1.55)
 // Sofa, rug, low table, signed transfer slip
 block(-2.98,.28,.2,1.4,.54,3.4,dark);block(-3.43,.74,.2,.35,.85,3.35,sea)
 for(let j=-1;j<=1;j++){block(-2.86,.57,.2+j,1.04,.23,.96,'#319298');block(-3.22,.92,.2+j,.3,.68,.94,'#286076')}
 for(let z of [-1.41,1.81])block(-2.92,.55,z,1.4,.85,.24,ink)
 solid(-2.96,.2,1.52,3.48)
 block(-1,.015,.37,3.92,.024,3.04,ink);block(-1,.032,.37,3.78,.01,2.88,'#893354')
 for(let j of [-1,1])block(-1,.042,.37+j*1.29,3.55,.01,.035,gold)
 function table(x,z,w,d,y){
  block(x,y,z,w,.1,d,wood);block(x,y-.085,z,w-.04,.08,d-.04,ink)
  for(let a of [-1,1])for(let b of [-1,1])block(x+a*(w/2-.12),y/2,z+b*(d/2-.12),.09,y,.09,ink)
  solid(x,z,w,d)
 }
 table(-.95,.65,1.73,1.1,.57);block(-.78,.64,.79,.66,.03,.46,cream,-.14)
 block(-.83,.664,.78,.34,.014,.09,red,-.14);tube(-1.5,.75,.5,.19,.26,sea)
 zone('slip',-.78,.7,.8,.88,.27,.73)
 // Studio, pull-out drawer, printing bench and matching editions
 table(1.35,-8.46,3.62,1.23,1.04)
 block(1.55,.73,-8.44,1.46,.48,1,ink)
 function part(x,y,z,w,h,d,c){const o=block(x,y,z,w,h,d,c);drawer.add(o)}
 part(0,-.16,0,1.35,.05,1,oak);part(0,0,.52,1.38,.34,.06,oak);part(0,0,.57,.36,.06,.05,gold)
 for(let j of [-1,1])part(j*.65,0,0,.05,.3,1,oak)
 part(-.16,-.08,.12,.68,.08,.67,cream);part(-.18,-.025,.12,.55,.02,.55,poster)
 zone('drawer',1.55,.78,-7.8,1.48,.64,.3);zone('proof',1.55,.77,-7.25,1.42,.55,.96)
 solid(1.55,-7.43,1.45,.87,'proof')
 block(.3,1.4,-8.7,.09,.7,.1,ink);block(.3,1.76,-8.7,1.24,.81,.09,ink);block(.3,1.76,-8.64,1.15,.72,.03,'#30435f')
 block(.3,1.12,-8.12,.86,.06,.29,ink);zone('pc',.3,1.6,-8.48,1.34,1.1,.76)
 for(let j=0;j<4;j++)block(2.69,1.14+j*.096,-8.5,.56,.09,.64,[red,ink,sea,cream][j],.13*j)
 tube(2,1.27,-8.65,.2,.36,red);for(let j=0;j<4;j++)tube(1.95+j*.031,1.54,-8.65,.019,.43+j*.046,gold)
 table(-2.4,-7.9,2.35,1,1);zone('press',-2.4,1.62,-7.78,2.35,1.57,1.12)
 for(let n=0;n<5;n++)block(-2.9,1.07+n*.07,-7.8,.63,.067,.64,n%2?cream:ink,n*.08)
 for(let [x,z] of [[3.42,1.22],[-3.46,-3.09],[3.48,-9.2]]){
  tube(x,.34,z,.55,.68,'#d79762');tube(x,.7,z,.58,.08,ink)
  for(let i=0;i<9;i++){let a=i*2.4;const leaf=block(x+.24*Math.cos(a),1.1+i*.045,z+.24*Math.sin(a),.28,.91,.16,i%2?'#15665c':'#58965c',a,new T.SphereGeometry(.5,8,6));leaf.rotation.z=-.56}
  solid(x,z,.67,.67)
 }
 }else{
  const mint='#42e2cf',orange='#fc624e',navy='#19233d',gray='#54617b'
  function sign(label,bg,fg){
   const c=document.createElement('canvas');c.width=768;c.height=192
   const a=c.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,768,192)
   a.fillStyle=fg;a.textAlign='center';a.font='bold 102px sans-serif';a.fillText(label,384,133,740)
   return tex(c)
  }
  function desk(x,z,w,d){
   block(x,.5,z,w-.12,1,d-.1,navy);block(x,1,z,w,.1,d,gray);block(x,.92,z+d/2,w,.04,.03,mint);solid(x,z,w,d)
  }
  function consoleAt(x,z){
   desk(x,z,2.65,1.16)
   block(x,1.37,z-.34,2.4,.64,.13,ink)
   block(x,1.37,z-.258,2.32,.56,.04,meters)
   for(let j=-5;j<=5;j++){
    block(x+j*.19,1.06,z+.17,.045,.022,.61,ink)
    block(x+j*.19,1.09,z+.17+Math.sin(j)*.19,.126,.04,.09,j%3?cream:orange)
   }
  }
  // Acoustic treatment, station ID and equipment bays
  for(let side of [-1,1])for(let j=0;j<13;j++){
   let z=3.5-j
   block(side*3.91,2.11,z,.18,1.98,.94,j%2?navy:gray)
   block(side*3.807,2.11,z,.035,1.83,.035,j%3?mint:orange)
  }
  block(-1.55,1.89,-3.86,4.35,2.15,.16,navy)
  block(-1.55,2.48,-3.76,3.68,.86,.05,sign('FM  93.7',navy,mint))
  block(-1.56,1.6,-3.74,2.6,.59,.09,sign('ON AIR',orange,'white'))
  for(let i=0;i<2;i++) block(3.79,2.1,1.8-i*3.6,2.65,1.58,.05,meters,Math.PI/2)
  desk(-2.9,.46,1.45,2.64)
  for(let j=0;j<3;j++)block(-2.68,1.065+j*.033,.46,.52,.03,.69,j===2?cream:red,j*.15)
  zone('slip',-2.72,1.18,.46,1.15,.48,1.16)
  for(const x of [-3.35,3.32]){
   block(x,1.25,-3.45,.85,2.5,.74,ink);solid(x,-3.45,.88,.74)
   block(x,1.24,-3.065,.81,2.34,.035,rack)
  }
  block(0,.012,-.65,3.62,.022,5.2,navy)
  for(let a of [-1,1])block(a*1.74,.027,-.65,.04,.01,5,orange)
  windowAt(-.75,-9.85,5.45)
  consoleAt(-1.58,-7.14);zone('press',-1.58,1.34,-7.14,2.65,.84,1.16)
  desk(2.18,-8.37,2.49,1.28)
  block(2.18,1.51,-8.67,2.07,.92,.14,ink);block(2.18,1.51,-8.58,1.94,.54,.05,sign('21:07',navy,mint))
  block(2.13,1.09,-8.03,.94,.07,.31,cream);zone('pc',2.18,1.45,-8.3,2.41,1.14,1.4)
  for(let x of [-1.58,2.18]){
   tube(x,.46,-9.52,.76,.92,ink);tube(x,.96,-9.52,.76,.12,orange)
  }
  desk(-3.11,-5.18,1.41,1.08);tube(-3.11,1.125,-5.18,.51,.15,ink)
  tube(-3.11,1.51,-5.18,.045,.68,cream);tube(-3.11,1.91,-5.18,.26,.46,navy);tube(-3.11,1.82,-5.18,.27,.06,orange)
  zone('mic',-3.11,1.62,-5.18,.91,1.39,.9)
 }
 for(let i=0;i<3;i++){
  let [x,z]=radio?[[.1,-2.72],[-1.65,-1.69],[2.93,-.74]][i]:[[-.21,-1.9],[-1.96,-1.96],[2.97,-1.82]][i]
  const height=[1.74,1.87,1.79][i],sprite=standing[i]
  const o=block(x,height/2+.02,z,height*sprite.width/sprite.height,height,.009,tex(sprite))
  tube(x,.016,z,.73,.021,ink).scale.z=.34
  figures.push(o);zone(['cop','lin','sis'][i],x,.96,z,.8,1.92,.39);solid(x,z,.63,.5)
 }
 let dirty=true,previous="",opened=false,pulled=false,yaw=0,pitch=0,anim=0,paused=true,focus=null,stick=[0,0],keys=new Set(),before=0,moveTo=null
 const reset=()=>{p.set(.08,1.56,3.05);yaw=0;pitch=-.12;opened=pulled=false;door.rotation.y=0;drawer.position.z=-8.38;moveTo=null}
 reset()
 const enabled=id=>id==='door'?!opened:id==='proof'?pulled:id==='drawer'?!pulled:true
 function clear(x,z){return Math.abs(x)<3.66&&z<3.67&&z>-9.67&&!walls.some(b=>enabled(b.id)&&Math.abs(x-b.x)<b.w/2+.24&&Math.abs(z-b.z)<b.d/2+.24)}
 function hit(x,y){
  const dir=new T.Vector3(x/innerWidth*2-1,1-y/innerHeight*2,.5).unproject(cam).sub(p).normalize()
  let best=18,result=null
  for(const b of zones){
   if(!enabled(b.id))continue
   let lo=0,hi=best
   for(const [k,size] of [['x',b.w],['y',b.h],['z',b.d]]){
    let t=(b[k]-p[k])/(dir[k]||1e-8),dt=Math.abs(size/2/(dir[k]||1e-8))
    lo=Math.max(lo,t-dt);hi=Math.min(hi,t+dt)
   }
   if(hi<=lo)continue
   if(b.id==='drawer'&&p.z< -7.78)continue
   if((p.z+4)*(b.z+4)<0&&(!opened||Math.abs(p.x+(-4-p.z)*dir.x/dir.z-1.6)>.76))continue
   if(b.id==='proof'&&p.z< -7.75)continue
   result=b;best=lo
  }
  return result
 }
 const turn=(x,y,z)=>{const angle=Math.atan2(p.x-x,p.z-z);moveTo=[yaw+Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw)),Math.atan2(y-p.y,Math.hypot(p.x-x,p.z-z))]}
 const face=id=>{let b=zones.find(q=>q.id===id);if(b)turn(b.x,b.y,b.z)}
 let target='cop'
 function render(t){
  const dt=Math.max(0,Math.min(.092,(t-before)/1000));before=t
  if(!paused){
   const k=a=>+keys.has(a),f=k('w')-k('s')+k('arrowup')-k('arrowdown')-stick[1],h=k('d')-k('a')+stick[0]
   const step=dt*3.15/Math.max(1,Math.hypot(f,h))
   yaw+=dt*1.7*(k('arrowleft')-k('arrowright'))
   let x=p.x+(h*Math.cos(yaw)-f*Math.sin(yaw))*step,z=p.z-(f*Math.cos(yaw)+h*Math.sin(yaw))*step
   if(clear(x,p.z))p.x=x
   if(clear(p.x,z))p.z=z
  }
  if(moveTo&&!paused){const q=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-Math.exp(-dt*10);yaw+=(moveTo[0]-yaw)*q;pitch+=(moveTo[1]-pitch)*q;if(Math.abs(moveTo[0]-yaw)+Math.abs(moveTo[1]-pitch)<.001)moveTo=null}
  cam.rotation.set(pitch,yaw,0,'YXZ')
  for(let o of figures)o.rotation.y=Math.atan2(p.x-o.position.x,p.z-o.position.z)
  door.rotation.y=Math.min(opened?1.56:0,door.rotation.y+dt*3.4)
  drawer.position.z=Math.min(pulled?-7.42:-8.38,drawer.position.z+dt*2.1)
  cam.updateMatrixWorld()
  if(!paused){
   let b=hit(innerWidth/2,innerHeight/2)
   if(focus!==b){focus=b;$('#tip').textContent=b?names[b.id]:'';$('#aim').classList.toggle('hot',!!b)}
   const room=radio?(p.z< -4.25?'錄音間':'接待區'):p.z< -4.25?'工作室':'客廳'
   if($('#loc b').textContent!==(p.z< -4.25?'02':'01'))$('#loc b').textContent=p.z< -4.25?'02':'01'
   if(!$('#loc span').textContent.includes(room))$('#loc span').textContent=(radio?'松山':'南港')+'　／　'+room
  }
  const state=[p.x,p.z,yaw,pitch,drawer.position.z,door.rotation.y,innerWidth,innerHeight].map(v=>v.toFixed(4)).join(',')
  if(dirty||previous!==state){previous=state;dirty=false;r.render(s,cam)}
  anim=requestAnimationFrame(render)
 }
 const names=radio?{cop:'林澄　／　調查員',lin:'陸言　／　主持人',sis:'唐禾　／　錄音師',slip:'值班紀錄',door:'錄音間入口',mic:'訪談麥克風',press:'混音台',pc:'排程螢幕'}:{cop:'林澄　／　執行員警',sis:'沈岑　／　工作室負責人',lin:'沈杭　／　嫌疑人',slip:'報案資料袋',print:'牆上版畫',shelf:'工作室書架',press:'校樣台',drawer:'黃銅把手',door:'工作室入口',pc:'私人電腦',proof:'抽屜內的版畫'}
 let drag=null
 function choose(b){if(paused)return;if(!b){face(target);return}if(b.id!==focus?.id)face(b.id);use(b.id)}
 canvas.onpointerdown=e=>{if(!paused&&!drag){canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch,e.pointerId]}}
 canvas.onpointermove=e=>{
  if(!drag||drag[4]!==e.pointerId||paused)return
  moveTo=null;yaw=drag[2]+(e.clientX-drag[0])*3.6/innerWidth;pitch=Math.min(.94,Math.max(-1.22,drag[3]+(e.clientY-drag[1])*2.1/innerHeight))
 }
 canvas.onpointerup=e=>{if(drag?.[4]===e.pointerId){if(Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<8)choose(hit(e.clientX,e.clientY));drag=null}}
 canvas.onpointercancel=()=>drag=null
 const pad=$('#pad')
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
 pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return
  let b=pad.getBoundingClientRect(),dx=e.clientX-b.x-b.width/2,dy=e.clientY-b.y-b.height/2,l=Math.max(b.width*.32,Math.hypot(dx,dy))
  stick=[dx/l,dy/l];pad.firstChild.style.translate=stick.map(v=>v*75+'%').join(' ')}
 const stop=()=>{stick=[0,0];keys.clear();pad.firstChild.style.translate='none';drag=null}
 pad.onlostpointercapture=stop;window.onblur=stop
 window.addEventListener('keydown',e=>{if(paused)return;const k=e.key.toLowerCase();keys.add(k);if(k.startsWith('arrow')||'wasd'.includes(k))moveTo=null;if(!e.repeat&&k==='e')choose(focus);if(!e.repeat&&k==='q')face(target)})
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 $('#act').onclick=()=>choose(focus);$('#scan').onclick=()=>face(target)
 render(performance.now())
 addEventListener('resize',()=>{stop();dirty=true;resize()});resize();dirty=true
 return {sheets,names,reset,p,face,hideActor(i){figures.forEach((o,j)=>o.visible=j!==i);dirty=true},get open(){return opened},get pulled(){return pulled},door(){opened=true},pull(){pulled=true},pause(v){paused=v;if(v)moveTo=null;stop()},aim(id){target=id},
 jump(id){let pos={entry:[.08,3.05],door:[1.56,-1.45],mic:[-1.4,-5.13],desk:[1.53,-5.95],press:[-1.5,-5.8]}[id];if(!pos||pos[1]<-4&&!opened)return;p.set(pos[0],1.56,pos[1]);moveTo=null;yaw=0;pitch=-.16;face(id==='mic'?'mic':id==='desk'&&radio?'pc':id==='entry'?'cop':id==='press'?'press':id==='door'?'door':pulled?'proof':'drawer')}}
}
