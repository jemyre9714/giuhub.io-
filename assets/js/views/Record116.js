import {wheel205,exchange210} from './Wheel210.js';
import {sfx} from '../services/Audio.js';
const css=document.createElement('style');
css.textContent=`
dialog.r113{position:fixed;inset:0;margin:auto;padding:0;width:min(96vw,1100px);max-width:none;max-height:94dvh;overflow:auto;border:4px solid #ffc52f;border-radius:19px;background:#05091a;color:#f5f7ff;font:600 16px/1.5 system-ui;box-shadow:0 14px 65px #000b;overscroll-behavior:contain}
.r113::backdrop{background:#02051cc9;backdrop-filter:blur(4px)}
.r113 .head113,.r113 .record80-head,.r113 .record80-tabs{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0;padding:12px 16px;border-bottom:1px solid #987635}
.r113 .head113 strong,.r113 .record80-head b{font-size:20px;margin-right:auto;color:white}
.r113 .head113 strong:before{content:"COURT RECORD";display:inline-block;background:#ffbf24;color:#080916;padding:2px 8px;border-radius:4px;font:bold 13px system-ui;margin-right:10px;vertical-align:middle}
.r113 button,.r113 .record80 button{border:1px solid #39445d;border-radius:7px;background:#202a41;color:white;font:bold 15px/1.35 system-ui;padding:8px 12px;cursor:pointer;overflow-wrap:anywhere}
.r113 button:focus-visible{outline:3px solid #56dbff}
.r113 .head113 button,.r113 .record80-head button{background:#da1842}
.r113 .record80-tabs button[aria-pressed=true]{background:#ffc52f;color:#090f20}
dialog.r113 .record80{position:static;max-height:none;background:transparent;overflow:visible;padding:0;border:0;box-shadow:none;color:inherit}
.r113 .hero113,.r113 .record80-preview{display:flex;gap:18px;align-items:center;border:2px solid #354055;border-radius:14px;background:#040819;margin:16px;padding:16px}
.r113 .hero113>div,.r113 .record80-preview>div{flex:1;min-width:0;max-height:29dvh;overflow:auto;overflow-wrap:anywhere}
.r113 .hero113 small,.r113 .record80-preview small{display:inline-block;background:#205cc8;border-radius:4px;color:white;padding:2px 7px;font-size:13px}
.r113 .hero113 b,.r113 .record80-preview b{display:block;color:#ffda56;font-size:clamp(17px,2vw,24px);margin:6px 0}
.r113 .hero113 p,.r113 .record80-preview p{color:#dce2ef;font-size:16px;margin:0;white-space:pre-line}
.pic113{display:block;flex:none;width:70px;aspect-ratio:1;background-image:url("assets/record113.webp");background-size:400% 400%;background-position:var(--xy);border-radius:6px;box-shadow:0 0 0 1px #a78649,0 4px 14px #0009}
.r113 .hero113 .pic113,.r113 .record80-preview .pic113{width:min(20vw,23dvh,194px);margin:5px;outline:2px solid #94731c;outline-offset:5px}
.r113 .list113,.r113 .record80-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(147px,1fr));gap:10px;margin:0;padding:6px 18px 10px;background:#0c1426;max-height:32dvh;overflow:auto}
.r113 .list113 button,.r113 .record80-grid button,.cd68 .recordItems button.tile113{display:flex;position:relative;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;min-width:0;padding:12px 7px;border:2px solid #384259;background:#101729;white-space:normal;border-radius:10px;text-align:center;color:#fff}
.r113 .record80-grid span,.r113 .list113 span{font:bold 14px/1.45 system-ui}
.r113 .list113 button:after,.r113 .record80-grid button:after{content:'';position:absolute;right:6px;top:6px;background:#50bef9;width:9px;height:9px;border-radius:50%}
.r113 .list113 button:is(:hover,[aria-pressed=true]),.r113 .record80-grid button:is(:hover,[aria-pressed=true]),.cd68 .recordItems button.tile113[aria-pressed=true]{border-color:#ffc529;background:#172950;box-shadow:0 0 10px #ffb90066;outline:none}
.r113 .foot113,.r113 .record80-footer{display:flex;justify-content:center;position:sticky;bottom:0;padding:13px;background:#05091a;margin:0}
.r113 .foot113 button,.r113 .record80-footer button{width:auto;max-width:100%;border:2px solid #ffcc40;background:#df1640;color:white;box-shadow:0 5px #81271b;border-radius:13px;padding:12px 32px;font-size:19px;font-weight:900}
.r113 details{padding:4px 16px;max-height:22dvh;overflow:auto}
.r113 summary{cursor:pointer;color:#ffd66a}
.r113 a{color:#87dafa}
button.open113{display:flex!important;align-items:center;gap:14px;padding:10px 16px!important;background:#101b35!important;border:2px solid #f5c449!important;color:#ffdc71!important;font-weight:bold;width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere}
.open113 .pic113{width:50px}
.cd68 .recordItems button.tile113[hidden]{display:none}
.cd68 article>.pic113{float:left;margin:6px 15px 10px 4px;width:min(24vw,138px)}
@media(max-width:620px),(max-height:540px){
dialog.r113{border-width:2px;border-radius:11px;max-height:96dvh}
.r113 .head113,.r113 .record80-head,.r113 .record80-tabs{padding:6px 9px;gap:4px}
.r113 .head113 strong:before{display:none}
.r113 .head113 strong,.r113 .record80-head b{font-size:16px}
.r113 .hero113,.r113 .record80-preview{margin:7px;gap:12px;padding:8px}
.r113 .hero113 p,.r113 .record80-preview p{font-size:14px}
.r113 .list113,.r113 .record80-grid{grid-template-columns:repeat(auto-fit,minmax(94px,1fr));gap:5px;padding:5px 7px}
.r113 .list113 span,.r113 .record80-grid span{font-size:13px}
.r113 .pic113{width:min(14vw,14dvh)}
.r113 .foot113 button,.r113 .record80-footer button{font-size:16px;padding:8px 15px}
.r113 .foot113,.r113 .record80-footer{padding:8px}
}`;
document.head.append(css);
const rules=[/送達|通知|掛號|信件/,/警察|警員|盤查|臨檢/,/逮捕|拘提|羈押|拘留|逮捕/,/期限|時效|期間|日內|時間/,/監視|攝影|錄影|影像|照片/,/供述|證人|訊問|自白|陳述/,/鑑定|指紋|搜查|搜索|採證|勘驗/,/契約|簽約|租約|買賣|協議/,/土地|房屋|不動產|住宅/,/判決|裁定|釋字|憲判/,/法院|管轄|法庭|機關/,/比例|衡量|公平|平等|責任/,/學說|見解|理論|論證/,/憲法|刑法|民法|法規|法律/,/第.{1,8}條|§/,/筆錄|清冊|文書|書狀|卷宗/];
function pic(text,used=new Set()){
 const ids=[10,12,5,11,6,7,4,8,9,2,13,1,15,14,3,0];
 const id=ids.find((x,i)=>rules[i].test(text)&&!used.has(x))??[0,14,15,3,1,2,4,13].find(x=>!used.has(x))??0;
 used.add(id);
 const el=document.createElement('i');el.className='pic113';el.setAttribute('aria-hidden','true');
 el.style.setProperty('--xy',id%4*100/3+'% '+Math.floor(id/4)*100/3+'%');return el;
}
function modal(host,close){
 const d=document.createElement('dialog');d.className='r113';d.setAttribute('aria-label','法庭紀錄檔案櫃');
 d.oncancel=e=>{e.preventDefault();close()};
 d.onkeydown=e=>e.stopPropagation();
 host.append(d);return d;
}
export function record113(root,m,refresh){
 root.querySelectorAll('dialog.r113').forEach(d=>d.remove());
 mountCases(root,m,refresh);
 const panel=root.querySelector('.record80');
 if(panel){
  const close=panel.querySelector('.record80-head button');
  const d=modal(panel.parentElement,()=>close.click());
  d.append(panel);
  panel.querySelector('.record80-head b').textContent='COURT RECORD　法庭紀錄檔案櫃';
  close.textContent='✕ 關閉';
  const used=new Set();
  panel.querySelectorAll('.record80-grid button').forEach(b=>{
   const art=pic(b.textContent,used);b.querySelector('svg')?.remove();b.prepend(art);
   if(b.matches('[aria-pressed=true]'))panel.querySelector('.record80-preview svg')?.replaceWith(art.cloneNode());
  });
  d.showModal();const grid=d.querySelector('.record80-grid'),sel=grid?.querySelector('[aria-pressed=true]');
  if(sel&&sel.offsetTop-grid.offsetTop+sel.offsetHeight>grid.clientHeight)grid.scrollTop=sel.offsetTop-grid.offsetTop;
  return;
 }
 const legacy=root.querySelector('.cd68');
 if(legacy){
  const used=new Set();
  legacy.querySelectorAll('.recordItems button').forEach(b=>{if(!b.querySelector('.pic113')){b.classList.add('tile113');b.prepend(pic(b.textContent,used))}});
  const article=legacy.querySelector('article');
  if(article&&!article.querySelector('.pic113'))article.prepend(pic(article.querySelector('h3').textContent));
 }
 const notes=prepare(root,m,refresh);if(notes===null)return;
 const drawer=root.querySelector('.drawer79:has([data-action="penalArgument77"])');
 const groups=[...root.querySelectorAll('.law97 .opts97,.l94 .answer,.drawer79 .drawer-list79:has([data-action="penalArgument77"])')];
 groups.forEach(group=>{
  const buttons=[...group.querySelectorAll('button[data-action]')];if(!buttons.length)return;
  const op=buttons[0].dataset.arg0,proof=['proof','doc'].includes(op);
  const title=proof?'提出卷證':drawer?'選擇理由':op==='reason'?'選擇言彈':'選擇言彈';
  const chosen=buttons.findIndex(b=>b.matches('.on,.hot,[aria-pressed=true]'));
  const labels=buttons.map(b=>b.textContent.trim());
  const used=new Set(),arts=labels.map(l=>pic(l,used));
  const launch=document.createElement('button');launch.className='open113';launch.type='button';
  launch.append(arts[Math.max(0,chosen)].cloneNode(),chosen<0?title+' ›':'改選　'+labels[chosen]);
  group.style.setProperty('display','none','important');group.before(launch);
  function open(){
   const close=()=>{d.close();d.remove();if(drawer)drawer.querySelector('.drawer-head79 button').click();else launch.focus()};
   const d=modal(root,close);
   d.innerHTML='<div class="head113"><strong>法庭紀錄檔案櫃</strong><button type="button">✕ 關閉</button></div><div class="hero113"><div aria-live="polite"><small></small><b></b><p></p></div></div><div class="list113"></div><div class="foot113"><button type="button"></button></div>';
   d.querySelector('.head113 button').onclick=close;
   const hero=d.querySelector('.hero113'),list=d.querySelector('.list113'),send=d.querySelector('.foot113 button');
   hero.querySelector('p').textContent=root.querySelector('.brief97 h3,.c79-text')?.textContent||root.querySelector('.l94 .answer')?.previousElementSibling?.previousElementSibling?.textContent||'';
   if(drawer){
    const info=document.createElement('details');info.innerHTML='<summary>本題法源</summary>';
    for(const el of drawer.children)if(!el.matches('.drawer-head79,.drawer-list79,.open113'))info.append(el.cloneNode(true));
    if(info.children.length>1)hero.before(info);
   }
   function select(i){
    hero.querySelector('i')?.remove();hero.prepend(arts[i].cloneNode());
    hero.querySelector('small').textContent=title+'　'+(i+1)+' / '+labels.length;
    hero.querySelector('b').textContent=labels[i];hero.querySelector('div').scrollTop=0;
    [...list.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    send.textContent=(proof?'指證！提出':'確認選擇')+'「'+(labels[i].length>14?labels[i].slice(0,13)+'…':labels[i])+'」';
    send.onclick=()=>{d.close();d.remove();buttons[i].click()};
   }
   labels.forEach((l,i)=>{const b=document.createElement('button'),span=document.createElement('span');span.textContent=l;b.type='button';b.append(arts[i],span);b.onclick=()=>select(i);list.append(b)});
   if(notes)basis(d,notes);select(Math.max(0,chosen));d.showModal();
  }
  launch.textContent='言彈作答 ›';
  launch.onclick=()=>{
   const t=m.role==='law97'?m.law.deck[m.law.pos]:m.role==='civil94'?m.civil.items[m.civil.q]:null;
   const text=t?.stem||root.querySelector('.c79-text')?.textContent||'';
   const task=t?.ask||root.querySelector('.brief97 + p')?.textContent||title;
   wheel205(root,{title,claim:text,context:text,ask:task,opponent:7,isHit:drawer?undefined:(_,n)=>Number(buttons[n].dataset.arg1)===0,items:labels.map(name=>({name:name.replace(/^[ABC]　/,'')})),initial:Math.max(0,chosen),classic:open,backLabel:'原版清單',send:'確認答案',sound:sfx,submit:k=>{if(m.role==='civil94'&&op==='reason'&&t?.k!==4){move94(m.civil,'reason',Number(buttons[k].dataset.arg1));move94(m.civil,'send',0);refresh()}else buttons[k].click()}})
  };
  if(drawer||m.role==='civil94'||m.role==='law97')launch.click();
 });
}

import {courtTurn78,allCases78,select77,submit77,sourcePanel} from './PenalCourt77.js?v=204';
import {move94,review} from './Civil94.js?v=125';
import {playLaw,reason114} from './Law97.js?v=210';
import {mountCases} from './Cases116.js?v=205';
const style=document.createElement('style');
style.textContent=`
.r113 .dual114{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:10px 16px}
.r113 .dual114 section{min-width:0}
.r113 .dual114 h3{color:#ffce54;font-size:16px;margin:0 0 5px}
.r113 .dual114 .list113{grid-template-columns:1fr;padding:5px;gap:6px;max-height:37dvh}
.r113 .dual114 .list113 button{flex-direction:row;text-align:left;padding:8px 14px 8px 8px;align-items:center}
.dual114 .pic113{width:clamp(35px,6vw,64px)}
.r113 .brief114,.r113 .info114{margin:8px 16px;padding:10px 14px;background:#111b31;border-radius:10px;font-size:15px;line-height:1.6;max-height:27dvh;overflow:auto}
.r113 .info114{border:1px solid #4b5875}
.r113 .info114 details{max-height:none;padding:6px 0}
.r113 .info114 p{margin:6px 0}
.r113 .info114 a{color:#8edaff;text-decoration:underline}
.r113 .foot113 button:disabled{background:#394359;color:#d6deef;box-shadow:none;border-color:#7182a4;cursor:default}
.r113 .duo114{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:0 16px;color:#ffdb80}
.r113 .duo114 span{flex:1;overflow:auto;max-height:14dvh}
.r113 .duo114 span:last-child{text-align:right}
@media(max-width:620px){
.r113 .dual114{gap:4px;padding:7px}.r113 .dual114 .list113 button{flex-direction:column;text-align:center;padding:7px 4px;gap:6px}
.r113 .brief114,.r113 .info114{margin:5px 8px;font-size:14px;padding:7px 10px}
.r113 .duo114{padding:0 10px;font-size:13px}
}`;
document.head.append(style);
function basis(d,html){
 const el=document.createElement('details');el.className='info114';
 el.innerHTML='<summary>本題法源與理由書摘要　＋</summary><small>以下用來檢驗所選主張，展開可能提示答案。章節延伸資料僅供對照。</small>'+html;
 d.querySelector('.head113').after(el);
}
const drafts127=new WeakMap();
export function pair114(host,data,done){
 const names=data.labels||['主張','卷證'];
 const key=data.owner, old=key&&drafts127.get(key);
 const pick=data.rows.map((rows,k)=>{
   const id=old?.fact===data.fact?old.ids[k]:data.initial?.[k];
   return rows.some(r=>r[0]===id)?id:null;
 });
 let active=pick[0]===null?0:1,locked=false;
 function close(){if(!locked){d.close();d.remove()}}
 const d=modal(host,close);
 d.classList.add('match127');d.setAttribute('aria-label',names.join('與'));
 d.innerHTML=`<div class="crest127"><strong></strong><button type="button" aria-label="關閉配對">✕</button></div>
 <div class="refs127"><details><summary>回看陳述</summary><p></p></details><details><summary>法源與解析</summary><div></div></details></div>
 <div class="slots127"><button></button><b aria-hidden="true">×</b><button></button></div>
 <div class="deck127"></div><div class="detail127" aria-live="polite"></div>
 <div class="send127"><button disabled></button></div>`;
 const one=s=>d.querySelector(s),tabs=[...d.querySelectorAll('.slots127 button')],deck=one('.deck127'),detail=one('.detail127'),send=one('.send127 button');
 one('.crest127 strong').textContent=names.join(' × ');
 one('.crest127 button').onclick=close;
 one('.refs127 p').textContent=data.fact;
 one('.refs127 details+details div').innerHTML=data.basis||'本題無附加資料';
 for(const e of d.querySelectorAll('.refs127 details'))e.ontoggle=()=>{if(e.open)for(const other of d.querySelectorAll('.refs127 details'))if(other!==e)other.open=false};
 const get=k=>data.rows[k].find(r=>r[0]===pick[k]);
 function paint(){
 d.dataset.side=active;
 tabs.forEach((b,k)=>{
  const item=get(k);
  b.setAttribute('aria-pressed',String(k===active));b.classList.toggle('filled',!!item);
  b.replaceChildren();
  const head=document.createElement('strong'),small=document.createElement('span');
  head.textContent=(item?'✓ ':'')+names[k];small.textContent=item?.[1]||'點選搭配';
  b.append(head,small);b.title=small.textContent;
  b.onclick=()=>{active=k;paint()};
 });
 deck.replaceChildren();const used=new Set();
 data.rows[active].forEach(([id,label],i)=>{
 const b=document.createElement('button'),t=document.createElement('span'),tag=document.createElement('b');
 tag.textContent=String.fromCharCode(65+i);t.textContent=label;
 b.append(tag);if(active)b.append(pic(label,used));b.append(t);
 b.setAttribute('aria-pressed',String(pick[active]===id));
 b.onclick=()=>{
 if(locked)return;
 pick[active]=id;
 if(key)drafts127.set(key,{ids:pick.slice(),fact:data.fact});
 const change=!active&&pick[1]===null;
 if(change)active=1;
 paint();
 const target=deck.querySelector('[aria-pressed=true]')||deck.firstElementChild;
 target?.focus({preventScroll:true});
 };
 deck.append(b);
 });
 const item=get(active);
 detail.textContent=item?item[1]+(item[2]?'　'+item[2]:''):'';
 detail.hidden=!item;detail.scrollTop=0;
 send.disabled=pick.includes(null);
 send.textContent=send.disabled?'請選擇'+names[pick.indexOf(null)]:'異議！　提出'+names.join('與');
 deck.scrollTop=0;
 const sel=deck.querySelector('[aria-pressed=true]');if(sel)deck.scrollTop=Math.max(0,sel.offsetTop-5);
 }
 send.onclick=()=>{
 if(locked||pick.includes(null))return;
 locked=true;send.disabled=true;if(key)drafts127.delete(key);
 const hit=document.createElement('div');hit.className='hit127';hit.textContent='異議！';d.append(hit);
 setTimeout(()=>{if(!d.isConnected)return;d.close();d.remove();done(...pick)},matchMedia('(prefers-reduced-motion:reduce)').matches?0:430);
 };
 d.showModal();paint();tabs[active].focus({preventScroll:true});
}
function prepare(root,m,refresh){
 const law=m.role==='law97',civil=m.role==='civil94',pen=m.role==='prosecutionDesk';
 const s=law?m.law:civil?m.civil:pen?m.prosecution77:null;
 if(!s)return '';
 const c=pen&&allCases78[s.caseId];
 const t=law?s.deck?.[s.pos]:civil?s.items?.[s.q]:c?.questions[s.step];
 if(!t)return '';
 const opts=root.querySelector('.opts97,.l94 .answer,.c79-controls [data-action="courtPanel79"][data-arg0="argument"]');
 if(pen&&s.panel&&!c.lesson)return "";if(!opts)return '';
 const notes=m.trial115?.basis||(law?reason114(t):civil?review(s.subject,s.ch,t.q):sourcePanel(c)+'<p>'+t.claim+'</p><p>'+t.reason+'</p>');
 if(pen&&c.lesson){
  if(s.panel||s.submitted||s.dialogue!=='question')return notes;
  const b=document.createElement('button');b.className='open113';b.textContent='言彈作答 ›';opts.before(b);
  opts.style.display='none';
  const send=opts.parentElement.querySelector('[data-action="penalSubmit77"]');if(send)send.hidden=true;
  b.onclick=()=>wheel205(root,{title:t.stage||'爭點判斷',claim:t.claim.replace(/^(審判長|辯護人|檢察官)[：　]/,''),context:c.fact,ask:t.ask,opponent:7,items:t.options.map(name=>({name})),isHit:(_,n)=>n===t.correct,classic:()=>b.focus(),backLabel:'回法庭',sound:sfx,submit:n=>{
   if(m.prosecution77===s&&!s.submitted&&select77(s,'argument',n)&&submit77(s))refresh()
  }});
  return null
 }
 if(!pen&&t.k!==4)return notes;
 const rows=sel=>Array.from(root.querySelectorAll(sel),b=>[Number(b.dataset.arg1),b.textContent.trim()]);
 const data={owner:s,basis:notes,fact:pen?c.fact+'　'+t.claim+'　'+t.ask:law?t.stem+'　對方主張「'+t.q[3]+'」':t.stem+'　'+t.ask,
 rows:pen?[t.options.map((x,i)=>[i,x]),c.evidence.map((x,i)=>[i,x.name,x.desc])]:law?[rows('.opts97 button'),t.proof.map((x,i)=>[i,x])]:[rows('[data-action="civil94"][data-arg0="reason"]'),rows('[data-action="civil94"][data-arg0="doc"]')],
 initial:pen?[s.argument,s.evidence]:null};
 if(data.rows.some(r=>!r.length))return notes;
 const launch=document.createElement('button');launch.className='open113';launch.append(pic('卷宗'),'言彈交鋒 ›');
 opts.before(launch);
 for(const e of root.querySelectorAll('.opts97,.l94 .answer,.l94 [data-arg0="send"],.c79-controls [data-arg0="argument"],.c79-controls [data-arg0="evidence"],.c79-controls [data-action="penalSubmit77"]')){
  if(e.previousElementSibling?.textContent==='提出卷證')e.previousElementSibling.hidden=true;
  e.style.setProperty('display','none','important')
 }
 if(m.trial115){data.labels=m.trial115.labels;data.fact=m.trial115.fact;} const deliver=(a,b)=>{if(m.trial115)m.trial115.gavel();
  if(law){playLaw(s,'pick',a);playLaw(s,'proof',b)}
  else if(civil){move94(s,'reason',a);move94(s,'doc',b);move94(s,'send',0)}
  else{select77(s,'argument',a);select77(s,'evidence',b);submit77(s)}
  refresh();
 };
 const classic=()=>launch.focus();
 const [left,right]=data.rows;
 launch.textContent='言彈交鋒 ›';
 launch.onclick=()=>{
  const key=left.findIndex(([id])=>id===(pen?t.correct:0));
  const spare=left.map((_,j)=>j).filter(j=>j!==key).sort((a,b)=>left[a][0]-left[b][0]);
  const correct=b=>law?t.proof[b]===t.q[5]:b===(pen?t.evidence:0);
  const others=right.map(([b])=>b).filter(b=>!correct(b)).sort((a,b)=>a-b);
  const links=right.map(([b])=>correct(b)?key:spare[others.indexOf(b)%spare.length]??key);
  // Resolve the original speaker through the same case and cast as the preceding line.
  const original=pen?courtTurn78({prosecution77:{...s,dialogue:'claim',panel:null},trial115:m.trial115}):null;
  const seat=pen?original.view:law&&s.subject===0?2:3;
  const speaker=pen?original.speaker:civil?'對方律師':['辯護人','褚明謙','顧霜凌','方墨言','夏拓（代讀）'][s.subject];
  const statement=pen?original.text:law?t.q[3]:t.q[2]||t.stem;
  const question=pen?t.ask:law?'請說明，這份資料如何支持你的主張？':t.ask;
  const sequence=exchange210(pen?c.fact:t.stem,statement,question,seat,speaker,pen?s.step:law?s.pos:s.q);
  wheel205(root,{links,sequence,title:data.labels?.[1]||'卷證攻防',context:data.fact,
   claim:statement,
   ask:'找出有爭議的說法，點金色字句反駁。',
   items:right.map(([,name,desc])=>({name,desc})),options:left.map(([,x])=>x.replace(/^[ABC]　/,'')),
   opponent:seat,
   isHit:(a,b)=>left[a][0]===(pen?t.correct:0)&&(law?t.proof[right[b][0]]===t.q[5]:right[b][0]===(pen?t.evidence:0)),
   sound:sfx,send:'發射',classic,backLabel:'回法庭',
   submit:(a,b)=>deliver(left[a][0],right[b][0])})
 };
 if(!pen)launch.click();
 return null;
}
