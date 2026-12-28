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
 unit(reveal,'核對資料',evidence);
 const flags=check175(point);
 if(flags.length)unit(reveal,'檢查方向',flags[0][2]);
 unit(reveal,type===6?'學說整理':type===4?'研討摘要':'教材摘要',point);
 const origin=sources[url];
 if(origin){
  const [name,question,excerpt]=origin;
  const detail=fold(excerpt?'對照憲法法庭來源節錄':'檢視出處');
  detail.append(el('small',name));
  if(question)unit(detail,'解釋爭點',question);
  if(excerpt){detail.append(el('p',excerpt),el('small','僅節錄原頁部分文字，請對照完整主文、理由及施行時點。'))}
  reveal.append(detail)
 }else reveal.append(el('small','來源頁面未完成核對，請依下列出處另行查證。'));
 const source=el('a',cite+' ↗');source.href=url;source.target='_blank';source.rel='noopener';
 reveal.append(source);box.append(reveal);return box
}
let chapters={},exercises={},sources={},studyReady=false;
const core={
 C0010001:'先列執行人、對象與時間，再分別檢驗程序依據和違反程序的效果。',
 C0000001:'把行為時點、客觀事實與主觀認識分開。先確定適用的規範，再判斷法律效果。',
 B0000001:'列出誰向誰主張何種權利，按時間排列權利發生、變更與消滅的事實。',
 B0010001:'定位審級及程序階段。分開記錄當事人應做的事、法院處理方式及救濟。',
 B0010004:'辨認執行名義、執行標的與聲請人。分清執行程序爭議和實體權利爭議。',
 A0000001:'標出權利人或行使職權的機關，再看權利界線、權限分配和增修條文。',
 A0000002:'先找原憲法規定，核對本條調整的機關、權限及適用時間。',
 A0030159:'辨別聲請類型，再檢查聲請人、審查標的、程序門檻及裁判效力。',
 A0030055:'確認行政行為類型，依序檢查管轄、程序、形式、內容及效力。',
 A0030210:'先定位違反的行政法上義務，分開審查責任條件與處罰方式。',
 A0030023:'先區分金錢給付、行為或不行為義務與即時強制，再檢查執行手段。',
 A0030020:'從原處分和送達時間開始，核對受理機關、期間及訴願決定。',
 A0030154:'先寫出原告想取得的結果，據以辨別訴訟類型、程序條件及裁判方式。',
 I0020004:'把責任原因、損害、因果關係與賠償義務機關分列，再查請求程序。',
 D0080145:'以警方採取措施前已知的事實為準，區分啟動門檻、手段界線與救濟。',
 D0080001:'區別警察任務、組織分工及具體干預人民權利的法律依據。',
 D0080042:'逐一核對警械種類、使用時機、是否持續有必要及使用後的處置。',
 D0080067:'分開檢查行為態樣、裁處機關、制裁與救濟，留意和刑事程序的關係。',
 D0080058:'先確認集會型態、地點與時間，再檢查程序、限制及相關憲法判斷。',
 S0110036:'確認身分是否受規範，區別私人活動、職務行為和行政資源的使用。',
 A0010053:'區分法院層級、職務分工及裁判組織，確認本條處理哪一層。'
};
const cues=[
 [/上訴|抗告|再審|訴願/,'救濟','誰不服哪一項決定？核對受理機關與期限，別把不同救濟的期間混用。'],
 [/羈押|拘提|逮捕/,'人身自由','按時間軸列出限制自由的起點、執行機關與後續審查。找出各階段各自的法律依據。'],
 [/搜索|扣押/,'強制處分','把進入處所、查找物件及取走物件分開，逐步檢查授權對象及範圍。'],
 [/證據|證人|自白/,'證明','列出要證明的事實、證據來源及調查方式。區分能否使用與能證明多少。'],
 [/送達|通知/,'通知程序','列出發出、到達及依法生效的時間。哪一個時點會啟動後續程序？'],
 [/舉證|推定|視為/,'證明門檻','先找基礎事實，再確認法律賦予的效果。注意推定與視為的差異。'],
 [/損害|賠償|補償/,'損害填補','分列責任原因、受影響的利益、因果關係與金額。判斷本條處理其中哪一部分。'],
 [/時效|期間|期限/,'時間軸','找起算事件、期間長度與屆滿效果。另查有無特別的停止、中斷或延長規定。'],
 [/契約|債權|債務/,'債之關係','畫出給付方向，分清成立、履行與不履行的效果。先查當事人有無另外約定。'],
 [/所有權|抵押|占有|不動產/,'物權','區分標的、權利歸屬和實際支配，標記登記或交付的時點。'],
 [/配偶|婚姻|親權|子女/,'身分關係','先畫出身分關係，再標記事件前後權利、義務或決定權的變化。'],
 [/遺產|繼承|遺囑/,'繼承','以繼承開始時點為中心，列明相關人、財產和可行使的權利。'],
 [/管轄/,'權限','把決定管轄的連結事實逐項對照，另查移送、競合或專屬管轄問題。'],
 [/許可|同意|核准/,'授權','核對誰能作決定、同意或許可的時點與範圍。不要僅因事後知情就推定事前同意。'],
 [/準用|適用.*規定/,'條文引用','先找被引用的規定，標明本條要借用的部分，再核對排除或調整的範圍。'],
 [/死刑|有期徒刑|拘役|罰金/,'罪與刑','先找處罰的行為及其對象，再單獨列出法定刑。注意選科、併科及加減條件。'],
 [/罰鍰|裁罰/,'制裁','分開辨認義務、違反行為和處罰範圍，核對有無先命改善的要求。']
];

