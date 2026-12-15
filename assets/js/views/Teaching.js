import { organizeRecords } from './ChapterRecords.js?v=65';
import { buildRoute, courses, phases, getProgress } from './Procedure.js?v=67';
// [編章節、條號、爭點、背景、待反駁主張、教學摘要]
const syllabus = [
["第一編總則","2","有利事項","卷內有一份對被告有利的訪談紀錄。","檢方只須注意不利資料。","實施刑事程序的公務員，對被告有利與不利的情形都應注意。"],
["第一章法例","1","程序法定","本案涉及刑事追訴。","雙方同意就能自行創設處罰程序。","追訴、處罰犯罪須遵守法定程序。"],
["第二章法院之管轄","5","土地管轄","行為地在新北，被告住在臺中。","只有犯罪地法院有土地管轄權。","犯罪地、被告住所地、居所地或所在地均可能成立管轄。"],
["第三章法院職員之迴避","17","前審迴避","法官曾參與本案第一審裁判，現分案到二審。","只要雙方沒聲請，他就能繼續審理。","曾參與前審裁判應自行迴避。須區分跨審級與同審級更審。"],
["第四章辯護人、輔佐人及代理人","27","偵查辯護","警方正在詢問犯罪嫌疑人。","起訴後才有權選任辯護人。","被告得隨時選任辯護人，受司法警察官或司法警察調查的犯罪嫌疑人亦同。"],
["第五章文書","41","訊問筆錄","被告聽完筆錄後指出漏記了一段。","請求補充的內容可以完全不記。","筆錄應向受訊問人朗讀或令其閱覽，請求增刪變更的陳述應附記。"],
["第六章送達","55","送達處所","被告已向法院陳明居所。","只能陳報戶籍地址作為送達處所。","接受送達可陳明住所、居所或事務所，另須注意送達代收規定。"],
["第七章期日及期間","67","回復原狀","被告因不可歸責的事故遲誤上訴期間。","縱然沒有過失也絕對不能補救。","非因過失遲誤上訴等法定期間者，可依法聲請回復原狀，須注意期限及補行行為。"],
["第八章被告之傳喚及拘提","75","不到場","傳票已合法送達，被告未到庭。","不問有無正當理由都可直接依本條拘提。","一般拘提須經合法傳喚，且無正當理由不到場。逕行拘提另有要件。"],
["第八章之一限制出境、出海","93-2","限制出境","檢察官擔心被告離境。","有犯罪嫌疑就必須一律限制出境。","須審查嫌疑重大、法定事由與必要性，並注意輕罪限制。"],
["第九章被告之訊問","95","緘默權","承辦人準備第一次訊問被告。","只須告知罪名，可以略過緘默權。","訊問前須告知被訴事實與罪名、緘默、選任辯護人和請求調查有利證據等權利。"],
["第十章被告之羈押","101","羈押必要性","檢方已提出重大犯罪嫌疑的資料。","犯罪嫌疑重大就足以羈押。","一般羈押還須法官訊問、具備法定原因，且非羈押顯難進行追訴、審判或執行。"],
["第十章之一暫行安置","121-1","暫行安置","偵查中檢方認被告需要暫行安置。","檢察官可以自行裁定暫行安置。","偵查中由檢察官聲請法院裁定，須審查責任能力相關原因、危險與緊急必要性等要件。"],
["第十一章搜索及扣押","128","搜索票","本案沒有適用無票搜索的例外。","檢察官得自行簽發搜索票。","搜索原則上使用法官簽名的搜索票，例外須另有法定依據。"],
["第十一章之一特殊強制處分","153-1","科技定位","偵查人員擬持續使用衛星定位追蹤犯罪嫌疑人。","定位時間再長也不必考慮法院許可。","科技定位須審查必要性及期間，逾法定時限原則上應向法院聲請許可。"],
["第十二章證據","154","無罪推定","被告否認參與，檢方已經起訴。","一經起訴被告就要自證無罪。","有罪判決確定前推定無罪，認定犯罪事實須有證據。"],
["第一節通則","156","自白補強","被告在自由意志下自白，卷內沒有其他證據。","只憑這份自白就足以定罪。","任意性與真實性須分別檢驗。被告或共犯自白不得作為有罪判決的唯一證據。"],
["第二節人證","181","拒絕證言","證人的回答可能使自己受到刑事追訴。","證人不是被告，所以絕無拒證權。","證言可能使自己或法定關係人受到刑事追訴或處罰時，得拒絕證言。"],
["第三節鑑定及通譯","197","鑑定程序","法院傳喚鑑定人到庭。","鑑定程序一概不得準用人證規定。","鑑定除本節另有規定外，準用前一節關於人證的規定。"],
["第四節勘驗","212","現場勘驗","案發地視線受阻，雙方爭執證人能否看清。","只有檢察官能勘驗，法院不得勘驗。","法院或檢察官為調查證據及犯罪情形，得實施勘驗。"],
["第五節證據保全","219-1","保全錄影","偵查中監視錄影即將被覆寫。","辯護人只能等到審判才可聲請保全。","證據有滅失或難以使用之虞，辯護人等得於偵查中聲請檢察官保全。"],
["第十三章裁判","220","裁判形式","法律未規定本事項應以判決處理。","法院作成的裁判一律稱判決。","除法律規定應以判決行之外，裁判以裁定為之。"],
["第二編第一審","290","最後陳述","辯護人已完成辯論，被告本人在庭。","律師說過就能省略詢問被告。","審判長在宣示辯論終結前，應詢問被告本人有無最後陳述。"],
["第一章公訴","251","起訴門檻","偵查所得證據已足認被告有犯罪嫌疑，本題無不起訴例外。","起訴時就必須達到有罪判決的證明程度。","足認有犯罪嫌疑即達一般起訴門檻，定罪則須排除合理懷疑。"],
["第一節偵查","228","偵查起點","檢察官因告發得知非告訴乃論之罪的犯罪嫌疑。","一律要等被害人告訴才可開始偵查。","檢察官因告訴、告發、自首或其他情事知有犯罪嫌疑，即應開始偵查。"],
["第二節起訴","264","起訴方式","本案循通常公訴程序。","檢察官只要打電話給法院就能提起公訴。","提起公訴應向管轄法院提出起訴書，載明被告、犯罪事實、證據及所犯法條等。"],
["第三節審判","287-2","共同被告","法院要調查共同被告對另一被告的指述。","合併審判便能省略人證程序。","法院就他被告案件調查共同被告，準用人證規定。"],
["第二章自訴","319","提起自訴","被害人打算直接向法院提起自訴。","自訴可以完全不委任律師。","犯罪被害人依法得提起自訴，提起自訴應委任律師行之。"],
["第三編上訴","344","利益上訴","檢察官發現原判決對被告不利的錯誤。","檢察官不能為被告利益上訴。","檢察官亦得為被告利益提起上訴。"],
["第一章通則","349","上訴期間","判決已宣示，尚未送達。","送達前先上訴一定無效。","上訴期間為二十日，自送達判決後起算。宣示後送達前提起亦有效。"],
["第二章第二審","361","二審理由","被告只寫「不服」兩字。","二審上訴書狀從來不需要具體理由。","上訴第二審應敘述具體理由，欠缺時另有補提與命補正程序。"],
["第三章第三審","377","三審違法","辯方打算對可上訴第三審的案件提起上訴。","只要不同意事實認定，不用指出違法。","第三審上訴須以判決違背法令為理由。"],
["第四編抗告","403","不服裁定","法院作成一項裁定。","當事人對任何裁定都不能抗告。","除有特別規定外，當事人得對法院裁定向直接上級法院抗告。"],
["第五編再審","420","新事證","有罪確定後發現一段足以動搖認定的錄影。","判決前已存在的錄影絕不可能算新證據。","確定前已存在而未及調查斟酌的資料也可能符合新事證，仍須達法定改判門檻。"],
["第六編非常上訴","441","非常上訴","判決確定後發現審判違背法令。","辯護人可直接向最高法院提起非常上訴。","法定提起人是最高檢察署檢察總長，向最高法院提起。"],
["第七編簡易程序","449","簡易處刑","被告沒有自白，但現有證據已足認定犯罪。","只要沒有自白就絕不可能適用簡易程序。","依偵查中自白或其他現存證據已足認定犯罪，得依法聲請簡易處刑，仍受刑度等限制。"],
["第七編之一協商程序","455-2","協商合意","檢辯正在討論協商程序。","檢察官可以強制被告協商。","法定範圍內須經法院同意，在審判外協商，須有合意及被告認罪才得聲請協商判決。"],
["第七編之二沒收特別程序","455-12","第三人財產","法院可能沒收被告以外第三人的財產。","第三人絕無聲請參與的機會。","財產可能被沒收的第三人得在最後事實審言詞辯論終結前聲請參與沒收程序。"],
["第七編之三被害人訴訟參與","455-38","被害人參與","被害人希望正式參與訴訟。","所有案件一經報案便自動取得訴訟參與人身分。","適用法定案件及聲請人範圍，應在法定階段向法院聲請參與。"],
["第八編執行","456","執行時點","法院已作成裁判。","任何裁判都須等確定後才可執行，毫無例外。","保安處分另論。其餘裁判原則於確定後執行，法律另有特別規定者除外。"],
["第九編附帶民事訴訟","487","附帶求償","被害人因犯罪直接受有損害。","被害人只能另訴，絕不能附帶請求賠償。","因犯罪受損害者得在刑事程序附帶向被告及依法負賠償責任者請求回復損害。"]
];
const court='https://cons.judicial.gov.tw/docdata.aspx?fid=100&id=';
const paper='https://publication.iias.sinica.edu.tw/52517022.pdf#page=3';
const single=n=>'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno='+n;
const groups={evidence:'卷證',law:'刑訴法',practice:'實務',theory:'學說'};
const tracks={...courses,cases:['裁判研習'],theory:['學說攻防'],general:['總則・強制處分',0,15],proof:['證據與裁判',15,22],first:['第一審',22,28],appeal:['上訴與非常救濟',28,35],special:['特別程序與執行',35,41]};
export function teaching(data,key){
 const {deck,scenes}=data;
 data.track=Object.hasOwn(tracks,key)?key:'route';
 const [label,start,end]=courses[data.track]?[courses[data.track]]:tracks[data.track];
 data.label=label;
 add('cr4','practice','釋字582・詰問權','司法院解釋','共同被告於他人案件具證人性質。合併審判不消滅詰問保障。',court+310763);
 function add(id,group,name,origin,desc,url){
   deck[id]={id,group,name,origin,desc,url,category:groups[group]+'・要旨',art:group==='practice'?'scales':'book'};
 }
 syllabus.forEach(([chapter,n,title,,,desc],i)=>add('l'+i,'law','§'+n+' '+title,chapter,desc,single(n)));
 add('hearsay','law','§159-3 例外','第十二章證據・第一節通則 第4款','無正當理由拒絕陳述時，還要證明先前警詢具有特別可信情況及必要性。',single('159-3'));
 add('weight','law','§155 證明力','第十二章證據・第一節通則','有證據能力不代表內容可信。法院評價證明力仍應遵守經驗及論理法則。',single(155));
 add('burden','law','§161 舉證責任','第十二章證據・第一節通則','檢察官須就犯罪事實負舉證責任並指出證明方法。',single(161));
 add('acquit','law','§301 無罪判決','第二編・公訴・審判','不能證明被告犯罪或行為不罰時，應諭知無罪。',single(301));
 add('debate','law','§289 言詞辯論','第二編・公訴・審判','調查證據後，依序由檢察官、被告、辯護人辯論事實及法律。',single(289));
 add('p737','practice','釋字737・羈押資訊','司法院・解釋文','偵查羈押審查原則上應使被告與辯護人及時獲知具體理由及有關證據。限制須有保護證人等正當事由。',court+310918);
 add('p752','practice','釋字752・初次有罪','司法院・解釋文','一審無罪、二審首次改判有罪，應給予至少一次上訴救濟機會。',court+310933);
 add('p762','practice','釋字762・卷證資訊','司法院・解釋文','審判中被告即使已有辯護人，仍有適時獲知卷證資訊的權利，不等於無限制取走原卷。',court+310943);
 add('p14','practice','112年憲判字第14號','憲法法庭・主文與理由','曾參與確定裁判的法官應迴避該案再審及非常上訴程序。發回更審的同審級裁判不當然屬前審。','https://cons.judicial.gov.tw/docdata.aspx?fid=38&id=351424');
 add('huang','theory','黃朝義・自白補強','〈自白與補強法則〉頁128–147','自白出於自由意志，不保證內容真實。仍須檢查獨立於自白的資料能補強哪些犯罪事實。','https://www.tps.moj.gov.tw/media/372098/%E8%87%AA%E7%99%BD%E8%88%87%E8%A3%9C%E5%BC%B7%E6%B3%95%E5%89%87-p128-147.pdf#page=12');
 add('lin','theory','林鈺雄・形式說','《刑事訴訟法》上冊，第9版，頁560–564（2019）・轉引下文註2','以程序上共同被告的身分為出發點，不能只因實體上可能共犯便認為必然是形式共同被告。',paper);
 add('hsu','theory','許澤天・形式與實質','〈共同被告陳述與嚴格證明〉頁172–187（2017）・轉引下文註2','兼採形式與實質共同被告概念，討論範圍不以形式上同案為限。',paper);
 const isRoute=buildRoute(data,add,single);
 if(isRoute)return organizeRecords(data);
 const practice=[
 ['cr4','兩名共同被告曾面對面對質。','有過對質，辯方就不再享有詰問保障。','對質和詰問能相互替代嗎？',['l26']],
 ['p737','偵查庭正審查羈押聲請，未指出保密風險。','只要說偵查不公開，就能隱去全部聲押理由。','辯方如何有效爭執羈押依據？'],
 ['p762','被告在審判中已經委任律師。','律師能閱卷，被告本人就沒有卷證資訊權。','律師閱卷能完全取代本人獲知資訊嗎？'],
 ['p752','本案一審無罪，二審首次改判有罪。','即使是第一次判有罪，也可完全剝奪上訴機會。','初次有罪應有幾次上訴救濟機會？'],
 ['p14','甲法官參與原確定裁判，又分到同案再審。','因為不是普通上訴，所以他無須迴避。','原裁判者能否審查自己的確定裁判？']
 ];
 const theory=[
 ['huang','被告出於自由意志認罪。','自白只要出於自由意志，就不再需要補強。','任意性與真實性如何區分？',['l16']],
 ['lin','兩人涉嫌共同犯案，但從未合併訴訟。','依形式說，只要涉嫌共犯就當然是形式共同被告。','形式說關心的是哪一種身分？'],
 ['hsu','兩名嫌疑人分案受審。','學說一致認為共同被告概念只限形式上同案。','哪一位學者兼採形式與實質概念？']
 ];
 for(const [n,fact,claim,ask] of [
 [0,'原審已命具保並限制住居。','較輕措施有效時仍應優先羈押以防萬一。','保全目的如何決定干預強度？'],
 [1,'另案事實獨立且僅有移送併辦函。','相牽連就等於同一訴訟客體。','應追加起訴還是併案處理？'],
 [2,'檢方主張審判外證言有傳聞例外。','一有例外就不用再考慮法庭上的詰問保障。','證據資格和有效防禦是否必然重合？'],
 [3,'偵查筆錄內部分以其他身分作成。','即使當時依法應具結卻未具結，也可不問身分一律類推例外。','先檢查哪一項排除規則？'],
 [4,'僅同意查看特定檔案。','自願解鎖意味無限期授權搜尋所有資料。','同意的目的與範圍為何？'],
 [5,'先前取證違法，後續又單獨合法取得新資料。','時間在後的證據都必然受污染。','是否出自獨立來源？'],
 [6,'執行人員獲准進屋尋人。','尋人的授權也涵蓋以蒐證為目的翻查所有小容器。','干預目的有無改變？'],
 [7,'檢方禁止辯護人筆記。','審判可辯論，就不必在偵查保障實質協助。','哪個階段已需要有效防禦？']
 ])theory.push(['a'+n,fact,claim,ask]);
 const more={15:['burden'],16:['huang'],26:['cr4']};
 const tasks=data.track==='cases'?practice:data.track==='theory'?theory:syllabus.slice(start,end).map(([chapter,n,title,fact,claim],i)=>['l'+(start+i),fact,claim,'關於「'+title+'」，請指出這個結論的法律依據。',more[start+i]]);
 const trials=tasks.map(([id,fact,claim,ask,also=[]],i)=>{
   const ev=deck[id],target=[1,2,0,2,1,0,1][i%7],success=ev.name+'｜'+ev.desc;
   const lines=[fact,'請法院就此爭點聽取雙方意見。'];lines.splice(target,0,claim);
   return {type:'trial',speaker:'檢察官',title:label+' '+(i+1)+'／'+tasks.length,target,ans:[id,...also],success,
    statements:lines.map((text,j)=>({text,pressQ:j===target?ask:'這句是在說明案情，還是提出法律結論？',pressA:j===target?'我的主張是「'+claim+'」請辯方指出依據。':'這句僅供交代背景與程序。',contradictionHint:j===target?ask:'找出檢方下法律結論的句子。'})),
    hint:fact+'　從「'+groups[ev.group]+'」找出可反駁檢方的依據。',fbOk:'審判長：'+success,fbNg:'這項引用沒有直接回應本題。'+ask};
 });
 data.scenes=[{type:'story',speaker:'審判長',title:label,text:'每回合都是獨立的模擬情境。請逐句追問檢方，對錯誤主張提出異議，從卷宗引用'+groups[deck[tasks[0][0]].group]+'。法源用於法律論證，不能代替犯罪事實的證明。',btn:'開始攻防'},...trials,{type:'criminalJudgment',title:'研習完成'}];
 return organizeRecords(data);
}


