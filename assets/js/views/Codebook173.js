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
const guide={
 'C0010001/17':[['先認人與案件','確認承審法官、案件與當事人。各款是擇一適用，勿要求全部具備。'],['按款比對','第 1 至 3 款核對身分與親屬等關係，第 4 至 7 款核對曾擔任的角色，第 8 款追查前審裁判。逐款以原文為準。'],['效果','符合任一款即應自行迴避，不得執行職務。另有偏頗疑慮時，比對第 18 條。']],
 'C0010001/76':[['共同要件','犯罪嫌疑重大，並有不經傳喚而逕行拘提的必要。'],['四款擇一','無一定住居所、逃亡或有逃亡之虞、具體滅證或勾串風險、法定重罪。各款細節見上方原文。'],['下一步','本條處理能否省略傳喚。另查第 77 條拘票，急迫情形再對照第 88 條之 1。']],
 'C0010001/101':[['程序起點','法官訊問被告後，先判斷犯罪嫌疑是否重大。'],['羈押原因','逐款比對逃亡、滅證勾串及重罪伴隨的風險。指出支持風險的事實。'],['必要性','說明不羈押為何顯難進行追訴、審判或執行。再按後續各項檢查程序保障。']],
 'A0030055/92':[['誰作成','行政機關就公法上具體事件，作成決定或其他公權力措施。'],['如何生效','單方行為，且直接對外發生法律效果。對照內部指示及單純事實行為。'],['一般處分','若對象並未逐一指名，檢查能否以一般性特徵確定範圍。另查公物相關規定。']],
 'C0000001/271':[['行為與結果','核對殺人行為、死亡結果及兩者的因果關係。'],['主觀面','具體說明有無殺人故意。可從工具、攻擊部位、力道及事前事後行為綜合判斷。'],['犯罪階段','區分預備、已著手而未遂、既遂，再對照各項處罰。']],
 'C0010001/130':[
 ['誰在執行','檢察官、檢察事務官、司法警察官或司法警察。'],
 ['先看時點','正在逮捕被告、犯罪嫌疑人，或執行拘提、羈押。先檢查拘捕本身是否合法。'],
 ['再看範圍','身體、隨身物件、使用的交通工具，以及立即可觸及的處所。逐一對照現場距離和阻隔。'],
 ['效果與界線','符合時得無票搜索。若已控制甲，另進隔間翻抽屜，須說明甲如何立即觸及，或另找搜索依據。']],
 'C0010001/88-1':[
 ['共同門檻','偵查犯罪中，須有下列四款之一，並且情況急迫。'],
 ['擇一核對','① 現行犯供述及具體事實支持共犯重大嫌疑。② 執行或在押中脫逃。③ 重大嫌疑、盤查逃逸，並查輕罪例外。④ 符合重罪門檻、重大嫌疑且有事實足認有逃亡之虞。'],
 ['分清執行人','檢察官親自執行得不用拘票。司法警察官或司法警察須急迫到不及報告，執行後應立即報請簽發。'],
 ['事後保障','檢察官不簽發就應立即釋放。拘提時應即告知本人及家屬得選任辯護人到場。']],
 'C0010001/156':[['任意性','先查有無強暴、脅迫、利誘或其他不正方法，再查自白是否與事實相符。'],['補強','被告或共犯自白不能單獨作為有罪判決的依據。指出哪一項其他證據能核對自白。'],['程序','被告主張自白出於不正方法時，應優先調查。再看第 3 項的證明方法與第 4 項的緘默保障。']],
 'B0000001/184':[['第 1 項前段','故意或過失 → 不法侵害他人權利 → 損害。檢查行為與損害的因果關係。'],['第 1 項後段','故意以背於善良風俗的方法加損害於他人。注意這一類要求故意。'],['第 2 項','找出保護他人的法律、受保護對象及違反所致損害。行為人可證明自己無過失而免責。']],
 'C0000001/320':[['動產','客觀上竊取他人動產，主觀上有為自己或第三人不法所有的意圖。'],['不動產','改查竊佔他人不動產，以及為自己或第三人取得不法利益的意圖。'],['進度','分別檢查著手與既遂，前兩項的未遂犯也處罰。']],
 'B0010004/12':[['主體和時間','當事人或利害關係人，在強制執行程序終結前提出。'],['對象','指出具體執行命令、方法、應遵守的程序或其他侵害利益的情事。'],['效果與救濟','聲請或聲明異議不使執行自動停止。由執行法院裁定，不服得抗告。']],
 'B0010001/277':[['先列事實','逐項寫出雙方主張，辨認哪方從該事實獲得有利效果。'],['一般分配','主張有利於己之事實的當事人，對該事實負舉證責任。'],['但書','另查法律有無特別規定，或依具體情形一般分配是否顯失公平。']],
 'A0000001/23':[['限制何種權利','先指出受影響的自由權利，以及限制的法律依據。'],['目的','逐一對照防止妨礙他人自由、避免緊急危難、維持社會秩序或增進公共利益。'],['必要程度','說明手段如何達成目的，有無侵害較小的替代方法，利益和代價是否相稱。']],
 'A0030055/7':[['適合性','這個方法如何幫助達成目的？'],['必要性','有同樣有效而損害更少的方法嗎？'],['衡量','造成的損害與目的利益是否顯失均衡？']]
};
const label174=['大法庭','釋字','憲法判決','法院見解／舊判例','法律座談會','要件演練','學說'];
const name174=['刑訴','刑法','民法','民訴','行政法','警察法規','憲法','強制執行'];
const practiceMap=new Map();
let practiceRows=[],mode174=false,failed174=false;
function unit(parent,tag,txt){
 const item=el('div'),body=el('span');item.className='unit174';
 for(const part of txt.split(/(有下列情形之一|有下列各款之一|不在此限|不得|必要時|但書|但|應即|應於|非經|始得|除非|且|並應|或|準用|足認|意圖|故意|過失|不法|致生|因而|必要|得以)/g)){
  if(part)body.append(/^(有下列情形之一|有下列各款之一|不在此限|不得|必要時|但書|但|應即|應於|非經|始得|除非|且|並應|或|準用|足認|意圖|故意|過失|不法|致生|因而|必要|得以)$/.test(part)?el('em',part):document.createTextNode(part))
 }
 item.append(el('b',tag),body);parent.append(item)
}
function fold(title){
 const f=el('details');f.className='fold174';f.append(el('summary',title));return f
}
function problem(x){
 const [subject,type,title,fact,point,evidence,cite,url]=x;
 const box=el('section');box.className='problem174';
 box.append(el('strong',name174[subject]+'  /  '+label174[type]+'　'+title));
 unit(box,'模擬案情',fact);
 const reveal=fold('先想一想，再看判斷依據');
 unit(reveal,'核對資料',evidence);unit(reveal,type===6?'學說整理':type===4?'研討摘要':'教材摘要',point);
 const source=el('a',cite+' ↗');source.href=url;source.target='_blank';source.rel='noopener';
 reveal.append(source);box.append(reveal);return box
}
function buildNotes(box,a){
 const key=a.code+'/'+a.n,group=practiceMap.get(key)||[];
 const deleted=/^[（(]?刪除[）)]?$/.test(a.body.trim());
 if(deleted)unit(box,'條文狀態','本條已刪除，勿當作現行要件。');
 else if(guide[key])for(const [tag,txt] of guide[key])unit(box,tag,txt);
 else{
  box.append(el('small','依原文分段標記。先圈出適用情形，再讀效果與例外。'));let para=0;
  for(const line of a.body.split('\n')){
   const listed=/^[一二三四五六七八九十百]+、/.test(line);
   if(!listed)para++;
   const block=el('section');block.className='part174';
   if(!listed)block.append(el('strong',a.n==='前言'?'前言':a.body.includes('\n')?'段落 '+para:'條文拆讀'));
   const fragments=line.match(/[^。；]+[。；]?/g)||[line];
   for(const piece of fragments){
    let at=piece.search(/，(?=應即|應於|應由|得向|得以|得為|得於|得逕|不得|得請求|應負|負[賠損]|處[一二三四五六七八九十無死]|不罰|不在此限|為[^，。]{1,8}罪)/);
    if(at<0){const match=piece.match(/(?:者|時|後|前|情形|期間內|之日|期滿|以內)，(?=.)/);if(match)at=match.index+match[0].length-1}
    const exception=/^(但|惟|除.*外)/.test(piece);
    if(at>0&&!exception){
     const first=piece.slice(0,at+1),rest=piece.slice(at+1);
     unit(block,/下列.*之一/.test(first)?'擇一條件':listed?'列舉情形':'前提／情形',first);
     unit(block,/^(處|負|不罰|得|應|不得|為.*罪)/.test(rest)?'法律效果':'後續規定',rest);
    }else{
     const tag=exception?'例外／限制':listed?'列舉':/下列.*之一/.test(piece)?'擇一條件':/不得/.test(piece)?'限制':/應|須/.test(piece)?'要求':/得於|得向|得請求/.test(piece)?'權限':/謂|稱.*者/.test(piece)?'定義':/準用/.test(piece)?'準用':/施行/.test(piece)?'施行':'規範';
     unit(block,tag,piece)
    }
   }
   box.append(block)
  }
 }
 if(group.length){
  box.append(el('small','同主題教材，供比較。請核對裁判當時的條文、適用範圍及後續變更。'));
  for(const x of group)box.append(problem(x))
 }else box.append(el('small',failed174?'實務教材載入失敗':'本條尚未配對教材，可至官方頁面查閱相關資料。'));
 const src=el('a','查原條文與相關實務 ↗');
 src.href='https://law.moj.gov.tw/LawClass/'+(a.n==='前言'?'LawAll.aspx?pcode='+a.code:'LawSingle.aspx?pcode='+a.code+'&flno='+a.n);
 src.target='_blank';src.rel='noopener';box.append(src)
}
function addStudy(parent,a,auto){
 const id=a.code+'/'+a.n,count=practiceMap.get(id)?.length||0;
 const f=fold((guide[id]?'要件圖卡':'條文圖卡')+(count?'　·　相關教材 '+count:''));
 f.ontoggle=()=>{if(f.open&&f.children.length===1)buildNotes(f,a)};
 parent.append(f);f.open=auto
}
function searchCases(q,code){
 const word=q.replace(/^實務\s*/,'').split(/\s+/).filter(Boolean);
 const hits=practiceRows.filter(x=>{
  const [c,n]=x[8].split('/');
  return (!code||c===code)&&word.every(w=>/^\d+(-\d+)?$/.test(w)?n===w||x[6].includes(w):[...x.slice(2,7),label174[x[1]],name174[x[0]]].some(v=>v.includes(w)))
 });
 main.replaceChildren();main.scrollTop=0;status.textContent=hits.length+' 筆';
 if(!hits.length)main.textContent=failed174?'教材載入失敗，請重新整理。':'查無教材，請試其他字詞或清除法規篩選。';
 let i=0;
 function next(){
  const end=Math.min(i+12,hits.length);
  for(;i<end;i++){
   const x=hits[i],box=problem(x),[c,n]=x[8].split('/');
   const a=rows.find(v=>v.code===c&&v.n===n);
   if(a)box.append(action('對照 '+a.title+' §'+n,()=>{select.value=c;input.value=n;switch174(false)}));
   main.append(box)
  }
  if(i<hits.length){const b=action('更多教材',()=>{b.remove();next()});main.append(b)}
 }
 next()
}
function switch174(next){
 mode174=next;
 toggle174.textContent=mode174?'查法條':'實務卡';
 input.placeholder=mode174?'爭點、字號、關鍵字':'刑訴 130、羈押';
 search()
}
const toggle174=action('實務卡',()=>{input.value='';select.value='';switch174(!mode174)});
$('header').insertBefore(toggle174,$('header button'));
css.textContent+=`
#laws173 .fold174{margin:9px 0 0;background:#191e33;border:1px solid #414961;border-radius:9px;overflow:hidden;padding:0 10px 8px}
#laws173 .fold174:not([open]){padding-bottom:0}
#laws173 summary{color:#8ae7db;padding:9px 2px;cursor:pointer;font-weight:700}
#laws173 .unit174{display:grid;grid-template-columns:5.2em 1fr;gap:10px;align-items:start;padding:8px 0;color:#faf7ef;line-height:1.7;border-top:1px solid #363d54;overflow-wrap:anywhere}
#laws173 .unit174 em{color:#ffdf92;font-weight:800;font-style:normal}
#laws173 .unit174 b{font-size:13px;line-height:1.6;background:#343955;border-radius:4px;text-align:center;color:#deddff;padding:3px}
#laws173 .unit174:nth-child(even) b{background:#183e46;color:#a6eee3}
#laws173 .part174 strong{display:block;color:#bfc9e2;font-size:13px;margin:8px 0}
#laws173 .problem174{padding:12px;margin:12px 0;border-left:3px solid #e0b674;background:#272437;border-radius:4px}
#laws173 .problem174 strong{display:block;color:#ffdda7;margin-bottom:7px}
#laws173 .problem174 a,#laws173 details>a{display:block;color:#ffdc9d;margin:8px 0;text-decoration:underline}
#laws173 .fold174 small{margin:10px 0;color:#c6ccdf}
@media(max-height:480px) and (orientation:landscape){#laws173[open]{grid-template-columns:minmax(226px,39%) 1fr}#laws173 header{gap:3px;padding:3px 5px}#laws173 header span{font-size:11px}#laws173 header button{font-size:12px;padding:6px 4px}}
@media(max-width:380px){#laws173 header{padding:6px;gap:5px}#laws173 header b{font-size:16px}#laws173 .unit174{grid-template-columns:4.1em 1fr;gap:6px}}
`;

async function load(){
 if(loading||laws)return;
 loading=true;main.textContent='正在載入法條…';
 try{
  const r=await fetch(new URL('../../laws173.json',import.meta.url));
  if(!r.ok)throw Error();
  try{
   const data=await fetch(new URL('../../practice174.json',import.meta.url));
   practiceRows=await data.json();
   for(const x of practiceRows){
    if(!practiceMap.has(x[8]))practiceMap.set(x[8],[]);
    practiceMap.get(x[8]).push(x)
   }
  }catch{failed174=true}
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
 if(mode174)return searchCases(q,code);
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
   a.append(p);addStudy(a,hits[i],hits.length===1);frag.append(a);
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
$('header button:last-child').onclick=()=>d.close();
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
