import * as T from './assets/field/three.js'
const $=s=>document.querySelector(s)
export async function build(use,names,clock){

 const canvas=$('#world'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
 const r=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false}):(await import('./soft215.js')).software(canvas)
 const s=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.022,40),p=cam.position
 r.setPixelRatio(Math.min(devicePixelRatio,1.6))
 const resize=()=>{cam.aspect=innerWidth/Math.max(1,innerHeight);cam.fov=Math.max(60,Math.min(82,2*Math.atan(.62/Math.min(1,cam.aspect))*180/Math.PI));cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight,false)}
 resize()
 const load=async name=>{let img=new Image;img.src=name+'.webp';await img.decode();return img}
 const [atlas,...people]=await Promise.all(['places228',...(clock?['officer228','clock228']:['photo228'])].map(load))
 function slice(img,x,y,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h);return c}
 function tex(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 const sheets=[],standing=[]
 people.forEach((a,i)=>{
   const L=clock?320:253,R=clock?916:920
   let full=slice(a,0,0,clock?320:304,1024),close=slice(a,L,0,R-L,1024)
   if(!clock){
    for(let y=0;y<1024;y++){
     const x=y<570?300:y<700?300-(y-570)*.36:254
     full.getContext('2d').clearRect(Math.floor(x),y,310,1)
     close.getContext('2d').clearRect(0,y,Math.ceil(x-L),1)
    }
   }
   standing.push(full);sheets[i]=close;sheets[i+3]=slice(a,R,0,1536-R,1024)
 })
 const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,12),mats=new Map(),walls=[],zones=[],figures=[]
 function block(x,y,z,w,h,d,color,rot=0,geometry=cube){
  if(!mats.has(color))mats.set(color,typeof color==='string'?new T.MeshStandardMaterial({color,roughness:.88}):new T.MeshBasicMaterial({map:color,alphaTest:.4}))
  const obj=new T.Mesh(geometry,mats.get(color));obj.scale.set(w,h,d);obj.position.set(x,y,z);obj.rotation.y=rot;s.add(obj);return obj
 }
 const tube=(x,y,z,w,h,c)=>block(x,y,z,w,h,w,c,0,round)
 const solid=(x,z,w,d,id='')=>walls.push({x,z,w,d,id})
 const zone=(id,x,y,z,w,h,d)=>zones.push({id,x,y,z,w,h,d})
 const navy='#13192d',gold='#edb75e',jade='#134440',wood='#653628',white='#fff0cf',wine='#9a273e',blue='#476284',red='#ff443c'
 const W=clock?6:3.5,D=clock?4.5:8
 const stops={},mark=(id,x,y,z,w,h,d,px,pz)=>{zone(id,x,y,z,w,h,d);stops[id]=[px,pz]}
 const box=(x,z,w,d,h,color)=>{block(x,h/2,z,w,h,d,color);solid(x,z,w,d)}
 function art(x,y,z,w,h,sx,sy,sw,sh,rot=0){block(x,y,z,w,h,.035,tex(slice(atlas,sx,sy,sw,sh)),rot)}
 function label(x,y,z,w,text,col,bg){
  const t=document.createElement('canvas');t.width=512;t.height=112
  const a=t.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,512,112);a.fillStyle=col;a.textAlign='center';a.font='bold 76px serif';a.fillText(text,256,82,498)
  return block(x,y,z,w,w*.22,.03,tex(t))
 }
 function actor(id,i,x,z,px,pz){
   const c=standing[i],h=i===1?1.69:1.84
   const a=block(x,h/2+.02,z,h*c.width/c.height,h,.01,tex(c))
   figures.push(a);solid(x,z,.48,.38);mark(id,x,1.18,z,.71,1.76,.24,px,pz)
 }
 const props={},start=clock?[.12,3.96]:[.12,7.22]
 s.add(new T.HemisphereLight(0xfffaff,0xbaabd4,1.87))
 const sun=new T.DirectionalLight(0xffefd9,1.96);sun.position.set(-4,7,3);s.add(sun)
 for(const a of [-1,1]){
  block(a*(W+.07),2,0,.14,4,2*D,clock?wood:navy)
  block(0,2,a*(D+.07),2*W,4,.14,clock?jade:navy)
 }
 block(0,4.05,0,2*W,.1,2*D,navy)
 if(clock){
  // Shop floor, circular display island, service wing, and pendulum gallery.
  for(let x=-5.5;x<6;x++)for(let z=-4;z<=4;z++)block(x,-.052,z,.992,.1,.992,(x+z+.5)%2?'#604232':'#b38c64')
  art(0,2.14,-4.44,5.92,3.62,284,5,450,303)
  for(let z of [-3,0,3]){
   art(-5.91,2.12,z,2.83,3.42,3,4,207,305,Math.PI/2)
   block(-5.87,2,z-1.46,.22,4,.11,gold)
  }
  for(let x of [-4.5,-1.5,1.5,4.5])art(x,2,4.42,2.93,3.82,784,26,379,477,Math.PI)
  for(let x of [-4,0,4]){
   tube(x,3.48,-1.1,.049,1.04,gold);tube(x,3.03,-1.1,.66,.2,jade);tube(x,2.9,-1.1,.5,.13,white)
  }
  art(-4.52,2.2,-4.43,2.85,2.98,783,3,498,497)
  art(5.94,2,0,8.9,3.95,786,5,742,498,-Math.PI/2)
  for(let x of [-5.9,-3,3,5.9]){
   tube(x,2,-4.27,.24,4,wood);for(let y of [.2,3.75])tube(x,y,-4.27,.38,.25,gold)
  }
  for(let z of [-3,0,3]){block(0,3.84,z,12,.28,.22,wood);block(0,3.68,z,11.9,.045,.08,gold)}
  function dial(x,y,z,r){
   for(let [d,c,k] of [[2.16,navy,0],[2.09,gold,.032],[1.91,white,.06]])tube(x,y,z+k,r*d,.06,c).rotation.x=Math.PI/2
   for(let j=0;j<12;j++){let a=j*Math.PI/6;block(x+.81*r*Math.sin(a),y+.81*r*Math.cos(a),z+.11,.037,.15*r,.015,wood).rotation.z=-a}
   block(x,y+.28*r,z+.13,.04,.62*r,.025,navy)
   block(x+.18*r,y-.1*r,z+.14,.45*r,.04,.025,wine).rotation.z=-.52
  }
  for(let x of [3.44,4.43,5.41]){
   box(x,-3.86,.88,.84,3.18,wood);block(x,1.22,-3.41,.65,1.83,.035,jade)
   block(x,1.49,-3.35,.042,1.34,.05,gold);tube(x,.93,-3.35,.39,.08,gold).rotation.x=Math.PI/2
   dial(x,2.61,-3.4,.37)
  }
  mark('clock',4.43,1.62,-3.3,2.9,3,.3,4.44,-1.52)
  label(4.42,.37,-3.29,.71,'LOT 03',white,wine)
  for(let [y,w,h,c] of [[.45,2.38,.89,jade],[.1,2.5,.11,gold],[.91,2.51,.09,gold],[.99,2.4,.09,wood]])tube(0,y,.24,w,h,c)
  solid(0,.24,2.42,2.42)
  for(let j=0;j<9;j++){let a=j*.698;tube(.86*Math.sin(a),1.07,.24+.86*Math.cos(a),.28,.08,gold)}
  tube(0,1.28,.24,.58,.48,jade);dial(0,1.6,.42,.38)
  label(0,.68,1.47,1.08,'STOCK 08',gold,navy)
  mark('island',0,1.23,.66,2.35,1.66,1.8,0,3.34)
  props.seal=label(0,.68,1.5,1.33,'SEALED',white,wine)
  box(-4.35,-2.86,2.7,1.18,.95,wood);block(-4.35,.97,-2.86,2.77,.085,1.24,jade)
  for(let j=0;j<8;j++)tube(-5.39+j*.15,1.07,-2.61,.12,.11,gold)
  block(-3.86,1.14,-2.85,.86,.24,.66,navy);tube(-3.85,1.29,-2.85,.38,.07,gold)
  props.tag=label(-3.86,1.14,-2.497,.74,'R - 16',navy,white)
  mark('repair',-4.22,1.2,-2.8,2.62,.78,1.22,-4.25,-.94)
  box(-4.92,1.93,1.8,.86,1.1,jade);block(-4.92,1.13,1.93,1.91,.084,.98,gold)
  block(-4.9,1.22,1.91,.76,.11,.55,wine);block(-4.9,1.29,1.91,.71,.033,.5,white)
  mark('ledger',-4.9,1.26,1.94,1.26,.48,.87,-4.85,3.55)
  actor('officer',0,2.44,1.28,2.53,3.51);actor('maker',1,-2.41,-1.1,-2.44,1.1)
 }else{
  // Narrow exhibition nave. Offset blackout partition leads to the wet lab.
  for(let j=0;j<16;j++){
   block(0,-.063,j-7.5,7,.12,.985,j<7?'#422238':'#243854')
   if(j>=7&&j%2){
    block(0,3.8,j-7.45,6.89,.15,.23,blue)
    block(0,3.7,j-7.45,4.75,.05,.1,'#9bffff')
   }
  }
  for(let side of [-1,1]){
   for(let j=0;j<3;j++){
    const z=.65+j*2.86
    block(side*3.43,2,z,.11,2.51,2.36,blue)
    art(side*3.35,2,z,2.17,2.33,9+j*122,665,181,211,-side*Math.PI/2)
    block(side*3.34,.14,z,.17,.07,2.82,'#5fdfe4')
   }
   block(side*3.39,2,-4.51,.14,4,6.93,'#541a30')
   for(let j=0;j<4;j++)block(side*3.23,3.53-j*.15,-4.53,.1,.08,6.85,wine)
  }
  box(-1.1,-1.07,4.8,.23,4,navy);box(3.24,-1.07,.52,.23,4,navy)
  art(-1.13,2.12,-.93,4.2,2.91,18,678,178,208)
  for(const x of [-3.26,1])block(x,2.12,-.88,.087,3,.07,blue)
  for(const y of [.63,3.61])block(-1.13,y,-.88,4.32,.085,.07,blue)
  label(-1.13,.4,-.84,1.28,'NO. 00',white,navy)
  for(let j=0;j<4;j++)art(-2.52+j*1.68,2,7.91,1.52,3.2,15+j*35,526,113,312,Math.PI)
  for(const x of [-2.66,2.66]){
    block(x,.007,3.46,.045,.01,8.9,'#4a868e')
    block(x,3.89,3.46,.11,.11,8.9,blue)
  }
  block(2.14,3.36,-1.06,1.7,1.32,.25,wine)
  label(2.14,3.11,-.89,1.61,'LAB  B',white,navy)
  props.gate=block(2.14,1.35,-1.07,1.73,2.7,.18,'#9b2540');solid(2.14,-1.07,1.73,.2,'gate')
  const doorParts=[label(2.14,1.9,-.955,1.22,'DARKROOM',white,navy),block(2.7,1.17,-.94,.087,.52,.12,white)]
  for(let y of [.18,2.49])doorParts.push(block(2.14,y,-.963,1.66,.044,.03,red))
  doorParts.forEach((o,j)=>props['gate'+j]=o)
  mark('gate',2.14,1.45,-1.04,1.74,2.78,.3,2.1,.82)
  box(-1.96,4.74,2.06,1.01,.86,blue)
  block(-1.96,.96,4.74,2.08,.11,1.03,'#99eaf2');block(-1.96,1.05,4.74,1.02,.09,.67,white)
  mark('order',-1.95,1.11,4.73,1.86,.74,1.15,-1.92,6.47)
  actor('keeper',0,-.36,1.57,-.39,3.66)
  box(2.61,4.07,1.16,1.13,1.14,navy);block(2.62,1.43,4.1,.79,.48,.41,blue)
  tube(2.62,1.4,4.45,.36,.38,navy).rotation.x=Math.PI/2
  mark('camera',2.61,1.41,4.07,1.22,1.17,1.11,2.6,6.19)
  art(0,2,-7.94,6.93,3.94,776,520,750,490)
  for(const x of [-2,0,2]){tube(x,3.51,-4.68,.04,.98,navy);tube(x,3,-4.68,.46,.32,red)}
  box(-2.15,-3.41,2.1,1.39,.96,wine)
  block(-2.15,1.01,-3.41,2.12,.07,1.43,navy)
  props.light=block(-2.15,1.06,-3.41,1.89,.036,1.21,'#c5fffe')
  for(let j=0;j<3;j++){
   block(-2.15,1.1,-3.8+j*.39,1.65,.018,.31,'#392334')
   for(let k=0;k<5;k++)block(-2.78+k*.31,1.12,-3.8+j*.39,.26,.016,.22,k===3&&j===1?red:blue)
  }
  mark('light',-2.15,1.09,-3.41,2.16,.62,1.5,-.51,-3.1)
  box(1.76,-6.32,2.88,1.16,.94,navy)
  for(const x of [1,2.52]){
   block(x,1,-6.32,1.24,.1,.97,wine);block(x,1.08,-6.31,1.1,.07,.82,white)
   block(x,1.13,-6.31,.77,.035,.57,'#87535e')
  }
  props.pouch=label(2.52,.68,-5.72,1.19,'F  /  24',navy,white)
  mark('tray',1.76,1.17,-6.32,3,.95,1.32,1.8,-4.15)
  box(-1.89,-6.95,2.22,.86,2.25,'#4f3041')
  for(let j=0;j<4;j++){block(-1.89,.34+j*.52,-6.48,2.13,.43,.09,navy);block(-1.89,.34+j*.52,-6.39,.53,.08,.09,red)}
  mark('safe',-1.89,1.3,-6.45,2.2,2.23,.42,-1.8,-5.08)
 }
 let dirty=true,previous='',yaw=0,pitch=0,anim=0,paused=true,focus=null,stick=[0,0],keys=new Set(),before=0,moveTo=null
 function sync(flags){for(const [k,obj] of Object.entries(props))obj.visible=k.startsWith('gate')?!flags.includes('gate'):flags.includes(k);dirty=true}
 function reset(){p.set(start[0],1.56,start[1]);yaw=0;pitch=-.12;moveTo=null}
 reset();sync([])
 const enabled=id=>id!=='gate'||props.gate.visible
 function clear(x,z){return Math.abs(x)<W-.3&&Math.abs(z)<D-.3&&!walls.some(b=>enabled(b.id)&&Math.abs(x-b.x)<b.w/2+.21&&Math.abs(z-b.z)<b.d/2+.21)}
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
   if(!clock&&b.id!=='gate'&&(p.z+1.07)*(b.z+1.07)<0)continue
   result=b;best=lo
  }
  return result
 }
 const turn=(x,y,z)=>{const angle=Math.atan2(p.x-x,p.z-z);moveTo=[yaw+Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw)),Math.atan2(y-p.y,Math.hypot(p.x-x,p.z-z))]}
 const face=id=>{let b=zones.find(q=>q.id===id);if(b)turn(b.x,b.y,b.z)}
 let target=clock?'officer':'order'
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
  cam.updateMatrixWorld()
  if(!paused){
   let b=hit(innerWidth/2,innerHeight/2)
   if(focus!==b){focus=b;$('#tip').textContent=b?names[b.id]:'';$('#aim').classList.toggle('hot',!!b)}
   const side=clock?p.x< -1.6:p.z< -1.07
   const place=clock?(side?'維修區':'鐘錶展間'):(side?'乙暗房':'攝影長廊')
   if($('#loc span').textContent!==place){$('#loc span').textContent=place;$('#loc b').textContent=side?'02':'01'}
  }
  const state=[p.x,p.z,yaw,pitch,innerWidth,innerHeight].map(v=>v.toFixed(4)).join(',')
  if(dirty||previous!==state){previous=state;dirty=false;r.render(s,cam)}
  anim=requestAnimationFrame(render)
 }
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
 return {sheets,reset,sync,stops,p,face,hideActor(i){figures.forEach((o,j)=>o.visible=j!==i);dirty=true},pause(v){paused=v;if(v)moveTo=null;stop()},aim(id){target=id},jump(id){const [x,z]=stops[id];if(!clock&&z< -1.07&&props.gate.visible)return;p.set(x,1.56,z);face(id)}}
}
