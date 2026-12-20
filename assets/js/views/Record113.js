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
export function record113(root){
 root.querySelectorAll('dialog.r113').forEach(d=>d.remove());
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
 const drawer=root.querySelector('.drawer79:has([data-action="penalArgument77"])');
 const groups=[...root.querySelectorAll('.law97 .opts97,.l94 .answer,.drawer79 .drawer-list79:has([data-action="penalArgument77"])')];
 groups.forEach(group=>{
  const buttons=[...group.querySelectorAll('button[data-action]')];if(!buttons.length)return;
  const op=buttons[0].dataset.arg0,proof=['proof','doc'].includes(op);
  const title=proof?'提出卷證':drawer?'選擇理由':op==='reason'?'選擇主張':'選擇作答資料';
  const chosen=buttons.findIndex(b=>b.matches('.on,.hot,[aria-pressed=true]'));
  const labels=buttons.map(b=>b.textContent.trim());
  const used=new Set(),arts=labels.map(l=>pic(l,used));
  const launch=document.createElement('button');launch.className='open113';launch.type='button';
  launch.append(arts[Math.max(0,chosen)].cloneNode(),chosen<0?'法庭紀錄檔案櫃　／　'+title+' ›':'改選　'+labels[chosen]);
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
   select(Math.max(0,chosen));d.showModal();
  }
  launch.onclick=open;
  if(drawer||op==='proof'||(op==='pick'&&root.querySelector('.brief97 p')))open();
 });
}
