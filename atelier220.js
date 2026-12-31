import {build} from './room220.js'
import {wheel205} from './assets/js/views/Wheel212.js'
const $=s=>document.querySelector(s)
let room,log,path,phase,mistakes,checked,receipt
const choice=(host,label,act)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(b.isConnected)act()};host.append(b)
}
const add=(name,desc)=>{log.set(name,{name,desc});$('#memo').textContent='卷宗 '+log.size}
const refs=ids=>{let host=$('#law');host.replaceChildren();for(const id of ids){const a=document.createElement('a');a.textContent='刑訴 §'+id;a.target='_blank';a.rel='noopener';a.href='https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno='+id;host.append(a)}}
function face(i){
 room.hideActor(i==null?-1:i%3);const host=$('#portrait');host.replaceChildren()
 if(i==null)return
 host.append(room.sheets[i])
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)host.animate([{opacity:.15,translate:'5% 0'},{opacity:1,translate:'0 0'}],{duration:245,easing:'ease-out'})
}
function talk(i,title,text,actions=[['回到現場',field]],ids=[]){
 room.pause(true);$('#hud').hidden=true;$('#stage').hidden=false;face(i)
 $('#talk strong').textContent=title;$('#line').textContent=text;$('#options').replaceChildren()
 for(const [name,fn] of actions)choice($('#options'),name,fn)
 refs(ids);$('#talk').scrollTop=0
}
const names={cop:'拘提紀錄',lin:'沈杭陳述',sis:'使用關係',slip:'買家匯款單',press:'校樣紀錄'}
function next(){
 if(!path)return ['cop','lin','slip','sis'].find(k=>!log.has(names[k]))||'door'
 return !room.open?'door':!checked?'press':!room.pulled?'drawer':'proof'
}
function field(){
 room.hideActor(-1);$('#stage').hidden=true;$('#hud').hidden=false
 const n=next();room.aim(n)
 $('#goal').textContent=({cop:'找林澄核對執行依據',lin:'詢問沈杭，確認工作室由誰使用',slip:'檢視茶几上的報案資料袋',sis:'向沈岑確認工作室權限',door:'到青色門前決定如何進行搜索',press:'進入工作室，檢查左邊的校樣台',drawer:'找窗下書桌的黃銅把手',proof:'低頭查看拉開的抽屜'})[n]
 $('#loc b').textContent=room.open?'02':'01'
 room.pause(false)
}
function folder(title,html,buttons=[],back=field){
 const d=$('#folder');room.pause(true);d.innerHTML='<small>FIELD FILE　／　17</small><h2>'+title+'</h2>'+html
 const shut=()=>{d.close();back()}
 for(const [label,fn] of buttons)choice(d,label,()=>{d.close();fn()})
 choice(d,'收起',shut);d.oncancel=e=>{e.preventDefault();shut()};d.showModal();d.scrollTop=0
}
function note(){
 folder('現場卷宗',[...log.values()].map(x=>'<article><strong>'+x.name+'</strong><p>'+x.desc+'</p></article>').join('')+'<p>拖曳畫面轉向，搖桿或 WASD 走動。點人物、物件或按 E 調查。環顧或 Q 轉向下一個調查目標。平面圖可快速移動。</p>',[['重新開始',()=>confirmRestart()]])
}
function confirmRestart(){talk(null,'重新調查','這會清除本次案件紀錄。',[['保留紀錄',field],['重新開始',start]])}
function map(){
 const x=155+room.p.x*30,y=312+room.p.z*28
 folder('林蔭街 17 號　／　現場平面圖','<svg viewBox="0 0 310 448"><g stroke="#ffda75" stroke-width="4" fill="#222847"><rect x="35" y="32" width="240" height="392"/><path d="M35 200H179M227 200H275"/></g><g fill="#987465"><rect x="60" y="70" width="57" height="31"/><rect x="147" y="59" width="109" height="36"/><rect x="41" y="268" width="40" height="97"/><rect x="100" y="315" width="52" height="32"/></g><g fill="white" font-size="13" text-anchor="middle"><text x="88" y="90">校樣台</text><text x="200" y="81">書桌</text><text x="150" y="140">工作室</text><text x="203" y="193">'+(room.open?'已開門':'門')+'</text><text x="150" y="292">客廳</text><text x="125" y="336">茶几</text><text x="95" y="246">沈杭</text><text x="150" y="246">林澄</text><text x="242" y="246">沈岑</text></g><circle r="9" fill="#66ffe3" stroke="white" cx="'+x+'" cy="'+y+'"/></svg><p>藍點是你目前的位置。選擇要移動到的地方。</p>',[['客廳入口','entry'],['門前','door'],...(room.open?[['校樣台前','press'],['書桌前','desk']]:[])].map(([t,k])=>[t,()=>{room.jump(k);field()}]))
}
function paper(title,stamp,copy,go,close=field){
 folder(title,'<div class="paper">'+(stamp==='17 / 30'?'<div class="detail"></div>':'')+'<b>'+stamp+'</b><p>'+copy+'</p></div>',[go],close)
}
function warn(key,text,ids,retry){
 mistakes.add(key);talk(3,'林澄　／　'+key,text,[['重新判斷',retry]],ids)
}
function use(id){
 if(['press','shelf','drawer','proof','pc'].includes(id)&&(!room.open||room.p.z> -4.25))return talk(null,'門檻','先走進工作室，或從平面圖移動到桌邊。')
 switch(id){
 case 'cop':
  add(names.cop,'16:10 依法持拘票在客廳拘提沈杭。已有員警近身控制，無法跨房接觸書桌。')
  return talk(0,'林澄　／　司法警察','「沈杭已經在客廳被拘提了。這張是拘票。我們還沒搜過裡面的工作室，屋裡也沒有第三個嫌疑人。」',[['詢問急迫情況',urgent],['記入卷宗',field]])
 case 'lin':
  add(names.lin,'沈杭在客廳，無工作室鑰匙，拒絕代為同意。否認出售重複編號的版畫。')
  return talk(1,'沈杭　／　涉嫌詐欺','「十七號我只賣過一次。有人拿同一張照片冒名收款，關我什麼事？印刷間是我姊租的，只有她有鑰匙。」',[['追問編號',()=>talk(4,'沈杭','「每張都是手寫編號！你們要找，就找右下角那個月台印記。我沒權讓你們搜她的房間。」')],['結束詢問',field]])
 case 'sis':
  add(names.sis,'沈岑是工作室唯一承租、管理人。沈杭不能自由進出。租約和鑰匙已核對。')
  return talk(2,'沈岑　／　版畫師','「那間房我單獨承租，平常都鎖著。你看，這是租約。有人說我弟拿同一個編號賣給兩個人？」',[['確認她的意思',()=>talk(5,'沈岑','「我願意聽你們說要找什麼。可別把我讓你們進客廳當成同意搜工作室。電腦裡都是客戶的稿件。」')],['記下租用關係',field]])
 case 'slip':
  return paper('檔案 01 ／ 被害人提供','已收件','《末班夜車》　限量三十張\n許小姐　6 月 2 日　18,000 元\n陳先生　6 月 5 日　18,000 元\n兩張匯款單的備註均為「17 / 30」。附圖可見相同月台印記。',['比對兩筆交易',()=>{add(names.slip,'不同買家分別匯款購買同一編號 17/30，均附月台印記照片。');field()}])
 case 'print':return talk(null,'牆上的《末班夜車》','山脊上方的紅日、藍色列車，和買家附圖一樣。這張右下方只有「展示用」，沒有版次。')
 case 'door':return next()==='door'?doorChoice():talk(null,'工作室　／　尚未進入','門只開了一條縫。先把客廳的執行紀錄、交易資料與兩位當事人的說法核對清楚。')
 case 'pc':return warn('電磁紀錄','「我們找的是紙本校樣與版畫。主機在桌上，不代表能查它裡頭的檔案。沒有其他依據，先別開機。」',[128,'131-1'],field)
 case 'shelf':return talk(null,'工作室　／　書架','架上有攝影集與客戶的封套，沒有資料顯示與本案相關。這次先保留原狀。')
 case 'press':return paper('校樣台 ／ 印製表','樣張','《末班夜車》\n16 / 30　印一次　6 月 1 日\n17 / 30　印兩次　6 月 2、5 日\n18 / 30　印一次　6 月 6 日\n註記　重印品移至窗下書桌。',['抄錄版次和日期',()=>{checked=true;add(names.press,'第十七號重印一次，兩次日期與匯款日相符。僅抄錄，未扣押印製表。');field();room.face(room.pulled?'proof':'drawer')}])
 case 'drawer':
  room.pull();field();room.face('proof');return
 case 'proof':return inspect()
 }
}
function urgent(){talk(0,'林澄　／　通聯紀錄','「沒有追人、屋內犯罪或即將滅證的具體跡象，也沒有檢察官指揮緊急搜索。單憑擔心證物被藏起來，能直接進去嗎？」',[['記錄現況',()=>{add('通聯紀錄','沒有急迫滅證事實，亦未受指揮逕行搜索。');field()}]],[131])}
function doorChoice(){
 talk(0,'林澄　／　門前','「茶几就在他旁邊，印刷桌卻隔著這扇門。接下來，你打算依什麼進去？」',[['徵詢沈岑',consent],['報請檢察官聲請搜索票',warrant],['主張附帶搜索',over],['考慮緊急搜索',emergency],['退回客廳',field]])
}
function emergency(){warn('急迫性','本案只有重複匯款資料。沒有可供逕行搜索的現場情形，也欠缺非迅速搜索、二十四小時內即有滅證等危險的相當理由。司法警察不能僅憑猜測自行援用第 131 條第 2 項。',[131],doorChoice)}
function consent(){
 talk(5,'沈岑　／　工作室門口','「你們可以先解釋範圍嗎？如果我說不，你們就會把我弟關起來嗎？」',[['出示證件，說明可拒絕及搜索範圍',()=>talk(2,'沈岑','「我知道可以拒絕，沒有人逼我。我同意你們看校樣台和窗下書桌的紙本，也包括抽屜。電腦不行。我會在旁邊看。」',[['將自願同意及範圍記入筆錄',()=>enter('consent')],['不做筆錄就進入',()=>warn('同意筆錄','出示證件之外，執行人員還要把當事人的同意意旨記在筆錄中。',['131-1'],consent)]])],['以羈押施壓',()=>warn('同意自願性','不能用是否羈押家人交換同意。停止施壓，改走聲請搜索票程序。',['131-1'],warrant)],['改走持票程序',warrant]])
}
function warrant(){
 paper('17:20　法院核發 ／ 教學節錄','法官簽發','詐欺案　沈杭\n範圍　林蔭街 17 號後側工作室\n標的　末班夜車紙本校樣、版畫\n有效期間　本日 17:00 至 18:00（日沒前）\n執行後交還。未列電磁紀錄。',['返回現場',()=>talk(0,'林澄　／　17:24','「現在還在有效期間，沈岑在門口。要請她進來嗎？」',[['向沈岑出示搜索票，請她在場',()=>enter('warrant')],['搜完再給她看',()=>warn('在場及出示','本案工作室管理人在場。應命其在場，執行時向她出示搜索票。',[145,148],warrant)]])],doorChoice)
}
function over(){talk(5,'沈岑　／　異議','「我不同意！他連門把都碰不到，為什麼拘提他就能搜我的印刷間？」',[['停止，重新確認依據',doorChoice],['仍以附帶搜索進入，記下異議',()=>enter('over')]])}
const basis={consent:['同意筆錄','16:18 出示證件，沈岑自由同意檢查校樣台及書桌含抽屜的紙本，排除電腦。已記明筆錄。'],warrant:['搜索票與執行筆錄','17:24 向在場管理人出示法官簽發之有效搜索票，限工作室內紙本校樣、版畫。'],over:['現場測繪圖','沈杭已在客廳被控制，距書桌逾六公尺，隔門且無鑰匙。沈岑明確拒絕，無搜索票或急迫事由。']}
function enter(k){
 path=k;add(...basis[k]);room.jump('door');room.door();field()
 $('#goal').textContent='走過門檻，查看左側校樣台　／　也可用平面圖'
}
function inspect(){
 paper('抽屜內側　／　未移動','17 / 30','兩張列車版畫疊在一起。右下角都是 17 / 30，均有月台印記。底下另有私人信件。',['比對印製表',()=>{if(!checked)return talk(null,'缺少比對資料','只看版次無法核對印製日期。先去左側校樣台查看印製表。',[['轉向校樣台',()=>{field();room.face('press')}]])
 talk(0,'林澄　／　確認扣押範圍','「重印日期與兩筆匯款一致。這兩張可能是證物。底下還有一封家書，要放進同一袋嗎？」',[['記錄原位，扣押兩張版畫',seal],['連私人信件一起帶走',()=>warn('扣押範圍','家書未見與案件相關，也無其他應扣押依據。不要把抽屜裡所有東西都帶走。',[133],inspect)],['保留原狀再檢查',field]])}])
}
function seal(){
 talk(null,'證物桌　／　A-17','《末班夜車》紙本版畫兩張，均標有 17 / 30。發現於後側工作室窗下書桌抽屜。',[['分標 A、B，封緘並蓋印',()=>{receipt=path==='warrant'?'17:36':'16:32';paper('扣押收據　／　草稿','A-17',receipt+'　持有人　沈岑\n扣押物　末班夜車版畫兩張\n分件標記　A-17-A、A-17-B\n封緘完成，執行機關蓋印。',['交給持有人沈岑',finish],seal)}],['只拍一張照片就帶走',()=>warn('保管與收據','扣押物要封緘或加其他標識並蓋印，另應製作詳列品名的收據交付。',[139],seal)]])
}
function finish(){
 add('扣押收據',receipt+' 交沈岑。僅扣押兩張編號相同的版畫，分件封緘、蓋印。未取走電腦和家書。')
 talk(2,'沈岑　／　離開前','「這張收據我收到了。可是兩張編號相同，不代表我弟就知道重印的事。你們會查清楚吧？」',[[path==='warrant'?'向核票法院陳報結果並交還搜索票':'完成搜索扣押筆錄',()=>{if(path==='warrant')add('陳報紀錄','已向核票法院陳報執行結果並交還搜索票。');court(0)}]],path==='warrant'?[128,'132-1',139]:[139])
}
const testimony={
 consent:['我是當天的執行員警。','沈岑說，連電腦檔案都可以查。','最後我們只帶走了兩張紙本。'],
 warrant:['第一次到場只有拘票。','我們第二次到場時，沈岑人在門口。','法院核准我們搜整棟房屋。'],
 over:['拘提是在客廳完成的。','當時沈杭伸手就能碰到工作室的書桌。','我在抽屜裡看到兩張同版次的畫。']
}
function court(n){
 phase=n;document.body.classList.add('court')
 talk(0,'證人席　／　林澄　　'+(n+1)+' · 2',n?'「你問我有沒有把印製表帶回去？我記得整理證物袋時……」':'數週後，你改以辯護人身分核實筆錄。從左輪選取現場紀錄，對矛盾的證詞發射。可先暫停再選取。',[['進入詰問',trial],['翻閱紀錄',()=>folder('辯方卷宗',[...log.values()].map(x=>'<article>'+x.name+'<p>'+x.desc+'</p></article>').join(''),[],()=>court(n))],['離開案件',()=>folder('離開案件？','<p>離開後本次紀錄將清除。</p>',[['確認離開',exit]],()=>court(n))]])
}
function trial(){
 const n=phase,lines=n?['兩張畫都標了十七號。','印製表也封在同一個袋子裡。','沈岑收下了收據。']:testimony[path]
 const correct=n?['扣押收據','校樣紀錄']:[basis[path][0]]
 const items=[...log.values()].filter(v=>['拘提紀錄','買家匯款單','校樣紀錄','扣押收據',basis[path][0]].includes(v.name))
 if(n)items.splice(2,0,items.pop())
 const isHit=(_,d)=>correct.includes(items[d].name)
 document.body.classList.add('trial')
 const stop=()=>document.body.classList.remove('trial')
 wheel205(document.body,{title:'第十七張夜車',items,context:'沈杭在客廳被拘提。請核實整個搜索扣押過程。',ask:n?'哪些東西真的被帶走？':'核對進入工作室的依據與範圍。',backLabel:'回卷宗',
 sequence:lines.map((text,i)=>({text,seat:0,speaker:'林澄',target:i===(!n&&path==='warrant'?2:1)})),isHit,
 classic:()=>{stop();court(n)},submit:d=>{
  stop()
  if(!isHit(null,d)){mistakes.add('卷證比對');return talk(null,'審判長','這份紀錄還無法推翻剛才的說法。'+items[d].desc,[['重新詰問',trial],['回到卷宗',()=>court(n)]])}
  talk(3,'林澄　／　更正證詞',n?'「對……印製表只抄了日期。封起來的是畫，兩張。收據上也是這樣寫的。」':{warrant:'「我說得太廣了。票上只列了工作室裡的版畫和校樣。」',consent:'「筆錄上寫的是紙本。她有特別交代電腦不能碰。」',over:'「我記錯了，他能碰到的是茶几。那張書桌在另一個房間。」'}[path],[[n?'法庭講評':'追問扣押經過',n?end:()=>court(1)]])
 }})
}
function end(){
 face(null)
 const bad=path==='over'
 talk(null,'審判長　／　'+({over:'門外的界線',warrant:'票載的房間',consent:'她同意的範圍'})[path],
 {over:'本案無票、未獲同意，也無急迫例外。被拘提人無法立即觸及隔間書桌，附帶搜索不能正當化本次侵入。嗣後扣押手續齊備也不能補正。除法律另有規定，證據能力仍要衡量人權保障及公共利益。',consent:'工作室由沈岑單獨管理。她自願同意，執行人員出示證件並記入筆錄。範圍限校樣台及書桌紙本，未及電腦。',warrant:'工作室由第三人使用。本案有買家照片、交易資料與具體存放線索支持聲請。第二次到場時，執行人員向在場管理人出示有效搜索票，在票載範圍內調查。'}[path]+'\n相同版次能支持調查重印經過，還不能單憑它認定沈杭有詐欺故意。',[['結案紀錄',summary],['實務研讀',practice]],bad?[130,131,'131-1','158-4']:path==='consent'?['131-1',133,139]:[122,128,145,148])
}
function practice(){
 folder('違法搜索後，證物一定排除嗎？','<article><strong>最高法院 93 年度台上字第 664 號</strong><p>法院須依個案比較程序侵害及公共利益。除了違規程度、執行人的主觀意圖、對防禦權的影響，也要看當時有無緊急或不得已的情況。</p></article><p>套入本案　'+(path==='over'?'沈岑當場表示反對。現場沒有具體滅證風險，執行人仍進入她專用的工作室。這些是支持排除的重要理由。法院仍須審查其他因素，不能因重印品真的存在就倒推搜索合法。':'假設執行員警進一步翻查私人電腦，應另查搜索依據與範圍，再分別檢驗數位資料及紙本證據的取得過程。')+'</p><a href="https://mojlaw.moj.gov.tw/LawContentExShow.aspx?id=B%2C93%2C%E5%8F%B0%E4%B8%8A%2C664%2C001&amp;media=print&amp;type=J1" target="_blank" rel="noopener">法務部　／　閱讀裁判要旨 ↗</a>',[],end)
}
function summary(){
 talk(null,'結案　／　第十七張夜車',basis[path][1]+'\n'+log.get('扣押收據').desc+'\n兩輪詰問完成　／　'+(mistakes.size?'曾修正　'+[...mistakes].join('、'):'無提示修正'),[['重回工作室門前',()=>{document.body.classList.remove('court');for(let k of [...log.keys()])if(!Object.values(names).slice(0,4).includes(k)&&k!=='案情摘要')log.delete(k);reset();room.jump('door');field()}],['重新調查',start],['離開',exit]],[133,139])
}
function reset(){room.reset();mistakes=new Set;path='';checked=false;$('#memo').textContent='卷宗 '+log.size}
function start(){
 $('#veil').hidden=true;document.body.classList.remove('court');log=new Map;reset()
 add('案情摘要','兩名買家都訂了同一張限量版畫。買家提供工作室寄件標籤和照片，指向林蔭街 17 號後側工作室。')
 field()
}
function exit(){if(parent!==window)parent.postMessage('atelier214-exit',location.origin);else location.href='./index.html?v=215'}
$('#exit').onclick=()=>folder('離開現場？','<p>離開會結束這次調查。</p>',[['離開案件',exit]])
$('#map').onclick=map;$('#memo').onclick=note
try{
 room=await build(use)
 $('#load').textContent='兩名買家，都付了第十七張版畫的錢。你是執行拘提的司法警察官。先與林澄核對現場，再決定能否進入工作室。'
 choice($('#load'),'16:10　開始調查',start)
 choice($('#load'),'查看三人立繪',()=>preview(0))
 choice($('#load'),'返回選單',exit)
}catch(e){console.error(e);$('#load').textContent='無法載入 3D 現場，請確認瀏覽器支援 WebGL 2 並重新載入。';choice($('#load'),'重新載入',()=>location.reload());choice($('#load'),'返回',exit)}

function preview(i){
 $('#veil').hidden=true
 const back=()=>{room.hideActor(-1);$('#stage').hidden=true;$('#hud').hidden=false;$('#veil').hidden=false}
 const j=i%3
 talk(i,['林澄　／　司法警察','沈杭　／　涉嫌詐欺','沈岑　／　版畫師'][j],[
 '「只有一張拘票。進工作室之前，我們還要確認一件事。」',
 '「第十七張？我只賣過一次。你有證據嗎？」',
 '「你看右下角。這個月台印記，是我親手刻的。」',
 '「等等……我得再對一次筆錄。剛才那句話，我要更正。」',
 '「不可能！你說兩張畫上都有我的簽名？」',
 '「請停下來。我答應讓你看版畫，沒答應你翻我的電腦。」'
 ][i],[[i<3?'受質問':'平時',()=>preview((i+3)%6)],['下一位',()=>preview((j+1)%3)],['回到開場',back]])
}
