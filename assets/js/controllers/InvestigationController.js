import {createInvestigation,sites,files,cast,cases,stories,exchanges,details,puzzles,summaries} from '../models/InvestigationModel.js?v=45';
import {createView} from '../views/InvestigationView.js?v=50';
const $=q=>document.querySelector(q);
const game=createInvestigation(),s=game.state;
let preview=false,view,keys=new Set(),mx=0,my=0,drag=null,stick=null,near,last=0;
const exit=()=>window.parent!==window&&window.parent.showRoleSelect?window.parent.showRoleSelect():location.assign('./index.html');
$('#exit').onclick=exit;
function reset(){
 keys.clear();mx=my=0;drag=stick=null;$('#stick b').style.transform='';
}
function panel(label,title,body,options,hint=''){
 reset();
 view?.speak(title==='再想一想'?'stern':title==='卷證吻合'?'happy':'',body.length);
 $('#panel').hidden=false;$('#tag').hidden=true;
 $('#controls').hidden=true;$('#hud').hidden=true;
 $('article small').textContent=label;$('article h2').textContent=title;$('article p').textContent=body;$('#hint').textContent=hint;
 const root=$('#opts');root.replaceChildren();
 options.forEach(([name,fn],i)=>{
   const b=document.createElement('button');b.textContent=name;b.onclick=fn;
   if(i===0)b.className='gold';root.append(b);
 });
 $('article').scrollTop=0;
}
function resume(){
 view.focus(null);$('#panel').hidden=true;$('#controls').hidden=false;$('#hud').hidden=false;
 if(!game.objective())deduce();
}
function chapter(){
 view.build();
 $('#site').textContent='0'+(s.site+1)+'　'+sites[s.site];
 const [name,body,tip]=stories[s.site];
 panel('現場重建　／　情境對話改編',name,body,[[tip,resume]],'左側搖桿或 WASD 移動，拖曳轉向，點任務可對準目標。靠近金色標記後按互動鍵或 E。');
}
function inspect(t){
 const i=t.id,[intro,first,clue,second]=details[i];
 const finish=()=>{
   s.found.add(i);
   panel('收錄卷證　／　'+s.found.size+' 件',files[i][0],files[i][1],[['帶回詢問',resume]],'找'+cast[i][0]+'核對這份文件。');
 };
 panel('現場勘驗',t.name,intro,[[first,()=>panel('局部特徵',t.name,clue,[[second,finish],['離開',resume]])],['離開',resume]]);
}
function interview(t){
 const i=t.id,c=cast[i],d=exchanges[i],label=c[1]+'　／　'+c[0];
 const back=['結束交談',resume];
 const match=()=>panel(label,files[i][2],'選擇一份已收錄的卷證。',[...[...s.found].map(k=>[files[k][0],()=>{
   if(!game.verify(i,k))return panel(label,'再想一想',d[5],[['重新比對',match],back]);
   panel(label,'卷證吻合',d[2],[[d[3],()=>panel(label,'追問',d[4],[[game.objective()?'繼續調查':'整理本站線索',resume]],i>=4?'收錄　'+files[i===4?7:6][0]:'已完成核對')],back]);
 }]),back]);
 const ask=()=>{
   s.talk.add(i);
   panel(label,c[2],d[1],s.found.has(i)?[['出示卷證',match],back]:[['前往搜證',resume]],files[i][2]);
 };
 panel(label,'現場訪談',d[0],[[c[2],ask],...(s.talk.has(i)&&s.found.size?[['出示卷證',match]]:[]),back]);
}
function deduce(feedback=''){
 const stage=s.site,[question,choices]=puzzles[stage];
 panel('現場推理　／　'+sites[stage],question,feedback||'綜合兩份紀錄與訪談，選出有卷證支持的結論。',choices.map((choice,i)=>[choice,()=>{
   if(!game.conclude(i))return deduce(files[stage*2][1]+'\n'+files[stage*2+1][1]);
   panel('核對完成　／　'+sites[stage],cases[stage],summaries[stage],[[s.finished?'整理全案':'前往'+sites[s.site],s.finished?finish:chapter]]);
 }]));
}
function finish(){
 panel('結案筆記　／　'+s.found.size+' 件卷證','大安溪土石流向',summaries.join('\n\n'),[['返回選單',exit],['檢視卷證',()=>notes(finish)],['重新調查',()=>location.reload()]]);
}
function notes(back){
 panel('隨身卷宗　／　'+s.found.size+' 件','調查筆記',[...s.found].map(i=>'◆ '+files[i][0]+'\n'+files[i][1]).join('\n\n')||'尚未收錄文件。靠近標記詢問或調查。',[['收起筆記',back]]);
}
$('#portrait').onclick=()=>{
 if(!view||!$('#panel').hidden)return;
 reset();preview=!preview;view.portrait(preview);
 $('#portrait').textContent=preview?'回現場':'角色';
 $('#notes').hidden=$('#controls').hidden=$('#hud').hidden=preview;
 $('#rotateHint').hidden=!preview;
};
$('#notes').onclick=()=>{if(view&&!preview&&$('#panel').hidden)notes(resume)};
$('#goal').onclick=()=>{const t=game.objective();if(t)s.yaw=Math.atan2(t.x-s.x,s.z-t.z)};
function act(){
 if(!$('#panel').hidden||!near)return;
 view.focus(near);
 if(near.person)interview(near);else inspect(near);
}
$('#action').onclick=act;
window.onkeydown=e=>{
 if(preview||!$('#panel').hidden)return;
 if(e.code==='KeyE'&&!e.repeat)act();
 if(e.code==='KeyN'&&!e.repeat)notes(resume);
 if(e.code.startsWith('Arrow'))e.preventDefault();
 keys.add(e.code);
};
window.onkeyup=e=>keys.delete(e.code);
window.onblur=reset;
const pad=$('#stick'),world=$('#world');
pad.onpointerdown=e=>{stick=e.pointerId;pad.setPointerCapture(stick);pad.onpointermove(e)};
pad.onpointermove=e=>{
 if(e.pointerId!==stick)return;
 const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,n=Math.max(33,Math.hypot(x,y));
 mx=x/n;my=-y/n;$('#stick b').style.transform='translate('+mx*31+'px,'+(-my*31)+'px)';
};
pad.onlostpointercapture=()=>{stick=null;mx=my=0;$('#stick b').style.transform=''};
world.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX};world.setPointerCapture(e.pointerId)};
world.onpointermove=e=>{if(drag?.id===e.pointerId){if(preview)view.turn((e.clientX-drag.x)*.012);else s.yaw+=(e.clientX-drag.x)*.008;drag.x=e.clientX}};
world.onlostpointercapture=()=>drag=null;
const key=(a,b)=>Number(keys.has(a)||keys.has(b));
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 const playing=!preview&&$('#panel').hidden;
 let moving=false,target=null;
 if(playing){
   s.yaw+=(key('ArrowRight','KeyX')-key('ArrowLeft','KeyZ'))*dt*2.2;
   const f=my+key('KeyW','ArrowUp')-key('KeyS','ArrowDown'),r=mx+key('KeyD')-key('KeyA'),len=Math.hypot(f,r);
   moving=len>.09;
   if(moving){
     const speed=dt*3.65/Math.max(1,len),a=Math.cos(s.yaw),b=Math.sin(s.yaw);
     game.move((b*f+a*r)*speed,(-a*f+b*r)*speed,view.blocks());
   }
   target=game.objective();
   near=game.targets().filter(t=>t.distance<2.45).sort((a,b)=>a.distance-b.distance)[0];
   if(target&&target.distance<2.45)near=target;
   const button=$('#action');button.hidden=!near;
   if(near)button.textContent=(near.person?'詢問 ':'調查 ')+near.name+'  E';
   if(target){
     const angle=Math.atan2(target.x-s.x,s.z-target.z)-s.yaw;
     const dir=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)%8+8)%8];
     $('#goal').textContent=dir+' '+(target.person?s.talk.has(target.id)?'出示卷證給':'詢問':'調查')+target.name+'　'+target.distance.toFixed(1)+' m';
   }
 }
 view.draw(dt,moving,target);
 requestAnimationFrame(frame);
}
async function start(){
 let T;
 for(const url of ['https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js','https://unpkg.com/three@0.169.0/build/three.module.js']){
   try{T=await import(url);break}catch{}
 }
 if(!T)throw Error('無法下載 3D 引擎，請確認網路連線。');
 view=await createView(T,game);chapter();frame(0);
}
start().catch(e=>{console.error(e);panel('現場調查','場景未能啟動',e.message,[['重新載入',()=>location.reload()],['返回選單',exit]])});
