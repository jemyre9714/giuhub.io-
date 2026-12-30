import {wheel205} from '../views/Wheel210.js';
import {createInvestigation,sites,files,cast,cases,stories,exchanges,details,puzzles,summaries} from '../models/InvestigationModel.js?v=45';
import {createView} from '../views/InvestigationView.js?v=55';
const $=q=>document.querySelector(q);
const game=createInvestigation(),s=game.state;
let speaker=null,view;
const exit=()=>window.parent!==window&&window.parent.showRoleSelect?window.parent.showRoleSelect():location.assign('./index.html');
$('#exit').onclick=exit;
function panel(label,title,body,options,hint=''){
 const face=$('#portrait');face.hidden=speaker===null;
 reset();if(!face.hidden)view.paint(face,speaker);
 $('#panel').hidden=false;$('#hud').hidden=true;
 $('article small').textContent=label;$('article h2').textContent=title;$('article p').textContent=body;$('#hint').textContent=hint;
 const root=$('#opts');root.replaceChildren();
 options.forEach(([name,fn],i)=>{
   const b=document.createElement('button');b.textContent=name;b.onclick=fn;
   if(i===0)b.className='gold';root.append(b);
 });
 $('article').scrollTop=0;
}
function resume(){
 speaker=null;$('#panel').hidden=true;$('#hud').hidden=false;
 if(!game.objective())return deduce();
 view.render();const t=game.objective();
 $('#goal').textContent='◎ '+(t.person?s.talk.has(t.id)?'核對':'詢問':'調查')+t.name;
}
function chapter(){
 speaker=null;view.build();
 $('#site').innerHTML='<small>現場追證　0'+(s.site+1)+' / 03</small>'+sites[s.site];
 const [name,body,tip]=stories[s.site];
 panel('現場重建　／　情境對話改編',name,body,[[tip,resume]],'左下搖桿或 WASD 移動，拖曳轉向。點人物、物件或名牌調查，黃色按鈕可直達目標。');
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
 speaker=t.id;
 const i=t.id,c=cast[i],d=exchanges[i],label=c[1]+'　／　'+c[0];
 const back=['結束交談',resume];
 const list205=()=>panel(label,files[i][2],'選擇一份已收錄的卷證。',[...[...s.found].map(k=>[files[k][0],()=>{
   if(!game.verify(i,k))return panel(label,'再想一想',d[5],[['重新比對',match],back]);
   panel(label,'卷證吻合',d[2],[[d[3],()=>panel(label,'追問',d[4],[[game.objective()?'繼續調查':'整理本站線索',resume]],i>=4?'收錄　'+files[i===4?7:6][0]:'已完成核對')],back]);
 }]),back]);
 function match(sequence){
  const ids=[...s.found];list205();
  if(ids.length)wheel205(document.body,{title:'勘驗卷證',sequence:Array.isArray(sequence)?sequence:undefined,isHit:(_,n)=>ids[n]===i,items:ids.map(k=>({name:files[k][0],desc:files[k][1]})),claim:files[i][2],ask:'哪一份文件能核對這句話？',classic:()=>{},backLabel:'原版清單',submit:n=>{
    $('#opts').children[n].click();
    if(ids[n]===i){const follow=$('#opts').firstElementChild;setTimeout(()=>{if(follow?.isConnected&&!document.hidden&&!document.querySelector('dialog[open]'))follow.click()},Math.max(2800,d[2].length*110))}
   }})
 }
 function question(){
   const lines=[
    ['筆錄先列五、六兩堆','上午筆錄一開始就列了三堆'],
    ['目錄的數量欄從未改過','賴昶勳在目錄上簽名'],
    ['保管單列出三處土石','保管單只記了場內一堆'],
    ['簽約總量只有三十萬立方公尺','簽約日是八月二十日'],
    ['八月二十八日辦理點交','作業計畫在點交前就核定了'],
    ['法院在九月三日發函停運','當時已運走三十萬立方公尺']
   ][i];
   if(s.found.has(i))return match(lines.map((text,k)=>({text,speaker:c[0],target:k===[1,0,1,0,1,0][i]})));
   panel('交叉查證　／　模擬說法','哪一句與卷證矛盾？','選出有問題的說法，再出示文件。',[
     ...lines.map((line,k)=>[line,()=>k===[1,0,1,0,1,0][i]?match():panel('重讀線索','這一句有資料支持',files[i][1],[['再選一次',question],back])]),back
   ]);
 }
 const ask=()=>{
   s.talk.add(i);
   panel(label,c[2],d[1],s.found.has(i)?[['質疑說法',question],back]:[['前往搜證',resume]],files[i][2]);
 };
 panel(label,'現場訪談',d[0],[[c[2],ask],...(s.talk.has(i)&&s.found.has(i)?[['質疑說法',question]]:[]),back]);
}
function deduce(feedback=''){
 const stage=s.site,[question,choices]=puzzles[stage];
 panel('現場推理　／　'+sites[stage],question,feedback||'綜合兩份紀錄與訪談，選出有卷證支持的結論。',choices.map((choice,i)=>[choice,()=>{
   if(!game.conclude(i))return deduce(files[stage*2][1]+'\n'+files[stage*2+1][1]);
   panel('核對完成　／　'+sites[stage],cases[stage],summaries[stage],[[s.finished?'整理全案':'前往'+sites[s.site],s.finished?finish:chapter]]);
 }]));
 wheel205(document.body,{title:'現場推理',items:choices.map(name=>({name})),claim:question,ask:'哪個結論有卷證支持？',context:feedback||files[stage*2][1]+'　'+files[stage*2+1][1],isHit:(_,j)=>j===puzzles[stage][2],classic:()=>{},backLabel:'返回筆記',submit:j=>$('#opts').children[j].click()})
}
function finish(){
 panel('結案筆記　／　'+s.found.size+' 件卷證','大安溪土石流向',summaries.join('\n\n'),[['返回選單',exit],['檢視卷證',()=>notes(finish)],['重新調查',()=>location.reload()]]);
}
function notes(back){
 panel('隨身卷宗　／　'+s.found.size+' 件','調查筆記',[...s.found].map(i=>'◆ '+files[i][0]+'\n'+files[i][1]).join('\n\n')||'尚未收錄文件。點選場景物件調查。',[['收起筆記',back]]);
}

