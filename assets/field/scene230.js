import * as T from './three.js';
const dark=0x243445,wood=0xb26d43,gold=0xf1aa46,paper=0xffedd1,red=0xcc3c30,blue=0x326c83;
export function stage(host){
 const r=new T.WebGLRenderer({antialias:true}),canvas=r.domElement;
 host.prepend(canvas);
 r.setPixelRatio(Math.min(1.6,devicePixelRatio));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
 const camera=new T.PerspectiveCamera(44,1,.1,80),cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,24),ball=new T.SphereGeometry(.5,12,10),mats=new Map();
 const art=[];
 let sealed=false,scene,pts,drag,angle=0,tilt=.44,dist=1,cx=0,cz=0;
 function part(x,y,z,w,h,d,c,geo=cube,light=false){
  let key=c+'-'+light;
  if(!mats.has(key))mats.set(key,light?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.76}));
  const mesh=new T.Mesh(geo,mats.get(key));mesh.position.set(x,y,z);mesh.scale.set(w,h,d);scene.add(mesh);mesh.castShadow=!light;mesh.receiveShadow=true;return mesh;
 }
 function table(x,z,w,c=wood){
  for(let i of [-1,1])for(let j of [-1,1])part(x+i*(w/2-.11),.46,z+j*.36,.1,.92,.1,dark);
  part(x,.96,z,w,.12,1,c);
 }
 function pile(x,y,z){
  for(let j=0;j<6;j++)part(x,y+.045*j,z,.65,.043,.47,[paper,blue,gold][j%3]).rotation.y=j*.12;
 }
 function crate(x,y,z,c=wood){
  part(x,y+.53,z,1.42,1.06,1.16,c);
  for(let dx of [-.6,.6])part(x+dx,y+.53,z,.09,1.1,1.2,dark);
  part(x,y+.64,z+.59,.21,.8,.03,red);part(x,y+1.08,z,.21,.03,1.17,red);
  part(x+.33,y+.68,z+.59,.32,.18,.02,paper)
 }
 function plant(x,z){
  part(x,.27,z,.53,.54,.53,wood,round);
  for(let i=-2;i<=2;i++)part(x+i*.13,.88,z+Math.sin(i)*.16,.28,1,.3,i%2?0x418163:0x649864,ball).rotation.z=-i*.38
 }
 function cabinet(x,z,c){
  part(x,1,z,1.45,2,.88,c);
  for(let i=0;i<4;i++){
   part(x,.28+i*.48,z+.46,1.34,.42,.05,c);
   part(x,.31+i*.48,z+.5,.38,.08,.05,gold)
  }
 }
 function build(n){sealed=false;
  scene?.children.forEach(o=>o.shadow?.dispose());scene=new T.Scene();r.setClearColor(0x172438);
  scene.add(new T.HemisphereLight(0xfff4e4,0xb6cce4,1.72));
  const sun=new T.DirectionalLight(0xffe4bd,2.6);sun.position.set(-4,8,4);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-8});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00045;scene.add(sun);
  const wall=[0x557970,0x426278,0x385663,0xe6b484,0x6f5146][n];
  part(0,-.18,0,11,.3,7,dark);
  const [page,q,floor]=[[7,2,0x976849],[7,3,0x434954],[8,0,0x746956],[8,1,0x938582],[8,2,0x34465f]][n]
  const step=[.35,1.4,.7,1,.5][n]
  for(let j=0;j<7/step;j++)part(0,-.03,(j+.5)*step-3.5,10.98,.06,step-.012,floor+(j%3)*0x040404)
  const back=part(0,2.15,-3.5,11,4.3,.15,wall)
  const set=()=>{if(!back.parent||back.parent!==scene)return
    back.material=art[n];draw()}
  if(art[n])set()
  else {
   const img=new Image()
   img.onload=()=>{
    const t=new T.CanvasTexture(img)
    t.colorSpace=T.SRGBColorSpace;t.repeat.set(.495,.49);t.offset.set(q%2*.5+.002,q>1?.005:.505)
    art[n]=new T.MeshBasicMaterial({map:t});set()
   }
   img.src="../../plate230-"+page+".webp"
  }
  for(const f of [-1,1]){
    const depth=[3.7,1.5,2.4,.6,5][n]
    part(f*5.4,2.15,-3.5+depth/2,.16,4.3,depth,wall)
    if(n===1)for(let j=0;j<6;j++)part(f*2.2,.012,j*.54+.32,.09,.024,.32,gold)
    if(n===2)part(f*5.15,2.1,-1.2,.25,4.2,.25,dark)
    if(n===3){part(f*5,2,-2.7,.4,4,.4,wall);for(let j=0;j<3;j++)part(f*4.9,.09+j*.18,-2-j*.27,.95,.18,.27,dark)}
    if(n===4)for(let j=0;j<5;j++)part(f*5.24,2,-2.8+j,.17,4,.09,wood)
  }
  part(0,4.22,-3.28,11,.16,.33,dark);
  pts=[[-3.3,1.45,.7],[0,1.9,-.9],[3.35,1.6,.55]];
  if(n===0){
   part(-3.3,.34,.3,2.6,.65,3.5,wood);part(-3.3,.78,.3,2.55,.29,3.45,paper);
   part(-3.3,.97,.86,2.58,.23,2.35,blue);part(-3.3,1,-.94,1.6,.26,.69,paper);
   part(-3.3,.99,1.48,2.59,.23,.12,gold);
   cabinet(0,-1,wood);pts[1][1]=2.38;part(0,2.26,-1,.7,.5,.7,paper,round);
   table(3.3,.5,2.5);pile(3,1.06,.53);part(3.9,1.06,.65,.7,.04,.54,paper);
   plant(4.6,-2);plant(-1.6,-2.5);part(0,.015,1.8,3.3,.03,2.4,0xa34f41)
  }else if(n===1){
   for(let x of [-2.5,2.5]){part(x,1.85,-1,.24,3.7,.35,red);part(x,.52,-1,.3,.18,2,gold)}
   part(0,.84,-1,4.3,.8,1.97,red);part(0,1.49,-1,2.55,.75,1.79,0x223546);part(0,1.9,-1,2.65,.12,1.95,red);
   for(let x of [-1.4,1.4])for(let z of [-2,0])for(let [d,c] of [[.98,0x171e29],[.55,0xd1d5d5]])part(x,.52,z,d,d>.6?.34:.38,d,c,round).rotation.x=Math.PI/2;
   part(0,1.52,-.1,.12,.75,.07,red);
   for(let i=0;i<4;i++){part(3.35,.22+i*.41,.54,1.35,.38,1.35,0x171d26,round);part(-3.4,.26+i*.28,.65,1.45,.26,.87,red);part(-3.4,.28+i*.28,1.1,.93,.05,.08,dark)}
   part(-3.4,1.26,.65,1.56,.11,1,dark);table(-4,-2,2.1);pts[1][1]=2.3
  }else if(n===2){
   for(let x of [-4,-2,2,4]){for(let y of [0,1.4,2.8]){part(x,y+.08,-2.51,2,.14,1.56,gold);crate(x,y+.16,-2.5)}
    for(let j of [-.93,.93])part(x+j,2,-1.8,.1,4,.1,dark)}
   crate(-3.3,0,.7);cabinet(0,-.9,blue);pts[1][1]=2.28;table(3.35,.55,2.4);pile(3.35,1.07,.55);
   for(let x of [-1.45,1.45])part(x,.02,1,.08,.02,4,gold)
  }else if(n===3){
   part(-3.3,1.67,-1,2.5,3.34,.3,dark);part(-3.3,1.55,-.82,2.13,3.1,.18,wood);part(-3.3,1.8,-.7,.75,1,.04,paper);part(-2.5,1.31,-.67,.15,.15,.15,gold,ball);
   part(0,1.7,-1.4,3,3.4,.34,0xe0c7a5);
   for(let i=0;i<10;i++)part(Math.sin(i*4)*.7,3-i*.12,-1.22,.4,1.1+i*.08,.05,0x796453,ball);
   part(3.35,1.3,.3,2.7,1.85,.16,wood);for(let x of [2.25,4.45])part(x,.6,.32,.1,1.2,.16,dark);
   for(let x of [2.62,3.36,4.1]){part(x,1.3,.41,.67,1.33,.04,paper);part(x,1.8,.45,.43,.1,.03,red)}
   plant(-4.5,1);plant(1.9,-2);pts[0][2]=-.7
  }else{
   for(let x of [-4,-2,2,4])cabinet(x,-2.7,wood);
   cabinet(-3.3,.7,blue);pts[0][1]=2.26;
   for(let [x,z] of [[0,-.9],[3.35,.55]]){
    table(x,z,2.9);pile(x+.73,1.05,z);part(x,.54,z+.3,2.75,.85,.3,wood);
    part(x-.45,1.45,z,1.12,.74,.12,dark);part(x-.45,1.45,z+.07,1,.63,.02,0x699bad,cube,true);part(x-.45,1.2,z,.12,.4,.1,dark)
   }
   plant(-1.86,-1)
  }
  r.shadowMap.needsUpdate=true;reset()
 }
 function draw(){
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  camera.aspect=w/h;camera.updateProjectionMatrix();
  const radius=Math.max(10.6,14.7/camera.aspect)*dist;
  camera.position.set(cx+Math.sin(angle)*radius*Math.cos(tilt),1.25+radius*Math.sin(tilt),cz+Math.cos(angle)*radius*Math.cos(tilt));
  camera.lookAt(cx,1.25,cz);r.render(scene,camera);
  host.querySelectorAll('.pin').forEach((b,i)=>{
   const v=new T.Vector3(...pts[i]).project(camera);b.style.left=(v.x+1)*50+'%';b.style.top=(1-v.y)*50+'%';b.hidden=Math.abs(v.x)>.94||Math.abs(v.y)>.9
  })
 }
 function reset(){cx=cz=angle=0;tilt=.39;dist=1;draw()}
 function focus(i){[cx,,cz]=pts[i];angle=-cx*.075;tilt=.27;dist=.46;draw()}
 function move(dx,dz){cx=Math.max(-4,Math.min(4,cx+dx));cz=Math.max(-2,Math.min(2,cz+dz));dist=.63;draw()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
 canvas.onpointermove=e=>{if(!drag)return;angle=Math.max(-.88,Math.min(.88,angle+(drag[0]-e.clientX)/160));tilt=Math.max(.13,Math.min(.92,tilt+(e.clientY-drag[1])/170));drag=[e.clientX,e.clientY];draw()};
 canvas.onlostpointercapture=()=>drag=null;
 const observer=new ResizeObserver(()=>{drag=null;if(!host.clientWidth||!host.clientHeight)return;r.setSize(host.clientWidth,host.clientHeight,false);if(scene)draw()});observer.observe(host);
 function seal(){if(sealed)return;sealed=true;part(0,1,-.47,.21,1.9,.04,red);part(0,1,-.44,.14,.26,.04,paper);draw()}
 return {build,reset,move,focus,seal}
}
