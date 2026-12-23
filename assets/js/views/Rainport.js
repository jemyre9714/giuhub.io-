import {penalMenu77,procedureMenu78} from './PenalCourt77.js?v=83';
import {advancedMenu} from './Advanced.js?v=73';
import {library} from "./General.js?v=156";
// Standalone penal law variants, IDs 41–48.
const script=`
41|失去的四十分鐘|精神鑑定室|改設林澈突發非自招的精神障礙，行為時完全不能辨識違法。鑑定人要你區別失憶和辨識能力。|急診病歷、當晚錄影與鑑定一致支持完全喪失。|聚焦行為當時的能力|只問隔天能否背出袋號|完全不能辨識違法也只能減刑。|不能辨識與顯著減低有何區別？|符合第19條第1項時不罰，法院應為法律判斷，不能把記憶缺口直接視為無責任能力。|alic j19
42|仍能停下來嗎|鑑定人出庭|另設非自招疾病使林澈依辨識行為的能力顯著減低，但沒有完全喪失。|鑑定報告記載控制能力仍部分保留。|主張法院得減輕其刑|主張必然不罰|顯著減低與完全喪失的法律效果相同。|條文寫得減輕，還是應減輕？|第19條第2項保留裁量。應具體說明症狀如何影響行為控制，再論是否減刑。|alic j19
43|雨夜之前・借酒壯膽|刑事庭・勘驗通話與北門影像|獨立假設。林澈為殺害周平而飲酒壯膽，明知會陷入失控仍刻意如此。其後他依計畫出拳，周平倒地後送醫不治。假設經法院調查，出拳時確已欠缺控制能力。|通話原檔確認殺意早於飲酒。監視器記錄出拳與倒地。法醫確認死亡由本次攻擊造成。精神鑑定另就控制能力提出意見。|分別調查飲酒前的殺意、失控原因和死亡因果|只憑醉態推定殺意與責任能力|所有喝酒後致人死亡的案件都能直接排除減免，不必調查喝酒前的想法。|把時間拉回第一杯之前。他有什麼計畫？失控後發生的是原先預想的侵害嗎？|本例先有殺意，再故意使自己失控，實現原計畫。依刑法第19條第3項排除前二項減免。工具理論把清醒者看成利用失去責任能力的自己犯罪，著手前移仍有爭議。殺人故意及死亡因果須另證，不能從醉態直接推出。|alic j19
44|沒有預告的反應|醫師補充意見|改設依醫囑用藥後首次出現無法預見的嚴重反應，無資料顯示服藥前對後來侵害有故意或預見可能。|處方與用藥紀錄相符，無類似病史。|調查服藥前預見可能性|以親手服藥直接排除減免|凡自行服藥必屬原因自由行為。|自主用藥等於可歸責地引起犯罪嗎？|尚不能套用第3項。回到行為時審查前兩項，並獨立檢驗犯罪故意。過失不能替代竊盜故意。|alic j19
45|和解的重量|科刑辯論|另設竊盜成立，林澈賠償並致歉。檢方說量刑只能看晶片價格。|收據證明全額給付，失主另陳述停工損失。|併陳動機、損害與事後態度|只念估價單|宣告刑不得衡量犯罪後態度。|如何呈現有利和不利量刑資料？|以責任為基礎綜合審酌，和解不保證減刑，並應聽取被害人意見。|sentence j59
46|最低刑的界線|量刑辯論|假設林澈因家庭突遭變故而犯案。雙方對最低刑是否仍嫌過重有爭執。|急難救助申請、返還證明和失主損害表並列。|解釋為何法定下限仍過重|單以初犯要求必減|只要初犯又和解，法院就必須酌減。|普通量刑與突破下限的門檻相同嗎？|綜觀犯罪情狀，須顯可憫恕且最低刑仍過重，才得酌減。戶況本身不能自動成立。|sentence j59
47|凌晨的來電|警局值班台|假設警方只知失竊，尚無確切根據懷疑林澈。他主動報明自己犯罪並接受裁判。|錄音早於門禁名單送達，值班簿只載失物。|比對嫌疑形成時點|認為有報案就已發覺行為人|警方一知道失竊，就再無自首可能。|知道案件是否等於已合理懷疑特定人？|本例可成立自首，普通竊盜得減輕，非必減。若早已有確切根據合理懷疑他，再承認可能僅屬自白。|sentence j62
48|手伸到一半|庫房錄影|假設林澈意圖據為己有，已伸手抓取眼前他人管領的晶片，未碰到就被制止。|連續畫面可見手伸向晶片，尚未取得支配。|檢查著手與未遂處罰規定|只問損失是否為零|沒有拿到晶片就絕無刑責。|已對財產造成直接危險嗎？分則有處罰未遂嗎？|依本例已著手而未遂。竊盜明定罰未遂，得按既遂犯之刑減輕。若僅在家盤算則不同。|sentence j25
`.trim().split('\n').map(r=>r.split('|'));
const code={271:['殺人罪','故意殺人既遂須證明殺人故意、實行行為、死亡結果及其因果與歸責。僅有傷害故意時須另作評價。'],19:['責任能力','精神障礙或其他心智缺陷導致行為時不能辨識違法或欠缺依辨識而行為的能力，不罰。能力顯著減低得減刑。故意或過失自行招致者另查第3項。'],57:['科刑基準','以行為人責任為基礎，綜合動機、手段、危害及犯罪後態度等情狀。'],59:['酌量減輕','犯罪情狀顯可憫恕且最低度刑仍嫌過重，得酌減。'],62:['自首','對未發覺之罪自首而受裁判，得減輕其刑。特別規定優先。'],25:['未遂','已著手實行犯罪行為而不遂。處罰須有特別規定，得按既遂犯之刑減輕。'],320:['竊盜','意圖為自己或第三人不法所有，竊取他人動產。第3項處罰未遂。']};
const cast=['不安','緘默','否認','說明','釋然','懊悔','驚愕','堅定','周岑・倉管','何叔・保全','杜晴・報案人','江序・影像鑑定人','沈禾・承辦人','顧蘭・精神科醫師','方律・檢察官','葉岑青・辯護人'];
const voice={
41:[13,'記不得和當時不能辨識，是兩個問題。'],42:[13,'他還有控制能力，只是明顯降低。'],43:[5,'那段話……是我喝酒以前錄的。'],44:[13,'請把處方和他過去的反應一起看。'],45:[5,'錢還了，她停工的那幾天卻回不來。'],46:[15,'最低刑為何仍太重？我們得拿出具體理由。'],47:[3,'報警時我就說出自己的名字，也願意到案。'],48:[11,'把畫面往前一格，手還沒有碰到晶片。']};
const references=[
['alic','theory','工具理論與例外模式','劉邦揚《刑法總則講義》','工具理論類比間接正犯，將醉後無責任能力的自己視為工具。構成要件模式將實行起點前移到原因行為，須解釋何時著手。例外模式保持實行時點，但容許例外回溯責任，須說明與責任同時原則的關係。','https://www.angle.com.tw/BookPre_pdf/5C339RA.pdf#page=165'],
['j19','practice','最高法院108台上1292','最高法院裁判書彙編第78期','回到清醒時，檢驗對後續侵害的故意或預見可能。不能僅憑自行用藥、飲酒就排除減免。','https://tps.judicial.gov.tw/tw/dl-153153-04fbb2bfe4ec422b8bba8f765709a121.html#page=10'],
['j59','practice','最高法院115台上2744','量刑與酌減','裁量須符合比例與罪刑相當。已依法減輕時，再檢驗減輕後的最低刑是否仍嫌過重。','https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TPSM%2C115%2C%E5%8F%B0%E4%B8%8A%2C2744%2C20261008%2C1'],
['j62','practice','最高法院112台上1387','自首與自白','已經有確切根據合理懷疑特定人即可發覺，無須確信犯人是誰。對照本題時間軸。','https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TPSM%2C112%2C%E5%8F%B0%E4%B8%8A%2C1387%2C20230517%2C1'],
['j25','practice','臺中地院114簡2152','竊盜的著手','比較侵入和搜尋財物。判決以搜尋行為與侵害財物之密接性認定著手。','https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TCDM%2C114%2C%E7%B0%A1%2C2152%2C20260422%2C1']
];
const supplement={41:['c57'],42:['c59'],43:['c271'],44:['c320'],45:['c59'],46:['c57'],47:['c57'],48:['c320']};
export function rainCase(data,key,syllabus){
 const {deck}=data;
 function add(id,group,name,origin,desc,url){
  deck[id]={id,group,name,origin,desc,url,art:'book',category:group==='theory'?'學說導讀':'實務對照'};
 }
 const penal=key==='rainCode'||/^rain-(4[1-8])$/.test(key);

 if(penal)for(const row of references)add(...row);
 if(penal)for(const [n,[title,desc]] of Object.entries(code))add('c'+n,'law','刑法 §'+n+' '+title,'中華民國刑法',desc,'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno='+n);
 const single=script.find(r=>key==='rain-'+r[0]);
 const rows=single?[single]:script;
 data.track=key;
 data.label=single?'單章演練':'刑法總則變例';
 data.scenes=rows.flatMap(([id,name,place,fact,exhibit,good,bad,claim,q,result,refs],i)=>{
  const n=+id,base=n<41?'l'+n:'c'+[19,19,19,19,57,59,62,25][n-41];
  const label=n<41?syllabus[n][0]:'刑法總則・'+deck[base].name;
  const title=(i+1)+' / '+rows.length+'　'+name;
  const clue='clue'+id;
  add(clue,'evidence',exhibit.split(/[：，。]/)[0].slice(0,13),'虛構教具・下方連結供核對法條',exhibit,deck[base].url);
  const groups={law:[base,...(supplement[id]||[])],evidence:[clue],theory:[],practice:[]};
  for(const k of refs.split(' '))groups[deck[k].group].push(k);
  const record={label,groups,tabs:Object.keys(groups)};
  const [actor,line]=voice[id]||[15,q];
  const rain={id:n,night:n===43,actor,line,place,exhibit,good,bad,q,alt:true};
  const target=(n+1)%3,lines=[fact,'請辯方指出適用的規定和理由。'];lines.splice(target,0,claim);
  const ans=[base,...({10:['r100-2','clue10'],40:['r488'],7:['r68'],15:['burden'],16:['huang'],18:['s206','report'],26:['cr4'],31:['s379'],43:['j19'],44:['j19'],45:['j59'],46:['j59'],47:['j62'],48:['j25','c320']}[id]||[])];
  if([0,5,8,9,11,12,14,15,18,26,33,36,43,44,47,48].includes(n))ans.push(clue);
  for(const k of [...groups.theory,...groups.practice,clue])deck[k].reading=true;
  if(n===18)ans.shift();
  if(n===43||n===44)ans.push('alic');
  if(n===24)ans.push('initiate');
  if(n===22)ans.push('last');
  if(n===3)ans.push('p14');
  if(n===11)ans.push('s101-2');
  if(n%2)groups.law.reverse();
  const success=result+'　'+deck[ans[0]].name+'｜'+deck[ans[0]].desc;
  return [{type:'story',speaker:'辯護人',title,text:fact,record,rain},
  {type:'trial',speaker:'檢察官',title,phase:place,hint:'模擬攻防 ｜ '+fact,record,rain,target,ans,success,fbOk:success,fbNg:'再比對一次。'+q,
   statements:lines.map((text,j)=>({text,pressQ:j===target?q:'你是依據哪份資料？',pressA:j===target?'我主張「'+claim+'」請指出我忽略的要件。':exhibit,contradictionHint:j===target?q:'對照卷內資料與法律結論。'}))}];
 });
 data.scenes.push({type:'criminalJudgment',title:'庭後研討',record:data.scenes.at(-1).record});
 return data;
}
const css=`<style>
.r69{--paper:#fff1d7;--red:#de4132;background:#101218;color:var(--paper);text-align:left;line-height:1.65;font-family:system-ui,sans-serif;padding:clamp(12px,2.4vw,28px);isolation:isolate}
.r69 .poster{position:relative;margin:-8px -8px 14px;background:#0a0b10}
.r69 img{width:100%;display:block}
.r69 h2{position:relative;margin:-12% 0 0 4%;font:italic 1000 clamp(38px,7vw,84px)/1.2 serif;text-shadow:3px 4px #aa211d,6px 6px #050505;letter-spacing:.05em}
.r69 small,.r69 strong{display:block;color:#ffc088;letter-spacing:.07em}.r69 small{font-size:13px}
.r69 summary,.r69 button{cursor:pointer;font-weight:800}
.r69 summary{padding:14px 2px;border-bottom:1px solid #484047}
.r69 button{background:#242631;color:inherit;text-align:left;border-left:4px solid #ce6a52;padding:12px;font-size:16px}
.r69 button:hover,.r69 button:focus-visible{background:#573032;outline:1px solid #ffd39d}
.r69 .lead{background:#b92823;border-color:#ffe0a8;color:white}
.r69 .grid69{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(225px,100%),1fr));gap:8px;margin:12px 0}
.r69 .actor69{display:flex;align-items:center;gap:4%;background:linear-gradient(110deg,#352731,#1b2231);margin:12px 0;padding-right:10px;font-size:clamp(16px,2vw,22px)}
.r69 .face69{display:block;aspect-ratio:1;width:100%;background:url(assets/cast69.svg) 0 0/400% 400%;box-shadow:inset 0 0 0 2px #111}
.r69 .actor69 .face69{flex:0 0 min(36%,210px)}
.r69 p{margin:12px auto;font-size:17px}
.r69 .list69{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(132px,44%),1fr));gap:10px}
.r69 .case69{padding:14px;background:#eedfca;color:#251e21;transform:rotate(-.4deg);margin:12px 0}
</style>`;
function face(i){
 return `<span class="face69" role="img" aria-label="${cast[i]}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`;
}
export function rainMenu(syllabus,more,subject='procedure',selected='shen'){
 const btn=(key,title,sub,cls='')=>`<button class="${cls}" data-action='criminal' data-arg0="${key}"><small>${sub}</small>${title}　›</button>`;
 return css+`<section class="r69"><style>
.r69 .subjects{display:flex;gap:8px;margin-bottom:16px}
.subjects label{cursor:pointer;flex:1;padding:12px;background:#262a37;font-weight:900;font-size:clamp(17px,3vw,24px);border-bottom:3px solid #606579}
.subjects label:has(:checked){background:#76252a;border-color:#ffca88}
.subjects label:focus-within{outline:2px solid white}
.subjects input{position:absolute;opacity:0}
.subjects:has(#pen72:checked)~.proc72,.subjects:has(#proc72:checked)~.pen72{display:none}
.r69 .poster img{max-height:25vh;object-fit:cover;object-position:center 35%}
.r69 .poster h2{position:absolute;bottom:6%;font-size:clamp(28px,5vw,54px)}
</style>
<nav class="subjects" aria-label="選擇科目"><button data-action="criminalSubject" data-arg0="procedure" aria-pressed="${subject==='procedure'}">刑事訴訟法</button><button data-action="criminalSubject" data-arg0="penal" aria-pressed="${subject==='penal'}">刑法</button></nav>
${subject==='procedure'?`<div class="proc72">${procedureMenu78()}
<div class="grid69">${btn('force','強制處分','24 關')}${btn('evidence','證據法庭','24 關')}</div>
${library(btn,syllabus,true)}${advancedMenu(btn,true)}
 <details><summary>刑訴各編　／　獨立爭點練習</summary><div class="grid69">${syllabus.slice(22).map(([name,n,t],i)=>btn('issue-'+(22+i),t,name+' §'+n)).join('')}</div></details>
<details><summary>全流程 67 關・裁判與學說研習</summary>${more}</details></div>`:`<div class="pen72">${penalMenu77(selected)}</div>`} <p style="font-size:13px;color:#bcb8b7">虛構教學案。偵查、審判與救濟各階段均用模擬攻防複習，實際程序以場景標示為準。判決與文獻供比較，卷證為劇情設計。</p>
 <button data-action="showRoleSelect">‹ 返回主選單</button></section>`;
}
export function rainStory(m){
 const s=m.cur,r=s.rain;
 const moves=[r.good,r.bad];
 if((s.text.length+r.place.length)%2)moves.reverse();
 return css+`<section class="r69"><small>獨立變例　／　${s.record.label}</small>
 <h3 style="font-size:22px;font-weight:bold">${r.place}</h3>
 <p>${s.text}</p><div class="actor69">${face(r.actor)}<div><small>${r.actor<8?'林澈・'+(r.actor===1?'行使緘默權':cast[r.actor]):cast[r.actor]}</small>${r.line}</div></div>
 ${s.choice==='ok'?`<strong>已採取行動　／　${r.good}</strong><div class="case69">卷證入卷　｜　${r.exhibit}</div><button class="lead" id="btnNext">進入模擬攻防　›</button>`:`<strong>你會如何處理？</strong><div class="grid69">${moves.map(t=>'<button data-action="rainMove" data-arg0="'+(t===r.good?'ok':'retry')+'">'+t+'</button>').join('')}</div>${s.choice?'<p role="status">請再評估　｜　'+r.q+'</p>':''}<details><summary>教學提示</summary>${r.q}</details>`}</section>`;
}

