const positions=new Map();
let cleanup=()=>{};
export function gallery128(root,m){
 cleanup();cleanup=()=>{};
 const all=s=>[...root.querySelectorAll(s)].filter(b=>!b.disabled);
 const main=m.role==='select',cr=m.role==='criminalMenu',civil=m.role==='civil94',law=m.role==='law97';
 const key=m.role+'-'+(m.criminalSubject||'')+'-'+(m.law?.subject??m.civil?.subject??m.rulingSide??'');
 let items=[],title='選擇模式',filters=[];
 if(main)items=all('.modeCards>button,.select60>button');
 else if(cr){title=m.criminalSubject==='penal'?'刑法':'刑事訴訟法';items=all('button[data-action="prosecutionCase"],button[data-action="openLaw97"],button.open116,button.entry116,button[data-action="criminal"]');filters=all('[data-action="criminalSubject"]')}
 else if(civil&&m.civil.ch==null){title=m.civil.subject?'民法':'民事訴訟法';items=all('button[data-arg0="chapter"]');filters=all('.covers button,.tools button')}
 else if(law&&m.law.unit==null){title=['刑法','行政法','警察法規','憲法','強制執行法'][m.law.subject];items=all('.grid97 button[data-arg0="unit"]');filters=all('button[data-arg0="subject"],button[data-arg0="kind"]')}
 else if(root.querySelector('.docket')){items=all('.docket .fullcase,.dockets button');title=root.querySelector('.dockrow h2')?.textContent||'選擇案件';filters=all('.docket [data-action="chooseHearing"]')}
 else if(root.querySelector('.cats116')){items=all('.subjects116 button');filters=all('.cats116 button');title='實務攻防庭'}
 if(law&&m.law.subject===4&&m.law.unit==null&&items.length&&!root.querySelector('.field122')){
   const field=document.createElement('button');
   field.type='button';field.dataset.action='openField122';field.className='field122';
   field.innerHTML='<b>查封現場</b><br>進入現場調查';
   root.querySelector('.grid97').before(field);
 }
 if(!items.length||root.querySelector('dialog[open],iframe')){return}
 const overlay=document.createElement('section');overlay.className=main?'orbit128':'orbit128 chapters';overlay.setAttribute('aria-label',title);
 overlay.innerHTML='<header><button class="back128">‹ 返回</button><strong></strong><button class="list128">全部清單</button></header><nav></nav><div class="sky128"></div><div class="caption128"><small></small><h2 aria-live="polite"></h2><p></p><button>進入　›</button></div><button class="prev128" aria-label="上一個">‹</button><button class="next128" aria-label="下一個">›</button>';
 const q=s=>overlay.querySelector(s);
 q('header strong').textContent=title;
 if(!main)filters.push(...all('button.challenge114'));
 const caption=b=>b.matches('.select60>button[data-arg0="4"]')?'強制執行法':b.matches('.challenge114')?'裁判與學理':(b.querySelector('.label60 strong,h3,strong,.folio b,.banner116 b,.subjects116 b')||b).textContent.trim().replace(/→|›/g,'').trim();
 const memory=positions.get(key)||0;let index=memory%items.length;
 const sky=q('.sky128'),slots=[];
 for(let j=-1;j<=1;j++){
  const b=document.createElement('button');b.className='orb128';b.dataset.slot=j;
  b.innerHTML='<i></i><span></span>';sky.append(b);slots.push(b);
  b.onclick=()=>j?move(j):enter();
 }
 const rules=[
 [/搜索|扣押|證據/,16],[/羈押|拘提|逮捕/,17],[/送達|文書/,18],[/管轄/,19],[/物權|房屋|不動產/,20],[/契約|債編/,21],[/親屬|繼承|婚姻/,22],[/辯護|代理/,23],[/查封/,24],[/拍賣|分配/,25],[/河|水利|清運/,26],[/倉庫|動產/,27],[/臨檢|盤查|交通/,28],[/處分|許可/,29],[/自由|基本權/,30],[/審判|裁判/,31]
 ];

 const covers={selectRole:0,openReturn:2,beginInspection:26,criminalMenu:3,openCivil94:4};
 const preferred=items.map((item,i)=>{
   if(!main)return rules.find(([pattern])=>pattern.test(caption(item)))?.[1];
   if(item.dataset.arg0==='water')return 1;
   return covers[item.dataset.action]??[/強制執行/,/行政/,/警察/,/憲法/,/實務/].reduce((v,re,j)=>re.test(caption(item))?[9,6,7,8,15][j]:v,undefined);
 });
 const tiles=allocate(preferred,civil?(m.civil.subject?7:3):cr?11:law?m.law.subject*3:0);
 function draw(){
 positions.set(key,index);
 const selected=items[index],label=caption(selected);
 q('h2').textContent=label;
 q('small').textContent=[selected.dataset.action==='beginInspection'?'訪談檢察事務官 邵正興':selected.querySelector('small')?.textContent,(index+1)+' / '+items.length].filter(Boolean).join('　·　');
 const desc=selected.querySelector('.label60 span')?.textContent||selected.closest('.dockets')?.previousElementSibling?.matches('h3')&&selected.closest('.dockets').previousElementSibling.textContent||selected.closest('details')?.querySelector('summary')?.textContent||'';
 q('p').textContent=desc;
 slots.forEach((b,j)=>{
 const n=(index+j-1+items.length)%items.length,src=items[n],name=caption(src),art=b.firstElementChild;
 b.hidden=items.length===1&&j!==1||items.length===2&&j===0;
 b.setAttribute('aria-label',(j===1?'進入 ':'切換至 ')+name);b.lastElementChild.textContent=j===1?'':name;
 const tile=tiles[n];
 art.replaceChildren();
 if(src.dataset.action==='beginInspection'){
   art.style.background='url(assets/daan-river.webp) center / cover';
   const portrait=document.createElement('img');
   portrait.alt='檢察事務官 邵正興';
   portrait.style.cssText='display:block;width:71%;margin:6% auto 0';
   art.append(portrait);
   officerPortrait().then(url=>portrait.src=url).catch(()=>portrait.remove());
   return;
 }
 art.dataset.art='story';
 art.style.background='url(assets/'+(tile<16?'56':'db')+'.webp) '+(tile%4*100/3)+'% '+(Math.floor(tile%16/4)*100/3)+'% / 400% 400% no-repeat';
 });
 }
 function move(delta){index=(index+delta+items.length)%items.length;draw();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)slots[1].animate([{opacity:.45,transform:'translateX('+delta*30+'px) scale(.92)'},{opacity:1,transform:'none'}],{duration:290,easing:'ease-out'})}
 function enter(){const b=items[index];hide();if(main&&index<2){b.dataset.action='chooseHearing'}b.click();if(m.role==="hall116"&&root.querySelector("dialog[open]"))root.prepend(resume)}
 function hide(){overlay.remove();root.inert=false;document.body.classList.remove('orbitsOpen');document.removeEventListener('keydown',keys,true)}
 function show(){document.body.append(overlay);root.inert=true;document.body.classList.add('orbitsOpen');document.addEventListener('keydown',keys,true);draw();
   const nav=q('nav'),active=nav.querySelector('[aria-pressed=true]');
   if(active&&!nav.querySelector('.field-link'))nav.scrollLeft=active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;
   q('.caption128 button').focus({preventScroll:true})}
 const resume=document.createElement('button');resume.className='resume128';resume.textContent='◯　球形選單';resume.onclick=()=>{resume.remove();show()};
 q('.list128').onclick=()=>{hide();root.prepend(resume);window.scrollTo(0,0)};
 q('.back128').onclick=()=>{hide();if(main)root.querySelector('[data-action="title"]')?.click();else window.showRoleSelect()};
 q('.prev128').onclick=()=>move(-1);q('.next128').onclick=()=>move(1);q('.caption128 button').onclick=enter;
 for(const b of filters){const f=document.createElement('button');f.textContent=caption(b);f.setAttribute('aria-pressed',String(b.matches('.hot,.on,[aria-pressed=true]')||f.textContent===title));f.onclick=()=>{hide();b.click();if(m.role==="hall116")gallery128(root,m);else if(b.matches(".challenge114"))root.prepend(resume)};q('nav').append(f)}
 const field=root.querySelector('button.field122');
 if(field){
   const entry=document.createElement('button');
   entry.className='field-link';entry.textContent='查封現場';
   entry.onclick=()=>field.click();
   q('nav').prepend(entry);
 }
 function keys(e){if(document.querySelector('dialog[open]'))return;if(!['ArrowRight','ArrowLeft','Escape','Enter'].includes(e.key))return;e.stopImmediatePropagation();if(e.key==='Enter'&&e.target.closest?.('button'))return;e.preventDefault();if(e.key==='Escape')q('.back128').click();else if(e.key==='Enter')enter();else move(e.key==='ArrowLeft'?-1:1)}
 let start=null,swiped=false;
 sky.onpointercancel=()=>{start=null;swiped=false};
 sky.onpointerdown=e=>{start=e.clientX;swiped=false};
 sky.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>36){swiped=true;move(e.clientX<start?1:-1)}start=null};
 sky.addEventListener('click',e=>{if(swiped){e.stopImmediatePropagation();swiped=false}},true);
 cleanup=()=>{hide();resume.remove()};show();
}
// Reserve topic matches first. Never let a generic chapter consume a later match.
function allocate(preferred,offset){
 const pool=[...Array.from({length:16},(_,i)=>16+(i+offset)%16),10,11,12,13,14,5,7,9,6,8,15,4,3,2,1,0];
 const used=new Set();
 const tiles=preferred.map(id=>{
   if(id==null||used.has(id))return;
   used.add(id);return id;
 });
 return tiles.map((id,i)=>{
   if(id!=null)return id;
   const free=pool.find(t=>!used.has(t));
   if(free==null)return pool[i%pool.length];
   used.add(free);return free;
 });
}
let officer;
function officerPortrait(){
 return officer??=import('./InvestigationView.js?v=145').then(m=>m.officerPortrait());
}
