// Context is taken from the same turn that the player will see after the film.
import {playStory168} from './Story168.js?v=171';
import {rooms} from '../../field/cases.js';
import {stories,sites} from '../models/InvestigationModel.js?v=45';
const started=new WeakSet(), assets=new Map();
function load(i){
 if(!assets.has(i)){
  const img=new Image();img.src='assets/reel171-'+i+'.webp';
  assets.set(i,img.decode().then(()=>img).catch(()=>{assets.delete(i);return null}));
  if(assets.size>3)assets.delete(assets.keys().next().value)
 }
 return assets.get(i)
}
// Prefer an exhibit to a reenactment whenever the alleged act is denied or only hypothetical.
const scenes=[
 [/供應商停產|工廠停產/,52],[/考生.*性別/,54],[/土地.*(?:查封|拍賣)|拍賣.*土地|地籍圖|附圖/,55],
 [/承辦人|申請案|提出申請|受理申請/,53],[/胎兒.*(?:出生|活產)/,50],[/兩家公司書面約定/,51],
 [/同審級|迴避|前審裁判|參與.*審判/,48],
 [/搜索.*(?:袋|包)|翻查.*包/,10],[/汽車.*蛇行|車輛.*蛇行/,8],

 [/手機|網路對話/,16],[/發現.*監視|行車記錄器/,18],[/包裝|封袋/,17],
 [/搜索住宅|進入住宅|入屋搜索/,11],[/詢問.*律師|辯護人到場|律師到場|接見辯護人/,22],
 [/揮拳|出拳/,25],[/路口|違反注意義務.*事故/,26],[/店員.*取走|店內.*取走/,24],
 [/砂石|大安溪|土石|河床/,15],[/郵差|郵遞|寄送|送達住所/,7],[/採尿|檢體|採血|血液樣本/,19],
 [/監視器|監視錄影|監視畫面/,18],[/手機.*(?:擷取|對話|訊息|通訊)|數位鑑識/,16],
 [/封緘|封存|證物袋|封袋/,17],[/攔停|攔車|路檢/,8],[/盤查|查驗身分/,9],
 [/訊問|警詢|偵訊/,21],[/目擊證人|證人到庭|證人出庭|具結作證/,20],
 [/集會遊行|集會自由|舉牌|示威/,37],[/查封動產|查封.*(?:米櫃|櫃子|家具)/,38],
 [/交付鑰匙|交屋|交還鑰匙/,5],[/轉帳|匯款/,27],[/簽名|簽署|簽章/,35],
 [/簽約|訂約|締約|簽訂|契約書/,4],[/起訴狀|遞狀|書狀|法院收文/,39],
 [/處分書|裁罰書|通知書|訴願決定/,36],[/行車|車禍|煞車|駕車/,26],
 [/合議庭評議|參與評議/,23],[/開庭|審判長|言詞辯論/,23],
 [/比對|兩份|核對|異同|差了/,33],[/卷證|出示|提出證據/,34]
];
function choose(line,fallback){
 if(/並未|未曾|否認|沒有|未經同意|不曾|不得|未到庭|並無|拒絕|未簽|未交付|未出示|未採|未作|未到場|未提出|未獲/.test(line))return fallback;
 return scenes.find(([re])=>re.test(line))?.[1]??fallback
}
function split(text){
 const out=[];
 for(const match of text.matchAll(/[^。！？；，、]+[。！？；，、]*|[。！？；，、]+/gu)){
  let part=match[0];
  while(part.length>43){out.push(part.slice(0,38));part=part.slice(38)}
  if(out.length&&out.at(-1).length+part.length<=34&&!/[。！？]$/.test(out.at(-1)))out[out.length-1]+=part;
  else out.push(part)
 }
 return out
}
export function sequence(title,text,first=32){
 return split(text).map((line,i)=>({title,line,art:choose(line,i?[33,34,32][(i-1)%3]:first)}))
}
export function intro(m,caseData){
 let key,title,text,first=32,beats;
 if(m.trial115){
  const t=m.trial115;key=t;title=t.title;text=t.fact.split('　請就「')[0];first=33
 }else if(m.role==='prosecutionDesk'){
  key=m.prosecution77;
  if(!caseData||key.dialogue!=='opening')return;
  if(caseData.id==='p-search'){
   if(!started.has(key)){started.add(key);playStory168(caseData)}
   return
  }
  title=caseData.title;text=caseData.fact
 }else if(m.role==='civil94'&&m.civil.ch!=null){
  const s=m.civil;key=s.items;
  if(s.q!==0||s.phase!==0)return;
  title=s.subject?'民法':'民事訴訟法';text=key[0]?.stem;first=44+(s.ch%4);title+=' ／ '+key[0].q[0]
 }else if(m.role==='law97'&&m.law.unit!=null){
  const s=m.law;key=s.deck;
  if(s.pos!==0||s.phase!==0)return;
  title=['刑法','行政法','警察法規','憲法','強制執行法'][s.subject];
  text=key[0]?.stem;first=32
 }else if(m.role==='inspect'){
  key=m;title=sites[0]+' ／ '+stories[0][0];
  beats=[{title,line:sites[0],art:15},...sequence(title,stories[0][1],32)]
 }else if(['melon','water'].includes(m.role)&&m.caseNo!=='criminal'&&m.i===0&&m.cur?.type==='story'){
  key=m;title=m.cur.title;text=m.cur.text;first=m.caseNo<0?(m.role==='melon'?42:40):(m.role==='melon'?40:41);
  beats=sequence(title,text,first);beats[0].art=23;
  if(beats.length>1)beats[1].art=first;
  if(beats.length>2)beats[2].art=m.caseNo<0?(first===42?40:42):(first===40?41:40)
 }else if(m.role==='ruling'&&m.cur?.ruling){
  key=m;title='歷審卷宗';text=m.cur.ruling.title
 }
 if(!key||started.has(key)||(!text&&!beats))return;
 started.add(key);
 const shots=beats||sequence(title,text,first);
 if(title==='同審級更審')shots[0].art=48;
 if(title==='違約不是罪名'&&text.includes('停產'))shots[0].art=52;
 if(m.role==='civil94'&&!m.trial115){
  if(shots[0].art===first)shots[0].art=33;
  shots.unshift({title,line:['江以澄','林昭禾','周定遠','唐映秋'][first-44]+' 律師　／　閱卷',art:first});
 }
 if(m.trial115)shots[0].art=33;
 // Do not repeat a generic file-opening shot on consecutive lines.
 shots.forEach((s,i)=>{if(i&&s.art===shots[i-1].art)s.art=s.art===33?34:33});
 play(shots,m.role==='inspect'?'進入現場':'繼續')
}
export function play(beats,exit='回法庭'){
 if(!beats?.length||document.querySelector('#memory168,#reel171'))return;
 const d=document.createElement('dialog');d.id='reel171';d.setAttribute('aria-label','案情回憶');
 d.innerHTML=`<style>
 #reel171{box-sizing:border-box;width:100vw;height:100dvh;max-height:none;max-width:none;padding:0;border:0;position:fixed;inset:0;background:#080910;color:#fff7eb;margin:auto;overflow:hidden;overscroll-behavior:contain}
 #reel171::backdrop{background:#080910}
 #reel171[open]{display:grid;place-items:center}
 #reel171 .shot{position:absolute;width:min(100vw,177.78dvh);aspect-ratio:16/9;overflow:hidden}
 #reel171 canvas{width:100%;height:100%;display:block}
 #reel171 .shot:after{content:'';position:absolute;inset:0;background:linear-gradient(#080910ae,transparent 28%,transparent 50%,#080910e6 93%)}
 #reel171 .title,#reel171 .controls,#reel171 .copy{position:absolute;left:6%;right:6%;margin:0;text-shadow:0 1px 5px #000,0 0 10px #080911}
 #reel171 .title{top:max(5%,env(safe-area-inset-top));font:600 clamp(13px,1.6vw,20px)/1.55 system-ui;letter-spacing:.08em;color:#f7d49d}
 #reel171 .copy{bottom:max(17%,76px);text-align:center;font:500 clamp(18px,2.05vw,32px)/1.6 'Noto Serif TC',serif;white-space:pre-wrap;text-wrap:balance}
 #reel171 .controls{bottom:max(3%,env(safe-area-inset-bottom));display:flex;align-items:center;gap:8px}
 #reel171 button{background:#11131fcc;border:1px solid #ecd3a671;color:inherit;border-radius:25px;font:14px system-ui;min-height:40px;padding:7px 13px;cursor:pointer}
 #reel171 button:disabled{opacity:.35}
 #reel171 progress{flex:1;min-width:10px;width:0;height:4px;accent-color:#d6b477}
 @media(max-aspect-ratio:1/1){#reel171 .shot{top:20%}#reel171 .copy{top:calc(20% + 56.25vw + 12px);bottom:13%;overflow:auto;font-size:clamp(16px,4.7vw,21px)}}
 @media(max-width:430px){#reel171 .controls{left:3%;right:3%;gap:4px}#reel171 button{padding:6px 9px;font-size:13px}}
 @media(max-height:425px){#reel171 .copy{font-size:16px;bottom:60px;line-height:1.4}}
 </style><div class="shot"><canvas width="960" height="540"></canvas></div><div class="title"></div>
 <p class="copy" aria-live="polite"></p><div class="controls"><button>前一幕</button><button>暫停</button><progress max="1"></progress><button>下一幕</button><button></button></div>`;
 const [prev,pause,next,close]=d.querySelectorAll('button');
 const label=d.querySelector('.title'),caption=d.querySelector('p'),bar=d.querySelector('progress'),ctx=d.querySelector('canvas').getContext('2d',{alpha:false});
 const quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const music=document.querySelector('#faultline-player'),volume=music?.volume;
 let idx=0,paused=quiet,time=0,origin=0,raf=0,token=0,pic=null,duration=0,ready=false;
 function stop(){
  cancelAnimationFrame(raf);token++;document.removeEventListener('visibilitychange',hide);
  if(music)music.volume=volume;
  if(d.open)d.close();d.remove()
 }
 function draw(){
  const progress=Math.min(1,time/duration);
  bar.value=(idx+progress)/beats.length;
  if(!pic)return;
  const w=pic.width/4,h=pic.height/4,row=beats[idx].art%4;
  const zoom=quiet ? .944 : .945-.075*progress;
  const pos=quiet?3:Math.max(0,Math.min(3,(time-.12)*3.1));
  const paint=(col,alpha)=>{
   ctx.globalAlpha=alpha;
   ctx.drawImage(pic,(col+(1-zoom)*.5)*w,(row+(1-zoom)*.5)*h,w*zoom,h*zoom,0,0,960,540)
  };
  const a=Math.floor(pos);paint(a,1);
  if(a<3&&pos-a>.72)paint(a+1,(pos-a-.72)/.28);
  ctx.globalAlpha=1
 }
 function tick(now){
  time=Math.max(0,(now-origin)/1000);
  if(time>=duration)return show(idx+1);
  draw();raf=requestAnimationFrame(tick)
 }
 function resume(){
  cancelAnimationFrame(raf);pause.textContent=paused?'播放':'暫停';origin=performance.now()-1000*time;
  if(ready&&!paused)raf=requestAnimationFrame(tick)
 }
 async function show(i){
  if(i>=beats.length)return stop();
  if(i<0)return;
  const id=++token;cancelAnimationFrame(raf);ready=false;idx=i;prev.disabled=!idx;
  const b=beats[i];time=0;duration=Math.max(2.65,1+b.line.length/6.4);
  label.textContent=(idx+1)+' / '+beats.length+'　'+b.title;caption.textContent=b.line;
  next.hidden=idx===beats.length-1;close.textContent=next.hidden?exit:'略過';
  ctx.fillStyle='#14121e';ctx.fillRect(0,0,960,540);
  if(beats[i+1])load(beats[i+1].art>>2);
  const pending=load(b.art>>2);
  const im=await Promise.race([pending,new Promise(r=>setTimeout(()=>r(null),3800))]);
  if(!im)pending.then(late=>{if(late&&id===token&&d.open){pic=late;draw()}});
  if(id!==token||!d.open)return;
  pic=im;ready=true;draw();resume();
 }
 function hide(){if(document.hidden){paused=true;resume()}}
 pause.onclick=()=>{paused=!paused;resume()};prev.onclick=()=>show(idx-1);next.onclick=()=>show(idx+1);close.onclick=stop;close.textContent=exit;
 d.oncancel=e=>{e.preventDefault();stop()};d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
 document.addEventListener('visibilitychange',hide);
 document.body.append(d);d.showModal();if(music)music.volume=volume*.22;resume();show(0)
}

const recalled=new WeakSet();
export function screening(s){
 if(!s)return [];
 const testimony=s.statements?.[s.target],fact=(s.hint||'').split('　從「')[0].split(' ｜ ').at(-1);
 const shots=sequence('案情回想',fact);
 const claim=s.rain?.exhibit||testimony?.text;
 if(claim&&claim!==fact)shots.push(...split(claim).map(line=>({title:s.rain?'卷內線索':'模擬主張',line,art:34})));
 const ask=s.rain?.q||testimony?.pressQ;
 if(ask&&ask!==claim)shots.push(...split(ask).map(line=>({title:'回到爭點',line,art:33})));
 return shots
}
export function recall(s){
 if(!s||recalled.has(s))return;
 const shots=screening(s);
 if(shots.length){recalled.add(s);play(shots)}
}
export function fieldIntro(){
 const [location,topic,,items]=rooms[0];
 play([{title:'查封現場 ／ '+location,line:topic,art:32},
 {title:location+' ／ 調查清單',line:items.map(item=>item[0]).join('　・　'),art:33}],'進入現場')
}
