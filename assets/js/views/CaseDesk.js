// Reading prompts refer to linked abstracts. They are not quotations or additional scoring keys.
const readings=[
 ['neutral','郭吉助・檢察官的客觀義務','檢察官客觀性義務規定之探討','把不利和有利的線索分列。若有利資料未被調查，對判斷犯罪嫌疑與排除合理懷疑有何影響？',184591],
 ['assist','陪偵與人身自由','裁判時報134期〈辯護人陪偵權利與限制〉','從拘捕開始標示辯護人能提供協助的時點，檢查時間壓力是否妨礙實質防禦。','https://lawdata.com.tw/File/DC/Journal/J143/A01000134_044.pdf#page=5'],
 ['stop','蔡震榮・臨檢界線','有關花蓮路檢查賄問題之探討','從行動自由與資訊自主出發，比較臨檢的法律依據、公共利益與干預程度。',3545],
 ['sample','梁世興・強制採尿','司法警察強制採尿行為','把涉嫌施用的線索和強制取得檢體的權限分開。舊文供問題比較，現行要件請對照本節法條。',121652],
 ['expert','張明偉・鑑定界線','論刑事鑑定與最終爭點法則','鑑定能補充哪些專業知識？哪些最終判斷仍須由法院自己作成？',910206],
 ['charge','審檢分立與外部監督','月旦法學教室編輯部〈2023年刑事訴訟法部分條文修正案──交付審判〉','比較交付審判與准許提起自訴。法院監督不起訴時，如何避免同時扮演追訴者？',908681],
 ['appeal','吳燦・上訴利益','罪數錯誤與上訴利益','區別事實爭執與適用法律的錯誤。以罪數錯誤為例，思考第三審可調查的範圍。',533624],
 ['review','吳燦・新證據','刑事再審新證據之審查','逐項辨別舊案已評價的資料與未經評價的資料，再問合併審查能否動搖確定判決。',911341],
 ['confiscate','第三人程序保障','元照研究室〈法院依職權開啟第三人沒收程序〉','檢方沒有聲請時，法院能否主動讓第三人參與？分開討論程序參與及實體沒收。',794],
 ['notice','邱鼎文・證據開示','刑事證據開示制度之運作與發展（日本法比較）','事前知悉資料有助於準備答辯。比較若到開庭才知道證據，當事人會失去哪種準備機會？',262261],
 ['sentence','范耕維・前科與量刑','前科與量刑','分開討論本次犯行和前科的意義。若前科只用於量刑，辯方應在何時表示意見？',547361],
 ['jurisdiction','吳巡龍・管轄爭議','偵查中聲請羈押的管轄問題與即時抗告','以無管轄權法院收到聲押為例，比較緊急處理的必要性與移送問題。屬早期學理討論。',3723],
 ['simple','簡易程序與防禦','曾有田等〈刑事簡易程序之檢討（上）〉','簡化程序可以節省資源，但是否仍保留被告充分陳述和爭執的機會？',413966],
 ['plea','林俊言・協商判決','協商判決應於何時確定？','先看協商判決的上訴限制，再討論例外可上訴時如何判斷判決的確定時點。','https://lawdata.com.tw/tw/doi/?doi=10.53106%2F207798362024040142009'],
 ['victim','被害人主體性','法務部司法官學院〈犯罪被害趨勢、保護與補償〉','比較不同階段的被害人地位。提供案件資訊、表示意見與正式參與訴訟有何差異？',458973],
 ['civil','楊智守・附民對象','提起刑事附帶民事訴訟的必要建議','區分刑事被告與依民法負賠償責任的人，檢查請求對象及起訴時點。',418392],
 ['record','訊問與程序保障','刑事證據能力判斷的案例研討──臺灣米蘭達法則與證據排除主張逾期之法效','先用時間線標記實質詢問開始的時點，再比對何時告知權利、何時開始製作筆錄。',418611],
 ['execute','執行與裁判的界線','刑事法研究室・最高法院106年度台抗字第528號裁定解讀','區分爭執判決內容與爭執執行指揮。再檢查聲明異議人和受理法院。',496262],
 ['service','送達與準備時間','刑事法研究室・最高法院104年度台非字第220號判決解讀','傳票已送達和有充分就審時間是兩個問題。試排出送達日、就審期間和開庭日。',495793],
 ['verify','數位資料驗真','焦點判決編輯部・最高法院113年度台上字第4275號判決解讀','區分複製品和原始資料是否相同、內容是否可信。可以用哪些方法交叉驗證？',535822]
];
const practice=[
 ['initiate','最高法院109台上5531','偵查義務・裁判解讀','判斷檢方已否知悉犯罪嫌疑，不因欠缺其他機關移送或民眾告發就排除主動偵查。',485516],
 ['settled','最高法院111台非大15','刑事大法庭・協商判決','本裁定認為第一審協商科刑判決於宣示時確定。例外得上訴的情形應另行檢查。','https://www.judicial.gov.tw/tw/communique/dl-172163-22e2f59f2f8840ef8f488bf0226d528b.html'],
 ['report','書面鑑定報告','司法周刊・鑑定報告的審查','從鑑定經過和結果切入，逐一檢查專業能力、資料基礎、方法及其運用。','https://www.judicial.gov.tw/tw/dl-254417-5cb559144b4e4c10b378078daf7b82ce.html'],
 ['complaint','准許提起自訴','司法院・程序說明','對再議駁回不服，應注意收受日期、委任律師及向哪個法院聲請。','https://www.judicial.gov.tw/tw/cp-1358-2656-6f346-1.html'],
 ['scope','臺北地院109金重訴43','判決理由・審理範圍','先比對起訴書所載犯罪事實，再判斷未載部分與之是否具有一罪關係。','https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TPDM%2C109%2C%E9%87%91%E9%87%8D%E8%A8%B4%2C43%2C20240625%2C1'],
 ['last','最後陳述順序','司法院・審理流程示例','流程示例將被告最後陳述排在宣示辯論終結之前，請與辯護人的辯論分開檢查。','https://www.judicial.gov.tw/tw/dl-120325-840abe4b98164ed7bc9b2f2058326b8a.html#page=9'],
 ['terms','最高法院109台上2345','最高法院・裁判要旨','檢查科刑辯論前，告訴人、被害人或家屬是否有表示意見的機會及例外情形。','https://tps.judicial.gov.tw/tw/dl-11954-fa2816227d7a4f3ba7622191b5f9a7d4.html#page=19'],
 ['participate','被害人參與聲請','司法院・書狀範例','對照聲請書，確認聲請人的身分、案件及請求參與的理由。','https://www.judicial.gov.tw/tw/cp-1370-149520-e9870-1.html'],
 ['damages','臺中地院113附民981','附帶民事判決','檢查請求人是否因犯罪直接受損。民事上有請求權者，未必都符合附民起訴資格。','https://judgment.judicial.gov.tw/FILES/TCDM/113%2C%E9%99%84%E6%B0%91%2C981%2C20250731%2C2.pdf'],
 ['brief','最高法院111台非133','簡易判決・裁判解讀','裁判上一罪中有部分證據不足而應不另為無罪諭知時，本案指出應改行通常程序。',490179],
 ['time','釋字392・人身自由','司法院解釋','檢視人身自由何時實際受拘束，以及何時交由法院審查。','https://cons.judicial.gov.tw/download/download.aspx?id=350258'],
 ['delivery','最高法院104台非220','送達・裁判解讀','公示送達後就審期間不足，不能逕以無故不到庭為由進行缺席判決。',495793],
 ['enforce','最高法院106台抗528','執行・裁定解讀','對檢察官執行指揮有異議時，辨別聲明人的資格及諭知裁判的法院。',496262]
];
const pairs={
 '盤查與拘捕':'stop','拘捕後的期間':'assist time','夜詢與權利告知':'record','身體採證':'sample','偵查終結與救濟':'charge complaint','起訴範圍':'charge scope','筆錄與影音勘驗':'verify','鑑定程序':'expert report','辯論與最後陳述':'sentence last terms','普通救濟':'appeal','非常救濟與迴避':'review','沒收與執行':'confiscate execute enforce','法例、管轄與迴避':'jurisdiction','文書、送達與期間':'service delivery','鑑定與勘驗':'expert verify','起訴與自訴':'charge complaint scope','上訴與抗告':'appeal','再審與非常上訴':'review','特別程序':'simple brief','刑事執行':'execute enforce','準備程序與開庭':'notice','偵查與保全':'verify','偵查辯護':'assist','偵查訊問':'record'
};
export function enrich(data){
 for(const [group,rows] of [['theory',readings],['practice',practice]]){
  for(const [id,name,origin,desc,url] of rows){
   data.deck[id]={id,name,group,reading:true,origin,desc,art:'book',category:group==='theory'?'文獻導讀・延伸思考':'實務摘要',url:typeof url==='number'?'https://lawdata.com.tw/tw/detail.aspx?no='+url:url};
  }
 }
 const custom={l24:'neutral initiate',l0:'neutral initiate',l15:'neutral',acquit:'neutral',l23:'neutral initiate',l18:'expert report',l35:'simple brief',l36:'plea settled',l37:'confiscate jmoney',l38:'victim participate',l40:'civil damages',l5:'record jnight',l32:'jurisdiction jbail',l29:'service delivery',l19:'verify jmap'};
 for(const s of data.scenes){
  if(!s.ans)continue;
  const pack=s.record,g=pack.groups,key=s.ans[0];
  const extra=custom[key]||pairs[pack.label]||'';
  if(custom[key]&&['l35','l36','l38','l40'].includes(key))g.practice=[];
  for(const id of extra.split(' ').filter(Boolean).reverse()){
   const tab=data.deck[id].group;
   g[tab]=[id,...(g[tab]||[]).filter(x=>x!==id)];
  }
  if(s.source){
   const ref=Object.values(data.deck).find(x=>x.group==='practice'&&x.url===s.url);
   if(ref)g.practice=[ref.id,...(g.practice||[]).filter(id=>id!==ref.id)];
  }
  // Only direct authorities for the exact proposition count as alternatives.
  const alternatives={'s258-1':'complaint',s268:'scope',l22:'last',s484:'enforce',l40:'damages civil',l24:'initiate'};
  const extraAnswers=s.title.includes('可靠性審查')?'report':alternatives[key];
  if(extraAnswers)for(const id of extraAnswers.split(' ')){
    if(g[data.deck[id].group]?.includes(id)&&!s.ans.includes(id))s.ans.push(id);
  }
  for(const ids of Object.values(g))ids.sort((a,b)=>Number(!!data.deck[a].reading&&!s.ans.includes(a))-Number(!!data.deck[b].reading&&!s.ans.includes(b)));
  pack.tabs=['law','evidence','theory','practice'].filter(x=>g[x]?.length);
 }
 data.tabs=data.scenes[0].record.tabs;
 return data;
}

