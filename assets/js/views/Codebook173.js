const el=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e};
const css=el('style');
css.textContent=`
#book173,body dialog button.law173{font:700 13px system-ui!important;background:#191628f5!important;color:#ffdf98!important;border:1px solid #dfbd75!important;padding:6px 8px!important;min-height:35px!important;border-radius:9px!important;cursor:pointer}
#book173,.scene122 .law173{position:fixed;right:max(6px,env(safe-area-inset-right));top:calc(38% + 41px);z-index:9901;box-shadow:0 3px 12px #0006}
body:has(dialog[open]) #book173{display:none}
body dialog .crest127 .law173,body dialog .head113 .law173{margin-left:auto;flex:none}
#laws173{position:fixed;inset:0;margin:auto;padding:0;box-sizing:border-box;max-width:none;max-height:none;width:min(830px,100vw - 16px - env(safe-area-inset-left) - env(safe-area-inset-right));height:min(770px,100dvh - 18px - env(safe-area-inset-top) - env(safe-area-inset-bottom),var(--visual173,100dvh));border:1px solid #bda370;border-radius:13px;background:#151625;color:#f8f5ed;font:15px/1.55 system-ui;overflow:hidden;box-shadow:0 20px 70px #000b;text-align:left;color-scheme:dark}
#laws173[open]{display:flex;flex-direction:column}
#laws173::backdrop{background:#060612bf}
#laws173 *{box-sizing:border-box}
#laws173 :is(header,form,footer){display:flex;gap:8px;align-items:center;padding:8px 14px;flex:none}
#laws173 header{background:linear-gradient(110deg,#512843,#231d37);border-bottom:1px solid #966571}
#laws173 header b{letter-spacing:.13em;color:#ffdfa3;font:800 20px serif}
#laws173 header span{font-size:13px;color:#e3d4df;flex:1}
#laws173 :is(button,select,input){background:#25283c;border:1px solid #54546c;color:#fff;border-radius:7px;padding:7px 9px;min-width:0;font:500 16px/1.3 system-ui;cursor:pointer}
#laws173 input{flex:1;background:#10111d;cursor:text}
#laws173 select{width:31%;max-width:210px}
#laws173 button{font-size:14px}
#laws173 :is(button:hover,button:focus-visible,input:focus,select:focus){border-color:#ffdc91;outline:1px solid #ffdc91}
#laws173 main{min-height:0;flex:1;overflow:auto;overscroll-behavior:contain;padding:0 14px 18px;touch-action:pan-y}
#laws173 article{border-top:1px solid #45445a;padding:12px 2px}
#laws173 article a{color:#ffdb98;font-weight:750;text-decoration:none}
#laws173 p{white-space:pre-wrap;line-height:1.8;font-size:16px;margin:5px 0 0;color:#f1f0f7;user-select:text;overflow-wrap:anywhere}
#laws173 small{display:block;color:#ffc1c4}
#laws173 mark{background:#ffdf95;color:#231d31;border-radius:2px}
#laws173 footer{font-size:12px;color:#cbc5db;background:#202134;justify-content:space-between;flex-wrap:wrap}
#laws173 footer a{color:#ffdfa3}
#laws173 main button{margin:4px 5px 4px 0}
@media(max-height:480px) and (orientation:landscape){
 #laws173[open]{display:grid;grid-template-columns:35% 1fr;grid-template-rows:auto 1fr auto}
 #laws173 header{padding:4px 9px}
 #laws173 header b{font-size:16px}
 #laws173 header button{padding:6px}
 #laws173 form{padding:4px 8px}
 #laws173 main,#laws173 footer{grid-column:1/-1}
 #laws173 footer{padding:3px 12px}
}
@media(max-width:520px){#laws173 form{padding:8px;gap:5px}#laws173 main{padding:0 10px 12px}#laws173 footer{gap:2px;padding:5px 9px}#laws173 form button{padding:8px 6px}}
@media(max-height:250px){#laws173 footer{display:none}}
`;
document.head.append(css);
const d=el('dialog');d.id='laws173';d.setAttribute('aria-label','小六法');
d.innerHTML=`<header><b>小六法</b><span role="status"></span><button type="button">關閉</button></header>
<form><select aria-label="限定法規"><option value="">全部法規</option></select><input type="search" aria-label="法規名稱、條號或關鍵字" placeholder="刑訴 130、羈押" maxlength="100" enterkeyhint="search"><button type="button">清除</button></form>
<main></main><footer><a href="https://law.moj.gov.tw/" target="_blank" rel="noopener">全國法規資料庫 ↗</a><span>整編至 2026/12/18　施行狀態請核對原文</span></footer>`;
const $=s=>d.querySelector(s), input=$('input'), select=$('select'), main=$('main'), status=$('[role=status]');
let laws, loading, rows, names;
const aliases={C0010001:['刑訴','刑訴法'],C0000001:['刑法'],B0010001:['民訴','民訴法'],B0010004:['強執','強執法'],A0000001:['憲法'],A0000002:['憲增','憲法增修條文'],A0030159:['憲訴','憲訴法'],A0030055:['行程','行程法'],A0030154:['行訴','行訴法'],A0030210:['行罰'],A0030023:['行執'],I0020004:['國賠','國賠法'],D0080145:['警職','警職法'],D0080067:['社維法'],C0000002:['刑法施行法'],C0010002:['刑訴施行法'],B0010002:['民訴施行法']};
function action(label,fn){const b=el('button',label);b.type='button';b.onclick=fn;return b}
async function load(){
 if(loading||laws)return;
 loading=true;main.textContent='正在載入法條…';
 try{
  const r=await fetch(new URL('../../laws173.json',import.meta.url));
  if(!r.ok)throw Error();
  laws=await r.json();names=[];rows=[];
  for(const [code,title,pending,items] of laws){
   select.add(new Option(title.replace('中華民國',''),code));
   for(const name of [title,...aliases[code]||[]])names.push([name,code]);
   for(const [n,body] of items)rows.push({code,title,pending,n,body});
  }
  names.sort((a,b)=>b[0].length-a[0].length);search();
 }catch{laws=null;main.replaceChildren('法條載入失敗，請確認網路。',action('重試',load))}
 finally{loading=false}
}
function numeral(s){
 if(!s||/^\d+$/.test(s))return s;
 let n=0,v=0;
 for(const c of s){const unit={十:10,百:100,千:1000}[c];if(unit){n+=(v||1)*unit;v=0}else v=v*10+'零一二三四五六七八九'.indexOf(c.replace('〇','零'))}
 return String(n+v)
}
function search(){
 if(!laws)return;
 let q=input.value.normalize('NFKC').trim(), code=select.value;
 const law=names.find(([name])=>q.startsWith(name));
 if(law){code=law[1];q=q.slice(law[0].length).trim()}
 const no=q.match(/^(?:第|§)?\s*([0-9]+|[零〇一二三四五六七八九十百千]+(?=\s*條))\s*(?:(?:條?\s*之|[-−–])\s*([0-9零〇一二三四五六七八九十百千]+))?\s*條?/);
 const num=no?numeral(no[1])+(no[2]?'-'+numeral(no[2]):''):'';
 const words=q.slice(no?.[0].length||0).trim().split(/\s+/).filter(Boolean);
 main.replaceChildren();main.scrollTop=0;
 if(!q&&!code){
  status.textContent=laws.length+' 部法規';
  main.append(el('p','可輸入法規簡稱、條號，或用空格組合關鍵字。'));
  for(const term of ['刑訴 88-1','民法 184','羈押','搜索票','強執 12'])main.append(action(term,()=>{input.value=term;search()}));
  main.append(el('p','選擇法規瀏覽全文'));
  for(const o of [...select.options].slice(1))main.append(action(o.text,()=>{select.value=o.value;search()}));
  return;
 }
 const hits=rows.filter(a=>(!code||a.code===code)&&(!num||a.n===num)&&words.every(w=>a.body.includes(w)||a.title.includes(w)));
 status.textContent=hits.length+' 筆';
 if(!hits.length){main.textContent='查無條文。可改用較短的字詞，或清除法規篩選。';return}
 let i=0;
 function more(){
  const frag=document.createDocumentFragment(),end=Math.min(i+20,hits.length);
  for(;i<end;i++){
   const {code,title,n,body,pending}=hits[i],a=el('article');
   const link=el('a',title+'　'+(n==='前言'?n:'第 '+n+' 條')+' ↗');
   link.href='https://law.moj.gov.tw/LawClass/'+(n==='前言'?'LawAll.aspx?pcode='+code:'LawSingle.aspx?pcode='+code+'&flno='+n);
   link.target='_blank';link.rel='noopener';a.append(link);
   if(pending&&['166-1','1223'].includes(n))a.append(el('small','本條有尚未施行的規定，請點條號核對生效日期。'));
   const p=el('p');let offset=0;
   while(offset<body.length){
    let pos=body.length,found='';
    for(const w of words){const j=body.indexOf(w,offset);if(j>=0&&j<pos){pos=j;found=w}}
    p.append(body.slice(offset,pos));if(found)p.append(el('mark',found));offset=pos+found.length;
   }
   a.append(p);frag.append(a);
  }
  if(i<hits.length){const b=action('顯示更多（'+i+' / '+hits.length+'）',()=>{b.remove();more()});frag.append(b)}
  main.append(frag);
 }
 more()
}
input.oninput=e=>{if(!e.isComposing)search()};
input.oncompositionend=search;
select.onchange=()=>{const q=input.value.trim(),match=names?.find(([name])=>q.startsWith(name));if(match)input.value=q.slice(match[0].length).trim();search()};
$('form').onsubmit=e=>{e.preventDefault();input.blur();search()};
$('form button').onclick=()=>{select.value='';input.value='';search();input.focus()};
$('header button').onclick=()=>d.close();
d.onkeydown=e=>e.stopPropagation();
function signal(type){document.querySelector('.challenge124')?.dispatchEvent(new Event(type))}
function size(){
 const v=window.visualViewport;
 if(v&&d.open){
  d.style.setProperty('--visual173',Math.max(100,v.height-12)+'px');
  d.style.top=(v.offsetTop*2+v.height-innerHeight)+'px';
 }
}
function openBook(e){
 e.stopPropagation();if(d.open)return;
 d.showModal();signal('lawpause');size();load();
 window.visualViewport?.addEventListener('resize',size);
 window.visualViewport?.addEventListener('scroll',size);
}
d.onclose=()=>{
 signal('lawresume');window.visualViewport?.removeEventListener('resize',size);
 window.visualViewport?.removeEventListener('scroll',size);
};
const trigger=action('小六法',openBook);trigger.id='book173';
document.body.append(trigger,d);
new MutationObserver(changes=>{
 for(const {target} of changes){
  if(!target.matches('dialog[open]:is(.r113,.scene122)')||target.querySelector('.law173'))continue;
  const h=target.querySelector('.crest127,.head113');
  if(!h&&!target.matches('.scene122'))continue;
  const button=action('小六法',openBook);button.className='law173';
  if(h)h.insertBefore(button,h.lastElementChild);else target.append(button)
 }
}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