function links175(a){
 const result=new Set(),raw=a.body;
 const pattern=/第([一二三四五六七八九十百千〇零0-9]+)條(?:之([一二三四五六七八九十百千〇零0-9]+))?/g;
 for(const m of raw.matchAll(pattern)){
  const context=raw.slice(0,m.index).split(/[。：；\n]/).pop();
  const other=laws.find(([c,name])=>c!==a.code&&context.includes(name.replace('中華民國','')));
  if(other||/(法|條例|規則|憲法|章程)(之)?$/.test(context)&&!context.endsWith('本法'))continue;
  const n=numeral(m[1])+(m[2]?'-'+numeral(m[2]):'');
  if(n!==a.n&&rows.some(b=>b.code===a.code&&b.n===n))result.add(n)
 }
 const items=laws.find(([c])=>c===a.code)[3],i=items.findIndex(x=>x[0]===a.n);
 if(i>0&&/前條/.test(raw))result.add(items[i-1][0]);
 return [...result]
}
function lineQuestion(s){
 const m=s.match(/(?:自|於|在)?[^，。；：]{0,24}?[零一二三四五六七八九十百千兩0-9]+(?:個月|日|小時|年|天|月)(?:以內|內|前|後|間)/);
 if(m&&!/處.{0,15}年/.test(m[0]))return ['時間','找出條文中的期間或時間界線。',m[0]];
 const out=s.match(/(.+?(?:者|情形|後|時|前|以內|期間內))，(.+)/);
 if(out&&!/^但|^除/.test(s))return ['補全前段','「＿＿，'+out[2]+'」前段如何規定？',out[1]];
 const op=s.match(/^(.{1,55}?)(不得|應即|得以|應於|得向|得請求|得聲請|應由|得由|應將|應|得)(.+)$/);
 if(op&&!/取得$|所得$|獲得$|覺得$/.test(op[1]+op[2]))return ['規範用語','補上關鍵用語：'+op[1]+'＿＿'+op[3],op[2]];
 const def=s.match(/^(.{1,40}?)(係指|指|謂|為)(.{4,})$/);
 if(def)return ['意義',def[1]+def[2]+'＿＿',def[3]];
 const parts=s.split('，');
 if(parts.length>1)return ['接續規定',parts.slice(0,-1).join('，')+'，＿＿',parts.at(-1)];
 const t=s.replace(/[。；：]$/,'');
 const k=Math.max(1,Math.floor(t.length/2));
 return ['原文回想',t.slice(0,k)+'＿＿',t.slice(k)]
}
function recall175(a){
 const text=a.body,lines=text.split('\n'),questions=[];
 const parts=lines.filter(t=>/^[一二三四五六七八九十百]+、/.test(t));
 if(parts.length)questions.push(['列舉','依原文分組，哪些情形被列出？注意各組的連接用語。',parts.join('\n')]);
 const clauses=text.split(/[。；\n]/).filter(Boolean);
 for(const s of clauses){
  if(/^但/.test(s))questions.push(['但書','本條另設什麼限制或例外？',s]);
  else if(!parts.includes(s+'。')&&!parts.includes(s+'；'))questions.push(lineQuestion(s));
 }
 if(!questions.length)questions.push(lineQuestion(text));
 let pos=0;
 const wrap=el('div');wrap.className='quiz175';
 const nav=el('div'),counter=el('b'),q=el('p'),ans=el('p');
 const turn=action('看答案',()=>{ans.hidden=!ans.hidden;turn.textContent=ans.hidden?'看答案':'收起答案'});
 const next=action('下一題 ›',()=>{pos=(pos+1)%questions.length;draw()});
 function draw(){const item=questions[pos];counter.textContent=item[0]+'　'+(pos+1)+' / '+questions.length;
 q.textContent=item[1];ans.textContent=item[2];ans.hidden=true;turn.textContent='看答案'}
 nav.append(turn);if(questions.length>1)nav.append(next);
 wrap.append(counter,q,ans,nav);draw();return wrap
}
function check175(text){
 const rules=[
  [/下列(?:各款|各種|各項|各情形|情形|事由|事項|原因|情事|行為|各款情形)?之一|左列.*之一/,'擇一','先圈出共同前提，再逐款找一項符合的事實。只滿足其中一款，仍要檢查共同前提。'],
  [/推定/,'推定','指出推定所需的基礎事實，以及推定後暫時成立的事實，再找可能的反證。'],
  [/視為|視同/,'法律擬制','分清實際發生的事和法律賦予的效果。不能只因兩件事事實上不同就排除擬制。'],
  [/連帶/,'連帶關係','將對外請求與內部分擔分列。標出權利人能向誰主張、主張多少。'],
  [/善意|惡意/,'知情狀態','指出當事人必須知道或不知道哪件事，以及以哪個時間點為準。'],
  [/舉證責任|負舉證|證明其|能證明/,'證明分配','哪一方需要提出哪些事實？再問事實仍不明時，不利益由誰承擔。'],
  [/故意|過失|明知|意圖/,'主觀狀態','列出可觀察的行為、時間及前後陳述，再說明它們如何支持或反駁主觀要件。'],
  [/因而|致生|致人|致使/,'結果關聯','把原因、結果及中間事件排成時間線，檢查有無其他足以解釋結果的原因。'],
  [/必要時|必要者|必要之|必要範圍|非.*不得/,'限制條件','先指出條文明列的門檻，再說明欠缺該條件時能否採取相同措施。'],
  [/準用/,'準用範圍','將被引用規定中的人、行為及機關，逐一對應到本案。先排除性質不相容的部分。'],
  [/不生效力|無效|撤銷|廢止/,'效力時點','列出行為成立時、發生效力時及效力改變時。不要把無效、撤銷與廢止當成同一結果。'],
  [/不得.*但|但.*不在此限|但.*除外/,'原則與例外','先依本文得出暫時結論，再代入但書。如果但書不成立，回到本文檢查。'],
  [/不服|聲明異議|抗告/,'爭執方式','核對爭執的對象、可以提出的人及受理機關。能否停止原處置要另找依據。'],
  [/自.{1,20}起|屆滿/,'起算與屆滿','分清事實發生日、起算日及最後一日。另查有無法定的扣除或延長規定。'],
  [/施行前|施行後|修正前|修正後/,'新舊法','把案件的重要事實放在修正或施行時間線上，逐項核對過渡規定。']
 ];
 return rules.filter(([r])=>r.test(text))
}
function focus175(box,a){
 const lines=a.body.split('\n'),rules=check175(a.body);
 const starts=lines.filter(x=>!/^([一二三四五六七八九十百]+、|[0-9]+[.、])/.test(x));
 const pattern=/^(.{1,42}?)(應即|不得|應於|得向|得於|得以|得請求|得聲請|得拒絕|應負|應由|應將|應為|有權|負有)([^。；]+)/;
 const seen=new Set();
 const push=(tag,value)=>{if(seen.has(tag)||!value)return;seen.add(tag);unit(box,tag,value)};
 const exception=a.body.match(/但[^。；\n]{2,100}/);
 const time=a.body.match(/(?:自[^。；，\n]{1,32}起，?)?[零一二三四五六七八九十百千兩0-9]+(?:個月|日|小時|月|年)(?:以內|內|以前|以後|前|後|間)/);
 for(const s of starts){
  const clause=s.split('。')[0],op=clause.match(pattern);
  if(op&&!op[1].includes('，')&&!/[者時後前]$/.test(op[1])&&op[1].length<22){
   push('對象線索',op[1]);push('規範用語',op[2]+'…　'+(/不得/.test(op[2])?'先查禁止範圍及例外。':/^(得|有權)/.test(op[2])?'確認誰享有此權利或權限，並核對行使條件。':'核對法定義務或應有的處理方式。'))
  }
  if(clause.includes('下列')||clause.includes('左列'))push('列舉前提',clause.split('：')[0]);
  const split=clause.match(/^(.{1,98}?(?:者|時|後))，((?:處|應|得|不|負|視為|推定|為|由|依).{1,105})$/);
  if(split){push('先查事實',split[1]);push('再查規定',split[2])}
 }
 if(time)push('時間用語',time[0]);
 if(exception)push('但書線索',exception[0]);
 for(const [,name,tip] of rules.slice(0,2))push(name,tip);
 if(!rules.length||seen.size<2){
  const themes=cues.filter(([re])=>re.test(a.body)).slice(0,1);
  if(!themes.length)push('判斷順序',core[a.code]||'找出本條規範的對象、行為及效果，再查相關條文是否另設例外。');
  else for(const [,tag,tip] of themes)push(tag,tip)
 }
}

