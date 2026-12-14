// Painted scenery and independently selectable cutouts.
const ink='#19152c',paper='#fff1cc',red='#f34764',gold='#ffd137';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const label=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="25" font-weight="900" fill="${c}" stroke="none">${t}</text>`;
const svg=(w,h,art,fit='none')=>`<svg aria-hidden="true" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#271735" opacity=".32"/></pattern></defs><g stroke="${ink}" stroke-linejoin="round" stroke-width="4">${art}</g></svg>`;
function scene(n){
 const office=n===1,road=n===2;
 let art=rect(0,0,1400,800,office?'#547e90':road?'#ff845c':'#7edbd9');
 if(office){
   art+=repeat(5,i=>rect(26+i*277,58,233,323,'#ffcc7e')+repeat(12,j=>rect(26+i*277,62+j*26,233,6,'#723e50')));
   art+=repeat(2,i=>`<g transform="translate(${i*905} 164)">`+rect(0,0,495,335,'#51314a')+
     repeat(4,j=>repeat(23,k=>rect(9+k*21,13+79*j+(k%4)*4,17,66-k%4*4,['#77c3be','#fa805c',paper][(k+j)%3])) )+'</g>');
   art+=rect(504,110,392,66,ink)+label(700,152,'第三河川局　／　檔案室',paper);
 }else{
   art+=`<circle cx="790" cy="208" r="147" fill="${road?gold:paper}" stroke="none"/>`;
   art+=path('M0 313L135 170 268 270 487 136 729 344 997 176 1090 255 1277 134 1400 239V530H0Z',road?'#78405d':'#427788');
   art+=path('M0 410L238 256 440 370 630 312 825 440 1120 270 1400 360V520H0Z',road?'#492d51':'#255066');
   art+=repeat(4,i=>`<g transform="translate(${i*448} 0)">`+rect(14,92,12,407,ink)+rect(-23,119,87,10,ink)+path('M20 104Q248 213 468 104M18 127Q248 231 468 127','none')+'</g>');
   if(!road)art+=path('M0 502L135 310 239 298 478 478 539 350 620 324 827 502Z','#cc946b')+rect(321,189,23,321,ink)+rect(1000,189,23,321,ink)+rect(301,166,742,70,gold)+label(670,211,'漢　臨　砂　石　場');
   art+=repeat(18,i=>rect(i*80,411,77,95,i%2?paper:'#df7257'));
 }
 art+=rect(0,500,1400,300,office?'#88647c':road?'#494759':'#bc937e')+repeat(13,i=>path('M700 500L'+(i*250-800)+' 800','none'));
 art+=path('M611 500H789L1190 800H210Z',office?'#214665':road?'#302941':'#efc594');
 art+=repeat(5,i=>rect(695-i*3,515+55*i,10+i*6,13+i*4,gold));
 art+=rect(0,0,1400,800,'url(#dots)');
 return svg(1400,800,art);
}
function prop(id){
 const art=[
 rect(82,60,16,190,ink)+rect(5,15,170,124,paper)+rect(5,15,170,40,red)+label(90,45,'扣押公告',paper)+repeat(4,i=>rect(23,71+i*14,130-i*9,2,ink)),
 rect(14,38,152,212,'#e6af63')+repeat(7,i=>rect(18,58+26*i,144,4,'#92534c'))+rect(28,62,124,84,'#82caca')+rect(87,63,6,82,ink)+rect(2,7,176,43,ink)+label(90,38,'值班室',paper)+rect(52,165,75,74,paper),
 rect(12,6,156,242,'#5c797a')+repeat(4,i=>rect(21,16+i*57,138,50,'#94c4bc')+rect(65,26+i*57,50,15,paper))+rect(5,178,170,53,'#457283')+label(90,214,'卷　宗',paper),
 rect(20,150,140,96,'#8d5041')+rect(2,135,176,20,ink)+rect(22,82,136,51,gold)+rect(43,17,99,120,paper)+label(92,51,'契約')+repeat(4,i=>rect(55,70+i*12,59,2,ink)),
 rect(6,57,168,128,'#24647a')+rect(21,89,138,134,gold)+rect(29,99,122,56,'#396482')+rect(14,208,152,25,ink)+repeat(2,i=>rect(17+i*116,202,30,45,ink)+rect(25+i*98,174,32,21,paper))+rect(66,169,48,29,ink),
 rect(80,43,20,197,ink)+rect(9,19,162,88,red)+label(90,71,'暫停清運',paper)+rect(4,147,172,45,gold)+repeat(4,i=>path('M'+(6+i*42)+' 191l22 -43h17l-22 43Z',ink))+rect(27,232,126,16,ink)
 ];
 return svg(180,250,art[id],'xMidYMax meet');
}
const sheets=['cast51','field51'].map(name=>{
 const img=new Image();img.src=new URL('../../'+name+'.webp',import.meta.url);return img;
});
export function paint(canvas,id){
 canvas.width=384;canvas.height=1024;
 const img=sheets[id>>2],ctx=canvas.getContext('2d');
 img.decode().then(()=>{
   ctx.drawImage(img,id%4*384,0,384,1024,0,0,384,1024);
   const pix=ctx.getImageData(0,0,384,1024),p=pix.data;
   for(let i=0;i<p.length;i+=4){
     const green=p[i+1]-Math.max(p[i],p[i+2]);
     if(green>35)p[i+3]=0;
     else if(green>0)p[i+1]-=green;
   }
   ctx.putImageData(pix,0,0);
   const mask=document.createElement('canvas');mask.width=384;mask.height=1024;
   const m=mask.getContext('2d');m.drawImage(canvas,0,0);m.globalCompositeOperation='source-in';m.fillStyle=paper;m.fillRect(0,0,384,1024);
   ctx.globalCompositeOperation='destination-over';
   for(let i=0;i<18;i++)ctx.drawImage(mask,7*Math.sin(i*.35),7*Math.cos(i*.35));
 }).catch(()=>canvas.hidden=true);
}
export function mount(game,select){
 const world=document.querySelector('#world'),strip=world.firstElementChild;
 let offset=0,drag=null,slid=false,index=0;
 const positions=[.34,.13,.67,.875];
 function pan(x){
   offset=Math.max(0,Math.min(strip.clientWidth-world.clientWidth,x));
   strip.style.transform='translateX('+-offset+'px)';
   strip.firstElementChild.style.transform="translateX("+((offset-(strip.clientWidth-world.clientWidth)/2)*.17)+"px)";
 }
 function center(i){index=i;pan(positions[i]*strip.clientWidth-world.clientWidth/2)}
 function shift(dir){
   const order=[1,0,2,3];
   center(order[(order.indexOf(index)+dir+4)%4]);
   strip.querySelectorAll('button')[index].focus({preventScroll:true});
 }
 world.onpointerdown=e=>{drag=[e.clientX,offset];slid=false};
 world.onpointermove=e=>{
   if(!drag)return;
   const dx=e.clientX-drag[0];
   if(Math.abs(dx)>6){slid=true;world.setPointerCapture(e.pointerId);pan(drag[1]-dx)}
 };
 world.onpointerup=world.onpointercancel=()=>drag=null;
 window.addEventListener('resize',()=>center(index));
 function render(){
   strip.innerHTML=scene(game.state.site);
   game.targets().forEach((t,i)=>{
     const b=document.createElement('button'),s=game.state;
     const done=(t.person?s.verified:s.found).has(t.id);
     b.className='spot'+(done?' done':'');b.style.left=positions[i]*100+'%';
     if(t.person){const c=document.createElement('canvas');paint(c,t.id);b.append(c)}
     else{b.style.height='34%';b.innerHTML=prop(t.id)}
     b.insertAdjacentHTML('beforeend','<b><i>'+(done?'✓':t.person?'！':'＋')+'</i>'+t.name+'</b>');
     b.onclick=e=>{if(!slid||e.detail===0){center(i);select(t)}};
     b.onfocus=()=>{if(b.matches(':focus-visible'))center(i)};
     strip.append(b);
   });
   center(index);
 }
 return {render,shift,guide(){
   const t=game.objective();
   if(t){center(2*(t.id%2)+(t.person?0:1));select(t)}
 }};
}
