// Sculpted cross sections: height, width radius, depth radius, forward, lateral.
export function makeAvatar(T,id,gpu){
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
 const root=node(),body=node(root),head=node(body,0,1.695,0),limbs=[],eyes=[],tails=[];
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
 // Rounded cranium, recessed temples and tapered jaw
 shape(head,skin,[[-.209,.005,.006,.087],[-.195,.051,.064,.077],[-.158,girl?.103:.128,.109,.058],[-.103,.159,.146,.035],[-.048,.181,.173,.011],[.037,.19,.19,-.003],[.12,.179,.171,-.006],[.184,.127,.122],[.211,.002,.002]],gpu?36:22);
 shape(body,skin,[[1.36,.095,.085],[1.49,.066,.065],[1.6,.077,.07]]);
 ell(head,skin,0,-.079,.18,.012,.016,.013);
 ell(head,0xcd826f,0,-.089,.189,.008,.003,.002);
 const mouth=ell(head,0x822e46,0,-.129,.176,.032,.004,.004);
 line(head,0xab505b,.0024,[-.034,-.125,.174],[0,-.131,.179],[.034,-.125,.174]);
 const brows=[];
 for(const k of [-1,1]){
   ell(head,skin,k*.177,-.049,0,.031,.052,.026);
   if(girl){
     ell(head,gold,k*.201,-.091,.017,.012,.012,.012);
     shape(head,accent,[[-.166,.001,.001,.023,k*.205],[-.139,.013,.012,.023,k*.205],[-.101,.001,.001,.02,k*.201]],6);
   }
   const socket=node(head,k*.079,-.036,.163);
   socket.rotation.y=k*.406;socket.rotation.z=k*(id===5?.14:.055);
   const eye=node(socket,0,0,.004),pupil=node(eye);
   eye.scale.z=.52;
   eyes.push({eye,pupil});
   eye.scale.y=girl?1:.77;
   ell(eye,0xfff7f4,0,0,.002,.057,.032,.012);
   ell(pupil,ink,0,.002,.014,.028,.033,.004);
   ell(pupil,iris,0,.001,.017,.024,.029,.003);
   ell(pupil,ink,0,.007,.02,.013,.021,.002);
   ell(pupil,hero?0x66f5db:0xf2b57e,0,-.018,.021,.015,.006,.0015);
   ell(pupil,0xffffff,-.012,.015,.023,.009,.009,.002);
   ell(pupil,ivory,.014,-.008,.024,.004,.004,.001);
   line(eye,ink,.0056,[-k*.054,.004,.004],[-k*.021,.029,.018],[k*.021,.032,.017],[k*.055,.019,.006],[k*.067,.027,.002]);
   line(eye,0x723f49,.002,[-k*.041,-.019,.008],[0,-.031,.012],[k*.048,-.013,.006]);
   if(girl)line(eye,ink,.003,[k*.04,.023,.01],[k*.056,.036,0]);
   const brow=node(socket,0,.052,.008);brows.push(brow);
   line(brow,hair,girl?.005:.008,[-k*.048,0,0],[k*.009,.014,.003],[k*.052,.005,-.007]);
   if(id===1||id===2){
     ell(socket,id===1?ink:0xb38c5b,0,0,.034,.072,.047,.006);
     ell(socket,id===1?0x38334a:0x8394a6,0,.003,.039,.064,.038,.004);
     line(socket,ivory,.002,[-.031,.009,.044],[-.007,.028,.044]);
   }
 }
 if(id===1||id===2)line(head,gold,.004,[-.03,-.024,.211],[0,-.018,.217],[.03,-.024,.211]);
 if(id===2||id===4)for(const k of [-1,1])ell(head,hair,k*.027,-.111,.182,.038,.011,.007,-k*.24);
 // Overlapping locks, dark underlayer and narrow coloured highlight ridges
 ell(head,hair,0,.068,-.048,.214,.206,.206);
 for(let j=-5;j<=5;j++){
   const a=j*.286,cs=Math.cos(a),sn=Math.sin(a),bottom=girl?(id===3?-.251:-.155):-.122;
   shape(head,j%2?hair:ink,[[bottom+.028*Math.cos(j*5),.003,.004,-.161*cs-.038,.189*sn],[-.016,.059,.054,-.174*cs-.036,.181*sn],[.135,.067,.063,-.15*cs-.033,.165*sn],[.238,.05,.049,-.081*cs-.01,.093*sn],[.273,.012,.012,-.026,0]],8);
 }
 const sweep=[-.042,.028,.038,.068,-.036,.059,-.049][id];
 for(let j=-4;j<=4;j++){
   const x=j*.043,t=Math.abs(j)/4,z=.209-.09*t*t;
   const tip=(id===1||id===2?.122:.041)+.043*Math.abs(Math.sin(j*1.78+id))-(Math.abs(j)===4?.118:0);
   const shift=sweep*(1-.5*t);
   const flip=id===0?.049:id===3?-.041:0;
   const fringe=tip+(id===0?.058*(j+4)/8:id===5?.046*(1-t):0);
   shape(head,hair,[[fringe,.001,.001,z,x-shift*.27+flip],[Math.min(.16,fringe+.041),.031,.019,z+.002,x+shift*.11+flip*.6],[.166,.047,.037,z-.027,x+shift*.58],[.222,.044,.032,z*.6,x*.79+shift],[.266,.03,.028,.042,x*.33+shift],[.276,.004,.004,0,shift]],9);
   shape(head,shine,[[Math.max(fringe+.01,.117),.001,.001,z+.022,x+shift*.21],[.173,.009,.004,z+.01,x+shift*.64],[.217,.003,.001,z*.6+.039,x*.79+shift]],5);
 }
 for(const k of [-1,1]){
   const side=node(head,k*.17,.09,.085);tails.push(side);
   shape(side,hair,[[girl?-.38:-.18,.001,.001,.043,k*.038],[-.154,.022,.026,.023,k*.014],[0,.042,.052,.016,k*.017],[.107,.025,.037,-.03,-k*.039]],9);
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
 if(id===4){
   ell(head,0xf2a417,0,.185,0,.251,.177,.252);
   ell(head,0xffcb35,0,.112,.045,.282,.026,.311);
   ell(head,ivory,0,.217,.217,.041,.042,.018);
 }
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
   ell(body,accent,0,1.405,0,.176,.071,.143);
   ell(body,gold,0,1.398,.149,.037,.036,.015);
   shape(body,0x7f412b,[[.911,.12,.062,-.158],[.94,.192,.096,-.161],[1.235,.188,.098,-.161],[1.314,.143,.055,-.151]]);
   shape(body,0xae5d36,[[1.092,.113,.018,-.272],[1.136,.185,.024,-.263],[1.249,.188,.029,-.237],[1.312,.133,.038,-.172]]);
   ell(body,gold,0,1.122,-.299,.028,.035,.01);
   for(const k of [-1,1])line(body,0xe49d61,.005,[k*.166,1.228,-.261],[k*.126,1.151,-.284],[0,1.123,-.292]);
 }
 function animate(time,walk,active,talking,expression){
   const phase=(time+id*.69)%3.74,blink=Math.min(1,Math.abs(phase-.134)*11);
   const stern=expression==='stern',happy=expression==='happy';
   eyes.forEach(({eye,pupil},i)=>{
     eye.scale.y=(girl?1:.78)*(.055+.945*blink)*(stern?.8:1);
     pupil.position.x=.004*Math.sin(time*1.56);
     brows[i].rotation.z=(i?1:-1)*(stern?.28:happy?-.16:.03);
   });
   mouth.scale.y=talking?.004+.009*Math.abs(Math.sin(time*10)*Math.cos(time*4)):.003;
   mouth.scale.x=happy?.041:.027;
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