const frames=[0,1100,1550,4450,5600,6700,7250,8600,10800,12400,13200,13500,13800,14150,15500,17800];
const captions=[
 [0,'19:00　港邊餐館','林澈看著手機，接起來電。'],
 [1550,'19:00　通話錄音','林澈「我今晚要殺周平。清醒時我不敢，才想靠酒壯膽。」'],
 [5600,'19:08　第一杯','他掛斷電話，端起酒杯。此刻他仍能辨識和控制自己的行為。'],
 [8600,'19:45　酒後','店員回憶「後來他又喝了好幾杯，連我叫他都沒反應。」'],
 [10800,'20:02　北門監視器','林澈腳步踉蹌，走向等在北門的周平。'],
 [13500,'20:03　衝突','林澈出拳，周平倒地。路人打電話求救。'],
 [15500,'20:12　救護車抵達','救護員到場急救，隨後送醫。'],
 [17800,'21:16　醫院紀錄','周平傷重死亡。死亡原因須再核對法醫意見。'],
 [20700,'庭審　回到第一杯前','影像看得見步態，卻不能單憑步態認定責任能力。請比對通話、鑑定和死亡原因。']
];
export function nightMemory(){
 return captions.slice(0,-1).map(([time,title,line],i)=>({title,line,poses:frames.flatMap((t,j)=>t>=time&&t<captions[i+1][0]?['url(assets/night70.svg) '+(j%4*100/3)+'% '+(Math.floor(j/4)*100/3)+'%/400% 400%']:[])}))
}
