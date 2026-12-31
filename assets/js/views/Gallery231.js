import {practice223} from "./Practice223.js"
import {sections165,guide165} from '../models/Special165.js';
let topic165=-1;
import {poster} from './Covers164.js?v=212';
const cases222=[
 {id:'train',name:'第十七張夜車',unit:'搜索與扣押',place:'南港・版畫工作室',topic:'第三人處所　／　同意範圍　／　扣押收據'},
 {id:'radio',name:'消失的七分鐘',unit:'警詢與證據',place:'松山・廣播電台',topic:'夜間詢問　／　辯護權　／　筆錄與原音'},
 {id:'zero',name:'第零軌',unit:'第零軌',place:'石橋站・四幕追查',topic:'保全證據　／　警詢　／　審判　／　上訴'}
]
function openScene(c,source){
 const box=document.createElement('dialog'),frame=document.createElement('iframe')
 box.className='field222';box.setAttribute('aria-label',c.name)
 frame.title=c.unit+'　／　'+c.name
 frame.src=c.url||(c.id==='zero'?'./zero225.html':'./atelier214.html?case='+c.id+'&v=226')
 const close=e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data==='atelier214-exit')box.close()}
 box.oncancel=e=>{e.preventDefault();frame.contentWindow?.postMessage('confirm-exit',location.origin)}
 box.onclose=()=>{window.removeEventListener('message',close);box.remove();source?.focus({preventScroll:true})}
 window.addEventListener('message',close)
 box.append(frame);document.body.append(box);box.showModal();frame.focus()
}
function sceneCover(art,c,n){
 const radio=c.id==='radio',color=radio?'#75efdb':'#ffc47d'
 art.className='print164 story222 '+c.id;art.style.setProperty('--accent',color)
 if(art.closest('[data-slot="0"]'))art.closest('.deck149').style.setProperty('--foil',color)
 art.innerHTML='<div class="world222"></div><div class="stars212"><div></div><div></div></div><div class="frame212"></div><div class="serial212">'+(c.id==='zero'?'刑訴全流程':c.unit)+'　/　0'+(n+1)+'</div><div class="ink164"><strong style="font-size:8cqw;--phone:9cqw">'+c.name+'</strong><small>'+c.place+'　／　'+(c.id==='zero'?'十二爭點':c.unit)+'</small></div>'
}
function melonDoor(root,items){
 const appellant=items.find(b=>b.dataset.arg0==='melon'),inspection=items.find(b=>b.dataset.action==='beginInspection')
 const water=items.find(b=>b.dataset.arg0==='water'),hanlin=items.find(b=>b.dataset.action==='openReturn')
 const routes=[
  [appellant,0,'上訴人模式','選擇審理階段'],
  [water,1,'第三河川局','被上訴人 · 選擇審理階段'],
  [hanlin,2,'漢臨訴西瓜寮','返還所有物 · 選擇代理人'],
  [inspection,5,'勘驗模式','大安溪現場調查']
 ]
 const members=routes.map(([src])=>src)
 if(!members.every(Boolean))return items
 const entry=appellant.cloneNode(true)
 entry.removeAttribute('data-action');entry.dataset.icon165='0';entry.dataset.combo='melon'
 entry.querySelector('strong').textContent='西瓜寮訴訟'
 entry.querySelector('small').textContent='上訴人、第三河川局、漢臨與勘驗'
 entry.querySelector('.label60 span').textContent='選擇訴訟角色、返還案或大安溪勘驗'
 appellant.before(entry)
 const bank=document.createElement('div');bank.hidden=true;root.append(bank);bank.append(...members)
 appellant.dataset.action=water.dataset.action='chooseHearing'
 entry.onclick=()=>{
  const box=document.createElement('dialog');box.className='melon222';box.setAttribute('aria-label','西瓜寮訴訟')
  box.innerHTML='<header><strong>西瓜寮訴訟</strong><button aria-label="返回模式選擇">返回</button></header><section></section>'
  const panel=box.querySelector('section')
  routes.forEach(([src,tile,name,detail],i)=>{
    const b=document.createElement('button'),art=document.createElement('i')
    b.type='button';b.setAttribute('aria-label',name)
    b.append(art);panel.append(b)
    poster(art,{role:'select'},src,tile,i,name,detail)
    b.onclick=()=>{box.close();src.click()}
  })
  box.querySelector('header button').onclick=()=>box.close()
  box.onclick=e=>{if(e.target===box)box.close()}
  box.onkeydown=e=>e.stopPropagation()
  box.onclose=()=>box.remove()
  document.body.append(box);box.showModal();panel.firstChild.focus({preventScroll:true})
 }
 return items.filter(b=>b===appellant||!members.includes(b)).map(b=>b===appellant?entry:b)
}

