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
 if(!items.length||root.querySelector('dialog[open],iframe')){return}
 const overlay=document.createElement('section');overlay.className='orbit128';overlay.setAttribute('aria-label',title);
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
 function draw(){
 positions.set(key,index);
 const selected=items[index],label=caption(selected);
 q('h2').textContent=label;
 q('small').textContent=[selected.querySelector('small')?.textContent,(index+1)+' / '+items.length].filter(Boolean).join('　·　');
 const desc=selected.querySelector('.label60 span')?.textContent||selected.closest('.dockets')?.previousElementSibling?.matches('h3')&&selected.closest('.dockets').previousElementSibling.textContent||selected.closest('details')?.querySelector('summary')?.textContent||'';
 q('p').textContent=desc;
 slots.forEach((b,j)=>{
 const n=(index+j+items.length)%items.length,src=items[n],name=caption(src),art=b.firstElementChild;
 b.hidden=items.length===1&&j!==0;
 b.setAttribute('aria-label',(j===0?'進入 ':'切換至 ')+name);b.lastElementChild.textContent=j===0?'':name;
 let img='modes60',size='500% auto',pos=(n%5)*25+'% '+[26,18,24,23,20][n%5]+'%';
 if(main&&n===5||civil){img='agents94';size='400% auto';pos=(n%4)*100/3+'% 4%'}
 if(main&&(n===6||n===7)||law&&m.law.subject>0&&m.law.subject<4){img='cover106-'+(main?n===6?1:3:m.law.subject);size='cover';pos=(32+n%3*18)+'% center'}
 if(cr||main&&n===9||m.role==="hall116"||law&&m.law.subject===0){img='prosecutors82';size='400% auto';pos=(n%4)*100/3+'% 0%'}
 if(main&&src.dataset.arg0==='4'||law&&m.law.subject===4){img='execution123';size='200% auto';pos=(n%2)*100+'% top'}
 art.dataset.art=img.startsWith('cover')?'cover':img;
 if(img==='modes60')pos=(n%5)*25+'% 0%';
 if(img==='prosecutors82')pos=(n%4)*100/3+'% 100%';
 if(img==='agents94')pos=(n%4)*100/3+'% top';
 art.style.background='url(assets/'+img+'.webp) '+pos+' / '+size+' no-repeat';
 });
 }
 function move(delta){index=(index+delta+items.length)%items.length;draw();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)slots[1].animate([{opacity:.45,transform:'translateX('+delta*30+'px) scale(.92)'},{opacity:1,transform:'none'}],{duration:290,easing:'ease-out'})}
 function enter(){const b=items[index];hide();if(main&&index<2){b.dataset.action='chooseHearing'}b.click();if(m.role==="hall116"&&root.querySelector("dialog[open]"))root.prepend(resume)}
 function hide(){overlay.remove();root.inert=false;document.body.classList.remove('orbitsOpen');document.removeEventListener('keydown',keys,true)}
 function show(){document.body.append(overlay);root.inert=true;document.body.classList.add('orbitsOpen');document.addEventListener('keydown',keys,true);draw()}
 const resume=document.createElement('button');resume.className='resume128';resume.textContent='◯　球形選單';resume.onclick=()=>{resume.remove();show()};
 q('.list128').onclick=()=>{hide();root.prepend(resume);window.scrollTo(0,0)};
 q('.back128').onclick=()=>{hide();if(main)root.querySelector('[data-action="title"]')?.click();else window.showRoleSelect()};
 q('.prev128').onclick=()=>move(-1);q('.next128').onclick=()=>move(1);q('.caption128 button').onclick=enter;
 for(const b of filters){const f=document.createElement('button');f.textContent=caption(b);f.setAttribute('aria-pressed',String(b.matches('.hot,.on,[aria-pressed=true]')||f.textContent===title));f.onclick=()=>{hide();b.click();if(m.role==="hall116")gallery128(root,m);else if(b.matches(".challenge114"))root.prepend(resume)};q('nav').append(f)}
 function keys(e){if(!['ArrowRight','ArrowLeft','Escape','Enter'].includes(e.key))return;e.stopImmediatePropagation();if(e.key==='Enter'&&e.target.closest?.('button'))return;e.preventDefault();if(e.key==='Escape')q('.back128').click();else if(e.key==='Enter')enter();else move(e.key==='ArrowLeft'?-1:1)}
 let start=null,swiped=false;
 sky.onpointerdown=e=>{start=e.clientX;swiped=false};
 sky.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>Math.min(36,innerWidth*.08)){swiped=true;move(e.clientX<start?1:-1)}start=null};
 sky.addEventListener('click',e=>{if(swiped){e.stopImmediatePropagation();swiped=false}},true);
 cleanup=()=>{hide();resume.remove()};show();
}