function learn175(box,a){
 const k=a.code+'/'+a.n,topic=chapters[k],drills=exercises[k]||[];
 if(topic)box.append(el('small',topic));
 if(a.n==='前言'){unit(box,'導讀','閱讀制定目的與背景，並和後續條文的具體規定分開。');return}
 if(!guide[k]){
  box.append(el('small','依條文用語自動整理，適用時請核對完整條文。'));
  focus175(box,a)
 }
 const trained=fold('遮住答案練習');trained.append(recall175(a));box.append(trained);
 if(drills.length){
  const list=fold('模擬練習　'+drills.length+' 題');
  for(const [name,scenario,reason] of drills){
   const task=el('section');task.className='problem174';task.append(el('strong',name),el('p',scenario));
   const answer=fold('看解題理由');answer.append(el('p',reason));task.append(answer);list.append(task)
  }
  box.append(list)
 }
 const related=links175(a);
 if(related.length){
  const links=fold('同法條號對照');
  links.append(el('small','依條號列出同法原文。引用其他法規時請另查該法。'));
  for(const n of related){
   const b=rows.find(x=>x.code===a.code&&x.n===n);
   if(!b)continue;
   const ref=fold('第 '+n+' 條');ref.append(el('p',b.body));links.append(ref)
  }
  box.append(links)
 }
}