const positions=new Map();
let cleanup=()=>{};
export function gallery128(root,m){
 cleanup();cleanup=()=>{};
 const all=s=>[...root.querySelectorAll(s)].filter(b=>!b.disabled);
 const main=m.role==='select',cr=m.role==='criminalMenu',civil=m.role==='civil94',law=m.role==='law97';
 const special=cr&&m.criminalSubject==="penal";
 const key=(special?topic165+":":"")+m.role+'-'+(cr?m.criminalSubject:law?m.law.subject:civil?m.civil.subject:m.role==='docket'?m.rulingSide:'');
 let items=[],title='選擇模式',filters=[];
 if(main){topic165=-1;items=melonDoor(root,all('.modeCards>button,.select60>button'));items.forEach((b,i)=>{const n=b.querySelector('.no60,.title119 em,.stage116 small');if(n)n.textContent=n.textContent.replace(/^[0-9]+/,String(i+1).padStart(2,'0'))})}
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
 if(law&&m.law.unit==null){
  items=items.flatMap(b=>[b,...b.parentElement.querySelectorAll('button[data-arg0="lesson"]')]);
 }
 const headings=new Map();
 const summary=b=>b?.querySelector(':scope > summary')?.textContent?.trim().split('　')[0]||'';
 const proc=['法院及公平審判','辯護權與人身自由','偵查與起訴門檻','強制處分與基本權','證據法與證據禁止','訴訟客體與起訴','上訴期間與程序救濟'];
 for(const b of items){
  const d=b.closest('details'),sub=summary(d),parent=summary(d?.parentElement?.closest('details'));
  let name='';
  if(cr)name=b.dataset.topic165!=null?'分則實戰 · '+sections165[b.dataset.topic165]:[parent,sub].filter(Boolean).join(' ／ ')||(special?'綜合實戰':'專題訓練');
  if(civil){
   const i=+b.dataset.arg1;
   name=m.civil.subject?([12,6,10,13].includes(i)?'民法總則':[14,15,7,16,8,11].includes(i)?'債編':[9,17].includes(i)?'物權':'親屬與繼承'):
    ([4,0,20,21].includes(i)?'管轄、當事人與起訴':[1,22,2].includes(i)?'證據與判決':'特別程序、保全與救濟');
  }
  
  if(m.role==='hall116')name='實務攻防 · 選擇科目';
  if(m.role==='docket')name=b.matches('.fullcase')?'全案演練':'分段攻防';
  if(m.role==='returnPicker')name=b.parentElement.previousElementSibling.textContent;
  if(law){
   const unit=b.closest('.grid97 > div'), subject=m.law.subject;
   name=unit?.querySelector('details')?unit.querySelector('h3').textContent:
     subject===4?(['聲請與程序','救濟與分配','動產執行','不動產執行','其他財產權','基本程序','程序救濟','實體救濟','財產權與保單','參與分配','保全與人身限制','特殊財產','裁判實務'][items.indexOf(b)]||'執行實務'):subject===3?'憲法專題':'綜合案例';
  }
  if(cr&&!special&&b.dataset.action==='criminal'){
    const key=b.dataset.arg0;
    if(/^issue-/.test(key)){
      const i=+key.slice(6);
      name='法條單題 · '+(i<15?'總則與強制處分':i<22?'證據與裁判':i<28?'第一審':i<35?'上訴與非常救濟':'特別程序與執行');
    }else if(/^unit/.test(key))name='全流程 · 分章練習';
    else if(/^adv-/.test(key))name='進階攻防'+(key==='adv-p'?' · 全卷':' · '+sub);
    else name=['route','resume'].includes(key)?'全流程 · 連續演練':['cases','theory'].includes(key)?'裁判與學說':['force','evidence'].includes(key)?'跨章訓練':'法條合卷';
  }
  headings.set(b,name);
 }
 if(cr){
  const rank=b=>{
   const h=headings.get(b);
   if(special)return h.startsWith('刑法總則')?0:h.startsWith('刑法分則')?1:h.startsWith('刑罰')?2:h.startsWith('分則實戰')?3:4;
   const i=proc.indexOf(h);if(i>=0)return i;
   return h.startsWith('全流程')?8:h==='跨章訓練'?9:h.startsWith('法條單題')?10:h==='法條合卷'?11:h.startsWith('進階')?12:13;
  };
  items.sort((a,b)=>rank(a)-rank(b));
 }
 if(law)items.sort((a,b)=>Number(!a.closest('.grid97 > div').querySelector('details'))-Number(!b.closest('.grid97 > div').querySelector('details')));
 if(cr&&!special){
  const group=document.createElement('div');group.className='fieldList222'
  const cards=cases222.map(c=>{
    const b=document.createElement('button')
    b.dataset.scene=c.id;b.type='button'
    b.innerHTML='<strong>'+c.name+'</strong>　'+c.unit
    b.onclick=()=>openScene(c,document.activeElement)
    headings.set(b,'現場實作 · '+c.unit)
    group.append(b);return b
  })
  root.querySelector('.fieldList222')?.remove()
  root.prepend(group);items.unshift(...cards)
 }
 const destinations=new Set();
 items=items.filter(b=>{
   if(!b.dataset.action)return true;
   const id=JSON.stringify([b.dataset.action,b.dataset.arg0,b.dataset.arg1,b.dataset.arg2]);
   if(destinations.has(id))return false;
   destinations.add(id);return true;
 });
 if(!items.length||root.querySelector('iframe')){return}
 const overlay=document.createElement('section');overlay.className=main?'deck149':'deck149 chapters';overlay.setAttribute('aria-label',title);
 const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 const grid=icon('M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z');
 overlay.innerHTML='<header><strong></strong></header><nav></nav><div class="sky128"></div><div class="caption128"><small></small><h2 aria-live="polite"></h2></div><button class="back128" aria-label="返回上一層" title="返回上一層">'+icon('M15 5l-7 7 7 7')+'</button><button class="list128" aria-label="快捷選擇" title="快捷選擇">'+grid+'</button>';
 const q=s=>overlay.querySelector(s);
 q('header strong').textContent=title;
 if(!main)filters.push(...all('button.challenge114'));
 const caption=b=>b.dataset.arg0==='lesson'?b.textContent.replace('第 0 章','導讀'):b.closest('.returnPicker .dockets')?b.querySelector('small').textContent+' · '+b.querySelector('strong').textContent:
 b.dataset.action==='criminal'?[...b.childNodes].map(n=>n.textContent.trim().replace(/›/g,'').trim()).filter(Boolean).reverse().join(' · '):
 b.matches('.select60>button[data-arg0="4"]')?'強制執行法':b.matches('.challenge114')?'裁判與學理':(b.querySelector('.label60 strong,h3,strong,.folio b,.banner116 b,.subjects116 b')||b).textContent.trim().replace(/→|›/g,'').trim();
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
 q('.caption128 small').textContent=[headings.get(selected)|| (selected.dataset.action==='beginInspection'?'訪談檢察事務官 邵正興':selected.querySelector('small')?.textContent),(index+1)+' / '+items.length].filter(Boolean).join('　·　');
 q('.caption128').onclick=enter;
 const used=new Set();[2,1,3,0,4].forEach(j=>{const b=slots[j];
 const n=(index+j-2+2*items.length)%items.length,src=items[n],name=caption(src),art=b.firstElementChild;
 b.hidden=j-2>Math.floor(items.length/2)||2-j>Math.floor((items.length-1)/2);
 b.setAttribute('aria-label',(j===2?'進入 ':'切換至 ')+name);b.lastElementChild.textContent=j===2?'':name;
 const tile=tiles[n];
 const num=String(n+1).padStart(2,'0');
 art.replaceChildren();
 const themes={3:'偵查與審判',0:'土石與契約之爭',1:'履約與抗辯',2:'所有物返還',5:'大安溪現場調查',4:'權利與救濟',10:'犯罪與刑罰',11:'訴訟與證明',7:'警察職權與界限',6:'公權力的界線',8:'基本權與國家權力',9:'查封與債權實現',15:'裁判與學理'};
 if(!b.hidden&&src.dataset.scene)sceneCover(art,cases222.find(c=>c.id===src.dataset.scene),n)
 else if(!b.hidden)poster(art,m,src,tile,n,name,src.dataset.combo?'第三河川局、漢臨與勘驗':main?themes[tile]||'法庭攻防':'研習 '+num,used);
 });
 }
 function move(delta){if(items.length<2)return;index=(index+delta+items.length)%items.length;draw();if(!matchMedia('(prefers-reduced-motion:reduce)').matches){sky.getAnimations().forEach(a=>a.cancel());sky.animate([{transform:'translateX('+delta*30+'px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'})}}
 // Rendering a new view calls cleanup. Modal actions leave the carousel mounted.
 function enter(){
  const b=items[index];
  if(main&&b.dataset.action==='selectRole')b.dataset.action='chooseHearing';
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
 const sections=[...new Set(items.map(item=>headings.get(item)))].filter(Boolean);
 const select=document.createElement('select');
 if(items.length>15&&sections.length>1){
   select.setAttribute('aria-label','篩選章節');
   select.add(new Option('全部章節',''));
   for(const name of sections)select.add(new Option(name,name));
   select.onchange=()=>search.oninput();search.before(select);
 }
 gridButton.onclick=()=>{
  if(quick.open)return;
  if(!list.childElementCount){
   let previous='';
   items.forEach((item,i)=>{
    const name=headings.get(item);
    if(name&&name!==previous){
     const heading=document.createElement('h3');heading.textContent=name;list.append(heading);previous=name;
    }
    const option=document.createElement('button');
    const num=document.createElement('small');
    num.textContent=String(i+1).padStart(2,'0');
    option.dataset.section=name||'';option.append(num,(item.dataset.arg0==='unit'&&item.parentElement.querySelector('details')?'全卷 · ':'')+caption(item)+(item.dataset.topic165!=null?' · '+item.querySelector('small').textContent:''));
    option.onclick=()=>jump(i);
    list.append(option);
   });
  }
  select.value='';search.value='';search.oninput();
  const choices=[...list.querySelectorAll('button')];
  choices.forEach((o,i)=>o.setAttribute('aria-current',String(i===index)));
  quick.showModal();
  choices[index].focus({preventScroll:true});
  choices[index].scrollIntoView({block:'nearest'});
 };
 search.oninput=()=>{
  const term=search.value.trim().toLowerCase();
  let heading;
  for(const o of list.children){
   if(o.tagName==='H3'){heading=o;o.hidden=true;continue}
   o.hidden=(select.value&&select.value!==o.dataset.section)||!term.split(/\s+/).every(t=>(o.dataset.section+' '+o.textContent).toLowerCase().includes(t));
   if(!o.hidden&&heading)heading.hidden=false;
  }
  list.classList.toggle('empty166',!list.querySelector('button:not([hidden])'));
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
  if(e.target!==search&&e.target!==select){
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
   const dossier=root.querySelector('button[data-action="openField122"][data-arg0="dossier"]');
   if(dossier){const launch=document.createElement('button');launch.className='field-link';launch.textContent='連續實務案件';launch.onclick=()=>dossier.click();entry.after(launch)}
 }
 if(cr&&!special){
  const nav=q('nav')
  const choices=cases222.map((c,i)=>{
   const b=document.createElement('button');b.className='field-link direct222'
   b.textContent=c.unit;b.title=c.name+'　'+c.topic;b.onclick=()=>jump(i);return b
  })
  const study=document.createElement('button');study.textContent='章節練習'
  study.onclick=()=>{if(items.length>cases222.length){index=cases222.length;draw()}}
  nav.prepend(...choices,study)
 }
 if((cr&&!special)||(law&&m.law.subject===4)){const b=document.createElement("button");b.textContent=law?"違法執行言彈":"證據與強制處分言彈";b.className="field-link";b.onclick=()=>practice223(law?2:0);if(law)q("nav").prepend(b);else q("nav").append(b)}
 if(law||civil||special||m.role==='hall116'){
  const code=law?m.law.subject:civil?(m.civil.subject?5:6):special?0:'all'
  const b=document.createElement('button')
  b.className='field-link';b.textContent=code===4?'封條之後':'廠區風波'
  b.onclick=()=>openScene({unit:'港灣印刷廠',name:b.textContent,url:'./zero225.html?'+(code===4?'case=harbor':'course='+code)},b)
  q('nav').prepend(b)
  if(code!=='all'){
   const episode=document.createElement('button')
   episode.className='field-link'
   episode.textContent='現場篇 · '+['刀口下的手','被鎖住的生產線','廠門外的便衣','禁止印刷的那一頁','第二張封條','不見的銅版','預約並非入帳'][code]
   episode.onclick=()=>openScene({unit:title,name:episode.textContent,url:'./field227.html?course='+code},episode)
   b.before(episode)
  }
 }
 if((cr&&!special)||(law&&m.law.subject===4)){
  const next=document.createElement('button')
  next.className='field-link arrival228'
  next.textContent=law?'第十三聲鐘響':'底片上的第零格'
  next.onclick=()=>openScene({unit:law?'鐘錶行查封':'暗房搜扣',name:next.textContent,url:'./route228.html?case='+(law?'watch':'photo')},next)
  q('nav').prepend(next)
 }
 function keys(e){if(document.querySelector('.melon222[open],.field222[open]')){e.stopImmediatePropagation();return}if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.target.matches?.('input,textarea,select,[contenteditable=true]'))return;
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