const chapterUrl=i=>'https://laws.gov.taipei/Law/LawSearch/LawChapterArticle/FL001445?chapterno='+(i+1);
const link=(url,title)=>`<a style="color:#93e2e3;text-decoration:underline" href="${url}" target="_blank" rel="noopener">${title} ↗</a>`;
function lawShelf(){
 return `<details style="margin:8px 0;color:#f2d59c"><summary style="cursor:pointer">法典查閱　／　全條文・分章・條號</summary>
 <div style="max-height:33dvh;overflow:auto;background:#131722;padding:10px;font-size:14px;line-height:2">
 ${link('https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=C0010001','刑事訴訟法全文')}　${link('https://laws.gov.taipei/Law/LawSearch/LawChapter/FL001445','編章目錄')}
 <form action="https://law.moj.gov.tw/LawClass/LawSingle.aspx" target="_blank" rel="noopener" method="get">
 <input type="hidden" name="pcode" value="C0010001"><label>第 <input style="width:94px;color:#111;padding:3px" name="flno" placeholder="例 158-4" required pattern="[0-9]{1,3}(-[0-9]{1,2})?"> 條 </label><button class="arcade-secondary" type="submit">查原文 ↗</button></form>
 ${syllabus.map(([name],i)=>'<div>'+link(chapterUrl(i),name)+'</div>').join('')}</div></details>`;
}
export function criminalMenu(){
 const saved=getProgress();
 const item=(key,name,sub)=>`<button data-action="criminal" data-arg0="${key}"><small>${sub}</small><b>${name}　›</b></button>`;
 return `<section class="academy64"><style>
 .academy64{background:linear-gradient(125deg,#241920,#101522 60%);color:#ffefd5;padding:clamp(12px,3vw,32px);text-align:left;border:1px solid #ae874b}
 .academy64 header{display:flex;justify-content:space-between;align-items:center;gap:8px}
 .academy64 h2{font-size:clamp(24px,4vw,42px);font-weight:950;letter-spacing:.08em}
 .academy64 h3{margin:18px 0 8px;color:#ffcd7d;font-size:15px;letter-spacing:.13em}
 .academy64 .sets64{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:8px}
 .sets64 button{position:relative;text-align:left;border-left:4px solid #cd9b57;background:#302c37;padding:12px;cursor:pointer;line-height:1.5}
 .sets64 button:is(:hover,:focus-visible){background:#623044;outline:2px solid #ffce74}
 .sets64 small,.academy64 header small{display:block;color:#ecc994;font-size:12px;font-weight:700}
 .sets64 b{font-size:17px}
 .sets64.lead button{min-height:128px;background:linear-gradient(90deg,#161423 5%,#181524e8 48%,#19122026),url(assets/defense61.webp) 0 20% / 200% auto;border-color:#fe5471}
 .sets64.lead button:nth-child(2){background-position:100% 22%;border-color:#60c4ce}
 .sets64.lead button:is(:hover,:focus-visible){filter:brightness(1.25)}
 .sets64.lead b{font-size:22px;text-shadow:1px 1px 4px black}
 </style><header><div><small>CRIMINAL PROCEDURE　／　DEFENSE</small><h2>刑事訴訟法</h2></div><button class="arcade-secondary" data-action="showRoleSelect">‹ 返回主選單</button></header>
 <h3>選擇子模式</h3>
 <div class="sets64 lead">${item('force','強制處分','拘捕・搜索・聲押')}${item('evidence','證據法庭','數位證據・供述・詰問')}</div>
 <div class="sets64" style="margin-top:8px">${item('route','全流程演練','從偵查到執行　／　67 關')}${saved.i>0?item('resume','接續全流程','本機進度　'+Number(saved.score||0)+' 分'):''}</div>
 <div class="sets64" style="margin-top:8px">${item('cases','裁判研習','憲法法庭・實務見解')}${item('theory','學說攻防','學者觀點・爭點比較')}</div>
 <style>.academy64 .pick64{margin-top:8px;background:#272637;border-left:4px solid #60c4ce;padding:12px}.pick64 summary{cursor:pointer;font-size:17px;font-weight:bold}.pick64 summary small{color:#ecc994;font-size:12px}.pick64[open] summary{margin-bottom:12px}</style>
 <details class="pick64"><summary>程序選章　<small>10 章・依訴訟進度練習</small></summary>
 <div class="sets64">${phases.map((n,i)=>item('unit'+i,n,'CH. '+String(i+1).padStart(2,'0'))).join('')}</div>
 </details><details class="pick64"><summary>法條研習　<small>5 組・依刑訴法編章練習</small></summary><div class="sets64">${['general','proof','first','appeal','special'].map(k=>item(k,tracks[k][0],'編章練習')).join('')}</div></details>
 ${lawShelf()}<p style="font-size:12px;color:#c9bfbf">案情與對話經改寫，變例另標。各案分開判斷。法條卡為教學摘要，完整條文請查法典。全流程在本機換關時保存。</p></section>`;
}
export function teachingHint(m,record=false){
 const s=m.cur;
 if(s.type!=='trial'||m.gameover||m.res?.ok)return '';
 const focus=s.statements[s.target].pressQ;
 const tabs=[...new Set(s.ans.map(id=>groups[m.deck[id].group]))].join('」或「');
 const action=record?'對照下方爭議句，找出能直接反駁它的資料。':'逐句查看檢方陳述，對可疑的一句按「追問檢方」，再選「異議！出示卷證」。';
 return `<aside aria-label="教學提示" style="margin:8px 0;padding:8px 12px;border-left:3px solid #ffcf58;background:#172239;color:#eff6ff;line-height:1.55;font-size:14px;text-align:left">
 <strong style="color:#ffda79">教學提示 · ${s.record.label}</strong>
 <div>${focus}</div>
 <small>出示後會自動對應爭議句，不必先切換陳述。</small>
 <details><summary style="cursor:pointer;color:#96e6ff">下一步怎麼做？</summary>${action} 可從「${tabs}」找線索。</details></aside>`;
}

