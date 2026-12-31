import {lesson204} from './Bench204.js';
// One cut per speaker. The divider marks emphasis, independent of scoring.
const cuts208={
 'p-search':[
 ['7警方拉開抽屜時，｜甲還能自由走動嗎？','2請看執行影像。那時候，｜甲已經被控制。','3既然人抓得合法，｜整棟住宅都能順便搜。'],
 ['7檢察官，警方為什麼｜逐個翻開抽屜？','3為了防身啊！只要是防身，｜每個抽屜都能翻。','2請指出具體危險。我沒看到搜索票，｜住戶也沒同意。'],
 ['3鑑定已經證實東西是真的。法院｜就得採用。','2等等。鑑定報告能說明｜警方怎麼取得它嗎？','7卷內另有執行影像。請把｜取物的經過說清楚。']],
 'p-office':[
 ['2這封信，是委任人和辯護律師的｜秘密通信。','7檢方要扣這封信，｜憑的是什麼？','3搜索票寫了這個地址。裡面的信，｜當然都能扣。'],
 ['3法官已經核發搜索票了，執行時｜不必再區分文件。','2那麼，這些為刑事辯護整理的資料，｜也一樣嗎？','7先別下結論。請翻到｜文件分類表。']],
 'p-counsel':[
 ['7訊問開始時，辯護人｜還在現場嗎？','3人就坐在旁邊。這樣｜已經足以保障辯護。','2我在場。可是他們｜不准我記，也不准我說。'],
 ['2請問檢方，限制紀錄裡｜哪裡寫了個案理由？','7紀錄先留著。這場訊問｜已經結束了吧？','3結束了。所以法院｜不必再審查。']],
 'p-bail':[
 ['3還在偵查，聲押理由｜只讓法官知道就夠了。','2那我方要怎麼回應？具體理由和相關證據，｜我們都不知道。','7本庭正在審理｜羈押聲請。請雙方說明。'],
 ['7卷內有一份限制資料。檢方要限制的，｜究竟是哪一部分？','3案件還在偵查，｜整卷都能保密。','2哪一頁寫了滅證或危害他人的具體風險？｜紀錄裡沒有。']],
 'p-urine':[
 ['7採尿之前，當事人｜怎麼回答？','2他當場說得很清楚。｜他不同意。','3可是採的是自然排尿，｜根本沒干預基本權。'],
 ['3人已經合法逮捕，｜警方就能直接採尿。','2請指出許可時間。卷內｜沒有事前許可。','7如果等候許可呢？本案｜沒有不能等的情況。']],
 'p-judge':[
 ['7卷宗從第三審發回，｜回到哪一審？','3這位法官以前判過本案，｜就算參與前審。','2請看兩份裁判的抬頭。｜都是第二審。'],
 ['3這次發回，仍然是｜同一審級的更審。','2分案沒看到其他異常。可是，如果｜另有偏頗事實呢？','3既然同審級，另有偏頗事實｜也不用管。']],
 'p-same':[
 ['3卷內找得到第二件事，法院｜就能一起判。','2請指出起訴書的頁碼。這裡｜只記載第一件。','7第二件怎麼進來的？卷上寫的是｜移送併辦。'],
 ['7起訴書列出了被告。那麼，兩件事｜哪裡相同？','3罪名相同，｜就是同一犯罪事實。','2請逐項比對。第二件的時間、地點和客體，｜全都不同。']],
 'p-proof':[
 ['3我要用這份筆錄證明，證人說的事情｜確實發生了。','2先確認一下。這是證人｜在警詢時的陳述吧？','3沒錯。但筆錄讀起來合理，｜就能拿來定罪。'],
 ['3只要法官相信這份筆錄，｜自由心證就能補上缺口。','2請問檢方，辯方何時同意過？｜我們沒有同意。','7再核對一次。本案｜沒有其他傳聞例外。']]
};
function shots208(c,i,lesson){
 const deck=cuts208[c?.id]?.[i];
 if(!deck)return lesson.lines;
 return deck.map((v,j)=>{
  const [lead,key]=v.slice(1).split('｜');
  return {seat:+v[0],text:lead+key,cut:lead.length,target:lesson.lines[j].target}
 })
}
const dialogueShots=new WeakMap();
export function follow208(root,m){
 if(!['prosecutionDesk','civil94','law97'].includes(m.role)||root.querySelector('dialog[open]')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const frame=root.querySelector('.discussion78 iframe,iframe.frame98,iframe.civil-stage');
 if(!frame?.animate)return;
 const st=m.prosecution77,law=m.law,civil=m.civil;
 const key=m.role==='prosecutionDesk'?[st?.caseId,st?.step,st?.dialogue,st?.submitted,st?.reviewed]:m.role==='civil94'?[civil?.q,civil?.phase]:[law?.pos,law?.phase,law?.answer];
 const prev=dialogueShots.get(frame);
 if(prev?.key===key.join('/'))return;
 prev?.motion.cancel();
 const sign=(m.role==='prosecutionDesk'?frame.closest('.discussion78')?.dataset.view==='2':key[1]%2)?-1:1;
 const motion=frame.animate([{transform:'translateX('+sign*3+'%) scale(1.075)',transformOrigin:'50% 34%',opacity:.63},{transform:'none',transformOrigin:'50% 34%',opacity:1}],{duration:360,easing:'cubic-bezier(.2,.74,.28,1)'});
 dialogueShots.set(frame,{key:key.join('/'),motion})
}

export const eligible199=(c,i)=>!!lesson204(c,i);
export function debate199(host,c,i,classic,submit,sound){
 return wheel205(host,{c,i,classic,submit,sound})
}
// Only the two spoken responses after a submitted round may advance automatically.
// The review, score and next question always wait for the player.
const queues209=new WeakMap();
function responses209(host,remaining=2){
 const selector='button[data-action="courtReview78"],button:is([data-action="civil94"],[data-action="law97"]):is([data-arg0="reply"],[data-arg0="judge"])';
 const button=host.querySelector(selector);
 if(!button||!remaining||!host.isConnected)return;
 queues209.get(host)?.();
 const label=button.textContent;
 let timer,delay,last=performance.now(),closed=false,paused=false;
 const stop=()=>{
  if(closed)return;
  closed=true;clearInterval(timer);queues209.delete(host);
  button.removeEventListener('click',sent,true);
  if(button.isConnected)button.textContent=label
 };
 function sent(){
  stop();
  if(remaining>1)queueMicrotask(()=>{if(!button.isConnected)responses209(host,remaining-1)})
 }
 queues209.set(host,stop);
 button.addEventListener('click',sent,true);
 timer=setInterval(()=>{
  if(!host.isConnected||!button.isConnected||!host.contains(button)){stop();return}
  const now=performance.now(),elapsed=now-last;last=now;
  if(document.hidden||button.disabled||button.closest('[hidden]')||!button.getClientRects().length||document.querySelector('dialog[open]'))return;
  if(delay==null){
   const line=host.querySelector('.c79-text,.l94 .box p,.law97 h3');
   delay=Math.max(2400,Math.min(9000,(line?.textContent.length||30)*102+600))
  }
  delay-=Math.min(500,elapsed);
  const seconds=Math.ceil(Math.max(0,delay)/1000);
  if(seconds!==paused){paused=seconds;button.textContent=label+' · '+seconds+' 秒'}
  if(delay<=0){clearInterval(timer);button.click();stop()}
 },100)
}
// Keep the answer attached to its original exhibit index throughout the exchange.
export function exchange210(fact,claim,ask,seat,speaker,index){
 const text=String(claim||fact||ask).replace(/^(檢察官|辯護人|對方律師|審判長)[：　]/,'');
 const recap=String(fact||'').trim().split(/(?<=[。！？])/u)[0];
 const point={seat,speaker,text,target:true};
 const bench={seat:7,speaker:'審判長',text:ask||'請雙方說明爭執的理由。',target:false};
 const record={seat:7,speaker:'審判長',text:recap,target:false};
 if(!recap||recap===text||recap===bench.text)return [point,bench];
 return index%2?[point,record,bench]:[record,point,bench]
}
function prompts210(claim,ask,seat){
 const text=String(claim||ask||'請提出卷證');
 const parts=text.length>50?text.split(/(?<=[。！？])/u).filter(Boolean):[text];
 const lines=parts.map(text=>({text,seat,speaker:seat?'審判長':'案件事實'}));
 if(ask&&ask!==text)lines.push({text:ask,seat,speaker:seat?'審判長':'核對重點'});
 return lines
}
export function wheel205(host,{c,i=0,classic,submit,sound,items,options,title,context,ask,claim,send,backLabel,initial=0,links,opponent=0,isHit,sequence,startAt=0}){
 const scripted=!!c,lesson=scripted?lesson204(c,i):{ask,lines:[]},lines=scripted?shots208(c,i,lesson):sequence?.length?sequence:prompts210(claim,ask,opponent);
 const q=scripted?c.questions[i]:{options},docs=scripted?c.evidence:items,d=document.createElement('dialog');
 if(!host.isConnected||!docs?.length)return;
 host.querySelector('dialog.d199[open]')?.remove();
 d.className='d199';d.setAttribute('aria-label',title||'交鋒辯論');
 d.innerHTML=`<style>
dialog.d199{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;margin:0;border:none;padding:clamp(9px,3vmin,34px);color:#fff;background:linear-gradient(105deg,#090f20eb,transparent 70%),linear-gradient(0deg,#090d19fa,transparent 65%,#080b16b0);font:600 clamp(14px,2vmin,19px)/1.45 system-ui;text-align:left;overflow:auto;overscroll-behavior:contain}
.d199::backdrop{background:#08091140}
.d199[open]{display:grid;grid-template-rows:auto 1fr auto;gap:2vmin}
.d199 *{box-sizing:border-box}
.d199 button{font:inherit;cursor:pointer;color:inherit;border:1px solid #a1abbe85;background:#10192bdf;padding:.52em .85em;border-radius:4px;touch-action:manipulation}
.d199 button:focus-visible{outline:3px solid #68e4fa}
.d199 header,.d199 footer,.d199 nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.d199 header b{margin-right:auto;letter-spacing:.07em;color:#ffda86}
.d199 section{display:grid;align-content:center;gap:1.4vmin;width:min(820px,100%)}
.d199 small{font-size:.92em;color:#d7dfeb;text-shadow:0 1px 4px black}
.d199 .say{font:bold clamp(21px,4vmin,44px)/1.45 system-ui;text-align:left;background:linear-gradient(104deg,#121831f5,#191b2de6);border:0;border-left:6px solid #ff5179;padding:.44em .7em;color:#ffe28b;box-shadow:0 9px 22px #0005}
.d199 progress{width:100%;height:5px;accent-color:#ff527b}
.d199 footer{background:#0a1020eb;padding:1.3vmin;border-top:1px solid #d1af72}
.d199 nav{flex:1 1 45%}
.d199 nav button[aria-pressed=true],.d199 .fire{background:#ffce72;color:#121725;border-color:#ffda89;font-weight:900}
.d199 aside{flex:1 1 35%;font-size:.95em}
.d199 output{color:#ffda86}
.d199 .args{display:grid;gap:6px}
.d199 .args button{text-align:left}
.d199 .args button:hover{background:#713451}
.d199 [hidden]{display:none!important}
@media(prefers-reduced-motion:no-preference){.d199 .enter{animation:enter199 .32s ease-out}.d199 .hit{animation:hit199 .38s ease-out}}
@keyframes enter199{from{transform:translateX(5vw);opacity:.25}}
@keyframes hit199{30%{background:#ffe39c;color:#171325;transform:scale(1.025)}}
@media(max-width:620px){.d199 footer{display:grid}.d199 header b{width:100%}.d199 nav button{flex:1}.d199 section{align-content:start;padding-top:8vh}}
@media(max-height:480px){.d199[open]{gap:5px}.d199 button{padding:.35em .65em}.d199 section{gap:4px}.d199 .say{font-size:20px}.d199 footer{padding:5px}}
dialog.d199[open]{--ring:min(39vw,63dvh,490px);padding:0;grid-template-columns:43% 57%;grid-template-rows:auto 1fr;gap:0;background:linear-gradient(0deg,#0a050be8,transparent 70%),linear-gradient(95deg,#19080ca8,transparent 67%);isolation:isolate}
.d199 header{grid-column:1/-1;padding:10px 3vw;background:linear-gradient(90deg,#160d13ee,#140d12aa);border-bottom:1px solid #e2ac6977}
.d199 header b{width:auto}
.d199 section{grid-column:2;grid-row:2;min-width:0;padding:3vmin 4vw 3vmin 1vw;align-content:center;text-shadow:0 2px 4px #000}
.d199 footer{grid-area:2/1;display:grid;align-content:center;gap:3vmin;background:none;padding:0;border:0;min-width:0}
.d199 .loader{position:relative;display:grid;align-items:center;min-height:calc(var(--ring)*.8)}
.d199 .hub{position:absolute;left:calc(var(--ring)*-.27);width:var(--ring);aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#fff9dc 0deg 1deg,transparent 1deg 5deg),#251a1a;border:3px double #fff1d0;box-shadow:0 0 0 4px #3b1714,0 0 0 6px #e2ca9b,0 0 32px #e03623a6}
.d199 .rotor{position:absolute;inset:4%;background:radial-gradient(circle,#1d1416 0 12%,#f2ce94 13% 14%,#350e10 15% 20%,transparent 21%),conic-gradient(#920c12,#ff3c25,#780a0c,#fa3420,#920c12);border-radius:50%;border:6px solid #25151a;box-shadow:inset 0 0 0 3px #ffad87,inset 0 0 22px #160002}
.d199 .rotor i{position:absolute;inset:36%;background:radial-gradient(#080509 52%,#211318 65%,#eb795c 68%,#400c0a 70%);border-radius:50%;transform:rotate(var(--angle)) translateX(115%)}
.d199 nav{display:grid;position:relative;width:auto;gap:clamp(5px,1.4vmin,15px);margin-left:calc(var(--ring)*.22);padding-right:10%;touch-action:pan-x}
.d199 nav button,.d199 nav button[aria-pressed=true]{position:relative;display:flex;align-items:center;gap:.55em;min-height:42px;border:2px solid #120b0b;border-radius:8px 48% 48% 8px / 12px 90% 90% 12px;background:linear-gradient(#20181c,#6d514e 13%,#423037 40%,#281b21 80%,#140c12);box-shadow:inset 0 0 0 1px #d8b39e77,0 4px 6px #000a;color:#fff2e2;font:900 clamp(15px,2.4vmin,25px)/1.25 system-ui;padding:.54em 17% .54em .65em;text-shadow:0 2px 2px #000;transform:rotate(-3deg);text-align:left}
.d199 nav button:before{content:attr(data-num);font:800 .72em monospace;color:#ffe6b7;border-right:3px double #cfaa93;padding-right:.45em}
.d199 nav button:after{content:'';position:absolute;right:17%;height:93%;border-left:3px double #170c0dcc}
.d199 nav button[aria-pressed=true]{background:linear-gradient(#710915,#ff8870 10%,#e73329 36%,#911524 80%,#4b0812);transform:translateX(9%) rotate(-3deg);box-shadow:inset 0 0 0 2px #ffbc8c,0 0 20px #fa3329b3}
.d199 aside{margin:0 5%;padding:9px 14px;border-left:3px solid #ff4936;background:#130e14dc;color:#fff0db}
.d199 .say{background:linear-gradient(105deg,#130e16f5,#431521ce);cursor:crosshair;border-color:#ff4936;overflow-wrap:anywhere}
.d199 .say:enabled:before{content:'⌖';color:#ff6855;margin-right:.25em}
.d199 .say:hover{outline:1px solid #ffc585}
.d199 .fire{background:#bf2028;color:white;border:1px solid #ffac86}
.d199 output,.d199 small,.d199 section>div:not(.ops,.args){background:#110a11b8;padding:4px 8px}
.d199 .shot{position:fixed;pointer-events:none;width:85px;height:13px;border-radius:0 100% 100% 0;background:linear-gradient(90deg,transparent,#ff3e16,#fff7be);filter:drop-shadow(0 0 6px #ff4c13);z-index:8}
@media(prefers-reduced-motion:no-preference){.d199 .rotor,.d199 nav button{transition:transform .22s ease-out}}
@media(max-aspect-ratio:4/5),(max-width:560px) and (orientation:portrait){
 dialog.d199[open]{grid-template-columns:100%;grid-template-rows:auto 1fr auto;--ring:min(65vw,31dvh)}
 .d199 section{grid-area:2/1;padding:12px 5vw}
 .d199 footer{grid-area:3/1;gap:8px;padding:6px 0 max(10px,env(safe-area-inset-bottom))}
 .d199 nav{margin-left:calc(var(--ring)*.29);padding-right:12%}
 .d199 header{padding:8px}.d199 header b{font-size:13px}.d199 header button{padding:6px}
}
@media(max-height:480px) and (orientation:landscape){
 .d199 header{padding:4px 3vw}.d199 nav button,.d199 nav button[aria-pressed=true]{font-size:14px;min-height:38px}
 .d199 footer{gap:5px}.d199 section{padding:5px 2vw}.d199 .ops button{font-size:13px}.d199 aside{padding:4px 8px}
}
body:has(.d199[open]) :is(.discussion78-body,#faultline-toggle,#book173,.beat127){visibility:hidden!important}
dialog.d199[open]{display:flex;flex-direction:column;justify-content:space-between;gap:8px;--ring:min(38vw,54dvh,440px);background:linear-gradient(0deg,#080611e6,transparent 49%,transparent 81%,#0e0816aa)}
.d199::backdrop{background:transparent}
.d199 header{background:none;border:none;padding:1.6vmin 3vw}
.d199 header b{border-left:4px solid #f54941;padding:6px 16px;background:linear-gradient(100deg,#140d1bec,transparent);text-shadow:0 2px 3px black}
.d199 section{width:min(94%,1040px);align-self:center;display:flex;flex-direction:column;align-items:center;gap:1vmin;padding:0 0 max(3vmin,env(safe-area-inset-bottom));margin-top:auto}
.d199 section small{align-self:flex-start;background:#0e0a18db;color:#ffeabc;padding:4px 15px;border-left:4px solid #ffa647}
.d199 section .say{position:relative;align-self:stretch;text-align:center;font:900 clamp(22px,4.2vmin,48px)/1.32 system-ui;letter-spacing:.04em;border:0;box-shadow:none;background:linear-gradient(96deg,transparent,#120c17ce 14% 85%,transparent);text-shadow:0 3px 1px #170917,0 0 12px #000;color:white;padding:.25em 3%;cursor:crosshair}
.d199 section .say:enabled:before{content:none}
.d199 section .say:hover{outline:none}
.d199 .say mark{background:linear-gradient(transparent 68%,#e0343977 68% 93%,transparent 93%);color:#ffdc72;padding:0 .08em;text-shadow:0 2px 4px black}
.d199 .say:hover mark{color:#fff7cf;background-color:#b71337aa}
.d199 section progress{width:94%;height:4px;border:0;background:#e2bd7540}
.d199 progress::-webkit-progress-bar{background:#e2bd7533}
.d199 progress::-webkit-progress-value{background:linear-gradient(90deg,#cc3332,#ffde85)}
.d199 .ops{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;width:100%}
.d199 .ops button{padding:.5em .9em;background:#100f1edd;border-radius:6px}
.d199 .ops .ammo{order:-1;margin-right:auto;background:linear-gradient(#f36b51,#a51f28 45%,#681422);border:1px solid #ffb48d;padding:.52em 2em .52em 1em;border-radius:6px 52px 52px 6px}
.d199 .ops .fire{background:#f6c969;color:#28151a}
.d199 footer{position:absolute;inset:0 auto 0 0;width:min(47vw,650px);padding:12px 0;gap:8px;overflow-y:auto;z-index:3;background:linear-gradient(90deg,#09070ded 0%,#0b0715ce 70%,transparent)}
.d199 footer aside{margin:0 6%;font-size:14px}
.d199 .dismiss{justify-self:center}
.d199[data-open=yes] section{pointer-events:none;opacity:.12}
.d199[data-open=yes] header b{visibility:hidden}
.d199 .args{width:min(100%,760px)}
.d199 .args button{background:#110e1cf2;border-left:4px solid #dfae68}
.d199[data-answer=yes] .say{font-size:clamp(18px,3vmin,28px)}
.d199[data-answer=yes] small{align-self:center}
.d199 output{font-size:.95em}
@media(prefers-reduced-motion:no-preference){
.d199 .say.enter{animation:flow203 5.6s linear forwards}
.d199[data-stop=yes] .say.enter,.d199[data-open=yes] .say.enter{animation-play-state:paused}
.d199 footer{animation:draw203 .18s ease-out}
@keyframes flow203{0%{opacity:.35;transform:translateX(7%)}8%{opacity:1;transform:translateX(3%)}100%{transform:translateX(-3%)}}
@keyframes draw203{from{transform:translateX(-16%);opacity:.3}}
}
@media(max-width:650px){
.d199 footer{width:95vw;--ring:min(68vw,48dvh)}
.d199 header{gap:4px}.d199 header button,.d199 header b{font-size:13px;padding:6px}
.d199 .ops button{font-size:13px;padding:8px}.d199 .ops .ammo{margin:0;padding:8px 16px}
.d199 section .say{font-size:22px}
}
@media(max-height:480px) and (orientation:landscape){
.d199 header{padding:4px 2vw}.d199 section{padding-bottom:5px;gap:3px}
.d199 section .say{font-size:20px;padding:3px}
.d199 .ops button,.d199 .ops .ammo,.d199 .args button{padding:5px 10px}
.d199 footer{width:51vw;gap:4px;padding:4px 0;--ring:50dvh}
.d199 nav{gap:4px}.d199 footer aside{padding:4px 8px}
.d199 section output,.d199 section small{font-size:13px;padding:2px 8px}
}
dialog.d199[open]{background:linear-gradient(0deg,#080910f2,transparent 45%,transparent 87%,#07070aa6);font-family:system-ui,sans-serif}
.d199 header b{background:linear-gradient(105deg,#15131aea,#110f18a1 80%,transparent);font-size:clamp(14px,1.9vmin,21px);border-color:#f1b764}
.d199 header button,.d199 .ops button:not(.fire,.ammo){border:1px solid #dcb98166;background:#100d18ba;color:#fff6e4;border-radius:6px}
.d199 section{width:min(94vw,1000px);gap:7px;padding-bottom:max(14px,env(safe-area-inset-bottom))}
.d199 section small{color:#ffe2a0;letter-spacing:.08em;background:linear-gradient(100deg,#130e16ee,#130e16a0);border-color:#f5c56c}
.d199[data-seat="2"] small{border-color:#81d5ff;color:#c6ecff}
.d199[data-seat="3"] small{border-color:#ff6963;color:#ffbbb0}
.d199 section .say{display:block;min-height:2.95em;font-size:clamp(22px,3.6vmin,38px);line-height:1.4;padding:.12em 4%;text-wrap:balance;letter-spacing:.02em;background:linear-gradient(100deg,transparent,#0a0812c7 12% 88%,transparent)}
.d199 .say mark{color:#ffda86;background:linear-gradient(transparent 77%,#ce414e99 77% 94%,transparent 94%)}
.d199 section progress{height:3px;width:100%}
.d199 section output{padding:2px 8px;background:none;color:#ffe6bc;text-align:center;font-size:clamp(13px,1.7vmin,16px);line-height:1.35}
.d199 .ops button{min-height:42px;padding:.42em 1em}
.d199 section .args{width:100%;gap:6px;counter-reset:answer}
.d199 .args button{display:flex;align-items:center;gap:.8em;padding:9px 14px;background:linear-gradient(100deg,#1c1622fa,#0d111cf0);border:1px solid #e8c78866;border-left:3px solid #d7a857;line-height:1.35;counter-increment:answer}
.d199 .args button:before{content:counter(answer,upper-alpha);font:italic bold 1.2em Georgia;color:#ffda89}
.d199 .args button:is(:hover,:focus-visible){background:#562032;outline:1px solid #ffcc74}
.d199[data-answer=yes] section .say{min-height:0;font-size:clamp(17px,2.5vmin,26px);color:#fff}
.d199[data-answer=yes] output{font-size:clamp(15px,2.2vmin,21px);color:#ffdd95}
.d199 .ops .ammo{max-width:44%;overflow-wrap:anywhere}
.d199 section>div[hidden],.d199 [hidden]{display:none!important}
.d199 section>div:not(.ops,.args){background:#0d101bf2;border-left:3px solid #dfb674;padding:12px;max-height:28dvh;overflow:auto}
.d199 footer aside{min-height:3.6em}
@media(prefers-reduced-motion:no-preference){
 .d199 .say.enter{animation:line204 .32s ease-out both}
 .d199[data-stop=yes] .say.enter,.d199[data-open=yes] .say.enter{animation-play-state:running}
 .d199 .args{animation:line204 .28s ease-out both}
 .d199 .args button{transition:background .16s}
 @keyframes line204{from{opacity:.45;transform:translateX(14px)}to{opacity:1;transform:none}}
}
@media(max-width:600px){
 .d199 section{width:94%;gap:6px}
 .d199 .ops{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px}
 .d199 .ops .ammo{grid-column:1/-1;max-width:100%;width:100%;border-radius:6px 26px 26px 6px;margin:0}
 .d199 section .say{font-size:clamp(19px,5.5vw,23px);min-height:4.3em;padding:4px 2%}
 .d199 .args button{padding:8px;font-size:15px}
 .d199 header b{letter-spacing:0}
 .d199[data-open=yes] header{visibility:hidden}
}
@media(max-height:500px) and (orientation:landscape){
 .d199 section{width:96vw;gap:3px;padding-bottom:5px}
 .d199 section .say{font-size:clamp(17px,3.1vw,22px);padding:2px 3%;min-height:2.85em}
 .d199 section .ops{display:flex}
 .d199 .ops .ammo{width:auto;max-width:42%;margin-right:auto}
 .d199 .ops button,.d199 .args button{padding:5px 10px;min-height:35px;font-size:14px}
 .d199 section .args{gap:4px}
 .d199 header button,.d199 header b{font-size:13px;padding:5px 8px}
 .d199[data-answer=yes] section .say{font-size:16px}
 .d199 section output{font-size:13px}
}
body:has(dialog.d199[open]) :is(.l94,.law97,.art-court-record){visibility:hidden!important}
dialog.d199[open]{display:grid;grid-template-columns:41% 59%;grid-template-rows:auto 1fr;--ring:min(37vw,49dvh,420px);gap:0;padding:0;background:linear-gradient(0deg,#080610ef,transparent 75%),linear-gradient(95deg,#0a08138a,transparent)}
.d199 header{grid-area:1/1/2/3;position:static;width:100%;height:auto;visibility:visible!important}
dialog.d199 footer{grid-area:2/1;display:grid;position:static;align-self:center;align-content:center;gap:10px;width:100%;padding:8px 0;overflow:visible;background:none;animation:none}
dialog.d199 section{grid-area:2/2;align-self:end;width:auto;margin:9px 3vw max(3dvh,env(safe-area-inset-bottom)) 2vw;display:flex;flex-direction:column;align-items:stretch;gap:8px;background:linear-gradient(115deg,#0c0914ef,#0c0914bd);padding:clamp(9px,2vmin,20px);border-top:2px solid #d7ac70;border-radius:5px}
.d199 section .say{font-size:clamp(18px,3.1vmin,32px);text-align:left;padding:4px;min-height:2.8em;max-height:28dvh;overflow:auto;background:none}
.d199 section .say:disabled{opacity:1;font-size:1.05em;cursor:default;min-height:0}
.d199 .ops{display:flex;gap:6px;justify-content:flex-end}
.d199 .ops .fire{margin-left:auto}
.d199 nav{padding-right:10%;grid-template-columns:minmax(0,1fr)}
.d199 nav button,.d199 nav button[aria-pressed=true]{width:100%;font-size:clamp(14px,2.1vmin,22px);margin:0}
.d199 nav span{min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.d199 .loader{min-height:var(--ring)}
.d199 .turn205{display:flex;align-items:center;justify-content:center;gap:10px}
.d199 .turn205 button{font-size:18px;padding:3px 14px;min-height:34px;width:auto}
.d199 footer aside{position:relative;overflow:auto;max-height:17dvh;min-height:0;overflow-wrap:anywhere;padding:8px 12px;margin:0 4%;font-size:clamp(13px,1.7vmin,16px)}
.d199 section>div:not(.ops,.args){white-space:pre-line}
.d199 .args button{text-align:left}
@media(max-width:560px),(orientation:portrait){
dialog.d199[open]{grid-template-columns:100%;grid-template-rows:auto 1fr auto;--ring:min(56vw,27dvh)}
.d199 header{grid-area:1/1}.d199 header button{width:auto}
dialog.d199 footer{grid-area:2/1;gap:6px;align-self:end}
.d199 nav{margin-left:calc(var(--ring)*.38);padding-right:12%}
.d199 footer aside{max-height:11dvh;padding:5px 10px}
dialog.d199 section{grid-area:3/1;margin:0 3vw max(8px,env(safe-area-inset-bottom));gap:5px}
.d199 section .say{font-size:18px;min-height:0;max-height:18dvh}
.d199 .ops{display:flex;justify-content:center}.d199 .ops button{width:auto}
}
@media(max-height:500px) and (orientation:landscape){
dialog.d199[open]{--ring:min(32vw,46dvh)}
dialog.d199 section{margin:5px 2vw 6px 1vw;padding:6px;gap:4px}
dialog.d199 footer{gap:4px;padding:4px 0}
.d199 nav button,.d199 nav button[aria-pressed=true]{min-height:34px;padding:5px 17% 5px 7px;font-size:14px}
.d199 footer aside{padding:4px 8px}.d199 .turn205 button{min-height:28px;padding:1px 12px}
.d199 section .say{font-size:17px}.d199 .ops button{min-height:32px;padding:5px 9px}
}
body:has(.d199.duel[open]) :is(iframe.civil-stage,iframe.frame98,.discussion78 iframe){visibility:visible!important}
dialog.d199.duel[open]{background:linear-gradient(0deg,#070611dc,transparent 48%),linear-gradient(90deg,#11091199,transparent 47%);grid-template-rows:auto minmax(0,1fr);--ring:min(34vw,44dvh,390px)}
.d199.duel footer{align-self:end;max-height:100%;overflow:auto;align-content:safe center;padding-bottom:3dvh}
.d199.duel section{max-height:44dvh;gap:5px;padding:10px;overflow:auto;align-content:start}
.d199.duel section>*{flex-shrink:0}
.d199.duel section .args{overflow:auto;min-height:48px;flex:1 1 auto}
.d199.duel .args button[aria-pressed=true]{border-color:#ffce81;background:linear-gradient(100deg,#a22035,#4c101f);color:#fff3c8}
.d199.duel .args button{font-size:clamp(14px,1.95vmin,18px)}
.d199.duel>.say{position:absolute;z-index:4;left:59%;width:39%;top:30%;transform:translateY(-50%) rotate(-2deg);color:white;font:900 clamp(20px,3.25vmin,38px)/1.45 system-ui;letter-spacing:.03em;max-height:32dvh;overflow:auto;text-wrap:balance;text-shadow:1px 3px 1px #080514,0 0 8px #050416;background:linear-gradient(103deg,#100d1aef,#2d0d19ad 75%,transparent);border:0;border-left:4px solid #f4bc68;padding:.4em .65em;cursor:crosshair;box-shadow:none}
.d199.duel>.say:before{content:attr(data-speaker);display:block;font:700 clamp(12px,1.7vmin,18px) system-ui;letter-spacing:.15em;color:#efc9ac;margin-bottom:.25em}
.d199.duel>.say mark{display:block;width:fit-content;font-size:1.12em;color:#ffe181;background:linear-gradient(transparent 70%,#eb343693 70% 93%,transparent);margin-top:.12em}
.d199.duel>.say.enter{animation:none}
.d199.duel[data-moving=yes]>.say{visibility:hidden}
.d199.duel[data-shot=yes] :is(section,footer){opacity:.18;pointer-events:none}
.d199.duel[data-shot=yes] header{pointer-events:none}
.d199 .react206{position:absolute;z-index:7;left:57%;top:23%;color:#ffe6a9;font:italic 1000 clamp(33px,7vmin,78px) Georgia;text-shadow:2px 3px #a11429,0 0 6px #160918;transform:rotate(10deg);pointer-events:none}
.d199.duel .ops button{min-height:34px;padding:4px 12px}
.d199.duel .ops .fire:disabled{opacity:.55}
.d199.duel section>div:first-of-type:not([hidden]){position:fixed;z-index:10;inset:12dvh 4vw auto;max-height:48dvh;white-space:pre-line;background:#100e1afa}
@media(orientation:portrait),(max-width:560px){
dialog.d199.duel[open]{grid-template-rows:auto minmax(0,1fr) auto;--ring:min(45vw,21dvh)}
.d199.duel>.say{top:30%;left:4%;width:92%;max-height:18dvh;font-size:clamp(16px,4.5vw,23px);transform:translateY(-50%) rotate(-1deg)}
.d199.duel footer{gap:2px;padding:0 0 4px;max-height:34dvh}
.d199.duel footer aside{max-height:6dvh}
.d199.duel section{max-height:29dvh;padding:5px;gap:3px}
.d199.duel .args button{padding:5px 8px}
.d199.duel nav button,.d199.duel nav button[aria-pressed=true]{padding:3px 14% 3px 6px;min-height:32px}
.d199.duel .turn205 button{min-height:27px;padding:0 13px}
.d199.duel header b{width:auto;max-width:48%;font-size:12px}
.d199.duel header button{font-size:12px;padding:4px}
}
@media(orientation:landscape) and (max-height:550px){
.d199.duel>.say{top:31%;font-size:clamp(16px,4.4vmin,22px);max-height:34dvh}
.d199.duel section{max-height:47dvh;gap:2px;padding:4px}
.d199.duel .args button{padding:3px 7px;font-size:13px}
.d199.duel .ops button{min-height:28px;font-size:13px}
.d199.duel output{font-size:12px}
}
.d199.duel section>strong{display:block;overflow:auto;white-space:pre-line;max-height:19dvh;padding:5px 11px;border-left:3px solid #ffd084;color:#fff7e4;background:linear-gradient(95deg,#422035aa,transparent);font:700 clamp(15px,2.3vmin,22px)/1.45 system-ui;text-align:left}
.d199.duel section>strong:before{content:"主張";display:inline-block;font:700 .72em system-ui;letter-spacing:.12em;color:#ffd084;margin-right:.9em}
.d199.duel section>output{text-align:left}
@media(orientation:portrait){.d199.duel section>strong{max-height:11dvh}.d199.duel footer{max-height:38dvh}}
@media(max-height:500px){.d199.duel section>strong{font-size:14px;padding:3px 7px}}
.d199 .sweep208{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(106deg,transparent 29%,#22111fbc 30%,#100b19 49%,#f6cf87 49.3%,#922d38 49.7%,transparent 52%)}
.d199.duel>.say[data-question=yes]{border-color:#9fdbe9;cursor:default}
.d199.duel>.say[data-question=yes] mark{color:#d2f6ff;background:none}
.d199.duel>.say mark{position:relative}
.d199.duel>.say mark:after{content:"";position:absolute;bottom:3%;left:0;width:100%;height:2px;background:currentColor;transform-origin:left}
.d199.duel[data-shot=yes]>.say mark:after{display:none}
.d199.duel .stamp208{position:absolute;pointer-events:none;z-index:9;top:61%;left:50%;transform:translate(-50%,-50%) rotate(-4deg);padding:.25em 1.8em;color:#fff1cf;max-width:94vw;width:max-content;text-align:center;background:linear-gradient(106deg,transparent,#891e30 13%,#320d1d 90%,transparent);font:900 clamp(21px,4vmin,46px)/1.25 system-ui;letter-spacing:.08em;text-shadow:0 2px 4px #200;}
.d199.duel .stamp208 em{display:block;font:700 .53em system-ui;color:#ffd48a;letter-spacing:.14em}
@media(orientation:landscape) and (min-width:561px){
.d199.duel[data-side=left]>.say{left:4%;top:25%;width:38%;transform:translateY(-50%) rotate(1deg);border-color:#89d9f4;background:linear-gradient(98deg,#101223ef,#0c2038ab 80%,transparent)}
.d199.duel[data-side=bench]>.say{left:60%;top:36%;width:37%;transform:translateY(-50%)}
.d199.duel[data-side=right]>.say{left:56%;width:42%;top:35%}
.d199.duel[data-side=left] footer{max-height:57dvh}
}
@media(prefers-reduced-motion:no-preference){
.d199.duel>.say mark:after{animation:rule208 .34s .22s ease-out both}
@keyframes rule208{from{transform:scaleX(0)}to{transform:scaleX(1)}}
}
.d199 .count209{display:flex;align-items:center;justify-content:center;font:700 clamp(13px,1.8vmin,18px) system-ui;font-variant-numeric:tabular-nums;color:#ffdc96;margin-right:auto;white-space:nowrap}
.d199 .count209[data-urgent=yes]{color:#ff8f7b}
.d199.duel .ops{flex-wrap:wrap;align-items:center}
.d199.duel section progress{height:5px;display:block}
.d199.duel[data-shot=yes] section{opacity:.56}
@media(max-width:390px),(max-height:400px){.d199.duel .ops button{padding:4px 7px;font-size:13px}.d199.duel .ops{gap:4px}}
.d199.duel>.say{overscroll-behavior:contain}
.d199.duel[data-seat="0"]>.say{background:linear-gradient(100deg,#151022fa,#19101bed);font-size:clamp(16px,2.6vmin,27px)}
.d199.duel[data-seat="0"]::backdrop{background:#0f0a19ba}
@media(max-height:500px) and (orientation:landscape){
.d199.duel section{overflow:auto;gap:2px}
.d199.duel section>strong{flex:1 1 auto;min-height:26px;overflow:auto}
.d199.duel section>output{max-height:9dvh;overflow:auto}
.d199.duel .ops{flex-wrap:nowrap;gap:3px}
.d199.duel .ops button{min-width:0;overflow-wrap:anywhere;padding:4px 6px}
.d199.duel .count209{font-size:12px}
}
@media(orientation:portrait){
.d199.duel section{gap:3px}
.d199.duel section>strong{flex:1 1 auto;min-height:26px;overflow:auto}
.d199.duel section>output{max-height:6dvh;overflow:auto}
.d199.duel .ops{gap:4px}
.d199.duel .ops button{padding:4px 7px}
}
@media(orientation:landscape){
 dialog.d199.duel[open]{grid-template-columns:41% 59%;grid-template-rows:auto minmax(0,1fr);padding-inline:env(safe-area-inset-left) env(safe-area-inset-right);padding-bottom:env(safe-area-inset-bottom);--ring:min(33vw,42dvh,390px)}
 dialog.d199.duel header{grid-area:1/1/2/3;flex-wrap:nowrap;min-width:0;padding:3px 2vw}
 dialog.d199.duel header b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
 dialog.d199.duel header button{flex-shrink:0}
 dialog.d199.duel footer{grid-area:2/1;max-height:100%;padding-bottom:1dvh;align-content:safe center;overflow:auto}
 dialog.d199.duel section{grid-area:2/2;margin:0 2vw 1dvh 1vw;max-height:42dvh;min-width:0}
 dialog.d199.duel[data-side]>.say,dialog.d199.duel>.say{left:auto;right:max(2vw,env(safe-area-inset-right));width:43%;top:clamp(46px,16dvh,115px);max-height:36dvh;transform:none;overflow:auto;touch-action:pan-y}
 dialog.d199.duel .ops{flex-shrink:0}
}
@media(orientation:landscape) and (max-height:425px){
 dialog.d199.duel .ops button,dialog.d199.duel header button{white-space:nowrap;font-size:12px;padding:4px 6px;min-height:29px}
 dialog.d199.duel .ops{gap:2px}
 dialog.d199.duel section{padding:3px;font-size:12px;gap:1px}
 dialog.d199.duel footer{gap:1px}
 dialog.d199.duel footer aside{max-height:15dvh;padding:2px 8px}
 dialog.d199.duel nav button{min-height:29px;font-size:13px}
 dialog.d199.duel .count209{font-size:11px}
}
@media(orientation:portrait){
 dialog.d199.duel[open]{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto}
 dialog.d199.duel header{grid-area:1/1}
 dialog.d199.duel footer{grid-area:2/1;max-height:36dvh;overflow:auto}
 dialog.d199.duel section{grid-area:3/1;max-height:29dvh}
 dialog.d199.duel>.say{top:11dvh;transform:none;max-height:20dvh}
}
@media(orientation:portrait) and (max-height:730px){
 dialog.d199.duel[open]{--ring:min(43vw,21dvh)}
 dialog.d199.duel footer{gap:1px;padding:0;max-height:42dvh}
 dialog.d199.duel .loader{min-height:0}
 dialog.d199.duel nav button{min-height:27px;padding-block:3px}
 dialog.d199.duel footer aside{max-height:6dvh;padding-block:1px}
 dialog.d199.duel .turn205 button{min-height:26px;padding-block:0}
 dialog.d199.duel .ops button{font-size:12px;padding:4px}
 dialog.d199.duel .count209{font-size:11px}
}
dialog.d199.duel header{min-width:0;display:flex;flex-wrap:nowrap;gap:5px}
dialog.d199.duel header b{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
dialog.d199.duel header button{flex:none}
dialog.d199.duel .tempo226{border-color:#7fe7c9;color:#99f1d9}
@media(max-width:480px){dialog.d199.duel header{padding-inline:6px;gap:3px}dialog.d199.duel header button{padding:5px 6px;font-size:12px}}
</style>
<header><b></b><button>案情</button><button>原版卷證</button></header>
<section><small></small><div hidden></div><strong></strong><button class="say"></button><progress max="1"></progress><output aria-live="polite"></output><div class="ops"><time class="count209" hidden></time><button>暫停</button> <button>下一句 ›</button> <button class="fire">反駁</button></div></section>
<footer><div class="loader"><div class="hub" aria-hidden="true"><div class="rotor"></div></div><nav aria-label="選擇言彈"></nav></div><div class="turn205"><button aria-label="上一枚">‹</button><span></span><button aria-label="下一枚">›</button></div><aside></aside></footer>`;
 const el=x=>d.querySelector(x),[info,old,punch,pause,next,fire,prevDoc,nextDoc]=d.querySelectorAll('button');
 const fact=el('section div'),out=el('output'),nav=el('nav');
 el('header b').textContent=scripted?(i+1)+' / '+c.questions.length+'　'+q.stage:title;
 fact.textContent=scripted?c.fact:context||'';info.hidden=!fact.textContent;
 if(!scripted){old.textContent=backLabel||'返回';fire.textContent=send||'確認選擇';next.hidden=lines.length<2}
 const stage=host.querySelector('.discussion78'),frame=stage?.querySelector('iframe')||host.querySelector('iframe.frame98,iframe.civil-stage');
 const cue=(view,pose,line)=>frame?.contentWindow?.postMessage({type:'court78-speaker',view,pose,line},location.origin);
 const panel=el('section');
 const target=lines.findIndex(x=>x.target);
 const clock=el('.count209'),meter=el('progress');
 let duration=12000,baseDuration=12000,shots=0,speed=1
 try{if(localStorage.getItem('wheel-speed')==='2')speed=2}catch{}
 const tempo=document.createElement('button')
 tempo.type='button';tempo.className='tempo226'
 function tempoLabel(){
  tempo.textContent=speed===1?'標準':'慢讀'
  tempo.title=speed===1?'切換慢讀，時間加倍':'恢復標準速度'
  tempo.setAttribute('aria-label',tempo.title)
 }
 tempoLabel()
 tempo.onclick=()=>{if(locked)return;speed=3-speed;try{localStorage.setItem('wheel-speed',String(speed))}catch{}
  duration=baseDuration*speed;time=0;last=performance.now();count();tempoLabel()
 }
 old.before(tempo)
 {clock.hidden=false;meter.setAttribute('aria-label','本句剩餘時間')}
 function count(){
  const left=Math.max(0,duration-time);
  meter.value=left/duration;
  clock.textContent=(left/1000).toFixed(1)+' 秒　'+shots+' 發';
  clock.dataset.urgent=left<=1500?'yes':'no'
 }
 let at=Math.max(0,Math.min(startAt,lines.length-1)),doc=0,locked=false,done=false,held=false,time=0,last=performance.now(),timer;
 function close(){window.removeEventListener('resize',reframe);camera?.cancel?.();clearInterval(timer);d.close();d.remove();if(!done){stage?._send?.();frame?.send98?.();if(frame?.dataset.view)cue(+frame.dataset.view,"neutral","")}}
 function back(){if(!done&&!locked){close();if(host.isConnected)classic()}}
 old.onclick=back;d.oncancel=e=>{e.preventDefault();if(locked)return;if(!fact.hidden)info.click();else back()};
 prevDoc.onclick=()=>arm(doc-1);nextDoc.onclick=()=>arm(doc+1);
 function play(stop){held=stop;d.dataset.stop=stop?'yes':'no';pause.textContent=stop?'繼續':'暫停';last=performance.now()}
 info.onclick=()=>{fact.hidden=!fact.hidden;info.textContent=fact.hidden?'案情':'收起';last=performance.now()};
 const rotor=el('.rotor'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(let j=0;j<6;j++){
  const hole=document.createElement('i');hole.style.setProperty('--angle',j*60+'deg');rotor.append(hole)
 }
 let turns=0,startY=null,swipeAt=-Infinity;
 nav.onpointerdown=e=>{startY=e.clientY};
 nav.onpointercancel=()=>startY=null;
 nav.onpointerup=e=>{
  if(startY!==null&&Math.abs(e.clientY-startY)>23){
   swipeAt=performance.now();arm(doc+Math.sign(startY-e.clientY))
  }
  startY=null
 };
 const size=Math.min(docs.length,4);
 for(let k=0;k<size;k++){
  const b=document.createElement('button');b.append(document.createElement('span'));
  b.onclick=e=>{if(!e.detail||performance.now()-swipeAt>280)arm(+b.dataset.id)};
  nav.append(b)
 }
 function arm(n){
  if(done||panel.inert||locked)return;
  if(n!==doc&&d.open&&!moving&&!locked){time=Math.min(time,Math.max(0,duration-5000*speed));count()}
  if(n!==doc){turns+=Math.sign(n-doc);sound?.blip(580)}
  rotor.style.transform='rotate('+turns*60+'deg)';
  doc=(n+docs.length)%docs.length;
  const start=Math.max(0,Math.min(docs.length-size,doc-1));
  Array.from(nav.children).forEach((b,k)=>{
   const id=start+k;b.dataset.num=String(id+1).padStart(2,'0');b.dataset.id=id;b.title=docs[id].name;
   b.firstChild.textContent=docs[id].name;b.setAttribute('aria-pressed',id===doc);
  });
  el('.turn205 span').textContent='言彈　'+(doc+1)+' / '+docs.length;
  const item=docs[doc];
  el('aside').textContent=item.name+(item.desc&&item.desc!==item.name?'　'+item.desc:'');el('aside').scrollTop=0;
  if(!paired)el('strong').hidden=true;
  if(paired){
   arg=cartridges[doc];
   el('strong').textContent=q.options[arg];
   el('strong').scrollTop=0;
   out.textContent=lesson.ask||'點金色字句反駁';
  }
 }
 const paired=!!q.options?.length;
 let arg,moving=false,scene=0,camera;
 const animate=(node,frames,ms)=>{if(!reduce)node.animate?.(frames,{duration:ms,easing:'cubic-bezier(.2,.7,.3,1)',fill:'both'})};
 // Each chamber owns the whole response, even if the source lists are shuffled.
 const cartridges=paired?(links||docs.map((_,b)=>{
  const key=scripted?q.correct:0;
  if(b===q.evidence)return key;
  const alternatives=q.options.map((_,j)=>j).filter(j=>j!==key);
  return alternatives[(b-Number(b>q.evidence))%alternatives.length]??key
 })):null;
 {
  d.classList.add('duel');d.append(punch);el('small').hidden=true;
  el('strong').setAttribute('aria-live','polite');
  fire.textContent=send||'發射';
  old.textContent=backLabel||'回法庭';
 }
 function compose(seat,phrase){
  if(!seat||!frame?.contentWindow)return;
  const side=seat===2?'left':seat===7?'bench':'right';
  d.dataset.side=side;
  const sign=seat===2?1:-1;
  if(!reduce&&frame.animate&&innerHeight>540&&innerWidth>innerHeight){
   const changed=d.dataset.seat!==String(seat);
   camera?.cancel?.();
   if(changed){
    const sweep=document.createElement('i');sweep.className='sweep208';d.append(sweep);
    animate(sweep,[{translate:sign*80+'% 0'},{translate:-sign*85+'% 0'}],275);
    setTimeout(()=>sweep.remove(),285)
   }
   const tight=seat===7?1.04:1.12;
   const atScale=(scale,shift)=>({transform:'translateX('+shift+'%) scale('+scale+')',transformOrigin:'50% 34%'});
   camera=frame.animate([
    {...atScale(seat===7?1.02:1.06,sign*(seat===7?.7:2)),opacity:changed?.8:1},
    atScale(tight,sign*(seat===7?1.6:4))
   ],{duration:1150,easing:'cubic-bezier(.22,.61,.36,1)',fill:'forwards'})
  }
  cue(seat,seat===3?['read','argument','counter'][(at+i)%3]:'argument',phrase);
 }
 function reframe(){
  camera?.cancel?.();camera=null;startY=null
  if(!d.open||locked||!frame?.contentWindow)return
  const {seat,text}=lines[at]
  if(seat)cue(seat,seat===3?'argument':'neutral',text)
 }
 window.addEventListener('resize',reframe)
 function show(){
  const token=++scene;
  const {text:phrase,seat=0,cut:accent,speaker}=lines[at];
  time=0;el('progress').value=1;
  baseDuration=Math.max(12000,Math.min(42000,phrase.length*310+4800));duration=baseDuration*speed;last=performance.now();count();
  moving=true;d.dataset.moving='yes';fire.disabled=true;punch.disabled=true;
  const name=(speaker||(seat===7?'審判長':seat===2?'辯護人':seat===3?'檢察官':'卷證'))+'　'+(at+1)+' / '+lines.length;
  const start=performance.now();
  function focus(){
   if(!d.open||!d.isConnected||scene!==token)return;
   punch.scrollTop=0;
   if(seat&&frame?.contentWindow){
    const follow=frame.contentDocument?.querySelector('.camera128');
    if(!follow&&performance.now()-start<4500){setTimeout(focus,65);return}
    follow?.querySelector('[aria-expanded] + div')?.children[2]?.click();
    compose(seat,phrase);
   }
   d.dataset.seat=seat;
   setTimeout(()=>{
    if(!d.open||!d.isConnected||scene!==token)return;
    const split=Math.max(phrase.lastIndexOf('，'),phrase.lastIndexOf('。',phrase.length-2));
    const cut=accent??(phrase.length>52||phrase.length-split<4?0:split+1);
    punch.dataset.question='no';
    const tag=document.createElement('mark');tag.textContent=phrase.slice(cut);
    punch.textContent=phrase.slice(0,cut);punch.append(tag);punch.dataset.speaker=name;
    punch.setAttribute('aria-label',phrase);punch.scrollTop=0;
    d.dataset.moving='no';moving=false;punch.disabled=false;fire.disabled=false;
    const dir=seat===2?-1:1;
    animate(punch,[{opacity:0,translate:dir*48+'px 0'},{opacity:1,translate:'0 0'}],230);
    animate(tag,[{opacity:0,translate:dir*16+'px 0'},{opacity:0,translate:dir*16+'px 0',offset:cut?.52:.15},{opacity:1,translate:'0 0'}],cut?Math.min(980,340+cut*43):280);
    last=performance.now();out.textContent=lesson.ask||'點金色字句反駁';
   },!reduce&&seat&&frame?250:0)
  }
  focus()
 }
 function advance(){
  if(locked||moving)return;
  at=(at+1)%lines.length;show()
 }
 pause.onclick=()=>{if(!locked)play(!held)};next.onclick=advance;
 function shoot(e){
  if(locked||done||moving)return;
  locked=true;shots++;count();fact.hidden=true;info.textContent='案情';d.dataset.shot='yes';
  const valid=scripted?at===target&&doc===q.evidence:lines[at].target!==false;
  const hit=valid&&(scripted?arg===q.correct:isHit?.(arg,doc,at));
  if(!valid)out.textContent=at!==target?(scripted?'這句符合案情，繼續聽。':'請聽下一句，找出要反駁的主張。'):'這份卷證不足，下一輪可換彈再試。';
  const seat=lines[at].seat;
  const mark=punch.querySelector('mark')||punch;
  const src=nav.querySelector('[aria-pressed=true]').getBoundingClientRect(),dst=mark.getBoundingClientRect();
  const x=src.right-15,y=src.top+src.height/2;
  const bounds=punch.getBoundingClientRect();
  const dx=dst.left+dst.width/2-x,dy=Math.min(bounds.top+bounds.height-10,Math.max(bounds.top+10,dst.top+dst.height/2))-y;
  const bolt=document.createElement('i');bolt.className='shot';
  if(!reduce){
   Object.assign(bolt.style,{left:x-85+'px',top:y-6+'px',transformOrigin:'right center'});
   d.append(bolt);
   const angle=' rotate('+Math.atan2(dy,dx)+'rad)';
   animate(bolt,[{transform:'translate(0,0)'+angle},{transform:'translate('+dx+'px,'+dy+'px)'+angle}],235)
  }
  sound?.blip(740);
  setTimeout(()=>{
   bolt.remove();if(!d.open||!d.isConnected)return;
   if(seat&&hit!=null)cue(seat,hit?'shock':'counter',seat===2&&hit?'異議！':'');
   if(hit){
    sound?.blip(1060);
    if(seat&&!reduce){
     const stamp=document.createElement('span'),proof=document.createElement('em');stamp.className='stamp208';
     stamp.textContent='異議！';proof.textContent=docs[doc].name;stamp.append(proof);d.append(stamp);
     animate(stamp,[{opacity:0,translate:'-25vw 0'},{opacity:1,translate:'0 0',offset:.23},{opacity:1,translate:'1vw 0',offset:.8},{opacity:0,translate:'16vw 0'}],965)
    }
    if(!reduce){
     const chars=Array.from(mark.textContent);mark.textContent='';
     chars.forEach((ch,k)=>{
      const part=document.createElement('span');part.textContent=ch;part.style.display='inline-block';mark.append(part);
      animate(part,[{transform:'none',opacity:1},{transform:'translate('+((k-chars.length/2)*9)+'px,'+((k%2?1:-1)*(30+k%4*16))+'px) rotate('+(k%2?46:-55)+'deg)',opacity:0}],510)
     })
    }
    animate(punch,[{opacity:1,filter:'brightness(2.4)'},{opacity:0}],580)
   }else if(hit===false){sound?.blip(230);animate(mark,[{color:'#fe8666'},{color:'#ffe181'}],400)}
   const react=document.createElement('span');react.className='react206';
   react.textContent=seat&&hit!=null?(hit?'…！':'……'):'';d.append(react);
   animate(react,[{scale:'.5',opacity:0},{scale:'1.12',opacity:1,offset:.25},{scale:'1',opacity:1}],330);
   setTimeout(()=>{
    react.remove();if(!d.open||!d.isConnected)return;
    if(!valid){
     locked=false;d.dataset.shot='no';play(false);advance();return
    }
    done=true;close();if(host.isConnected){
     if(paired)submit(arg,doc);else submit(doc,at);
     if(scripted||opponent)responses209(host)
    }
   },reduce?360:hit?900:490)
  },reduce?0:235)
 }
 punch.onclick=fire.onclick=shoot;
 let wheel=-Infinity;
 d.onwheel=e=>{if(locked||e.target.closest('aside,strong,.say,section>div:not(.ops)')||!e.deltaY||d.scrollHeight>d.clientHeight&&!nav.contains(e.target))return;e.preventDefault();if(performance.now()-wheel>150){arm(doc+Math.sign(e.deltaY));wheel=performance.now()}};
 d.onkeydown=e=>{
  e.stopPropagation();if(locked||panel.inert)return;
  const key=e.key;
  if(key===' '&&(locked||e.target===tempo||e.target===pause||e.target===next||e.target===info||e.target===old))return;
  if(key===' '||key==='ArrowRight'||key==='ArrowLeft'||/^[1-9]$/.test(key)){
   e.preventDefault();if(e.repeat)return;
   if(key===' ')shoot(e);else if(key.startsWith('Arrow'))arm(doc+(key==='ArrowRight'?1:-1));else if(+key<=docs.length)arm(+key-1)
  }
 };
 host.append(d);d.showModal();arm(initial);play(held);show();(nav.querySelector('[aria-pressed=true]')).focus({preventScroll:true});
 timer=setInterval(()=>{
  if(!d.isConnected||!d.open){window.removeEventListener('resize',reframe);camera?.cancel?.();clearInterval(timer);return}
  const now=performance.now();
  if(!moving&&!locked&&!held&&fact.hidden&&!document.hidden&&!punch.matches?.(':active')&&!d.querySelector('nav:active,aside:active,section strong:active')){time+=Math.min(500,now-last);count();if(time>=duration)advance()}
  last=now
 },70);
}


