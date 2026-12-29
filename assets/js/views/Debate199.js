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
</style>
<header><b></b><button>案情</button><button>原版卷證</button></header>
<section><small></small><div hidden></div><strong></strong><button class="say"></button><progress max="1"></progress><output aria-live="polite"></output><div class="args" hidden></div><div class="ops"><button>暫停</button> <button>下一句 ›</button> <button class="fire">提出反駁</button></div></section>
<footer><nav aria-label="選擇卷證"></nav><aside></aside></footer>`;
 const el=x=>d.querySelector(x),[info,old,punch,pause,next,fire]=d.querySelectorAll('button');
 const fact=el('section div'),out=el('output'),nav=el('nav'),args=el('.args');
 el('header b').textContent='交鋒辯論　／　'+q.stage;
 fact.textContent=c.fact;
 const order=[0,1,i+2];
 for(let n=2;n>0;n--){const j=Math.floor(Math.random()*(n+1));[order[j],order[n]]=[order[n],order[j]]}
 let at=0,doc=0,locked=false,done=false,held=matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=performance.now(),timer;
 function close(){clearInterval(timer);d.close();d.remove()}
 function back(){if(!done){close();if(host.isConnected)classic()}}
 old.onclick=back;d.oncancel=e=>{e.preventDefault();back()};
 function play(stop){held=stop;pause.textContent=stop?'繼續':'暫停';last=performance.now()}
 info.onclick=()=>{fact.hidden=!fact.hidden;if(!fact.hidden)play(true)};
 function arm(n){
  if(locked)return;
  doc=(n+docs.length)%docs.length;
  Array.from(nav.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===doc));
  el('aside').textContent=docs[doc].desc;
 }
 docs.forEach((e,k)=>{const b=document.createElement('button');b.textContent=(k+1)+'　'+e.name;b.onclick=()=>{arm(k);sound.blip(580)};nav.append(b)});
 function show(){
  time=0;last=performance.now();el('progress').value=1;
  el('small').textContent='對方陳述　0'+(at+1)+' / 03　　選卷證，點擊有矛盾的那句話';
  punch.textContent='「'+lines[order[at]]+'」';
  punch.className='say';void punch.offsetWidth;punch.classList.add('enter');
  out.textContent='滾輪或數字鍵換證　空白鍵反駁';
 }
 function advance(){if(!locked){at=(at+1)%3;show()}}
 pause.onclick=()=>play(!held);next.onclick=advance;
 function strike(){
  if(locked)return;
  if(order[at]!==i+2||doc!==q.evidence){
   sound.blip(230);play(true);
   out.textContent=order[at]!==i+2?'這句符合案情。換下一句，找出對方的推論。':'爭點找對了。這份卷證不足以回應，換一份再試。';return
  }
  locked=true;clearInterval(timer);sound.objection('prosecutionDesk');
  punch.className='say hit';punch.disabled=true;
  el('progress').hidden=el('.ops').hidden=true;
  el('small').textContent='異議成立　／　'+docs[doc].name;
  out.textContent=q.ask+'　選擇主張後送出評分';args.hidden=false;
  for(const b of nav.children)b.disabled=true;
  q.options.forEach((x,k)=>{const b=document.createElement('button');b.textContent=x;
   b.onclick=()=>{if(done)return;done=true;close();if(host.isConnected)submit(k,doc)};args.append(b)});
  args.firstChild.focus();
 }
 punch.onclick=fire.onclick=strike;
 let wheel=-Infinity;
 d.onwheel=e=>{if(locked||!e.deltaY||d.scrollHeight>d.clientHeight&&!nav.contains(e.target))return;e.preventDefault();if(performance.now()-wheel>150){arm(doc+Math.sign(e.deltaY));wheel=performance.now()}};
 d.onkeydown=e=>{
  e.stopPropagation();if(locked)return;
  const key=e.key;
  if(key===' '||key==='ArrowRight'||key==='ArrowLeft'||/^[1-9]$/.test(key)){
   e.preventDefault();if(e.repeat)return;
   if(key===' ')strike();else if(key.startsWith('Arrow'))arm(doc+(key==='ArrowRight'?1:-1));else if(+key<=docs.length)arm(+key-1)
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
