// Each row has two uncontested details and a disputed inference for each round.
const scripts={
 'p-search':['警方進屋拘捕甲','員警翻找另一房間的抽屜','拘捕合法，整棟住宅就可搜索','翻找抽屜，是為了防止任何危險','拿到的物證可信，就應該採用'],
 'p-office':['警方帶著搜索票到場','信件涉及辯護委任','有票就能扣押所有文件','既然有令狀，就不用逐件分類'],
 'p-counsel':['辯護人在訊問時到場','承辦人禁止辯護人作筆記','只要人在場，辯護就夠了','限制只是內部命令，法院無從審查'],
 'p-bail':['檢方已經聲請羈押','辯方還不知道具體理由','偵查不公開，被告不用知道聲押理由','所有聲押資料都可以一概保密'],
 'p-urine':['警方已合法拘捕當事人','採尿採非侵入方式','自然解尿不涉及基本權','舊法曾允許，現在也能直接採尿'],
 'p-judge':['案件由第三審發回','這位法官曾參與第二審','參與過就一定違反第17條第8款','即使另有偏頗疑慮，也不用再查'],
 'p-same':['起訴書記載第一件事','另一件事已經移送併辦','第二件既然在卷內，就能一起判','判斷是不是同一件事，只看罪名就好'],
 'p-proof':['證人沒有到庭','檢方提出警詢筆錄','筆錄內容合理，就可以直接使用','即使沒有例外或同意，法官相信就足夠']
};
export const eligible199=(c,i)=>!!scripts[c?.id]?.[i+2];
export function debate199(host,c,i,classic,submit,sound){
 const q=c.questions[i],docs=c.evidence,lines=scripts[c.id],d=document.createElement('dialog');
 d.className='d199';d.setAttribute('aria-label','交鋒辯論');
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
dialog.d199[open]{width:100%;padding:0;overflow-x:hidden;grid-template-columns:38% 62%;grid-template-rows:auto 1fr;gap:0;background:linear-gradient(0deg,#061319e8,transparent 72%),linear-gradient(97deg,#06161ce6,transparent 75%)}
.d199 header{grid-column:1/-1;padding:10px 3vw;background:linear-gradient(90deg,#05191eee,#05191e91);border-bottom:1px solid #dcb57888}
.d199 header b{width:auto;color:#ffdfa8}
.d199 section{grid-area:2/2;min-width:0;padding:3vmin 5vw 3vmin 3vw;align-content:center}
.d199 footer{grid-area:2/1;display:grid;gap:14px;align-content:center;padding:3vw 1vw 3vw 4vw;background:none;border:none;min-width:0}
.d199 .seal{display:flex;align-items:center;gap:12px;color:#f2cd94;font:bold 16px serif;letter-spacing:.18em;text-shadow:0 2px 3px #000}
.d199 .seal:after{content:'';height:1px;flex:1;background:linear-gradient(90deg,#dfbb84,transparent)}
.d199 .seal svg{width:50px;height:50px;filter:drop-shadow(0 2px 4px black)}
.d199 nav{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;touch-action:pan-x}
.d199 nav button,.d199 nav button[aria-pressed=true]{position:relative;display:flex;align-items:center;gap:1em;min-height:48px;padding:14px 12% 9px 6%;background:linear-gradient(104deg,#23383b,#0a2028 82%);color:#ede6d8;border:none;border-left:4px solid #bd9966;border-radius:0;font:800 clamp(16px,2.5vmin,25px)/1.35 system-ui;clip-path:polygon(0 0,27% 0,31% 6px,100% 6px,100% 76%,95% 100%,0 100%);text-align:left}
.d199 nav button:before{content:attr(data-num);font:italic bold 1.25em Georgia;color:#d7b67c;padding-right:.45em;border-right:1px solid currentColor}
.d199 nav button[aria-pressed=true]{background:repeating-linear-gradient(115deg,#925a1808 0 1px,transparent 1px 5px),linear-gradient(110deg,#ffedc5,#fff7e6);color:#10262d;transform:translateX(6%);border-color:#64eed1}
.d199 nav button[aria-pressed=true]:before{color:#155a56}
.d199 nav button[aria-pressed=true]:after{content:'證';position:absolute;right:5%;font:900 .9em serif;border:3px double;padding:.1em;color:#a43f26;transform:rotate(10deg)}
.d199 aside{background:#061b21ed;padding:12px;border-left:3px solid #6ae0cb;color:#c6f9ed}
.d199 .say{border-left:4px solid #e7bd86;background:linear-gradient(108deg,#0c232be8,#09191fdf);color:#fff0ca;cursor:crosshair;overflow-wrap:anywhere}
.d199 .say:enabled:before{content:'⌖';color:#88ffe0;margin-right:.25em}
.d199 .say:enabled:hover{outline:1px solid #83e5ce}
.d199 .say:disabled{font-size:clamp(16px,2.5vmin,25px);opacity:1;cursor:default}
.d199 .fire{background:#88efd4;color:#0b292b;border:1px solid #c4fff1}
.d199 progress{accent-color:#83ead6}
.d199 output,.d199 small,.d199 section>div:not(.ops,.args){background:#041419ce;padding:5px 8px}
.d199 .args button{background:#0c222af5;border-color:#e6c18b80}
.d199 .args button:hover{background:#165853}
.d199 .shot{position:fixed;pointer-events:none;width:85px;height:10px;border-radius:0 100% 100% 0;background:linear-gradient(90deg,transparent,#52ffe0,#fff7be);filter:drop-shadow(0 0 6px #27ffe2);z-index:8}
@media(prefers-reduced-motion:no-preference){.d199 nav button{transition:transform .18s ease-out}.d199 .args{animation:enter199 .22s ease-out}}
@media(max-aspect-ratio:4/5),(max-width:560px) and (orientation:portrait){
 dialog.d199[open]{grid-template-columns:100%;grid-template-rows:auto 1fr auto}
 .d199 section{grid-area:2/1;padding:10px 5vw}
 .d199 footer{grid-area:3/1;gap:6px;padding:6px 8% max(10px,env(safe-area-inset-bottom)) 5%}
 .d199 header{padding:8px}.d199 header b{font-size:13px}.d199 header button{padding:6px}
 .d199 .seal svg{width:30px;height:30px}.d199 nav{gap:4px}
 .d199 nav button,.d199 nav button[aria-pressed=true]{padding:9px 12% 4px 4%;min-height:42px}
 .d199 aside{padding:6px}
}
@media(max-height:480px) and (orientation:landscape){
 .d199 header{padding:4px 3vw}.d199 .seal svg{width:28px;height:28px}
 .d199 nav button,.d199 nav button[aria-pressed=true]{font-size:14px;min-height:38px;padding:9px 14% 5px 4%;gap:6px}
 .d199 footer,.d199 nav{gap:5px}.d199 footer{padding:5px 1vw 5px 3vw}.d199 section{padding:5px 3vw}.d199 .ops button{font-size:13px}.d199 aside{padding:4px 8px}
}
</style>
<header><b></b><button>案情</button><button>原版卷證</button></header>
<section><small></small><div hidden></div><strong></strong><button class="say"></button><progress max="1"></progress><output aria-live="polite"></output><div class="args" hidden></div><div class="ops"><button>暫停</button> <button>下一句 ›</button> <button class="fire">發射並作答</button></div></section>
<footer><div class="seal"><svg aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 2L57 30 30 58 3 30Z" fill="#0d3036"/><path d="M30 11v34m-9 0h18M14 24l31-5M18 24l-6 11h12l-6-11M42 20l-6 11h12l-6-11M12 35q6 9 12 0m12-4q6 9 12 0"/><circle cx="30" cy="21" r="3" fill="#efd395"/></svg>卷證索引</div><nav aria-label="選擇言彈"></nav><aside></aside></footer>`;
 const el=x=>d.querySelector(x),[info,old,punch,pause,next,fire]=d.querySelectorAll('button');
 const fact=el('section div'),out=el('output'),nav=el('nav'),args=el('.args');
 el('header b').textContent='言彈　／　'+q.stage;
 fact.textContent=c.fact;
 const order=[0,1,i+2];
 for(let n=2;n>0;n--){const j=Math.floor(Math.random()*(n+1));[order[j],order[n]]=[order[n],order[j]]}
 let at=0,doc=0,locked=false,done=false,held=matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=performance.now(),timer;
 function close(){clearInterval(timer);d.close();d.remove()}
 function back(){if(!done){close();if(host.isConnected)classic()}}
 old.onclick=back;d.oncancel=e=>{e.preventDefault();back()};
 function play(stop){held=stop;pause.textContent=stop?'繼續':'暫停';last=performance.now()}
 info.onclick=()=>{fact.hidden=!fact.hidden;if(!fact.hidden)play(true)};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let startY=null,swipeAt=-Infinity;
 nav.onpointerdown=e=>{startY=e.clientY};
 nav.onpointercancel=()=>startY=null;
 nav.onpointerup=e=>{
  if(startY!==null&&Math.abs(e.clientY-startY)>23){
   swipeAt=performance.now();arm(doc+Math.sign(startY-e.clientY))
  }
  startY=null
 };
 function arm(n){
  if(done)return;
  const changed=n!==doc;
  doc=(n+docs.length)%docs.length;
  Array.from(nav.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===doc));
  el('aside').textContent='已裝填 · '+docs[doc].name+'　'+docs[doc].desc;
  if(locked)el('small').textContent='作答卷證　／　'+docs[doc].name+'　可直接換證';
  if(changed)sound.blip(580);
 }
 docs.forEach((e,k)=>{const b=document.createElement('button');b.dataset.num='0'+(k+1);b.textContent=e.name;b.onclick=e=>{if(!e.detail||performance.now()-swipeAt>280)arm(k)};nav.append(b)});
 function show(){
  time=0;last=performance.now();el('progress').value=1;
  el('small').textContent='對方陳述　0'+(at+1)+' / 03　　點擊陳述，發射後選主張';
  punch.textContent='「'+lines[order[at]]+'」';
  punch.className='say';void punch.offsetWidth;punch.classList.add('enter');
  out.textContent='滑動或點選言彈換證　空白鍵發射';
 }
 function advance(){if(!locked){at=(at+1)%3;show()}}
 pause.onclick=()=>play(!held);next.onclick=advance;
 function shoot(e){
  if(locked)return;
  if(!reduce&&typeof d.animate==="function"){
   const src=nav.children[doc].getBoundingClientRect(),dst=punch.getBoundingClientRect();
   const x=src.right-15,y=src.top+src.height/2;
   const dx=(e.target===punch&&e.detail?e.clientX:dst.left+dst.width/2)-x;
   const dy=(e.target===punch&&e.detail?e.clientY:dst.top+dst.height/2)-y;
   const bolt=document.createElement('i');bolt.className='shot';
   Object.assign(bolt.style,{left:x-85+'px',top:y-6+'px',transformOrigin:'right center'});
   d.append(bolt);
   const angle=' rotate('+Math.atan2(dy,dx)+'rad)';
   bolt.animate([{transform:'translate(0,0)'+angle},{transform:'translate('+dx+'px,'+dy+'px)'+angle}],155).onfinish=()=>bolt.remove();
  }
  strike()
 }
 function strike(){
  if(locked)return;
  locked=true;clearInterval(timer);
  const target=order[at]===i+2,hit=target&&doc===q.evidence;
  punch.className=hit?'say hit':'say';punch.disabled=true;
  fact.hidden=true;
  el('progress').hidden=el('.ops').hidden=true;
  el('small').textContent=(hit?'命中爭點':target?'已鎖定爭點':'這句符合案情，請回應下列主張')+'　／　'+docs[doc].name;
  punch.textContent=q.claim;
  out.textContent=q.ask+'　可換證，點選主張即送出';args.hidden=false;
  q.options.forEach((x,k)=>{const b=document.createElement('button');b.textContent=x;
   b.onclick=()=>{if(done)return;done=true;close();if(host.isConnected)submit(k,doc)};args.append(b)});
  args.firstChild.focus({preventScroll:true});
  args.scrollIntoView?.({block:'nearest'});
  if(hit)sound.objection('prosecutionDesk');else sound.blip(320);
 }
 punch.onclick=fire.onclick=shoot;
 let wheel=-Infinity;
 d.onwheel=e=>{if(!e.deltaY||d.scrollHeight>d.clientHeight&&!nav.contains(e.target))return;e.preventDefault();if(performance.now()-wheel>150){arm(doc+Math.sign(e.deltaY));wheel=performance.now()}};
 d.onkeydown=e=>{
  e.stopPropagation();if(locked&&e.key===' ')return;
  const key=e.key;
  if(key===' '||key==='ArrowRight'||key==='ArrowLeft'||/^[1-9]$/.test(key)){
   e.preventDefault();if(e.repeat)return;
   if(key===' ')shoot(e);else if(key.startsWith('Arrow'))arm(doc+(key==='ArrowRight'?1:-1));else if(+key<=docs.length)arm(+key-1)
  }
 };
 host.append(d);d.showModal();arm(0);play(held);show();punch.focus({preventScroll:true});
 timer=setInterval(()=>{
  if(!d.isConnected||!d.open){clearInterval(timer);return}
  const now=performance.now();
  if(!held&&!document.hidden){time+=Math.min(180,now-last);el('progress').value=Math.max(0,1-time/4500);if(time>=4500)advance()}
  last=now
 },70);
}
