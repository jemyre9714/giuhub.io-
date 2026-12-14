import {loadArt} from './FieldMaterials.js?v=52';
import {makeAvatar} from './FieldAvatar.js?v=52';
// All geometry is built locally. Coordinates use metres, +Y is up.
export async function createView(T,game){
 const art=await loadArt(T);
 const {state:s}=game, host=document.querySelector('#world');
 const canvas=document.createElement('canvas'),context=canvas.getContext('webgl2',{antialias:true});
 const renderer=context?new T.WebGLRenderer({canvas,context}):softwareRenderer(T,canvas);
 renderer.setPixelRatio(Math.min(1.65,devicePixelRatio));
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 host.append(renderer.domElement);
 const camera=new T.PerspectiveCamera(55,1,.08,95);
 function resize(){
   camera.aspect=innerWidth/innerHeight;
   camera.fov=camera.aspect<.85?68:55;
   camera.updateProjectionMatrix();
   renderer.setSize(innerWidth,innerHeight);
 }
 resize();window.addEventListener('resize',resize);
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,context?12:8,context?9:6),rock=new T.DodecahedronGeometry(1),tube=new T.CylinderGeometry(.5,.5,1,12);
 const materials=new Map();
 function mesh(p,g,x,y,z,w,h,d,color){
   const map=art.surface(color,w,d);
   const key=map?color+'-'+map.uuid:color;
   if(!materials.has(key)){
     const mat=new T.MeshStandardMaterial({color:map?0xffffff:color,roughness:.84,flatShading:true});
     if(map){mat.map=map;mat.bumpMap=map;mat.bumpScale=.045;}
     materials.set(key,mat);
   }
   const b=new T.Mesh(g,materials.get(key));
   b.position.set(x,y,z);b.scale.set(w,h,d);b.castShadow=true;b.receiveShadow=true;p.add(b);return b;
 }
 const box=(p,...args)=>mesh(p,cube,...args),oval=(p,...args)=>mesh(p,sphere,...args);
 function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
 const ink=0x182033,brass=0xeeb761,white=0xf9ead0,steel=0x516576,wood=0x834936;
 let scene,player,marker,time=0,walk=0,people=[],blocks=[],focus=null,seed;
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 let preview=false,orbit=0,emotion='',speech=0;
 function figure(id,x,z){
   const p=makeAvatar(T,id,!!context,art);
   scene.add(p.root);p.root.position.set(x,0,z);people.push(p);return p;
 }
 function solid(x,z,w,h,d,color){blocks.push([x,z,w,d]);return box(scene,x,h/2,z,w,h,d,color)}
 function label(text,x,y,z,width){
   const c=document.createElement('canvas');c.width=512;c.height=112;
   const ctx=c.getContext('2d');ctx.fillStyle='#193544';ctx.fillRect(0,0,512,112);ctx.fillStyle='#ffdc99';ctx.font='bold 58px sans-serif';ctx.textAlign='center';ctx.fillText(text,256,77,488);
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
   const sign=new T.Mesh(new T.PlaneGeometry(width,width*.219),new T.MeshBasicMaterial({map}));
   scene.add(sign);sign.position.set(x,y,z);
 }
 function truck(x,z){
   blocks.push([x,z,2.65,5.9]);
   const g=group(scene,x,0,z);
   box(g,0,.81,0,2.33,.45,5.7,ink);
   box(g,0,1.62,1.85,2.49,2,1.91,0xba542d);
   box(g,0,2.12,2.821,2.26,.796,.06,0x263c49);
   box(g,0,1.21,2.84,1.27,.44,.09,steel);
   box(g,0,2.718,1.85,2.58,.13,2,white);
   for(let j=0;j<5;j++)box(g,0,1.01+.098*j,2.896,1.24,.038,.04,ink);
   box(g,0,.784,2.89,2.56,.184,.22,steel);
   box(g,0,2.14,2.869,.067,.81,.059,ink);
   for(const k of [-1,1]){
     box(g,k*1.37,2.18,2.48,.41,.045,.064,steel);
     box(g,k*1.55,2.14,2.5,.16,.36,.14,ink);
     box(g,k*.81,2.844,2.33,.31,.12,.14,0xffb322);
     for(let j=0;j<4;j++)box(g,k*1.344,1.57,-2.35+j*.62,.031,.17,.29,j%2?white:0xd4342b);
   }
   box(g,0,1.66,-1,2.57,1.35,3.67,0x345665);
   for(const k of [-1,1]){
     for(let i=0;i<6;i++)box(g,k*1.31,1.63,-2.66+i*.63,.109,1.41,.095,steel);
     box(g,k*.91,1.17,2.85,.39,.25,.08,0xffdc92);
     box(g,k*1.25,2.12,1.9,.04,.77,1.51,ink);
     for(const a of [-2,-.89,1.94]){
       mesh(g,tube,k*1.14,.54,a,1.09,.42,1.09,0x202431).rotation.z=Math.PI/2;
       mesh(g,tube,k*1.37,.54,a,.54,.05,.54,steel).rotation.z=Math.PI/2;
     }
   }
 }
 function build(){
   for(const p of people)p.root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
   if(scene)scene.traverse(o=>{if(o.material?.map&&(!o.material.map.userData.rgba||o.material.userData.portrait)){o.material.map.dispose();o.material.dispose();o.geometry.dispose()}});
   scene=new T.Scene();people=[];blocks=[];seed=83;focus=null;
   const office=s.site===1,road=s.site===2;
   const sky=office?0xf6d7ae:road?0xf7b08a:0xb8dce4;
   scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,office?.019:.034);
   scene.add(new T.HemisphereLight(0xfff3de,0x9594a2,1.74));
   const sun=new T.DirectionalLight(road?0xffaf68:0xffe0ac,2.35);
   sun.position.set(-9,14,-6);sun.castShadow=true;
   Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});sun.shadow.camera.updateProjectionMatrix();
   sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.024;scene.add(sun);
   if(context)box(scene,0,-.105,0,86,.2,86,office?0x945d42:0x897862).castShadow=false;
   else for(let i=-8;i<8;i++)for(let j=-8;j<8;j++)box(scene,2*i+1,-.105,2*j+1,2,.2,2,office?0x945d42:0x897862);
   if(office){
     for(let i=-11;i<=11;i++)box(scene,0,0,i,25,.007,.018,wood);
     for(let i=-5;i<5;i++)box(scene,0,.01,2*i+1,4.2,.02,2,0x234557);
     for(const k of [-1,1]){
       box(scene,k*2,.024,0,.045,.012,20,brass);
       box(scene,k*12,3,0,.25,6,28,0x7e8b80);
       for(let j=-8;j<=10;j+=3){
         box(scene,k*11.8,3,j,.12,3.6,2.68,0xffe4b0);
         for(let i=0;i<7;i++)box(scene,k*11.68,1.5+i*.49,j,.19,.079,2.68,wood);
       }
     }
     box(scene,0,3,-10.7,25,6,.45,0x335968);
     box(scene,0,3.5,13,25,7,.4,0x335968);
     label('第三河川局　檔案室',0,3.91,-10.45,6);
     for(let i=-4;i<=4;i++){
       const x=i*2.18;
       solid(x,-9,2.05,3,.86,wood);
       for(let j=0;j<4;j++){
         box(scene,x,.18+.71*j,-8.51,2.06,.095,.23,0x512e27);
         for(let k=0;k<8;k++)box(scene,x-.79+k*.218,.48+.71*j,-8.51,.184,.45+.15*random(),.27,[0x1f3a45,0xa85942,0xd1b282][Math.floor(random()*3)]);
       }
     }
     for(const x of [-7,7]){
       solid(x,4,3,1,1.4,wood);
       box(scene,x,1.05,4,3.15,.12,1.52,0x412527);
       box(scene,x,1.42,4,.92,.68,.2,ink);
     }
   }else{
     for(let i=0;i<38;i++){
       const a=i*2.4,r=23+random()*16,h=4+random()*10;
       mesh(scene,rock,Math.sin(a)*r,-1,Math.cos(a)*r,10,h,9,i%2?0x42635f:0x355465);
     }
     for(let i=-10;i<10;i++)box(scene,0,0,2*i+1,road?7:5,.02,2,road?0x50505a:0xb69977);
     // Quarry perimeter: wire fence, power line, vegetation and layered foothills.
     for(let k=-1;k<=1;k+=2){
       for(let j=0;j<24;j++){
         const x=k*(12+random()*7),z=22*random()-12;
         const h=2.4+random()*3;
         mesh(scene,tube,x,h/2,z,.23,h,.23,0x614737);
         for(let m=0;m<3;m++)mesh(scene,rock,x+random()-.5,h+m*.61,z+random()-.5,1.54-m*.24,1.37,1.38-m*.14,[0x25483c,0x385b42,0x64753c][m]);
       }
       for(let i=0;i<3;i++){
         const z=-10+i*10;
         mesh(scene,tube,11*k,3.4,z,.24,6.8,.24,steel);
         box(scene,11*k,6.16,z,2.4,.15,.19,wood);
         for(const dx of [-.87,0,.87]){
           box(scene,11*k+dx,6.36,z,.15,.34,.15,ink);
           if(i<2)for(let n=0;n<5;n++){
             const wire=box(scene,11*k+dx,6.44-.36*Math.sin((n+.5)*Math.PI/5),z+2*n+1,.025,.025,2.07,ink);
             wire.rotation.x=.11*Math.cos((n+.5)*Math.PI/5);
           }
         }
       }
     }
     for(let i=0;i<220;i++){
       const x=random()*32-16,z=random()*32-16;
       if(Math.abs(x)<3.5)continue;
       const r=.06+random()*.17;
       mesh(scene,rock,x,.03,z,r,r*.55,r*.88,i%2?0x746654:0x9a8c77).castShadow=false;
     }
     for(const k of [-1,1]){
       for(let i=-5;i<=5;i++){
         box(scene,k*10,.69,2*i,.17,1.42,.17,wood);
         if(road)box(scene,k*3,.021,2*i,.09,.015,1.31,0xffd887);
       }
       for(const h of [.43,1.08])box(scene,k*10,h,0,.11,.14,21,wood);
     }
     for(const [x,z] of [[-7,-8],[7,-11],[-13,3]]){
       mesh(scene,rock,x,-.4,z,5,4.32,4,0x776657);
       for(let i=0;i<40;i++){
         const a=i*2.4,r=3.86*random();
         mesh(scene,rock,x+Math.cos(a)*r,3.53-r*.79,z+Math.sin(a)*r,.82,.73,.91,i%2?0x998571:0x706256);
       }
       blocks.push([x,z,7.6,6.1]);
     }
     for(let j=0;j<3;j++){
       const x=-8.5+j*1.15;
       solid(x,5.6,1,1.1,1,wood);
       for(const k of [-1,1])box(scene,x+k*.36,.56,6.11,.055,1.11,.038,steel);
     }
     if(road){
       truck(-6,-5.7);
       for(let i=0;i<5;i++){
         const x=-3+i*1.5;
         mesh(scene,tube,x,.39,-8,.5,.78,.5,0xe96222);
         box(scene,x,.49,-8,.51,.14,.51,white);
       }
     }else{
       solid(6,-7.49,5.1,3.45,3.2,0x346477);
       box(scene,6,3.55,-7.5,5.66,.24,3.95,0x284054);
       box(scene,6,2,-5.84,3.88,1.36,.1,ink);
       for(let j=0;j<5;j++)box(scene,4.08+j*.96,2,-5.74,.053,1.43,.08,steel);
       box(scene,6,1.26,-5.7,4.19,.088,.34,white);
       box(scene,6,2.72,-5.51,4.52,.092,1.04,0x74352b).rotation.x=.13;
       for(const x of [3.6,8.4])mesh(scene,tube,x,1.68,-5.81,.109,3.36,.109,steel);
       label('漢臨企業　值班室',6,3,-5.72,3.63);
       for(const k of [-1,1])solid(k*3.2,-4.9,.48,3.68,.48,steel);
       box(scene,0,3.6,-4.9,6.85,.41,.47,0x97412e);
       truck(7,5.4);
     }
   }
   for(const t of game.targets()){
     const {x,z,id}=t;
     if(t.person){figure(id,x,z);blocks.push([x,z,.68,.68]);continue}
     if(id===0||id===5){
       for(const k of [-1,1])box(scene,x+k*.82,.89,z,.12,1.78,.15,wood);
       box(scene,x,1.4,z,2.11,.98,.14,white);
       label(id===0?'扣押公告':'暫停清運',x,1.44,z+.085,2);
       blocks.push([x,z,2.1,.3]);
     }else{
       solid(x,z,2,1,.96,id===2?steel:wood);
       box(scene,x,1.04,z,2.11,.09,1.04,ink);
       for(let j=0;j<4;j++)box(scene,x,1.112+j*.037,z,.6,.033,.42,j===3?brass:white).rotation.y=.09*j;
       if(id===2)for(let j=0;j<3;j++)box(scene,x,.18+j*.31,z+.49,1.9,.26,.044,0x829797);
     }
   }
   player=figure(6,0,8);
   marker=mesh(scene,rock,0,0,0,.148,.223,.148,0xffbd30);
   marker.material.emissive.setHex(0xf17500);marker.castShadow=false;
 }
 const tag=document.querySelector('#tag'),look=new T.Vector3();
 function draw(dt,moving,target){
   time+=dt;
   const dx=s.x-player.root.position.x,dz=s.z-player.root.position.z;
   const distanceMoved=Math.hypot(dx,dz);
   const stepping=moving&&distanceMoved>1e-5&&!preview&&!focus;
   if(stepping)walk+=distanceMoved*Math.PI/.52;
   player.root.position.set(s.x,0,s.z);
   const ux=Math.sin(s.yaw),uz=-Math.cos(s.yaw);
   if(preview||focus?.person){
     const actor=preview?player:people.find(p=>p.id===focus.id);
     const a=preview?-s.yaw:Math.atan2(s.x-focus.x,s.z-focus.z);
     const {x,z}=actor.root.position;
     const d=preview?Math.max(2.54,1.01/camera.aspect):Math.max(1.15,.69/camera.aspect);
     camera.position.set(x+Math.sin(a)*d,1.69,z+Math.cos(a)*d);
     look.set(x,preview?.97:1.55,z);
   }else if(focus){
     const a=Math.atan2(s.x-focus.x,s.z-focus.z),h=focus.person?1.52:1.2;
     camera.position.set(focus.x+Math.sin(a)*2.64,h+.48,focus.z+Math.cos(a)*2.64);
     look.set(focus.x,h-.41,focus.z);
   }else{
     let distance=4.65;
     for(let i=.5;i<distance;i+=.16){
       const x=s.x-ux*i,z=s.z-uz*i;
       if(Math.abs(x)>10.9||z< -9.96||z>11.6||blocks.some(([a,b,w,d])=>Math.abs(a-x)<w/2+.1&&Math.abs(b-z)<d/2+.1&&Math.max(w,d)>2.4)){
         distance=Math.max(.72,i-.2);break;
       }
     }
     camera.position.set(s.x-ux*distance,2.36+distance*.225,s.z-uz*distance);
     look.set(s.x+ux*1.75,1.12,s.z+uz*1.75);
   }
   for(const p of people){
     const selected=focus?.person&&p.id===focus.id;
     p.root.visible=preview?p===player:focus?!!selected:true;
     const yaw=p!==player?Math.atan2(s.x-p.root.position.x,s.z-p.root.position.z)
       :preview?orbit-s.yaw:stepping?Math.atan2(dx,dz):Math.PI-s.yaw;
     const delta=yaw-p.root.rotation.y;
     p.root.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(preview||selected?1:1-Math.exp(-16*dt));
     p.animate(time,walk,p===player&&stepping,selected&&time<speech,selected?emotion:'');
   }
   camera.lookAt(look);camera.updateMatrixWorld();
   tag.hidden=true;marker.visible=!!target&&!focus&&!preview;
   if(marker.visible){
     marker.position.set(target.x,2.42+.09*Math.sin(time*3),target.z);
     marker.rotation.y=time*2;
     const q=marker.position.clone().project(camera);
     if(q.z<1&&q.z>0&&Math.abs(q.x)<.8&&q.y<.58){
       tag.hidden=false;tag.style.left=(q.x+1)*50+'%';tag.style.top=(1-q.y)*50-4+'%';tag.textContent=target.name;
     }
   }
   renderer.render(scene,camera);
 }
 return {build,draw,focus:t=>{focus=t},blocks:()=>blocks,
   portrait:on=>{preview=on;orbit=0},turn:delta=>{orbit+=delta},
   speak:(mood,length)=>{emotion=mood;speech=time+Math.min(6,length*.105)}
 };
}
// Perspective rasterizer for browsers without WebGL2. Uses the same scene graph.
function softwareRenderer(T,canvas){
 const ctx=canvas.getContext('2d'),vp=new T.Matrix4(),m=new T.Matrix4(),sun=new T.Vector3(-.5,.8,-.32);
 const normal=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),point=new T.Vector3(),nmat=new T.Matrix3();
 let w,h,frame,depth,last=0;
 const labels=[];
 function setSize(width,height){
   const scale=Math.min(1,1400/width,960/height);
   w=canvas.width=Math.round(width*scale);h=canvas.height=Math.round(height*scale);
   frame=ctx.createImageData(w,h);depth=new Float32Array(w*h);
 }
 function triangle(a,b,c,r,g,blue,map,uv,ia,ib,ic,lum){
   const ax=a.x,ay=a.y,bx=b.x,by=b.y,cx=c.x,cy=c.y;
   const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
   if(area>=-.001)return;
   const x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.ceil(Math.max(ax,bx,cx)));
   const y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.ceil(Math.max(ay,by,cy)));
   const data=frame.data;
   for(let y=y0;y<=y1;y++){
     for(let x=x0;x<=x1;x++){
       const l=((x-ax)*(cy-ay)-(y-ay)*(cx-ax))/area;
       if(l<0||l>1)continue;
       const k=((bx-ax)*(y-ay)-(by-ay)*(x-ax))/area;
       if(k<0||k+l>1)continue;
       const z=a.z+l*(b.z-a.z)+k*(c.z-a.z),i=y*w+x;
       if(z<=depth[i])continue;
       const p=i*4;
       if(map){
         const wa=(1-k-l)*a.z,wb=l*b.z,wc=k*c.z;
         const tx=(wa*uv[ia*2]+wb*uv[ib*2]+wc*uv[ic*2])*map.repeat.x/z;
         const ty=(wa*uv[ia*2+1]+wb*uv[ib*2+1]+wc*uv[ic*2+1])*map.repeat.y/z;
         const tw=map.image.width,th=map.image.height;
         const at=4*((Math.floor(tx*tw)%tw)+tw*(Math.floor((1-ty+map.repeat.y)*th)%th));
         const source=map.userData.rgba;
         if(source[at+3]<128)continue;
         data[p]=source[at]*lum;data[p+1]=source[at+1]*lum;data[p+2]=source[at+2]*lum;
       }else{data[p]=r;data[p+1]=g;data[p+2]=blue;}
       data[p+3]=255;depth[i]=z;
     }
   }
 }
 function render(scene,camera){
   const now=performance.now();if(now-last<33)return;last=now;
   scene.updateMatrixWorld();vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   const sky=scene.background.getHex(),sr=sky>>16,sg=sky>>8&255,sb=sky&255;
   new Uint32Array(frame.data.buffer).fill((255<<24)|(sb<<16)|(sg<<8)|sr);
   depth.fill(0);labels.length=0;
   scene.traverseVisible(o=>{
     if(!o.isMesh)return;
     m.multiplyMatrices(vp,o.matrixWorld);
     const e=m.elements,geo=o.geometry,attr=geo.attributes.position,idx=geo.index?.array;
     const points=geo.userData.screen??=Array.from({length:attr.count},()=>new T.Vector3());
     for(let i=0;i<points.length;i++){
       point.fromBufferAttribute(attr,i);
       const z=e[3]*point.x+e[7]*point.y+e[11]*point.z+e[15];
       points[i].copy(point).applyMatrix4(m);
       points[i].set((1+points[i].x)*w/2,(1-points[i].y)*h/2,z>.05?1/z:-1);
     }
     if(o.material.map&&!o.material.map.userData.rgba){
       if(points[0].z>0&&points[1].x>points[0].x)labels.push([o.material.map.image,...points]);
       return;
     }
     const color=o.material.color.getHex(),r=color>>16,g=color>>8&255,b=color&255;
     nmat.getNormalMatrix(o.matrixWorld);
     const count=idx?idx.length:attr.count;
     for(let i=0;i<count;i+=3){
       const ia=idx?idx[i]:i,ib=idx?idx[i+1]:i+1,ic=idx?idx[i+2]:i+2;
       const a=points[ia],bb=points[ib],c=points[ic];
       if(a.z<0||bb.z<0||c.z<0||Math.max(a.x,bb.x,c.x)<0||Math.min(a.x,bb.x,c.x)>w||Math.max(a.y,bb.y,c.y)<0||Math.min(a.y,bb.y,c.y)>h)continue;
       point.fromBufferAttribute(attr,ia);
       u.fromBufferAttribute(attr,ib).sub(point);v.fromBufferAttribute(attr,ic).sub(point);
       if(o.material.userData.toon)normal.fromBufferAttribute(geo.attributes.normal,ia).add(u.fromBufferAttribute(geo.attributes.normal,ib)).add(v.fromBufferAttribute(geo.attributes.normal,ic));
       else normal.crossVectors(u,v);
       const diffuse=normal.applyNormalMatrix(nmat).dot(sun);
       const light=o.material.userData.toon?(diffuse<-.45?.72:diffuse<.14?.93:1.09):.76+.42*diffuse;
       const fog=Math.min(.88,(1/a.z)*.018);
       triangle(a,bb,c,r*light*(1-fog)+sr*fog,g*light*(1-fog)+sg*fog,b*light*(1-fog)+sb*fog,o.material.map,geo.attributes.uv?.array,ia,ib,ic,o.material.userData.portrait?1:light);
     }
   });
   ctx.putImageData(frame,0,0);
   for(const [img,a,b,c] of labels){
     const x=Math.floor((a.x+b.x)/2),y=Math.floor((a.y+c.y)/2);
     if(x>=0&&x<w&&y>=0&&y<h&&depth[y*w+x]<=a.z+.003)ctx.drawImage(img,a.x,a.y,b.x-a.x,c.y-a.y);
   }
 }
 return {domElement:canvas,setSize,render,setPixelRatio(){},shadowMap:{}};
}