function buildNotes(box,a){
 const key=a.code+'/'+a.n,group=practiceMap.get(key)||[];
 const deleted=/^[（(]?刪除[）)]?$/.test(a.body.trim());
 if(!deleted)learn175(box,a);
 if(deleted)unit(box,'條文狀態','本條已刪除，勿當作現行要件。');
 else if(guide[key])for(const [tag,txt] of guide[key])unit(box,tag,txt);
 else{
  const segments=fold('逐段核對原文');box.append(segments);let para=0;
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
     unit(block,/下列.*之一/.test(first)?'擇一條件':listed?'列舉情形':'前段',first);
     unit(block,/^(處|負|不罰|得|應|不得|為.*罪)/.test(rest)?'規定效果':'後段',rest);
    }else{
     const tag=exception?'例外／限制':listed?'列舉':/下列.*之一/.test(piece)?'擇一條件':/不得/.test(piece)?'限制':/應|須/.test(piece)?'要求':/得於|得向|得請求/.test(piece)?'權限':/謂|稱.*者/.test(piece)?'定義':/準用/.test(piece)?'準用':/施行/.test(piece)?'施行':'規範';
     unit(block,tag,piece)
    }
   }
   segments.append(block)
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
 const f=fold((guide[id]?'要件圖卡':/刪除/.test(a.body)&&a.body.length<9?'沿革狀態':'拆解與練習')+(exercises[id]?'　·　例題 '+exercises[id].length:'')+(count?'　·　相關教材 '+count:''));
 f.ontoggle=()=>{if(f.open&&f.children.length===1)buildNotes(f,a)};
 parent.append(f);f.open=auto
}
function searchCases(q,code){
 const word=q.replace(/^實務\s*/,'').split(/\s+/).filter(Boolean);
 const hits=practiceRows.filter(x=>{
  const [c,n]=x[8].split('/');
  return scope177(code,c)&&word.every(w=>/^\d+(-\d+)?$/.test(w)?n===w||x[6].includes(w):[...x.slice(2,7),label174[x[1]],name174[x[0]]].some(v=>v.includes(w)))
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
#laws173 .quiz175{background:#111729;padding:12px;border-radius:8px}
#laws173 .quiz175 b{color:#ffde9b}
#laws173 .quiz175 p:nth-child(3){color:#8ae7db;border-top:1px dashed #4a6373;padding-top:7px}
#laws173 .quiz175 p[hidden]{display:none!important}
#laws173 .quiz175 button{margin:9px 8px 0 0}
#laws173 .fold174 .fold174{background:#111729;margin:8px 0}
#laws173 .fold174 .fold174 .fold174{background:#22273d}
#laws173 .part174 strong{display:block;color:#bfc9e2;font-size:13px;margin:8px 0}
#laws173 .problem174{padding:12px;margin:12px 0;border-left:3px solid #e0b674;background:#272437;border-radius:4px}
#laws173 .problem174 strong{display:block;color:#ffdda7;margin-bottom:7px}
#laws173 .problem174 a,#laws173 details>a{display:block;color:#ffdc9d;margin:8px 0;text-decoration:underline}
#laws173 .fold174 small{margin:10px 0;color:#c6ccdf}
@media(max-height:480px) and (orientation:landscape){#laws173[open]{grid-template-columns:minmax(226px,39%) 1fr}#laws173 header{gap:3px;padding:3px 5px}#laws173 header span{font-size:11px}#laws173 header button{font-size:12px;padding:6px 4px}}
@media(max-width:380px){#laws173 header{padding:6px;gap:5px}#laws173 header b{font-size:16px}#laws173 .unit174{grid-template-columns:4.1em 1fr;gap:6px}}
`;

let bundles={};
const scope177=(scope,code)=>!scope||scope===code||bundles[scope]?.includes(code);
Object.assign(aliases,{
 J0170001:['消保','消保法'],J0170002:['消保法施行細則','消保細則'],G0380226:['金保法','金融消保法'],
 J0170012:['通訊交易例外'],B0010048:['家事','家事法','家事事件'],B0010057:['家事細則'],D0050071:['家暴法'],B0010008:['非訟法'],
 J0080001:['公司'],G0380028:['票據'],G0390002:['保險'],G0400001:['證交法','證交'],K0070002:['海商'],
 J0150002:['公平法','公平交易'],J0080041:['企併法'],B0010071:['商審法','商業事件'],K0060044:['通保法'],G0380131:['洗防法']
});
const specific177={
 'J0170001/7':[0,'熱水壺冒煙','從商品進入市場時的安全性、警告標示及損害原因逐一檢查。'],
 'J0170001/19':[1,'網購退貨','收貨日是哪天？先查通訊交易的合理例外，再核對解除期間及方式。'],
 'J0170001/11-1':[2,'簽約前的審閱時間','店家何時交付全部條款？留給消費者審閱的時間是否合理？'],
 'J0170001/51':[0,'產品事故與賠償','先確認損害和企業經營者的責任程度，再比對懲罰性賠償金的上限。'],
 'J0080001/23':[5,'公司負責人的利益衝突','私下收款只是線索。分開判斷公司受損與第三人受損的責任。'],
 'J0080001/206':[4,'董事會舉手表決','先算出席人數，再算同意人數，另查利益衝突與特別規定。'],
 'G0380028/5':[6,'誰在票據上簽名？','對照簽名人、票面文義，以及是否有二人以上共同簽名。'],
 'K0070002/62':[8,'貨輪遇上風浪','回到發航前和發航時，逐項查船舶、船員、設備與貨艙。'],
 'G0400001/157-1':[9,'股價消息與交易','依序標記知悉、消息明確、公開及下單時間，再核對行為人身分。'],
 'B0010048/23':[12,'家人向法院請求裁判','先依第 3 條辨別事件類型，再判斷是否應先調解。'],
 'B0010048/108':[13,'讓子女表達意見','法官如何按子女的年齡和識別能力，選擇適當的聽取方式？'],
 'C0010001/130':[16,'拘捕現場的背包','辨認拘捕時點與隨身物件。若改搜另一房間的抽屜，還能依同一規定嗎？'],
 'C0010001/88':[19,'當場制止奪包','動手制止的人是路人。先看犯罪當時的狀態，再判斷逮捕權限。'],
 'C0010001/88-1':[18,'遭盤查後逃逸','逃跑只是線索，還要對照重大嫌疑、急迫性、輕罪例外和拘票程序。'],
 'C0010001/101':[20,'法官訊問後是否羈押','區分重大嫌疑、羈押原因與必要性。手銬不代表已裁定羈押。'],
 'C0010001/156':[22,'訊問室的自白','錄音能幫助還原訊問過程。自白出於自由意志嗎？另有何補強證據？'],
 'C0000001/320':[24,'相機被放進背包','誰原本持有相機？除了取走動作，還要查不法所有意圖。'],
 'C0000001/23':[25,'持傘擋下攻擊','攻擊是否正在發生？比對防衛目的、手段和防衛過當的問題。'],
 'C0000001/339':[26,'電話另一端的騙局','找出詐術、錯誤、財產處分及損害之間的連結。'],
 'C0000001/354':[27,'石頭和破窗','窗戶屬於誰？毀損如何發生？單看破窗還不能認定行為人。'],
 'B0000001/184':[29,'路口碰撞','分清過失、權利侵害、損害及因果關係，不能只憑碰撞畫面歸責。'],
 'B0000001/153':[28,'雙方簽約','找出雙方一致的意思表示。簽字是本例的證據，並非所有契約都要簽字。'],
 'B0000001/95':[30,'信件送到門口','對照發信、到達及可能撤回的先後次序。'],
 'B0010004/12':[31,'查封方式引起爭議','誰的利益受影響？確認執行程序進度及爭執的具體措施。'],
 'B0010001/277':[34,'雙方提出不同資料','把待證事實逐一列出，找出哪一方會因該事實而獲利。'],
 'A0000001/14':[42,'街頭舉牌','從參與集會的情境辨認受保障的自由。'],
 'A0000001/11':[44,'公開演說','分清發言內容、傳播方式與可能受到的限制。'],
 'A0030055/92':[46,'收到機關通知','看文件實質內容。是否就具體公法事件，單方對外直接發生法律效果？'],
 'D0080145/6':[41,'街頭查證身分','攔查前已有什麼事實？對照地點與各款情形。']
};
const artTopics=[
 [/通訊交易|訪問交易/,1], [/定型化契約|契約審閱/,2],[/消費爭議|消費者申訴/,3],[/商品.*安全|安全.*商品/,0],
 [/董事會|股東會|董事長|董事之選任/,4],[/內線交易|股票|有價證券|證券商|證券交易所/,9],
 [/商標|商品混淆|不公平競爭|不正競爭/,10],[/匯票|本票|支票|票據|背書人/,6],
 [/車禍|交通事故/,29],[/船舶|海難|船長|船員|海上運送|海上保險|共同海損/,8],
 [/保險事故|保險金之給付|保險標的物|損害保險/,7],[/遺囑|遺贈/,15],[/監護宣告|輔助宣告/,14],
 [/未成年子女|子女之意見|親子非訟|收養|親權/,13],[/離婚|婚姻事件|夫妻|家事調解/,12],
 [/搜索票|搜索住宅|搜索處所/,17],[/附帶搜索|隨身攜帶之物件/,16],[/現行犯/,19],[/脫逃|逃亡/,18],
 [/接見.*辯護人|辯護人.*接見/,21],[/羈押|延長押期/,20],[/訊問|自白|警詢/,22],[/證人|具結|詰問/,23],
 [/竊取|竊盜/,24],[/正當防衛|防衛過當/,25],[/詐欺|詐術/,26],[/毀損|損壞/,27],[/查封/,31],
 [/送達|寄存通知|掛號郵件/,30],[/租賃|出租人|承租人|交付房屋/,39],[/契約|締約|書面訂立/,28],
 [/鑑定|鑑識|檢驗/,37],[/合議|評議|審判長/,32],[/判決|宣判|宣示裁判/,35],[/調解|仲裁/,11],[/和解/,38],
 [/拍賣|應買人/,47],[/攔停|攔檢|交通工具/,40],[/身分查證|查證身分|盤查/,41],[/集會|遊行/,42],
 [/選舉權|罷免|公民投票/,43],[/言論|出版|演說/,44],[/行政處分|處分書|書面通知/,46],
 [/起訴狀|書狀|聲請書|申請書|提出訴願/,33],[/當事人雙方|兩造|言詞辯論/,45],
 [/期間|屆滿|期限|時效|施行日|日內/,36],[/卷宗|閱卷|證據|筆錄|文書/,34]
];
const names177='商品安全|包裹退回|契約審閱|消費爭議|會議表決|利益衝突|票據簽名|車損查勘|海上運送|證券交易|商品競爭|商務協商|家庭協商|聽取子女意見|照護與監護|書立遺囑|檢查背包|持票搜索|追捕|現場制止|羈押審查|律師接見|訊問紀錄|證人陳述|取走相機|阻擋攻擊|詐騙電話|物品損壞|簽訂契約|事故現場|文書送達|動產查封|法官合議|遞交書狀|比對資料|法庭裁判|期限計算|鑑定檢驗|達成和解|交付鑰匙|道路攔停|身分查證|集會遊行|投票|公開表意|法庭攻防|行政通知|拍賣'.split('|');
Object.assign(specific177,{
 'G0390002/64':[2,'投保時的書面詢問','檢查要保人如何回答，與危險估計有何關聯，再查解除權限制。'],
 'J0150002/22':[10,'相似的商品外觀','檢查表徵是否著名，使用方式是否使人混淆。'],
 'B0010071/2':[11,'商業爭議如何分流','先查案件類型及金額等門檻，不能只看當事人是不是公司。'],
 'J0170012/2':[1,'退貨前先查例外','除了列舉事由，業者有沒有告知消費者排除解除權？'],
 'B0010048/3':[34,'先分辨事件類別','確認爭議的請求內容，再從甲、乙、丙、丁、戊類找對應項目。'],
 'C0010001/17':[32,'同一位法官再次出現','查清楚法官在本案曾經擔任的職務及參與的審級。'],
 'C0010001/34':[21,'律師接見','先確認被告或犯罪嫌疑人所處的程序階段，再看接見限制。']
});
const related177={
 'J0170001/19':['J0170012/2','J0170001/18','J0170001/19-2'],
 'J0170012/2':['J0170001/19'],'J0170001/7':['J0170001/7-1','J0170001/51'],
 'J0080001/23':['B0000001/197','B0000001/184'],'G0400001/157-1':['G0400001/171'],
 'B0010048/23':['B0010048/3'],'B0010048/108':['B0010048/107','B0000001/1055-1'],
 'C0010001/130':['C0010001/128','C0010001/131','C0010001/158-4'],
 'C0010001/88-1':['C0010001/76','C0010001/77','C0010001/88']
};
function match177(row){
 const key=row.code+'/'+row.n;
 if(specific177[key])return specific177[key];
 const label=chapters[key]?.split(' › ').pop()||row.title;
 const first=row.body.split(/[。\n]/)[0];
 const target=artTopics.find(([pattern])=>pattern.test(first))||artTopics.find(([pattern])=>pattern.test(label));
 const index=target?.[1]??34;
 return [index,target?names177[index]:'閱卷導讀',label+'　·　'+first.slice(0,42)+(first.length>42?'…':'')];
}
function picture177(parent,row,expanded){
 if(/^[（(]?刪除[）)]?$/.test(row.body.trim()))return;
 const id=row.code+'/'+row.n;
 const [index,title,caption]=match177(row);
 const view=el('figure');view.className='pic177';view.dataset.art=index;
 const crop=el('div'),img=el('img');
 img.alt=title;img.loading=expanded?'eager':'lazy';img.decoding='async';
 img.src=new URL('../../card177-'+Math.floor(index/16)+'.webp',import.meta.url).href;
 img.style.transform='translate('+(-25*(index%4))+'%,'+(-25*Math.floor(index%16/4))+'%)';
 img.onerror=()=>crop.hidden=true;
 crop.append(img);
 const note=el('figcaption');
 note.append(el('small',specific177[id]?'情境示例':'主題示意'),el('strong',title),el('span',caption));
 view.append(crop,note);
 if(!expanded){
  const f=fold('看圖理解　·　'+title);f.append(view);parent.append(f)
 }else parent.append(view);
 if(related177[id]){
  const links=fold('延伸對照　·　相關條文');
  for(const key of related177[id]){
   const other=rows.find(a=>a.code+'/'+a.n===key);if(!other)continue;
   const f=fold(other.title+'　第 '+other.n+' 條');f.append(el('p',other.body));links.append(f)
  }
  parent.append(links)
 }
}
css.textContent+=`
#laws173 .pic177{display:grid;grid-template-columns:minmax(0,47%) 1fr;align-items:center;margin:10px 0;background:linear-gradient(125deg,#452039,#25213c);border:1px solid #694a66;border-radius:10px;overflow:hidden}
#laws173 .pic177>div{aspect-ratio:1.5;position:relative;overflow:hidden}
#laws173 .pic177 img{position:absolute;left:-2%;top:-2%;width:416%!important;height:416%!important;max-width:none!important;max-height:none!important;display:block}
#laws173 .pic177 figcaption{padding:10px 13px;min-width:0;font-size:15px;line-height:1.5}
#laws173 .pic177 small{font:700 12px system-ui;color:#efb6ca;letter-spacing:.16em;margin:0}
#laws173 .pic177 strong{display:block;color:#ffdc92;font-size:18px;margin:2px 0 5px}
#laws173 .lawGroup177{font-size:14px;color:#9ce0de;margin:14px 0 3px}
@media(max-width:540px){#laws173 .pic177{grid-template-columns:1fr}#laws173 .pic177>div{max-width:100%;width:100%}#laws173 .pic177 small{display:inline;margin-right:8px}#laws173 .pic177 strong{display:inline;font-size:16px}#laws173 .pic177 span{display:block;margin-top:4px}}
`;

async function load(){
 if(loading||laws)return;
 loading=true;main.textContent='正在載入法條…';
 try{
  const annex=fetch(new URL('../../extra177.json',import.meta.url)).then(r=>r.json()).catch(()=>null);
  const extra=fetch(new URL('../../study175.json',import.meta.url)).then(r=>r.json()).catch(()=>null);
  const r=await fetch(new URL('../../laws173.json',import.meta.url));
  if(!r.ok)throw Error();
  try{
   const data=await fetch(new URL('../../practice175.json',import.meta.url));
   practiceRows=await data.json();
   for(const x of practiceRows){
    if(!practiceMap.has(x[8]))practiceMap.set(x[8],[]);
    practiceMap.get(x[8]).push(x)
   }
  }catch{failed174=true}
  const dataset=await extra;
  if(dataset){[chapters,exercises,sources]=dataset;studyReady=true}
  laws=await r.json();names=[];rows=[];
  const more=await annex;
  if(more){
   const [extraRows,groups,topics]=more;bundles=groups;laws.push(...extraRows);Object.assign(chapters,topics);
   for(const g of Object.keys(groups)){if(g!=='家事法')names.push([g,g]);select.add(new Option('分類・'+g,g))}
   names.push(['商法','商事法']);
   for(const [target,ids] of Object.entries({'J0080001/23':[96],'J0170001/51':[130,159],'K0060044/5':[95,145,146]})){
    const examples=ids.map(i=>practiceRows[i]).filter(Boolean);
    if(examples.length)practiceMap.set(target,examples)
   }
  }else status.title='新增法規未載入，請重新整理';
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
 if(!q&&bundles[code]){
  main.replaceChildren(el('p',code+'　選擇法規或接著輸入關鍵字'));main.scrollTop=0;
  status.textContent=bundles[code].length+' 部';
  for(const [c,title] of laws)if(scope177(code,c))main.append(action(title,()=>{input.value='';select.value=c;search()}));
  return
 }
 const no=q.match(/^(?:第|§)?\s*([0-9]+|[零〇一二三四五六七八九十百千]+(?=\s*條))\s*(?:(?:條?\s*之|[-−–])\s*([0-9零〇一二三四五六七八九十百千]+))?\s*條?/);
 const num=no?numeral(no[1])+(no[2]?'-'+numeral(no[2]):''):'';
 const words=q.slice(no?.[0].length||0).trim().split(/\s+/).filter(Boolean);
 main.replaceChildren();main.scrollTop=0;
 if(!studyReady)main.append(el('small','延伸教材未載入，仍可查法條。'));
 if(!q&&!code){
  status.textContent=laws.length+' 部法規';
  main.append(el('p','可輸入法規簡稱、條號，或用空格組合關鍵字。'));
  for(const term of ['消保法 19','公司法 23','家事法 108','刑訴 130','民法 184','強執 12'])main.append(action(term,()=>{input.value=term;search()}));
  if(!Object.keys(bundles).length)main.append(el('small','擴充法規暫時無法載入，請重新整理。'));
  for(const [g,codes] of Object.entries({...bundles,'基本法規':laws.slice(0,24).map(x=>x[0])})){
   const h=el('h3',g);h.className='lawGroup177';main.append(h);
   for(const [c,t] of laws)if(codes.includes(c))main.append(action(t.replace('中華民國',''),()=>{select.value=c;search()}))
  }
  return;
 }
 const hits=rows.filter(a=>scope177(code,a.code)&&(!num||a.n===num)&&words.every(w=>a.body.includes(w)||a.title.includes(w)||(chapters[a.code+'/'+a.n]||'').includes(w)));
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
   picture177(a,hits[i],hits.length===1);a.append(p);addStudy(a,hits[i],hits.length===1);frag.append(a);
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
