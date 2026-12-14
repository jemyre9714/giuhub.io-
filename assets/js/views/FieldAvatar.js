import {sculptFace} from './FieldMaterials.js?v=49';
// Sculpted cross sections: height, width radius, depth radius, forward, lateral.
export function makeAvatar(T,id,gpu,art){
 const girl=id===3||id===5||id===6,hero=id===6;
 const [coat,hair,shine,accent,iris]=[
 [0x233557,0x261f33,0x504560,0x993850,0x587bab],
 [0x812d39,0x211e2a,0x493741,0xdfa554,0x775039],
 [0x21515a,0x727085,0xc7c4ce,0x1d303f,0x547575],
 [0x763451,0x552432,0xa95055,0xf2bf80,0x956532],
 [0xc16b22,0x311f22,0x5f3930,0x28414b,0xad733b],
 [0x543769,0x231f3b,0x5b4872,0xd8ae63,0x995889],
 [0x193254,0x211e3e,0x544e85,0x19bfb3,0x178e98]
 ][id];
 const skin=id===4?0xe2a078:id===1?0xeeb081:0xffdcc5,ink=0x181326,gold=0xffc56a,ivory=0xfff5e1;
 const node=(p,x=0,y=0,z=0)=>{const g=new T.Group();if(p)p.add(g);g.position.set(x,y,z);return g};
 const root=node(),body=node(root),head=node(body,0,1.695,0),limbs=[],tails=[];
 const mats=new Map(),ball=new T.SphereGeometry(1,gpu?20:10,gpu?13:7);
 function part(p,geo,c){
   if(!mats.has(c)){
     const mat=new T.MeshToonMaterial({color:c});
     mat.emissive.setHex(c).multiplyScalar(c===skin||c===ivory?.36:.18);
     mat.userData.toon=true;mats.set(c,mat);
   }
   const o=new T.Mesh(geo,mats.get(c));p.add(o);o.castShadow=true;return o;
 }
 function ell(p,c,x,y,z,w,h,d,rz=0){
   const o=part(p,ball,c);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=rz;return o;
 }
 function shape(p,c,rows,n=gpu?20:12){
   const pos=[],faces=[];
   rows.forEach(([y,w,d,z=0,x=0],i)=>{
     for(let j=0;j<n;j++){
       const a=2*Math.PI*j/n;
       pos.push(x+w*Math.sin(a),y,z+d*Math.cos(a));
       if(i){
         const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;
         faces.push(a,b,a+n,b,b+n,a+n);
       }
     }
   });
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(faces);geo.computeVertexNormals();
   return part(p,geo,c);
 }
 function line(p,c,r,...points){
   const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
   return part(p,new T.TubeGeometry(curve,gpu?12:6,r,gpu?7:4,false),c);
 }
 const paint=sculptFace(T,head,id,art,gpu);
 shape(body,skin,[[1.36,.095,.085],[1.49,.066,.065],[1.6,.077,.07]]);
 shape(head,skin,[[-.192,.024,.022,.089],[-.145,.088,.078,.07],[-.075,.142,.13,.028],[.058,.158,.148,.01],[.147,.121,.116],[.19,.02,.02]]);
 ell(head,hair,0,.069,-.054,.178,.189,.174);
 for(let j=-6;j<=6;j++){
   const a=j*.232,x=Math.sin(a),z=-Math.cos(a);
   const bottom=(id===3?-.237:-.12)+.024*Math.sin(j*8);
   shape(head,j%2?hair:ink,[[bottom,.003,.004,.157*z-.039,.149*x],[-.013,.046,.054,.159*z-.036,.151*x],[.124,.055,.059,.144*z-.033,.147*x],[.217,.041,.039,.082*z-.023,.09*x],[.252,.008,.009,-.043,0]],9);
   line(head,shine,.002,[.163*x,.024,.203*z-.04],[.156*x,.114,.197*z-.035],[.082*x,.217,.121*z-.03]);
 }
 // Temple locks bridge the painted fringe and the back of the skull.
 for(const k of [-1,1]){
   for(let i=0;i<6;i++){
     const z=.08-i*.036,x=k*(.155+.019*Math.sin(i*.62));
     const end=(id===3?-.229:-.126)+.013*Math.sin(i*2);
     shape(head,hair,[[end,.002,.003,z-.054,x*.88],[-.064,.024,.045,z-.038,x*.94],[.029,.029,.044,z,x],[.117,.029,.046,z+.006,x*.97],[.196,.024,.038,z-.01,x*.73],[.236,.003,.003,0,x*.45]],10);
     line(head,shine,.0018,[x*.99,-.056,z-.028],[x+k*.027,.034,z],[x*.96+k*.029,.118,z+.008],[x*.73+k*.019,.19,z-.009]);
   }
 }
 if(hero||id===5){
   const tail=node(head,0,.151,-.239);tails.push(tail);
   ell(tail,accent,0,.005,0,.098,.081,.083);
   ell(tail,gold,0,.016,-.063,.106,.026,.048);
   for(let j=-3;j<=3;j++){
     const x=j*.039,h=-.69+Math.abs(j)*.057;
     shape(tail,j%2?hair:ink,[[h,.002,.003,-.207,x*1.4+.068],[h+.14,.039,.037,-.16,x*1.12-.032],[-.268,.055,.053,-.176,x],[-.091,.051,.05,-.135,x*.83],[.023,.036,.042,-.085,x*.48],[.047,.003,.002,-.039,0]],9);
     line(tail,shine,.004,[x*.5,.015,-.135],[x,-.245,-.23],[x*1.12-.03,h+.135,-.199]);
   }
 }
 if(id===4)ell(head,0xe99c22,0,.164,-.05,.195,.129,.179);
 // Tailored jacket, contrasting piping and layered collar
 const width=girl?.209:.251;
 shape(body,coat,[[.795,.002,.003],[.8,width+.024,.155],[.948,width,.136],[1.06,width*.83,.122],[1.252,width,.151],[1.36,width+.019,.146],[1.417,.139,.103],[1.44,.077,.075]]);
 shape(body,ivory,[[1.125,.001,.001,.151],[1.336,.112,.021,.142],[1.434,.072,.021,.075]]);
 shape(body,accent,[[1.147,.003,.002,.158],[1.19,.032,.009,.161],[1.341,.012,.009,.168],[1.367,.03,.012,.153],[1.382,.014,.004,.142]]);
 for(const k of [-1,1]){
   line(body,gold,.005,[k*.129,1.395,.103],[k*.114,1.323,.148],[k*.032,1.126,.151]);
   line(body,ink,.012,[k*.095,.994,.117],[k*.178,1.016,.076]);
   if(hero){
     line(body,0x80402a,.023,[k*.147,1.119,.11],[k*.182,1.371,.113],[k*.178,1.411,-.045],[k*.109,1.117,-.19]);
   }
   const arm=node(body,k*(width+.023),1.347,0),leg=node(body,k*.107,.887,0);
   arm.rotation.z=k*.095;
   const elbow=node(arm,0,-.296,0),knee=node(leg,0,-.406,0);
   shape(arm,coat,[[-.345,.015,.017],[-.303,.071,.074],[-.197,.075,.079],[-.038,.094,.104],[.033,.076,.089],[.061,.008,.012]]);
   shape(elbow,coat,[[-.257,.061,.061],[-.14,.067,.072],[0,.071,.076],[.027,.03,.033]]);
   for(const y of [-.226,-.192])ell(elbow,gold,0,y,0,.064,.009,.067);
   ell(elbow,ivory,0,-.26,0,.061,.024,.061);
   ell(elbow,skin,0,-.316,.01,.043,.067,.05);
   for(let i=0;i<4;i++)ell(elbow,skin,0,-.367,.048-i*.023,.024,.044-i*.003,.014);
   ell(elbow,skin,-k*.031,-.316,.053,.023,.041,.022);
   shape(leg,ink,[[-.461,.04,.042],[-.403,.072,.087],[-.263,.094,.105],[-.065,.109,.119],[.036,.092,.098]]);
   shape(knee,ink,[[-.399,.061,.077],[-.197,.076,.082,-.012],[-.094,.081,.094,-.014],[.005,.072,.087],[.032,.045,.045]]);
   shape(knee,0x271f30,[[-.475,.067,.138,.056],[-.451,.079,.151,.057],[-.407,.079,.144,.058],[-.367,.071,.078],[ -.329,.066,.073]]);
   ell(knee,0x794531,0,-.335,0,.071,.015,.079);
   limbs.push({arm,leg,elbow,knee,side:k});
 }
 for(let i=0;i<3;i++)ell(body,gold,0,1.09-i*.096,.139,.013,.013,.01);
 if(hero){
   shape(body,0x10696f,[[1.327,.089,.072,.083],[1.377,.161,.145,.012],[1.432,.143,.124],[1.464,.097,.098]]);
   for(const k of [-1,1]){
     line(body,accent,.024,[0,1.375,.154],[k*.088,1.394,.117],[k*.121,1.423,.044],[k*.091,1.452,-.067]);
     line(body,gold,.004,[0,1.364,.171],[k*.079,1.377,.14],[k*.131,1.408,.072]);
     line(body,0x547699,.004,[k*.206,1.364,.088],[k*.217,1.271,.068],[k*.186,1.082,.051]);
     for(const y of [1.265,1.308]){
       const x=(1.36-y)*-.16+.174;
       line(body,gold,.005,[k*(x-.024),y,.144],[k*(x+.024),y,.144]);
     }
     for(const dx of [-.021,.021])line(body,gold,.004,[k*(.158+dx),1.265,.143],[k*(.166+dx),1.308,.143]);
     line(body,0x642e20,.012,[k*.144,1.258,-.22],[k*.165,1.355,-.114],[k*.177,1.395,-.058]);
     line(body,gold,.004,[k*.145,.968,-.237],[k*.151,1.026,-.254],[k*.151,1.14,-.255]);
   }
   ell(body,gold,0,1.389,.178,.039,.042,.014);
   ell(body,0x073848,0,1.389,.19,.031,.034,.008);
   ell(body,0x24b9a8,0,1.386,.197,.023,.027,.005);
   ell(body,ivory,-.009,1.398,.202,.007,.007,.002);
   shape(body,0x7f412b,[[.911,.12,.062,-.158],[.94,.192,.096,-.161],[1.235,.188,.098,-.161],[1.314,.143,.055,-.151]]);
   shape(body,0xae5d36,[[1.092,.113,.018,-.272],[1.136,.185,.024,-.263],[1.249,.188,.029,-.237],[1.312,.133,.038,-.172]]);
   ell(body,gold,0,1.122,-.299,.028,.035,.01);
   for(const k of [-1,1])line(body,0xe49d61,.005,[k*.166,1.228,-.261],[k*.126,1.151,-.284],[0,1.123,-.292]);
 }
 function animate(time,walk,active,talking,expression){
   paint(time,talking,expression);
   tails.forEach((o,i)=>{o.rotation.z=.042*Math.sin(time*2+i)+(active?.159*Math.sin(walk*.5+i):0);o.rotation.x=active?.12*Math.cos(walk):.025*Math.sin(time*2)});
   for(const {leg,knee,arm,elbow,side} of limbs){
     const stride=side*Math.sin(walk);
     leg.rotation.x=active?stride*.45:0;
     knee.rotation.x=active?Math.max(0,-side*Math.cos(walk))*.65:.025;
     arm.rotation.x=talking&&side===1?-.37+.14*Math.sin(time*4):-leg.rotation.x*.72;
     elbow.rotation.x=talking&&side===1?-1.18+.13*Math.cos(time*4):-.16;
   }
 }
 return {root,body,head,id,animate};
}
