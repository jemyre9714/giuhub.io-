import {elevation,lens} from './surfaces233.js'
import {plans,backdrop} from './layouts230.js'
import * as T from './assets/field/three.js'
const $=s=>document.querySelector(s)
export async function build(use,n){
 const radio=n===8
 const canvas=$('#world'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
 const r=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false}):(await import('./soft215.js')).software(canvas)
 const s=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.022,40),p=cam.position
 r.setPixelRatio(Math.min(devicePixelRatio,1.6))
 const resize=()=>{cam.aspect=innerWidth/Math.max(1,innerHeight);cam.fov=lens(cam.aspect);cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight,false)}
 resize()
 const load=async name=>{let img=new Image;img.src=name+'.webp';await img.decode();return img}
 const layout=plans[n], [a,b,file,exhibit,pass,tool,latch,proof,monitor,archive,front,back,base,light,serial]=layout
 const names={cop:'林澄',lin:radio?'陸言':'沈杭',sis:radio?'唐禾':n===7?'沈岑':'梁硯',slip:file,print:exhibit,door:pass,press:tool,drawer:latch,proof,pc:monitor,shelf:archive,mic:'訪談麥克風',return:'返回'+a}
 document.body.style.setProperty('--accent',light)
 const [cast,close,cen,atlas]=await Promise.all([load('cast216'),load('close216'),load('cen220'),load('plate230-'+Math.floor(n/2))])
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
 const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,12),mats=new Map(),walls=[],zones=[],figures=[]
 function block(x,y,z,w,h,d,color,rot=0,geometry=cube){
  if(!mats.has(color))mats.set(color,typeof color==='string'?new T.MeshStandardMaterial({color,roughness:.88}):new T.MeshBasicMaterial({map:color,alphaTest:.4}))
  const obj=new T.Mesh(geometry,mats.get(color));obj.scale.set(w,h,d);obj.position.set(x,y,z);obj.rotation.y=rot;worlds[area].add(obj);return obj
 }
 const tube=(x,y,z,w,h,c)=>block(x,y,z,w,h,w,c,0,round)
 const solid=(x,z,w,d,id='')=>walls.push({x,z,w,d,id})
 const zone=(id,x,y,z,w,h,d)=>zones.push({id,x,y,z,w,h,d})
 if(n<7){
  const li=await load('liang227')
  standing[2]=crop(li,0,0,334,1024);standing[2].getContext('2d').clearRect(305,640,29,384)
  sheets[2]=crop(li,305,0,620,1024);sheets[2].getContext('2d').clearRect(0,0,30,640);sheets[5]=crop(li,925,0,611,1024)
 }
 const anchors={}, ink='#18172a',ivory='#ffe5b6',metal='#65718d'
 let W,D,area=0,opened=false,pulled=false,sealed=false,drawer,seal,dirty=true,previous='',yaw=0,pitch=-.1,anim=0,paused=true,focus=null,stick=[0,0],keys=new Set(),before=0,moveTo=null
 const worlds=[new T.Group(),new T.Group()]
 s.add(...worlds,new T.HemisphereLight(0xfffaff,0xc3bbdf,1.84))
 const sun=new T.DirectionalLight(0xffecd4,2);sun.position.set(-4,8,5);s.add(sun)
 const spot=(id,x,y,z,w,h,d,reach=1.68)=>{
  const o={id,x,y,z,w,h,d,area,reach}
  zones.push(o);anchors[id]=o
 }
 const furniture=(x,z,w,h,d,c)=>{walls.push({area,x,z,w,d});return block(x,h/2,z,w,h,d,c)}
 const dial=(x,y,z,r,c)=>tube(x,y,z,r,.055,c).rotation.x=Math.PI/2
 function label(text,c=light){
  const el=document.createElement('canvas');el.width=512;el.height=128;const t=el.getContext('2d')
  t.fillStyle=ink;t.fillRect(0,0,512,128);t.fillStyle=c;t.font='bold 72px sans-serif';t.textAlign='center';t.fillText(text,256,91,486);return tex(el)
 }
 function slab(x,z,w,h,c=base){
  furniture(x,z,w-.1,h-.07,.82,c);block(x,h,z,w,.1,.95,ink);block(x,h-.07,z+.423,w-.09,.033,.025,light)
 }
 function controls(x,z,h){
  block(x,h+.31,z-.09,.07,.62,.1,metal);block(x,h+.65,z-.09,1.3,.79,.1,ink)
  for(let i=0;i<7;i++)block(x-.47+i*.155,h+.62,z-.028,.09,.14+.35*Math.abs(Math.sin(i+n)),.025,i===2?'#ff615c':light)
  block(x,h+.11,z+.26,.96,.05,.29,metal)
 }
 function landscape(layer){
  area=layer
  const [w,d,...points]=layer?back:front
  const ix=layer*768+3,iy=n%2*512+3
  const H=Math.min(7,Math.max(4.8,w*1.12))
  const kind=[['mill','mill'],['office','mill'],['night','dark'],['office','wood'],['mill','mill'],['wood','office'],['office','file'],['office','wood'],['night','dark']][n][layer]
  const view=tex(elevation(w*2,H,kind,base,n))
  const side=j=>tex(elevation(d*1.21,H*.86,kind,base,n+1+j))
  const street=!area&&[2,3,4,5].includes(n)
  const floor=document.createElement('canvas');floor.width=768;floor.height=768
  const t=floor.getContext('2d')
  t.fillStyle='#595161';t.fillRect(0,0,768,768)
  t.fillStyle=base+'99';t.fillRect(0,0,768,768)
  t.fillStyle='#10102285';t.fillRect(0,0,768,768)
  const pitchX=[70,128,768,98,192,56,225,50,256][n]
  for(let i=0;i<768;i+=pitchX){t.fillStyle='#07091960';t.fillRect(i,0,3,768);if(n!==2)t.fillRect(0,i,768,3)}
  if(!area&&n===2){t.fillStyle='#dbe1f796';for(let j=0;j<10;j++)t.fillRect(170+j*47,330,30,165)}
  if(area&&[0,1,4].includes(n)){t.fillStyle='#ffc649';for(let x of [226,516])t.fillRect(x,0,6,768)}
  block(0,-.055,0,2*w,.1,2*d,tex(floor))
  block(0,H/2,-d-.045,w*2,H,.09,view)
  block(0,H/2,d+.045,w*2,H,.09,street?ink:base,Math.PI)
  for(const f of [-1,1]){
   block(f*(w+.06),H/2,0,.11,H,d*2,ink)

   const angle=-f*Math.PI/2
   if(street){
    block(f*(w-.03),H*.5,0,d*2,H,.04,tex(elevation(d*2,H,kind,base,n+f+2)),angle)
    for(let j=0;j<5;j++){
     const z=d*(j*.42-.85)
     if(n===4){block(f*(w-.13),.66,z,.21,1.32,.21,ink);block(f*(w-.13),1.23,z,.23,.11,.23,light)}
     if(n===2){block(f*(w-.13),1.79,z,.21,3.58,.12,ink);block(f*(w-.14),3.44,z,.22,.1,1,light)}
     if(n===5||n===3){tube(f*(w-.22),.34,z,.43,.68,base);tube(f*(w-.22),.81,z,.47,.39,n===5?'#f4a9be':'#467661')}
    }
    if(n===4)block(f*(w-.13),.97,0,.07,.08,d*2,metal)
   }else{
    block(f*(w-.04),H*.47,-d*.35,d*1.21,H*.86,.04,side(f===1?0:1),angle)
    for(let j=0;j<6;j++){
     const z=d*(.32+j*.118)
     block(f*(w-.05),H*.5,z,.12,H,d*.11,j%2?base:ink)
     if(n===8||n===2||n===0)block(f*(w-.13),H*.62,z,.04,.55+.3*(j%3),.04,light)
    }
    for(let z of [-.95,.26])block(f*(w-.11),H*.5,z*d,.19,H,.16,base)
   }
   if(!street){block(f*(w-.085),.39,0,.13,.78,2*d,base);block(f*(w-.12),.82,0,.15,.036,2*d,light)}
  }
  block(0,H+.05,0,2*w,.1,2*d,street?(n===2?'#212039':'#a9c9db'):ink)
  if(!street)for(let j=-1;j<=1;j++){
   const y=H-.34-Math.abs(j)*.19
   block(0,y,j*d*.68,w*2,.18,.18,base)
   if([0,1,2,4,6,8].includes(n))block(0,y-.12,j*d*.68,w*.82,.066,.09,light)
   else{tube(j*1.55,y-.5,0,.035,1,metal);tube(j*1.55,y-1,0,.44,.19,ivory)}
  }
  if(!area){
   for(let i=0;i<3;i++){
    const [x,z]=points[i],img=standing[i],h=[1.74,1.88,1.76][i]
    const o=block(x,h*.5+.01,z,h*img.width/img.height,h,.009,tex(img))
    tube(x,.014,z,.65,.018,ink).scale.z=.32;figures.push(o);walls.push({area,x,z,w:.48,d:.36})
    spot(['cop','lin','sis'][i],x,1.13,z,.78,1.9,.32)
   }
   const [x,z]=points[3],y=n===7?.54:n===2?1.27:.95
   if(n===2){furniture(x,z,.19,y,.19,metal);block(x,y,z,.83,.49,.65,base);dial(x,y,z+.35,.37,ink);dial(x,y,z+.4,.22,light)}
   else{
    slab(x,z,n===7?1.35:1.85,y)
    for(let j=0;j<4;j++)block(x,y+.07+.017*j,z,.68,.02,.51,j===3?ivory:metal,.05*j)
    block(x,y+.15,z,.4,.02,.08,base,.16)
    if([1,3,6].includes(n)){tube(x+.61,y+.39,z,.05,.78,metal);block(x+.61,y+.79,z,.62,.32,.05,label(['','06','','P','','','12'][n]))}
   }
   spot('slip',x,y+.12,z,1.38,.68,.93)
   if(!radio){
    const [u,v]=points[4]
    furniture(u,v,1.35,2.19,.14,ink)
    if(n===7)block(u,1.39,v+.08,1.19,1.36,.03,tex(crop(atlas,ix+467,iy+151,284,228)))
    else if(n===0){
     for(let j=0;j<2;j++){tube(u,1+j*.72,v+.22,.56,.28,light);tube(u,.87+j*.72,v+.22,.65,.052,light)}
    }else{
     block(u,1.39,v+.08,1.13,1.24,.03,ivory)
     block(u,1.81,v+.115,.96,.22,.02,label(exhibit))
     for(let i=0;i<6;i++)block(u-.055*(i%3),1.55-.116*i,v+.115,.86-.11*(i%3),.034,.02,i===4?base:metal)
    }
    block(u,.43,v+.08,1,.22,.03,label(serial));spot('print',u,1.39,v,1.43,2.16,.24)
   }
   const [g,h]=points[5]
   if(n===4||n===2){for(let f of [-1,1])tube(g+.91*f,1.48,h,.12,2.96,light);block(g,1.15,h,1.94,.16,.12,ivory)}
   else{
    furniture(g,h,1.65,2.94,.16,ink);block(g,1.34,h+.11,1.44,2.63,.07,base)
    for(let i=0;i<(n===8?9:3);i++)block(g,1.67+.1*i,h+.159,1.17,.04,.02,light)
    block(g+.49,1.09,h+.2,.24,.045,.12,ivory)
   }
   block(g,2.77,h+.15,1.54,.31,.045,label('02  /  '+b));spot('door',g,1.4,h,1.92,2.82,.48)
   // Bespoke silhouettes on the front half of the floor.
   if(n===0)for(let i=0;i<5;i++){const X=-4.4+i*.58;furniture(X,-3.55,.56,2.33,.56,i%2?base:metal);for(let j=0;j<3;j++)block(X,1.95+j*.083,-3.258,.32,.03,.03,ink)}
   if(n===1||n===6)for(let j=0;j<7;j++){const X=(n===1?-1:1)*(w-1.35);furniture(X,d-.26-j*.33,2,.18+j*.23,.34,n===1?'#b9e4dc':'#d2c9d2')}
   if(n===2)for(let i=0;i<4;i++){const X=-5.94+i*1.97;block(X,.018,2.59,1.25,.019,.14,ivory)}
   if(n===3||n===5){const X=n===3?-2:2.54;for(let f of [-1,1])tube(X+1.14*f,1.42,z,.068,2.84,metal)
    for(let j=0;j<7;j++){const o=block(X-1.03+j*.344,2.75,z,.35,.13,1.88,j%2?light:base);o.rotation.x=.22}}
   if(n===4)for(let j=0;j<3;j++){const X=-5.12+j*.86;furniture(X,-4,.84,1.45-j*.22,.88,base);block(X,.51,-3.54,.11,1,.05,light)}
   if(n===7||n===8){const X=n===7?-4.7:5.99;furniture(X,1.47,1.16,.56,2.64,base);block(X+.45*Math.sign(X),.86,1.47,.24,.75,2.64,base)
    for(let i=-1;i<=1;i++)block(X,.6,1.47+.84*i,.85,.16,.78,i?base:light)}
   return
  }
  const [x,z]=points[0],[u,v]=points[1],[q,r]=points[2],[l,m]=points[3]
  switch(n){
   case 0:
    slab(x,z,3.12,1)
    for(const f of [-1,1])block(x+f*1.32,1.63,z,.25,1.43,.66,light)
    block(x,2.33,z,2.93,.42,.74,base);block(x,1.93,z,2.41,.46,.13,metal)
    for(let j=0;j<4;j++)block(x,1.15+j*.15,z+.34,2.48,.016,.016,'#ff3939')
    break
   case 1:
    for(let j=0;j<3;j++){tube(x-.63+j*.66,1.86,z,.55,3.72,base);tube(x-.63+j*.66,1.4,z,.64,.22,light)}
    dial(x,1.51,z+.45,1.12,'#c83440');dial(x,1.51,z+.49,.86,ink)
    for(let i=0;i<4;i++)block(x,1.51,z+.54,.056,1,.03,'#dc4340').rotation.z=i*.785
    furniture(x,z,2,.12,.78,ink);break
   case 2:
    slab(x,z,3.6,.72)
    for(let i=0;i<6;i++){let U=x+(i%3-1)*1.08,Y=1.21+Math.floor(i/3)*.78;block(U,Y,z,1.06,.76,.18,ink);block(U,Y,z+.11,1,.68,.025,tex(crop(atlas,34+i*58,iy+90,281,188)))}
    break
   case 3:
    furniture(x,z,1.38,1.21,.83,base);block(x,1.28,z,1.62,.1,.96,ink).rotation.x=.16
    for(let f of [-1,1]){tube(x+f*.44,1.52,z,.04,.53,metal);tube(x+f*.44,1.83,z,.09,.19,ink)}
    break
   case 4:
    for(let f of [-1,1]){
     let X=x+f*1.34,c=f<0?'#264e83':'#b23139'
     furniture(X,z,2.36,.93,1.46,c)
     for(let j of [-1,1])block(X+j*.97,1.7,z,.31,1.79,1.22,c)
     for(let i=0;i<4;i++)tube(X,1.12+i*.34,z,.31,1.9,i%2?ivory:metal).rotation.z=Math.PI/2
     block(X,2.58,z,2.3,.32,1.28,c);block(X,2.58,z+.66,.9,.23,.025,label(f<0?'A - 17':'B - 71',ivory))
    }
    seal=block(x+1.34,.58,z+.76,1.54,.35,.04,label('SEALED','#ff5662'));seal.visible=false;break
   case 5:
    slab(x,z,2.2,.88);tube(x,1.24,z,.54,2,metal).rotation.z=Math.PI/2
    dial(x+.61,1.6,z+.59,1.47,'#af6737');dial(x+.61,1.6,z+.64,1.29,base)
    for(let i=0;i<6;i++)block(x+.61,1.6,z+.7,.053,1.36,.03,ink).rotation.z=i*.524
    break
   case 6:
    furniture(x,z,1.83,3.42,.45,base)
    for(let i=0;i<39;i++)block(x-.78+(i%13)*.127,.6+Math.floor(i/13)*.95,z+.22,.11,.71,.22,[metal,ivory,ink][i%3])
    for(let f of [-1,1])block(x+f*.34,1.46,z+.72,.066,3,.08,light).rotation.x=-.25
    for(let i=0;i<8;i++)block(x,.19+i*.33,z+1.04-i*.083,.71,.051,.09,light)
    break
   case 7:
    slab(x,z,2.34,.94);for(let j=0;j<9;j++)block(x,1.01+j*.04,z,1.48,.034,.78,j%2?ivory:base,.034*j)
    block(x,1.35,z,1.1,.02,.59,tex(crop(atlas,49,iy+44,520,324)))
    break
   case 8:
    slab(x,z,2.85,1.04);for(let i=0;i<14;i++){let X=x-1.19+i*.18;block(X,1.11,z,.05,.04,.65,metal);block(X,1.16,z+.22*Math.sin(i),.11,.07,.085,i%3?ivory:light);block(X,1.32,z-.35,.11,.13+.22*Math.sin(i)**2,.11,light)}
  }
  spot('press',x,1.32,z,n===4?5.02:2.17,1.91,1.56,n===4?3.25:2.1)
  slab(q,r,1.76,1);controls(q,r,1);spot('pc',q,1.51,r,1.68,1.3,.96)
  if(radio){
   tube(u,.68,v,.04,1.36,metal);tube(u,.033,v,.57,.066,ink);tube(u,1.58,v,.28,.5,ink);tube(u,1.45,v,.31,.053,light);spot('mic',u,1.51,v,.72,1.21,.62)
   for(let i=0;i<12;i++){const a=i*Math.PI/6;block(4.11*Math.cos(a),2.67,4.11*Math.sin(a),.17,3.2,.17,i%2?base:light)}
   return
  }
  furniture(l,m,1.47,2.18,.6,base)
  for(let j=0;j<4;j++){block(l,.37+j*.48,m+.32,1.35,.413,.07,ink);block(l,.37+j*.48,m+.37,.31,.07,.05,light)}
  spot('shelf',l,1.39,m,1.52,2.23,.85)
  const top=[.91,1.12,1.47,.84,.89,.97,1.18,.78][n]
  if(n===1||n===5){tube(u,.52,v,.86,1.04,base);walls.push({area,x:u,z:v,w:.89,d:.89})}
  else{furniture(u,v,1.64,top+.28,.96,n===2?ink:base);block(u,top+.29,v,1.72,.08,1.06,metal)}
  drawer=new T.Group();worlds[1].add(drawer)
  function leaf(y,t,w,h,d,c){const o=block(u,y,v+t,w,h,d,c);drawer.add(o)}
  leaf(top,.51,1.32,.39,.08,ink);leaf(top,.57,.51,.058,.07,light);leaf(top-.14,.09,1.32,.06,.82,metal);leaf(top-.08,.09,.86,.09,.54,ivory);leaf(top-.023,.09,.57,.032,.17,base)
  spot('drawer',u,top,v+.5,1.58,.78,.47,1.75);spot('proof',u,top-.06,v+.96,1.49,.63,.79,1.32)
 }

 landscape(0);landscape(1)
 function enabled(id){return id==='drawer'?!pulled:id==='proof'?pulled:true}
 function show(i){
  area=i;[W,D]=i?back:front
  s.remove(worlds[1-i]);s.add(worlds[i]);backdrop(n,i)
  $('#loc span').textContent=layout[i];$('#loc b').textContent=i?'02':'01';dirty=true;focus=null;$('#tip').textContent='';$('#aim').classList.remove('hot')
 }
 function reset(){
  show(0);p.set(0,1.56,D-.46);yaw=0;pitch=-.1;opened=pulled=false
  if(drawer)drawer.position.z=0
  if(seal)seal.visible=false
  moveTo=null
 }
 reset()
 function clear(x,z){return Math.abs(x)<W-.2&&Math.abs(z)<D-.2&&!walls.some(b=>b.area===area&&Math.abs(x-b.x)<b.w/2+.16&&Math.abs(z-b.z)<b.d/2+.16)}
 function jump(id){
  if(id==='entry')id='cop'
  if(id==='desk')id=radio?'pc':pulled?'proof':'drawer'
  const q=anchors[id]
  if(!q||q.area&&!opened)return
  show(q.area)
  for(let k of [0,.3,-.3,.65,-.65,1,-1,1.5,-1.5,Math.PI]){
   let x=q.x+Math.sin(k)*q.reach,z=Math.min(D-.25,q.z+Math.cos(k)*q.reach)
   if(clear(x,z)){p.set(x,1.56,z);break}
  }
  face(id)
 }
 function mapData(){
  const items=zones.filter(q=>enabled(q.id)&&(!q.area||opened))
  const html=[front,back].map(([w,d],j)=>{
   const dot=(x,z,t)=>'<g transform="translate('+(80+x*70/w)+' '+(88+z*65/d)+')"><circle r="8" fill="'+(t?'#ffd078':'#49eede')+'"/><text y="4" font-size="11">'+t+'</text></g>'
   return '<svg viewBox="0 0 160 164" text-anchor="middle"><rect x="6" y="20" width="148" height="138" fill="#252338" stroke="#aba1bb"/><text fill="white" font-size="12" x="80" y="14">'+layout[j]+(j&&!opened?' · 未開':'')+'</text>'+items.map((q,k)=>q.area===j?dot(q.x,q.z,k+1):'').join('')+(area===j?dot(p.x,p.z,''):'')+'</svg>'
  }).join('')
  return ['<div class="maps">'+html+'</div><p>青點為目前位置。點選編號前往調查。</p>',items.map((q,k)=>[(k+1)+' '+names[q.id],q.id])]
 }
 function hit(x,y){
  const dir=new T.Vector3(x/innerWidth*2-1,1-y/innerHeight*2,.5).unproject(cam).sub(p).normalize()
  let best=18,result=null
  for(const b of zones){
   if(b.area!==area||!enabled(b.id))continue
   let lo=0,hi=best
   for(const [k,size] of [['x',b.w],['y',b.h],['z',b.d]]){
    let t=(b[k]-p[k])/(dir[k]||1e-8),dt=Math.abs(size/2/(dir[k]||1e-8))
    lo=Math.max(lo,t-dt);hi=Math.min(hi,t+dt)
   }
   if(hi<=lo)continue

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
   if(drawer&&pulled&&drawer.position.z<.87){drawer.position.z=Math.min(.87,drawer.position.z+dt*3);dirty=true}
   const k=a=>+keys.has(a),f=k('w')-k('s')+k('arrowup')-k('arrowdown')-stick[1],h=k('d')-k('a')+stick[0]
   const step=dt*2.12/Math.max(1,Math.hypot(f,h))
   yaw+=dt*1.06*(k('arrowleft')-k('arrowright'))
   let x=p.x+(h*Math.cos(yaw)-f*Math.sin(yaw))*step,z=p.z-(f*Math.cos(yaw)+h*Math.sin(yaw))*step
   if(clear(x,p.z))p.x=x
   if(clear(p.x,z))p.z=z
  }
  if(moveTo&&!paused){[yaw,pitch]=moveTo;moveTo=null}
  cam.rotation.set(pitch,yaw,0,'YXZ')
  for(let o of figures)o.rotation.y=Math.atan2(p.x-o.position.x,p.z-o.position.z)
  cam.updateMatrixWorld()
  if(!paused){
   let b=hit(innerWidth/2,innerHeight/2)
   if(focus!==b){focus=b;$('#tip').textContent=b?names[b.id]:'';$('#aim').classList.toggle('hot',!!b)}
  }
  const state=[p.x,p.z,yaw,pitch,innerWidth,innerHeight].map(v=>v.toFixed(4)).join(',')
  if(dirty||previous!==state){previous=state;dirty=false;r.render(s,cam)}
  anim=requestAnimationFrame(render)
 }
 let drag=null
 function choose(b){if(paused)return;if(!b){guide();return}if(b.id==='door'&&opened){jump('press');return}if(b.id!==focus?.id)face(b.id);use(b.id)}
 canvas.onpointerdown=e=>{if(!paused&&!drag){canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch,e.pointerId]}}
 canvas.onpointermove=e=>{
  if(!drag||drag[4]!==e.pointerId||paused)return
  moveTo=null;yaw=drag[2]+(e.clientX-drag[0])*1.88/Math.max(innerWidth,520);pitch=Math.min(.61,Math.max(-.79,drag[3]+(e.clientY-drag[1])*.94/Math.max(innerHeight,460)))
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
 window.addEventListener('keydown',e=>{if(paused)return;const k=e.key.toLowerCase();keys.add(k);if(k.startsWith('arrow')||'wasd'.includes(k))moveTo=null;if(!e.repeat&&k==='e')choose(focus);if(!e.repeat&&k==='q')guide()})
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 $('#act').onclick=()=>choose(focus);$('#scan').onclick=()=>guide()
 render(performance.now())
 addEventListener('resize',()=>{stop();dirty=true;resize()});resize();dirty=true

 function guide(){if(anchors[target]?.area===area)face(target);else jump(target)}
 return {sheets,names,reset,p,face,jump,mapData,hideActor(i){figures.forEach((o,j)=>o.visible=j!==i);dirty=true},get inside(){return !!area},get open(){return opened},get pulled(){return pulled},door(){opened=true;jump('press')},pull(){pulled=true;face('proof')},seal(){if(seal)seal.visible=true;dirty=true},pause(v){paused=v;if(v)moveTo=null;stop()},aim(id){target=id}}
}