export function schoolHeader(m){
 const s=m.cur;
 return `<div style="padding:8px;color:#ffdea1"><button class="arcade-secondary" data-action="criminalMenu">‹ 返回子模式</button>　${s.title}　·　${m.score}/${m.scenes.filter(s=>s.type==='trial').length*10}
 <div style="color:#d4c3ac;font-size:12px;margin-top:6px">${s.source?link(s.url,s.source):m.label}　／　教學改編</div></div>`;
}
export function recap(m){
 const wrong=new Set(m.miss||[]);
 return `<section style="padding:12px;color:#f4dfba;text-align:left"><h3>庭後複習　／　曾失誤 ${wrong.size} 題</h3>${m.scenes.map((s,i)=>s.type!=='trial'?'':`<details style="padding:8px;border-bottom:1px solid #58414b"><summary style="cursor:pointer">${wrong.has(i)?'◆ ':''}${s.title}</summary><p>${s.statements[s.target].text}</p><p style="color:#a6e5d4">${s.success}</p>${s.url?link(s.url,s.source):''}　${s.ans.map(id=>link(m.deck[id].url,m.deck[id].name)).join('　')}</details>`).join('')}</section>`;
}

export function teachingRecord(m){
 const ev=m.deck[m.recordBag[m.selectedSlot]];
 const pack=m.cur.record;
 const button=(act,arg,name,on)=>`<button data-action="${act}" data-arg0="${arg}" aria-pressed="${on}" style="padding:8px;border-radius:5px;background:${on?'#ffcf58;color:#181326':'#27334a;color:#f6f3eb'};font-size:14px;font-weight:bold">${name}</button>`;
 return `<div role="dialog" aria-label="刑事卷宗" style="position:fixed;inset:0;z-index:9999;background:#070913e8;display:grid;place-items:center;color:#eee">
 <section style="width:min(96vw,780px);max-height:94dvh;overflow:auto;background:#121728;border:2px solid #e9b74a;border-radius:12px;padding:12px;text-align:left">
 <div style="font-weight:800;color:#ffcf58;font-size:15px;margin-bottom:8px">本節卷宗　／　${pack.label}</div>
 <header style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">${pack.tabs.map(id=>button('switchRecordTab',id,groups[id]+' '+pack.groups[id].length,id===m.recordTab)).join('')}<button style="margin-left:auto;color:#ffabb9" data-action="closeRecord">關閉 ×</button></header>
 ${teachingHint(m,true)}
 <article style="margin:10px 0;line-height:1.55;font-size:14px"><small style="color:#c3cce0">${ev.category} ／ ${ev.origin}</small>
 <h3 style="font-size:18px;font-weight:900;color:#ffcf58">${ev.name}</h3>${ev.desc}<br>
 <a style="color:#81deef" target="_blank" rel="noopener" href="${ev.url}">查閱出處 ↗</a>　<a style="color:#81deef" target="_blank" rel="noopener" href="https://laws.gov.taipei/Law/LawSearch/LawChapter/FL001445">刑訴法全編章 ↗</a></article>
 ${m.recordReadOnly?'':`<div style="font-size:13px;color:#ffdab2;padding-bottom:8px">反駁目標 · 第 ${m.cur.target+1} 句「${m.cur.statements[m.cur.target].text}」</div>`}
 <input ${m.recordBag.length<6?'hidden':''} aria-label="搜尋卷宗" data-record-search placeholder="搜尋本節條號或關鍵字" style="width:100%;padding:7px 10px;background:#080f20;border:1px solid #566581;color:white;margin-bottom:6px;border-radius:6px">
 <style>.recordItems[data-count="0"]:before{content:"未找到資料，請換個關鍵字。";color:#ffd27c}.recordItems button[hidden]{display:none!important}</style>
 <div class="recordItems" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:5px;overflow:auto;max-height:30dvh">${m.recordBag.map((id,i)=>button('selectEvidenceSlot',i,m.deck[id].name,i===m.selectedSlot)).join('')}</div>
 ${m.recordReadOnly?'':`<button style="margin-top:10px;padding:10px;width:100%;font-weight:900;background:#b72749;color:white;border-radius:5px" data-action="presentSelectedEvidence">${ev.group==='evidence'?'出示':'引用'}「${ev.name}」</button>`}
 </section></div>`;
}