const world=$('#world'),pad=$('#stick'),keys=new Set();
let mx=0,my=0,drag=null,stick=null,last=0;
function reset(){
 keys.clear();mx=my=0;drag=stick=null;$('#stick b').style.transform='';
}
function select(t){
 if(!view||!$('#panel').hidden)return;
 s.yaw=Math.atan2(t.x-s.x,s.z-t.z);view.render();
 if(t.person)interview(t);else inspect(t);
}
$('#notes').onclick=()=>{if(view)notes(resume)};
$('#goal').onclick=()=>{const t=game.objective();if(t)select(t)};
for(const [id,dir] of [['#prev',-1],['#next',1]])$(id).onclick=()=>{s.yaw+=dir*.47;view?.render()};
window.onkeydown=e=>{if($('#panel').hidden)keys.add(e.code)};
window.onkeyup=e=>keys.delete(e.code);
window.onblur=reset;
pad.onpointerdown=e=>{stick=e.pointerId;pad.setPointerCapture(stick);pad.onpointermove(e)};
pad.onpointermove=e=>{
 if(e.pointerId!==stick)return;
 const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,n=Math.max(33,Math.hypot(x,y));
 mx=x/n;my=-y/n;$('#stick b').style.transform='translate('+mx*28+'px,'+(-my*28)+'px)';
};
pad.onlostpointercapture=()=>{stick=null;mx=my=0;$('#stick b').style.transform=''};
world.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:s.yaw,slid:false};world.setPointerCapture(e.pointerId)};
world.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x;
 if(Math.hypot(dx,e.clientY-drag.y)>6)drag.slid=true;
 if(drag.slid){s.yaw=drag.yaw-dx*.006;view?.render()}
};
world.onpointerup=e=>{if(drag?.id===e.pointerId&&!drag.slid)view?.click(e.clientX,e.clientY);drag=null};
world.onlostpointercapture=()=>drag=null;
const key=(a,b)=>Number(keys.has(a)||keys.has(b));
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if($('#panel').hidden){
   const turn=key('ArrowRight','KeyX')-key('ArrowLeft','KeyZ');
   s.yaw+=turn*dt*2.2;
   const f=my+key('KeyW','ArrowUp')-key('KeyS','ArrowDown'),r=mx+key('KeyD')-key('KeyA'),len=Math.hypot(f,r);
   if(len>.09){
     const speed=dt*3.65/Math.max(1,len),a=Math.cos(s.yaw),b=Math.sin(s.yaw);
     game.move((b*f+a*r)*speed,(-a*f+b*r)*speed,view.blocks());
   }
   if(turn||len>.09)view.render();
 }
 requestAnimationFrame(frame);
}
async function start(){
 let T;
 for(const url of ['https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js','https://unpkg.com/three@0.169.0/build/three.module.js']){
   try{T=await import(url);break}catch{}
 }
 if(!T)throw Error('無法下載 3D 引擎，請確認網路連線。');
 view=await createView(T,game,select);chapter();frame(0);
}
start().catch(e=>{console.error(e);panel('現場調查','場景未能啟動',e.message,[['重新載入',()=>location.reload()],['返回選單',exit]])});