const css=`<style>
.cd68,.film68{--ink:#121522;--gold:#ffcf79;--aqua:#91e1d6;--line:#394053;color:#f6f0e8;text-align:left;font:500 15px/1.6 system-ui,sans-serif}
.cd68{position:fixed;inset:0;background:#050812e8;display:grid;place-items:center;z-index:9999;overscroll-behavior:contain}
body:has(.cd68),body:has(.film68[open]){overflow:hidden}
.cd68>section,.film68{background:var(--ink);border:1px solid #71604f;border-top:4px solid var(--gold);box-shadow:0 24px 100px #000b;width:min(940px,96vw);max-height:94dvh;overflow:auto;border-radius:10px;overscroll-behavior:contain}
.cd68>section{display:flex;flex-direction:column;height:min(670px,94dvh)}
.cd68 button,.film68 button,.reel68{cursor:pointer;color:inherit;background:#242b40;border:1px solid transparent;padding:9px 12px;font-weight:700;border-radius:6px;line-height:1.45;font-size:14px;min-height:42px}
.cd68 button:hover,.film68 button:hover,.reel68:hover{border-color:var(--gold)}
.cd68 button[aria-pressed=true],.film68 button[aria-current=true]{color:#171623;background:var(--gold)}
.cd68 header,.film68 header,.film68 footer{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:12px 18px}
.cd68 header b,.film68 header b{font-size:19px;letter-spacing:.04em}
.cd68 small,.film68 small{display:block;font-size:12px;color:var(--gold);letter-spacing:.12em}
.cd68 nav,.film68 nav{display:flex;gap:5px;padding:0 18px 12px;border-bottom:1px solid var(--line)}
.cd68 nav button,.film68 nav button{flex:1;padding:8px 2px}
.cd68 nav span{font:600 12px monospace;opacity:.75}
.cd68 main{display:grid;grid-template-columns:32% 1fr;flex:1;min-height:0}
.cd68 .catalog{display:flex;min-height:0;flex-direction:column;gap:8px;padding:12px;background:#0b101e}
.cd68 input{background:#171f31;color:white;border:1px solid var(--line);width:100%;padding:8px;border-radius:5px;font-size:16px}
.cd68 .recordItems{overflow:auto;display:flex;flex-direction:column;gap:5px}
.cd68 .recordItems button{text-align:left;flex:none;background:#161e2f;overflow-wrap:anywhere}
.cd68 .recordItems button[aria-pressed=true]{color:var(--gold);background:#372e28;border-left:4px solid var(--gold)}
.cd68 [hidden]{display:none!important}
.cd68 .recordItems[data-count="0"]:before{content:"找不到資料，請換關鍵字";padding:8px;color:var(--gold)}
.cd68 article{overflow:auto;min-height:0;padding:20px 24px;overflow-wrap:anywhere}
.cd68 h3{font-size:clamp(19px,2.6vw,24px);line-height:1.4;margin:4px 0 12px;font-weight:900}
.cd68 article p{font-size:16px;line-height:1.85;margin:6px 0 12px;color:#e2e7ef}
.cd68 summary{color:var(--aqua);cursor:pointer;padding:9px 0;font-size:14px}
.cd68 details{border-top:1px solid var(--line);color:#cdd5e1;font-size:14px}
.cd68 a{color:var(--aqua);text-decoration:underline;display:inline-block;padding:8px 0;margin-right:14px}
.cd68 .goal{padding:10px 12px;border-left:3px solid #ea8f88;background:#2c202c;font-size:14px;margin-bottom:12px}
.cd68 footer{border-top:1px solid var(--line);padding:10px 16px}
.cd68 footer button{background:#a82b49;width:100%;color:white}
.cd68 footer button:disabled{background:#384152;color:#c2c9d4}
.reel68{color:#ffda92;border:1px solid #8c6a42;background:#2c2423;margin:5px}
.film68{width:min(700px,96vw);padding:0;margin:auto}
.film68::backdrop{background:#02040deb}
.film68 .stage68>div>svg{width:100%;display:block;max-height:36dvh;background:#090d18}
.film68 p{font-size:17px;line-height:1.75;margin:12px 18px;min-height:4em}
.film68 progress{display:block;width:100%;height:5px;accent-color:#ffc36a;margin:0 0 12px}
.film68 footer button{flex:1}
.film68 button:disabled{opacity:.45;cursor:default}
@media(max-width:650px){
.cd68 main{display:flex;flex-direction:column}
.cd68 header,.film68 header,.film68 footer{padding:8px 10px}
.cd68 nav,.film68 nav{padding:0 8px 8px}
.cd68 .catalog{padding:8px;flex:none}
.cd68 .recordItems{display:grid;grid-template-columns:1fr 1fr;max-height:20dvh;gap:4px}
.cd68 .recordItems button{font-size:13px;padding:6px 8px}
.cd68 article{padding:12px 14px;flex:1}
.cd68 footer{padding:7px}
.cd68 header b,.film68 header b{font-size:16px}
.cd68 header button,.film68 header button{flex:none}
.cd68 header small{display:none}
}
@media(max-height:530px){.cd68 main{display:grid;grid-template-columns:36% 1fr}.cd68 .recordItems{display:flex;max-height:none}.cd68 header,.cd68 footer,.cd68 nav{padding:3px 8px}.cd68 article{padding:8px}.cd68 small{display:none}.cd68 button{min-height:34px;padding:4px}.cd68 .catalog{padding:4px}}
</style>`;
const names={law:'法條',evidence:'卷證',theory:'學說',practice:'實務'};
export function desk(m,hint){
 const s=m.cur,pack=s.record,ev=m.deck[m.recordBag[m.selectedSlot]];
 const btn=(action,id,txt,active)=>`<button data-action="${action}" data-arg0="${id}" aria-pressed="${active}">${txt}</button>`;
 const research=['a3','a5','a6','a7'].includes(ev.id);
 const category=research?'裁判理由・學理對照':ev.group==='law'?(ev.origin==='中華民國刑法'?'刑法・教學摘要':'刑事訴訟法・教學摘要'):ev.group==='evidence'?'改編卷證':ev.category;
 const note=ev.reading&&!s.ans?.includes(ev.id)?'<small style="letter-spacing:0;margin-bottom:8px">延伸閱讀 · 不列入本題計分</small>':'';
 const target=m.recordReadOnly?'':`<div class="goal"><b>反駁目標　／　第 ${s.target+1} 句</b><br>${s.statements[s.target].text}</div>`;
 return css+`<div class="cd68" role="dialog" aria-modal="true" aria-label="刑事卷宗"><section>
 <header><div><small>CASE FILE　／　刑事卷宗</small><b>${pack.label}</b></div><button data-action="closeRecord">關閉 ×</button></header>
 <nav aria-label="資料類別">${pack.tabs.map(t=>btn('switchRecordTab',t,names[t]+' <span>'+pack.groups[t].length+'</span>',t===m.recordTab)).join('')}</nav>
 <main><div class="catalog">
 <input type="search" ${m.recordBag.length<6?'hidden':''} aria-label="搜尋卷宗" data-record-search placeholder="搜尋本類條號或關鍵字">
 <div class="recordItems">${m.recordBag.map((id,i)=>btn('selectEvidenceSlot',i,m.deck[id].name+(m.deck[id].reading&&!s.ans?.includes(id)?' · 導讀':''),i===m.selectedSlot)).join('')}</div></div>
 <article aria-live="polite"><small>${category}</small><h3>${ev.name}</h3><p>${ev.desc}</p>${note}${target}
 ${hint?'<details><summary>教學提示</summary>'+hint+'</details>':''}
 <details><summary>來源與延伸閱讀</summary>${ev.origin}<br><a target="_blank" rel="noopener" href="${ev.url}">${ev.id.startsWith('clue')?'核對法條':'查閱出處'} ↗</a>${ev.group==='law'&&ev.origin!=='中華民國刑法'?'<a target="_blank" rel="noopener" href="https://laws.gov.taipei/Law/LawSearch/LawChapter/FL001445">法典全編 ↗</a>':''}</details>
 </article></main>
 ${m.recordReadOnly?'':`<footer><button ${note?'disabled':''} data-action="presentSelectedEvidence">${note?'延伸閱讀 · 請另選作答資料':(ev.group==='evidence'?'出示':'引用')+'「'+ev.name+'」'}</button></footer>`}
 </section></div>`;
}

