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
 const [atlas,...people]=await Promise.all([clock?'plate230-4':'plate230-5',...(clock?['officer228','clock228']:['photo228'])].map(load))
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
 const W=clock?4.5:6,D=clock?7:5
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
 const props={},start=clock?[.12,6.24]:[.12,4.24]
 s.add(new T.HemisphereLight(0xfffaff,0xbaabd4,1.87))
 const sun=new T.DirectionalLight(0xffefd9,1.96);sun.position.set(-4,7,3);s.add(sun)

 block(0,-.07,0,2*W,.14,2*D,clock?wood:navy)
 block(0,5.7,0,2*W,.1,2*D,navy)
 block(0,2.8,D,2*W,5.6,.08,clock?jade:blue)
 for(const f of [-1,1]){
  block(f*W,2.8,0,.1,5.6,2*D,clock?'#46223c':'#32374b')
  for(let z=-D;z<D;z+=2){
   block(f*(W-.11),2.8,z,.21,5.6,.2,clock?wood:navy)
   block(f*(W-.23),3.2,z,.05,clock?.6:2,.08,clock?gold:white)
  }
 }
 if(clock){
  art(0,2.8,-6.99,9,5.65,771,515,762,506)
  block(0,.87,-6.87,9,1.74,.17,wood);block(0,1.75,-6.82,9,.07,.22,gold)
  art(-4.42,3,-.1,8.1,5.3,3,515,762,506,Math.PI/2)
  for(let x of [-1.24,1.24])block(x,.012,0,.06,.02,14,gold)
  block(0,.005,0,2.42,.02,14,wine)
  for(let z of [-3,1,5]){
   block(0,5.29,z,9,.22,.19,wood)
   tube(0,4.98,z,.06,.74,gold);tube(0,4.54,z,1.27,.14,gold)
   for(let j=-2;j<=2;j++)tube(j*.23,4.33+.05*Math.abs(j),z,.14,.31,white)
  }
  function dial(x,y,z,r){
   for(let [d,c,k] of [[2.16,navy,0],[2.09,gold,.032],[1.91,white,.06]])tube(x,y,z+k,r*d,.06,c).rotation.x=Math.PI/2
   for(let j=0;j<12;j++){let a=j*Math.PI/6;block(x+.81*r*Math.sin(a),y+.81*r*Math.cos(a),z+.11,.037,.15*r,.015,wood).rotation.z=-a}
   block(x,y+.28*r,z+.13,.04,.62*r,.025,navy)
   block(x+.18*r,y-.1*r,z+.14,.45*r,.04,.025,wine).rotation.z=-.52
  }

  for(let x of [1.6,2.64,3.68]){
   box(x,-2.64,.91,.74,3.3,wood);block(x,1.28,-2.24,.71,1.84,.05,jade)
   block(x,1.48,-2.18,.05,1.46,.08,gold);tube(x,.9,-2.17,.36,.08,gold).rotation.x=Math.PI/2
   dial(x,2.7,-2.18,.38)
  }
  mark('clock',2.64,1.64,-2.19,3,3.2,.47,2.65,-.3)
  tube(0,.51,1.74,1.71,1.02,jade);solid(0,1.74,1.68,1.68)
  tube(0,1.04,1.74,1.86,.08,gold);dial(0,1.59,1.74,.49)
  mark('island',0,1.32,1.74,1.93,1.9,1.62,0,4.22)
  props.seal=label(0,.69,2.61,1.31,'SEALED',white,wine)
  box(-2.57,4.3,2.22,.93,1.06,wood)
  block(-2.57,1.1,4.3,.86,.07,.56,white);mark('ledger',-2.57,1.13,4.3,2,.63,1,-2.57,5.99)
  box(-1.88,-5.83,3.5,1.44,1,jade)
  for(let j=0;j<7;j++)tube(-3+j*.4,1.05,-5.63,.26,.08,j%2?gold:blue)
  dial(-2.8,1.52,-6.08,.46)
  props.tag=label(-1.86,.84,-5.08,.84,'R - 16',navy,white)
  mark('repair',-1.88,1.18,-5.83,3.5,.93,1.47,-1.88,-3.8)
  actor('officer',0,2.61,3.44,2.61,5.5);actor('maker',1,1.1,-5.03,.5,-3.2)
 }else{
  art(0,2.74,-4.98,12,5.5,771,3,762,506)
  art(2.02,2.78,-.97,7.93,5.56,3,3,762,506)
  art(5.9,2.5,2,5.96,4.9,306,30,451,431,-Math.PI/2)
  for(let j=-5;j<=5;j++)block(j,.004,2,.022,.01,6,blue)
  for(let j=0;j<=4;j++)block(0,.004,j,12,.01,.022,blue)
  for(const [x,width] of [[-5,2],[2,8]]){
   block(x,2.8,-1.07,width,5.6,.13,navy);solid(x,-1.07,width,.13)
   block(x,.13,-.93,width,.13,.1,blue)
  }
  block(-3,4.25,-1.07,2,2.9,.14,navy)
  props.gate=block(-3,1.4,-1.07,2,2.8,.16,wine);solid(-3,-1.07,2,.16,'gate')
  props.gateSign=label(-3,1.65,-.96,1.46,'DARKROOM',white,navy)
  mark('gate',-3,1.4,-1.04,2,2.8,.27,-3,.98)
  box(-4.48,2.42,2.37,1,1.02,blue);block(-4.48,1.08,2.42,.74,.06,.56,white)
  mark('order',-4.48,1.11,2.42,2,.72,1,-4.48,4.15)
  actor('keeper',0,-.44,.36,-.44,2.62)
  box(3,1.84,1.36,1.29,1.15,white);block(3,1.42,1.84,.82,.51,.36,navy)
  for(let i=0;i<3;i++)tube(3,1.4,2.04+i*.08,.41-.068*i,.12,i===1?blue:navy).rotation.x=Math.PI/2
  mark('camera',3,1.41,1.84,1.34,1.15,1.35,3,3.97)
  for(let x of [-4,0,4]){tube(x,3.91,-3,.05,3,navy);tube(x,2.49,-3,.52,.27,red)}
  box(-4.55,-3.99,2,.94,2.3,blue)
  for(let j=0;j<5;j++)block(-4.55,.34+j*.42,-3.49,1.8,.33,.11,navy)
  mark('safe',-4.55,1.3,-3.99,2,2.34,1,-4.55,-2.07)
  box(-.7,-3.99,2,1.35,1,navy)
  props.light=block(-.7,1.03,-3.99,1.93,.05,1.27,'#c5fffe')
  for(let i=0;i<5;i++)block(-1.38+.34*i,1.07,-3.99,.27,.02,.44,wine)
  mark('light',-.7,1.07,-3.99,2,.62,1.4,-.7,-1.95)
  box(3.47,-3.88,3.37,1.56,1,blue)
  for(let x of [2.69,4.25]){block(x,1.07,-3.88,1.43,.13,1.34,white);block(x,1.16,-3.88,1.24,.08,1.14,wine)}
  props.pouch=label(4.25,.7,-3.07,1.19,'F / 24',navy,white)
  mark('tray',3.47,1.17,-3.88,3.4,.96,1.59,3.47,-1.83)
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
   const side=clock?p.z< -3:p.z< -1.07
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
