// All geometry is built locally. Coordinates use metres, +Y is up.
export function createView(T,game){
 const {state:s}=game, host=document.querySelector('#world');
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false});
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
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,9),rock=new T.DodecahedronGeometry(1),tube=new T.CylinderGeometry(.5,.5,1,12);
 const materials=new Map();
 function mesh(p,g,x,y,z,w,h,d,color){
   if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.81,flatShading:true}));
   const b=new T.Mesh(g,materials.get(color));
   b.position.set(x,y,z);b.scale.set(w,h,d);b.castShadow=true;b.receiveShadow=true;p.add(b);return b;
 }
 const box=(p,...args)=>mesh(p,cube,...args),oval=(p,...args)=>mesh(p,sphere,...args);
 function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
 const ink=0x182033,brass=0xeeb761,white=0xf9ead0,steel=0x516576,wood=0x834936;
 let scene,player,marker,time=0,walk=0,people=[],blocks=[],focus=null,seed;
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 function figure(id,x,z){
   const root=group(scene,x,0,z),body=group(root),limbs=[];
   const [coat,hair,tie]=[[0x263856,0x34232a,0x9b3042],[0x7a3131,0x241e24,brass],[0x226069,0x96938a,0x15304a],[0x883d57,0x4e2926,white],[0xd28125,0x2c2020,ink],[0x583556,0x20182b,0xeed4a7],[0x193249,0x251826,0x36c6ba]][id];
   const skin=id===4?0xb97550:0xe6ac82;
   const head=group(body,0,1.69,0);
   oval(head,0,0,0,.213,.263,.204,skin);
   oval(head,0,.12,-.045,.239,.215,.235,hair);
   box(head,0,.035,-.132,.395,.23,.16,hair);
   for(let i=-3;i<=3;i++){
     const lock=oval(head,i*.052,.183-Math.abs(i)*.023,.137,.067,.125,.072,hair);
     lock.rotation.z=.68;
   }
   for(const side of [-1,1]){
     oval(head,side*.21,-.022,0,.036,.059,.042,skin);
     oval(head,side*.085,-.012,.189,.041,.024,.013,white);
     oval(head,side*.081,-.012,.201,.017,.023,.011,ink);
     box(head,side*.086,.028,.199,.094,.015,.012,hair).rotation.z=side*.14;
     if(id===2||id===1)box(head,side*.094,-.008,.213,.16,.07,.018,id===1?ink:0x668794);
     if(id===5||id===6)oval(head,side*.221,-.087,.014,.016,.035,.016,brass);
   }
   oval(head,0,-.061,.197,.023,.032,.023,skin);
   box(head,0,-.128,.179,.071,.011,.013,0x8c4b40);
   if(id===2)oval(head,0,-.111,.179,.085,.025,.025,hair);
   if(id===4){
     oval(head,0,.19,0,.27,.19,.265,0xffb21f);
     oval(head,0,.118,.048,.29,.035,.318,0xffc343);
   }
   if(id===5||id===6){
     oval(head,0,.212,-.208,.103,.104,.11,tie);
     oval(head,0,-.026,-.295,.125,.327,.115,hair).rotation.x=.29;
   }
   if(id===3)oval(head,0,.04,-.119,.26,.318,.192,hair);
   mesh(body,tube,0,1.45,0,.17,.22,.17,skin);
   mesh(body,tube,0,1.19,0,.556,.55,.346,coat);
   oval(body,0,1.37,0,.32,.113,.188,coat);
   box(body,0,1.302,.166,.188,.293,.028,white);
   box(body,0,1.266,.19,.056,.26,.025,tie);
   box(body,0,.93,0,.471,.07,.327,ink);
   box(body,.19,1.283,.149,.081,.097,.021,brass);
   if(id===6){
     box(body,0,1.193,-.191,.355,.399,.153,0x844a32);
     box(body,0,1.244,-.284,.37,.167,.058,0xb86a42);
     box(body,0,1.191,-.317,.064,.081,.026,brass);
     box(body,0,1.43,0,.47,.103,.364,tie);
   }
   for(const side of [-1,1]){
     box(body,side*.134,1.295,.174,.092,.335,.033,id===4?white:coat).rotation.z=-side*.37;
     const arm=group(body,side*.31,1.36,0),leg=group(body,side*.133,.921,0);
     arm.rotation.z=side*.084;
     mesh(arm,tube,0,-.245,0,.167,.534,.184,coat);
     oval(arm,0,0,0,.097,.105,.101,coat);
     box(arm,0,-.513,0,.139,.054,.145,white);
     oval(arm,0,-.594,.014,.071,.099,.078,skin);
     if(side===1&&id===6)box(arm,.054,-.61,0,.05,.271,.32,0xb27844);
     mesh(leg,tube,0,-.389,0,.209,.823,.233,id===4?steel:ink);
     box(leg,0,-.83,.039,.201,.164,.319,0x261f2a);
     limbs.push({arm,leg,side});
   }
   const person={id,root,body,head,limbs};people.push(person);return person;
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
   if(scene)scene.traverse(o=>{if(o.material?.map){o.material.map.dispose();o.material.dispose();o.geometry.dispose()}});
   scene=new T.Scene();people=[];blocks=[];seed=83;focus=null;
   const office=s.site===1,road=s.site===2;
   const sky=office?0xf6d7ae:road?0xf7b08a:0xb8dce4;
   scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,office?.019:.034);
   scene.add(new T.HemisphereLight(0xfff3de,0x9594a2,1.74));
   const sun=new T.DirectionalLight(road?0xffaf68:0xffe0ac,2.35);
   sun.position.set(-9,14,-6);sun.castShadow=true;
   Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});sun.shadow.camera.updateProjectionMatrix();
   sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.024;scene.add(sun);
   box(scene,0,-.105,0,86,.2,86,office?0x945d42:0x897862).castShadow=false;
   if(office){
     for(let i=-11;i<=11;i++)box(scene,0,0,i,25,.007,.018,wood);
     box(scene,0,.01,0,4.2,.02,20,0x234557);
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
     box(scene,0,0,0,road?7:5,.02,43,road?0x50505a:0xb69977);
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
   time+=dt;walk+=dt*10;
   player.root.position.set(s.x,0,s.z);
   player.root.rotation.y=Math.PI-s.yaw;
   for(const p of people){
     const active=p===player&&moving;
     if(p!==player)p.root.rotation.y=Math.atan2(s.x-p.root.position.x,s.z-p.root.position.z);
     p.body.position.y=active?.045*Math.abs(Math.sin(walk)):.009*Math.sin(time*2+p.id);
     p.head.rotation.y=Math.sin(time*1.6+p.id)*.085;
     const talking=focus?.person&&p.id===focus.id;
     p.head.rotation.x=talking?.082*Math.sin(time*5):0;
     for(const {side,arm,leg} of p.limbs){
       leg.rotation.x=active?side*.58*Math.sin(walk):0;
       arm.rotation.x=talking&&side===1?-.91+.22*Math.sin(time*4):-leg.rotation.x*.69;
     }
   }
   const ux=Math.sin(s.yaw),uz=-Math.cos(s.yaw);
   player.root.visible=!focus;
   if(focus){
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
   camera.lookAt(look);camera.updateMatrixWorld();
   tag.hidden=true;marker.visible=!!target&&!focus;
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
 return {build,draw,focus:t=>{focus=t},blocks:()=>blocks};
}
