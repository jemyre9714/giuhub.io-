import {wheel205} from '../js/views/Wheel206.js';
import {rooms,routes,follow} from './cases.js';
import {stage} from './scene.js';
const $=s=>document.querySelector(s),d=$('dialog'),host=$('#stage'),key='seizure122';
let room=0,world,wins=new Set(),saved=true;
try{wins=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
try{world=stage(host)}catch{host.innerHTML='<p>無法啟動 WebGL 2。可用下方物件清單繼續調查。</p>'}
function button(parent,text,fn,cls=''){
 const b=document.createElement('button');b.textContent=text;b.onclick=fn;b.className=cls;parent.append(b);return b
}
const laws=ns=>[...new Set(ns)].map(n=>'<a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno='+n+'">強執法 §'+n+' ↗</a>').join(' ');
function modal(title,html){
 d.innerHTML='<header><b>'+title+'</b><button>✕ 關閉</button></header>'+html;
 d.querySelector('button').onclick=()=>d.close();if(!d.open)d.showModal();d.scrollTop=0
}
function guide(){
 modal('救濟手冊｜強制執行法','<p>先問誰的權利受影響，再分程序、實體或分配爭議，最後確認期限與停止執行。以下為條文摘要，點條號查原文。</p>'+Object.values(routes).map(([name,rule,ns])=>'<details><summary>'+name+'</summary>'+rule+'<br>'+laws(ns)+'</details>').join('')+'<article>動產現場｜核對執行人員、占有與公示、必要生活物資、筆錄與清單。<br>'+laws([3,46,47,48,50,'50-1',52,53,54])+'</article><article>不動產｜核對登記通知、現場措施、查封筆錄及保管。<br>'+laws([75,76,77,78])+'</article><p>本模式以執行法院裁定為例。司法事務官的終局處分另須辨明救濟程序。</p>')
}
$('#guide').onclick=guide;
$('#exit').onclick=()=>{
 if(parent===window){location.assign('../../index.html');return}
 const dialog=window.frameElement?.closest('dialog.scene122');
 if(dialog?.open)dialog.close();
 else parent.postMessage('closeField122',location.origin);
};
const moves={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
onkeydown=e=>{if(!d.open&&moves[e.key]){e.preventDefault();world?.move(...moves[e.key])}};
['←','→','↑','↓'].forEach((t,i)=>button($('#tools'),t,()=>world?.move(...Object.values(moves)[i])));
button($('#tools'),'全景',()=>world?.reset());
button($('#tools'),'接續調查',()=>{for(let j=0;j<15;j++){const k=(room*3+j)%15;if(!wins.has(k)){if(room!==Math.floor(k/3))enter(Math.floor(k/3));inspect(k%3);return}}inspect(0)});
function render(){
 const [name,topic,color,items]=rooms[room];document.body.style.setProperty('--ink',color);
 $('nav').replaceChildren();$('#spots').replaceChildren();host.querySelectorAll('.pin').forEach(b=>b.remove());
 rooms.forEach(([title],i)=>button($('nav'),title+' '+[0,1,2].filter(j=>wins.has(i*3+j)).length+'/3',()=>enter(i)).setAttribute('aria-pressed',i===room));
 $('nav [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'});
 items.forEach(([label],i)=>{
  const mark=wins.has(room*3+i)?'✓':String(i+1);
  if(world)button(host,mark,()=>inspect(i),'pin').setAttribute('aria-label','調查'+label);
  button($('#spots'),mark+' '+label,()=>inspect(i))
 });
 $('#note').innerHTML='<span id="portrait"></span><strong>岑知衡　／　'+topic+'　'+wins.size+' / 15</strong><p>'+(wins.size===15?'全部現場已完成，可點物件重新調查。':'點選編號調查，判斷處置、提出卷證，再找出適合的救濟。')+(saved?'':' 進度暫時無法儲存。')+'</p>';
}
function enter(n){room=n;render();world?.build(n)}
function choose(parent,label,list){
 const l=document.createElement('label');l.append(label);
 const s=document.createElement('select');s.required=true;s.add(new Option('請選擇',''));
 const opts=list.map((x,i)=>new Option(x,i));for(let end=opts.length;end;end--)s.add(opts.splice(Math.floor(Math.random()*end),1)[0]);
 l.append(s);parent.append(l);return s
}
function inspect(i){
 world?.focus(i);
 const [name,,,items]=rooms[room], [item,fact,proof,ok,bad,id,n,why]=items[i], [route,rule,ns]=routes[id],k=room*3+i;
 modal(name+'　／　'+item,'<article>'+fact+'</article><form></form><details><summary>查閱法條與提示</summary>'+laws([n,...ns,12,14,15,18])+'<p>辨認主張人與爭執目標。程序違法、債權消滅及第三人所有權分開審查。</p></details>');
 d.querySelector('article').insertAdjacentHTML('afterbegin',staff189(1,'夏拓・現場查核'));
 const form=$('form'),a=choose(form,'01　現場判斷',[ok,bad]),b=choose(form,'02　關鍵卷證',[proof,...items.filter((_,j)=>j!==i).map(v=>v[2])]),c=choose(form,'03　最直接的程序',[route,...Object.keys(routes).filter(x=>+x!==id).map(x=>routes[x][0])]);
 const [ask,...options]=follow[id],extra=choose(form,"04　"+ask,options);
 const pick205=document.createElement('button');pick205.type='button';pick205.textContent='組合判斷與卷證';b.after(pick205);
 pick205.onclick=()=>{const choices=Array.from(b.options).slice(1),acts=Array.from(a.options).slice(1);wheel205(d,{title:'查封現場',claim:fact,ask:'現場判斷與關鍵卷證',send:'裝填',options:acts.map(o=>o.text),initialArg:a.selectedIndex-1,initial:Math.max(0,b.selectedIndex-1),items:choices.map(x=>({name:x.text})),backLabel:'返回現場',classic:()=>{},submit:(n,j)=>{a.value=acts[n].value;b.value=choices[j].value;pick205.textContent='已選判斷與卷證 · 更換'}})};

 a.onchange=()=>{if(a.value!==''&&!b.value)pick205.click()};
 button(form,k===7?'確認處置並模擬補貼封條':'提出處置、卷證與救濟',null,'go');
 form.onsubmit=e=>{
  e.preventDefault();const errors=[a,b,c,extra].map((x,j)=>x.value==='0'?'':['現場判斷','關鍵卷證','救濟程序','後續處理'][j]).filter(Boolean);
  if(!errors.length){if(window.parent!==window)parent.postMessage({passed186:k},location.origin);if(k===7)world?.seal();wins.add(k);try{localStorage.setItem(key,JSON.stringify([...wins]))}catch{saved=false}render();world?.focus(i)}
  modal(errors.length?'再查核｜'+errors.join('、'):'✓ 通過　'+wins.size+' / 15','<small>'+name+' ／ '+item+'</small><p>'+fact+'</p><article>你的選擇<br>'+[a,b,c,extra].map(x=>(x.value==='0'?'✓ ':'✕ ')+x.selectedOptions[0].text).join('<br>')+'</article><h3>'+ok+'</h3><p>核對「'+proof+'」。'+why+'</p><h3>'+route+'</h3><p>'+rule+'</p><p>後續處理｜'+options[0]+'</p>'+laws([n,...ns,...(n===48?[54]:[])])+'<p>提醒｜提出異議或起訴本身不會自動停拍。</p>');
  d.querySelector('article').insertAdjacentHTML('afterbegin',errors.length?staff189(0,'岑知衡・核對處置'):staff189(2,'林硯・登錄結果'));
  button(d,errors.length?'重查本案':wins.size===15?'完成調查':'下一件未結案',()=>{d.close();if(errors.length)inspect(i);else if(wins.size<15)$('#tools').lastChild.click()},'go')
 }
}
enter(0);

function staff189(i,label){return '<div style="display:flex;align-items:center;gap:8px;color:#eac884"><i style="width:68px;height:68px;background:url(../execart189.webp) '+i*50+'% 0/300% 200%"></i>'+label+'</div>'}
