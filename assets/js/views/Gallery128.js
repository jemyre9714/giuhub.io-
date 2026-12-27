import {sections165,guide165} from '../models/Special165.js';
let topic165=-1;
import {poster} from './Covers164.js';
const positions=new Map();
let cleanup=()=>{};
export function gallery128(root,m){
 cleanup();cleanup=()=>{};
 const all=s=>[...root.querySelectorAll(s)].filter(b=>!b.disabled);
 const main=m.role==='select',cr=m.role==='criminalMenu',civil=m.role==='civil94',law=m.role==='law97';
 const special=cr&&m.criminalSubject==="penal";
 const key=(special?topic165+":":"")+m.role+'-'+(cr?m.criminalSubject:law?m.law.subject:civil?m.civil.subject:m.role==='docket'?m.rulingSide:'');
 let items=[],title='選擇模式',filters=[];
 if(main){items=all('.modeCards>button,.select60>button');items.forEach((b,i)=>{const n=b.querySelector('.no60,.title119 em,.stage116 small');if(n)n.textContent=n.textContent.replace(/^[0-9]+/,String(i+1).padStart(2,'0'))})}
 else if(cr){title=m.criminalSubject==='penal'?'刑法':'刑事訴訟法';items=all('button[data-action="prosecutionCase"],button[data-action="openLaw97"],button.open116,button.entry116,button[data-action="criminal"]');filters=[]}
 else if(civil&&m.civil.ch==null){title=m.civil.subject?'民法':'民事訴訟法';const label=root.querySelector('.l94 nav strong');if(label)label.textContent=title;items=all('button[data-arg0="chapter"]');filters=all('.covers button,.tools button')}
 else if(law&&m.law.unit==null){title=['刑法','行政法','警察法規','憲法','強制執行法'][m.law.subject];items=all('.grid97 button[data-arg0="unit"]');filters=all('button[data-arg0="subject"],button[data-arg0="kind"]')}
 else if(root.querySelector('.docket')){items=all('.docket .fullcase,.dockets button');title=root.querySelector('.dockrow h2')?.textContent||'選擇案件';filters=all('.docket [data-action="chooseHearing"]')}
 else if(root.querySelector('.cats116')){items=all('.subjects116 button');filters=all('.cats116 button');title='實務攻防庭'}
 if(law&&m.law.subject===4&&m.law.unit==null&&items.length&&!root.querySelector('.field122')){
   const field=document.createElement('button');
   field.type='button';field.dataset.action='openField122';field.className='field122';
   field.innerHTML='<b>查封現場</b><br>進入現場調查';
   root.querySelector('.grid97').before(field);
 }
 if(special&&topic165>=0){
   const subset=items.filter(b=>b.dataset.topic165===String(topic165));
   if(subset.length){items=subset;title='刑法分則 · '+sections165[topic165]}
 }
 if(!items.length||root.querySelector('iframe')){return}
 const overlay=document.createElement('section');overlay.className=main?'deck149':'deck149 chapters';overlay.setAttribute('aria-label',title);
 const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 const grid=icon('M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z');
 overlay.innerHTML='<header><strong></strong></header><nav></nav><div class="sky128"></div><div class="caption128"><small></small><h2 aria-live="polite"></h2></div><button class="back128" aria-label="返回上一層" title="返回上一層">'+icon('M15 5l-7 7 7 7')+'</button><button class="list128" aria-label="快捷選擇" title="快捷選擇">'+grid+'</button>';
 const q=s=>overlay.querySelector(s);
 q('header strong').textContent=title;
 if(!main)filters.push(...all('button.challenge114'));
 const caption=b=>b.matches('.select60>button[data-arg0="4"]')?'強制執行法':b.matches('.challenge114')?'裁判與學理':(b.querySelector('.label60 strong,h3,strong,.folio b,.banner116 b,.subjects116 b')||b).textContent.trim().replace(/→|›/g,'').trim();
 const memory=positions.get(key)||0;let index=memory%items.length;
 const sky=q('.sky128'),slots=[];
 for(let j=-2;j<=2;j++){
  const b=document.createElement('button');b.className='panel149';b.dataset.slot=j;b.style.setProperty('--step',j);
  b.innerHTML='<i></i><span></span>';sky.append(b);slots.push(b);
  b.onclick=()=>j?move(j):enter();
 }
 const rules=[
 [/抽屜|後車廂|置物櫃|有限的同意|搜索/,3],
 [/採尿|數位|錄音|取證|紀錄|匿名信|刪除群組|保全證據/,16],
 [/拘捕|追趕|強制處分|限制出境|暫行安置|沒有傳票/,4],
 [/律師|辯護|委任人|緘默|禁止的筆記/,8],
 [/上訴|抗告|救濟|再審|第二審|第三審|二審|三審/,19],
 [/送達|寄到|信件|傳喚|文書/,7],
 [/更審|審判席|換罪名|換一個罪名|前案|審級|迴避|法官|被告兩次/,11],
 [/到庭|警詢|承認|供述|訊問|筆錄|人證|被害人|辯論/,5],
 [/檢察官|訂票|期限|偵查終結|回電/,12],
 [/第一審|開庭|獨立事件|多出的一件|公訴|自訴|撤回|訴訟/,6],
 [/款項|協商/,2],[/沒收/,1],[/執行時|特別程序與執行/,17],
 [/河川|河床|土石|水利|清運|大安溪/,0],[/查封|倉庫|扣押|封條/,1],[/契約|買賣|債務|借貸|簽名/,2],
 [/搜索|勘驗|搜查/,3],[/逮捕|拘提|羈押|拘留/,4],[/證人|傳聞|詰問|自白|陳述/,5],
 [/管轄|法院|起訴/,6],[/送達|傳票|通知/,7],[/辯護|律師|代理|委任/,8],[/盤查|臨檢|警察|警職/,9],
 [/房屋|不動產|物權|占有|所有權/,10],[/迴避|判決|裁判|審判|大法庭/,11],
 [/期間|時效|因果|故意|未遂|責任/,12],[/竊|搶|詐欺|財產|侵占/,13],[/殺|傷害|防衛|暴力/,14],
 [/車禍|交通|過失/,15],[/證據|鑑定|偵查|調查/,16],[/刑罰|監禁|徒刑/,17],
 [/學說|理論|法例|原則|法定/,18],[/上訴|再審|抗告|救濟|異議/,19],[/拍賣|分配|變價/,20],
 [/集會|言論|基本權|自由|憲法/,21],[/處分|行政|許可證|公務/,22],[/親屬|婚姻|繼承|遺囑/,23]];
 const tiles=items.map(item=>{
   if(item.dataset.icon165!=null)return Number(item.dataset.icon165);
   const {action,arg0}=item.dataset;
   if(main){
     if(action==='selectRole')return arg0==='water'?1:0;
     if(action==='criminalMenu')return arg0==='penal'?10:3;
     if(action==='openCivil94')return arg0==='0'?11:4;
     if(arg0==='4')return 9;
     if(action==='openLaw97')return 5+Number(arg0);
     return ({beginInspection:5,openReturn:2,openHall116:15})[action]??15;
   }
   const label=caption(item), chapter=item.closest('details')?.querySelector('summary')?.textContent||'';
   const match=t=>rules.find(([re])=>re.test(t))?.[1];
   const pool=cr?(m.criminalSubject==='penal'?[12,18,11,5]:[5,16,8,6]):civil?(m.civil.subject?[2,10,18]:[19,6,5]):law?[[12,18],[22,6],[9,16],[21,11],[1,20]][m.law.subject]:m.role==='hall116'?[11,18]:[0,2,1];
   return match(label)??match(chapter)??pool[Array.from(label).reduce((n,c)=>n+c.charCodeAt(0),0)%pool.length];
 });
 function draw(){
 positions.set(key,index);
 const selected=items[index],label=caption(selected);
 q('h2').textContent=label;
 q('.caption128 small').textContent=[selected.dataset.action==='beginInspection'?'訪談檢察事務官 邵正興':selected.querySelector('small')?.textContent,(index+1)+' / '+items.length].filter(Boolean).join('　·　');
 q('.caption128').onclick=enter;
 slots.forEach((b,j)=>{
 const n=(index+j-2+2*items.length)%items.length,src=items[n],name=caption(src),art=b.firstElementChild;
 b.hidden=j-2>Math.floor(items.length/2)||2-j>Math.floor((items.length-1)/2);
 b.setAttribute('aria-label',(j===2?'進入 ':'切換至 ')+name);b.lastElementChild.textContent=j===2?'':name;
 const tile=tiles[n];
 const num=String(n+1).padStart(2,'0');
 art.replaceChildren();
 const themes={3:'偵查與審判',0:'土石與契約之爭',1:'履約與抗辯',2:'所有物返還',5:'大安溪現場調查',4:'權利與救濟',10:'犯罪與刑罰',11:'訴訟與證明',7:'警察職權與界限',6:'公權力的界線',8:'基本權與國家權力',9:'查封與債權實現',15:'裁判與學理'};
 if(!b.hidden)poster(art,m,src,tile,n,name,main?themes[tile]||'法庭攻防':'研習 '+num);
 });
 }
 function move(delta){if(items.length<2)return;index=(index+delta+items.length)%items.length;draw();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)sky.animate([{opacity:.45,transform:'translateX('+delta*30+'px)'},{opacity:1,transform:'none'}],{duration:185,easing:'ease-out'})}
 // Rendering a new view calls cleanup. Modal actions leave the carousel mounted.
 function enter(){
  const b=items[index];
  if(main&&index<2)b.dataset.action='chooseHearing';
  b.click();
 }
 function hide(){overlay.remove();root.inert=false;document.body.classList.remove('orbitsOpen');document.removeEventListener('keydown',keys,true)}
 function show(){document.body.append(overlay);root.inert=true;document.body.classList.add('orbitsOpen');document.addEventListener('keydown',keys,true);draw();
   const nav=q('nav'),active=nav.querySelector('[aria-pressed=true]');
   if(active&&!nav.querySelector('.field-link'))nav.scrollLeft=active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;
   if(!document.querySelector('dialog[open]')&&document.activeElement!==document.body)document.activeElement?.blur()}
 const quick=document.createElement('dialog');
 quick.className='quick157';
 quick.setAttribute('aria-label','快捷選擇');
 quick.innerHTML='<div><strong>快捷選擇</strong><button class="details157">詳細清單</button><button type="button" aria-label="關閉快捷選擇">×</button></div><input type="search" placeholder="搜尋模式或章節" aria-label="搜尋模式或章節"><section></section>';
 overlay.append(quick);
 const gridButton=q('.list128'),search=quick.querySelector('input'),list=quick.querySelector('section');
 gridButton.setAttribute('aria-label','快捷選擇');
 gridButton.title='快捷選擇 Q ｜ 1–9、0、-、= 直達前 12 項';
 gridButton.setAttribute('aria-keyshortcuts','Q');
 gridButton.onclick=()=>{
  if(quick.open)return;
  if(!list.childElementCount){
   items.forEach((item,i)=>{
    const option=document.createElement('button');
    const num=document.createElement('small');
    num.textContent=String(i+1).padStart(2,'0');
    option.append(num,caption(item)+(item.dataset.topic165!=null?' · '+item.querySelector('small').textContent:''));
    option.onclick=()=>jump(i);
    list.append(option);
   });
  }
  search.value='';search.oninput();
  [...list.children].forEach((o,i)=>o.setAttribute('aria-current',String(i===index)));
  quick.showModal();
  list.children[index].focus({preventScroll:true});
  list.children[index].scrollIntoView({block:'nearest'});
 };
 search.oninput=()=>{
  const term=search.value.trim().toLowerCase();
  for(const o of list.children)o.hidden=!o.textContent.toLowerCase().includes(term);
  list.scrollTop=0;
 };
 quick.querySelector('[aria-label]').onclick=()=>quick.close();
 // Keep the original reference links and extended course notes available on request.
 const resume=document.createElement('button');
 resume.className='resume149';resume.innerHTML=grid;
 resume.setAttribute('aria-label','返回封面選單');
 resume.onclick=()=>{resume.remove();show()};
 quick.querySelector('.details157').onclick=()=>{
  quick.close();hide();root.prepend(resume);window.scrollTo(0,0);
 };
 quick.onclick=e=>{if(e.target===quick)quick.close()};
 quick.onkeydown=e=>{
  e.stopPropagation();
  if(e.isComposing)return;
  if(e.key==='Enter'&&e.target===search){e.preventDefault();list.querySelector('button:not([hidden])')?.click()}
  if(e.target!==search){
   if(e.key.toLowerCase()==='q')quick.close();
   const key='1234567890-='.indexOf(e.key);
   if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&key>=0&&!e.repeat)jump(key);
  }
 };
 function jump(i){
  if(i<0||i>=items.length)return;
  if(quick.open)quick.close();
  index=i;positions.set(key,i);draw();enter();
 }
 q('.back128').onclick=()=>{hide();if(main)root.querySelector('[data-action="title"]')?.click();else window.showRoleSelect()};
 for(const b of filters){const f=document.createElement('button');f.textContent=caption(b);f.setAttribute('aria-pressed',String(b.matches('.hot,.on,[aria-pressed=true]')||f.textContent===title));f.onclick=()=>{b.click();if(overlay.isConnected&&m.role==='hall116'&&!b.isConnected)gallery128(root,m)};q('nav').append(f)}
 if(special){
   const nav=q('nav');
   nav.classList.add('nav165');
   const group=document.createDocumentFragment();
   ['刑法全部',...sections165].forEach((label,j)=>{
     const chip=document.createElement('button');
     chip.textContent=label;chip.type='button';
     chip.setAttribute('aria-pressed',String(j-1===topic165));
     chip.onclick=()=>{topic165=j-1;gallery128(root,m)};
     group.append(chip);
   });
   const guide=document.createElement('button');guide.textContent='分則索引';guide.className='guide165';guide.onclick=()=>guide165(root);nav.prepend(guide,group);
 }
 const field=root.querySelector('button.field122');
 if(field){
   const entry=document.createElement('button');
   entry.className='field-link';entry.textContent='查封現場';
   entry.onclick=()=>field.click();
   q('nav').prepend(entry);
 }
 function keys(e){if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.target.matches?.('input,textarea,select,[contenteditable=true]'))return;
 const shortcut='1234567890-='.indexOf(e.key);
 if(e.key.toLowerCase()==='q'||shortcut>=0){
  e.stopImmediatePropagation();e.preventDefault();if(e.repeat)return;
  if(e.key.toLowerCase()==='q')gridButton.click();else jump(shortcut);return;
 }
 if(!['ArrowRight','ArrowLeft','Escape','Enter'].includes(e.key))return;e.stopImmediatePropagation();if(e.key==='Enter'&&e.target.closest?.('button'))return;e.preventDefault();if(e.key==='Escape')q('.back128').click();else if(e.key==='Enter')enter();else move(e.key==='ArrowLeft'?-1:1)}
 // Wheel navigation belongs to the visible deck, never the game or shortcut dialog.
 let wheelSum=0,lastWheel=-Infinity,lastStep=-Infinity,direction=0;
 overlay.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||!e.deltaY||
     Math.abs(e.deltaX)>Math.abs(e.deltaY)||items.length<2||document.querySelector('dialog[open]'))return;
  e.preventDefault();
  const now=e.timeStamp,sign=Math.sign(e.deltaY);
  if(now-lastWheel>160||sign!==direction)wheelSum=0;
  lastWheel=now;
  if(sign===direction&&now-lastStep<150)return;
  direction=sign;
  wheelSum+=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?800:1);
  if(Math.abs(wheelSum)<32)return;
  wheelSum=0;lastStep=now;
  move(sign);
 },{passive:false});
 let start=null,swiped=false;
 sky.onpointercancel=()=>{start=null;swiped=false};
 sky.onpointerdown=e=>{start=e.clientX;swiped=false};
 sky.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>36){swiped=true;move(e.clientX<start?1:-1)}start=null};
 sky.addEventListener('click',e=>{if(swiped){e.stopImmediatePropagation();swiped=false}},true);
 cleanup=()=>{if(quick.open)quick.close();resume.remove();hide()};show();
}
