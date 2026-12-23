const positions=new Map();
let cleanup=()=>{};
export function gallery128(root,m){
 cleanup();cleanup=()=>{};
 const all=s=>[...root.querySelectorAll(s)].filter(b=>!b.disabled);
 const main=m.role==='select',cr=m.role==='criminalMenu',civil=m.role==='civil94',law=m.role==='law97';
 const key=m.role+'-'+(cr?m.criminalSubject:law?m.law.subject:civil?m.civil.subject:m.role==='docket'?m.rulingSide:'');
 let items=[],title='選擇模式',filters=[];
 if(main){items=all('.modeCards>button,.select60>button');items.forEach((b,i)=>{const n=b.querySelector('.no60,.title119 em,.stage116 small');if(n)n.textContent=n.textContent.replace(/^[0-9]+/,String(i+1).padStart(2,'0'))})}
 else if(cr){title=m.criminalSubject==='penal'?'刑法':'刑事訴訟法';items=all('button[data-action="prosecutionCase"],button[data-action="openLaw97"],button.open116,button.entry116,button[data-action="criminal"]');filters=all('[data-action="criminalSubject"]')}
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
 [/搜索|扣押|證據/,16],[/羈押|拘提|逮捕/,17],[/送達|文書/,18],[/管轄/,19],[/物權|房屋|不動產/,20],[/契約|債編/,21],[/親屬|繼承|婚姻/,22],[/辯護|代理/,23],[/查封/,24],[/拍賣|分配/,25],[/河|水利|清運/,26],[/倉庫|動產/,27],[/臨檢|盤查|交通/,28],[/處分|許可/,29],[/自由|基本權/,30],[/審判|裁判/,31]
 ];

 const covers={selectRole:0,openReturn:2,beginInspection:5,criminalMenu:3,openCivil94:4};
 const preferred=items.map((item,i)=>{
   if(!main)return rules.find(([pattern])=>pattern.test(caption(item)))?.[1];
   if(item.dataset.arg0==='water')return 1;
   if(item.dataset.action==='criminalMenu'&&item.dataset.arg0==='penal')return 10;
   if(item.dataset.action==='openCivil94'&&item.dataset.arg0==='0')return 11;
   return covers[item.dataset.action]??[/強制執行/,/行政/,/警察/,/憲法/,/實務/].reduce((v,re,j)=>re.test(caption(item))?[9,6,7,8,15][j]:v,undefined);
 });
 const tiles=allocate(preferred,civil?(m.civil.subject?7:3):cr?11:law?m.law.subject*3:0);
 const shortcuts=document.createElement('div');
 shortcuts.className='shortcuts158';
 shortcuts.setAttribute('role','group');
 shortcuts.setAttribute('aria-label',main?'直接進入模式':'直接進入章節');
 overlay.append(shortcuts);
 const shortNames={'西瓜寮開發':'西瓜寮','漢臨訴西瓜寮':'漢臨訴西瓜寮','勘驗模式':'現場勘驗'};
 items.forEach((item,i)=>{
   const button=document.createElement('button');
   const name=caption(item);
   button.type='button';
   button.textContent=main?(shortNames[name]||name):name;
   button.title=name;
   button.onclick=()=>jump(i);
   shortcuts.append(button);
 });
 function highlight(){
  shortcuts.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const active=shortcuts.children[index];
  active.setAttribute('aria-current','true');
  const x=active.offsetLeft-shortcuts.scrollLeft;
  if(x<0||x+active.offsetWidth>shortcuts.clientWidth)
   shortcuts.scrollLeft=active.offsetLeft-(shortcuts.clientWidth-active.offsetWidth)/2;
 }
 function draw(){
 highlight();
 positions.set(key,index);
 const selected=items[index],label=caption(selected);
 q('h2').textContent=label;
 q('.caption128 small').textContent=[selected.dataset.action==='beginInspection'?'訪談檢察事務官 邵正興':selected.querySelector('small')?.textContent,(index+1)+' / '+items.length].filter(Boolean).join('　·　');
 q('.caption128').onclick=enter;
 slots.forEach((b,j)=>{
 const n=(index+j-2+items.length)%items.length,src=items[n],name=caption(src),art=b.firstElementChild;
 b.hidden=j-2>Math.floor(items.length/2)||2-j>Math.floor((items.length-1)/2);
 b.setAttribute('aria-label',(j===2?'進入 ':'切換至 ')+name);b.lastElementChild.textContent=j===2?'':name;
 const tile=tiles[n];
 const fig=document.createElement('b'),no=document.createElement('em');
 art.replaceChildren(fig,no);
 const num=String(n+1).padStart(2,'0');
 no.textContent='#'+num;art.dataset.num=num;
 art.style.setProperty('--tone',['#ed376e','#ffca28','#a677fa','#17c3c8','#fd7246','#9dd747','#729bff','#eb5388'][n%8]);
 const sheet=(src,col,row,cols,rows,w,ratio)=>{
 fig.style.width=w+'%';fig.style.aspectRatio=ratio;
 fig.style.background=src+' '+(col*100/(cols-1))+'% '+(row*100/Math.max(1,rows-1))+'% / '+cols*100+'% '+rows*100+'% no-repeat';
 };
 const file=id=>'url("assets/'+id+'.webp?v=154")';

 const scenes=[0,1,2,4,5,3,6,10,7,8,11,12,13,14,15,9,3,4,12,13,5,15,7,11,8,14,1,2,10,6,0,9];
 const id=main&&tile===10?4:main&&tile===11?11:scenes[tile]??n%16;
 const frame=document.createElement('div'),scene=document.createElement('u');
 frame.className='case151';
 scene.style.background=file('scene151')+' '+(id%4*100/3)+'% '+(Math.floor(id/4)*100/3)+'% / 400% 400% no-repeat';
 frame.append(scene);art.append(frame);
 if(!main && !cr && !law && !civil && n>=8)sheet(file('prosecutors82'),n%4,Math.floor(n/4)%2,4,2,77,.53);
 else if(tile<2)sheet(file('counsel56'),tile,0,2,1,110,1);
 else if(tile===5){
 fig.style.width='114%';fig.style.aspectRatio='368/908';
 officerPortrait().then(url=>fig.style.background='url('+url+') center top / contain no-repeat').catch(()=>sheet(file('modes60'),3,0,5,1,95,.3));
 }
 else if(tile===2||tile===15){sheet(file('modes60'),tile===2?2:4,0,5,1,100,.3);fig.style.top=tile===2?'-56%':'-36%';}
 else if(main&&tile===10)sheet(file('prosecutors82'),0,1,4,2,77,.53);
 else if(main&&tile===11)sheet(file('agents94'),3,0,4,2,98,.75);
 else if(main&&tile===4)sheet(file('agents94'),1,1,4,2,98,.75);
 else if(tile===3||cr)sheet(file('prosecutors82'),n%4,main?1:Math.floor(n/4)%2,4,2,77,.53);
 else if([6,7,8].includes(tile)||law&&m.law.subject>0&&m.law.subject<4)sheet('var(--robe'+(main?tile-6:m.law.subject-1)+')',main?(tile===7?2:0):n%3,0,3,1,94,1/3);
 else if(tile===9||law&&m.law.subject===4)sheet(file('execution123'),n%2,Math.floor(n/2)%2,2,2,131,1);
 else sheet(file('agents94'),n%4,Math.floor(n/4)%2,4,2,98,.75);
 if(main&&[10,11].includes(tile)){fig.style.setProperty('width',tile===10?'29%':'36%','important');fig.style.left='34%';fig.style.top='-2%'}
 if(!main){fig.style.width='42%';fig.style.top='-3%'}
 const special=main?({2:'return156',3:'trial152',6:'admin153',8:'constitution153'})[tile]:null;
 art.style.background=special?file(special)+' '+(tile===3?'78% 88% / 107% auto':'center / cover')+' no-repeat':'#151a30';
 if(special)art.replaceChildren();
 art.classList.toggle('key153',special && tile!==3);
 if(tile!==3||!main){
 const foil=document.createElement('div');foil.className='foil';
 const title=document.createElement('strong'),tag=document.createElement('small');
 title.textContent=name; if(name.length>9)title.style.fontSize='5cqw';
 const themes={0:'土石與契約之爭',1:'履約與抗辯',2:'所有物返還',5:'大安溪現場調查',4:'權利與救濟',10:'犯罪與刑罰',11:'訴訟與證明',6:'公權力的界線',8:'基本權與國家權力',9:'查封與債權實現',15:'裁判與學理'};
 tag.textContent='— '+(main?themes[tile]||'法庭攻防':titleForChapter())+' —';
 function titleForChapter(){return '研習 '+num}
 foil.append('西瓜寮裁判所　 THE WEIGHT OF JUSTICE',title,tag);art.append(foil);
 }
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
    option.append(num,caption(item));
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
 let start=null,swiped=false;
 sky.onpointercancel=()=>{start=null;swiped=false};
 sky.onpointerdown=e=>{start=e.clientX;swiped=false};
 sky.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>36){swiped=true;move(e.clientX<start?1:-1)}start=null};
 sky.addEventListener('click',e=>{if(swiped){e.stopImmediatePropagation();swiped=false}},true);
 cleanup=()=>{if(quick.open)quick.close();resume.remove();hide()};show();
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
function officerPortrait(){return officer??=import('./InvestigationView.js?v=145').then(m=>m.officerPortrait())}
