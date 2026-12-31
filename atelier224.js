import {build} from './room224.js'
import {wheel205} from './assets/js/views/Wheel223.js'
const $=s=>document.querySelector(s)
const radio=new URLSearchParams(location.search).get('case')==='radio'
function changeCase(next){const url=new URL(location.href);url.searchParams.set('case',next);location.replace(url)}
import {score} from './score222.js'
const music=score($('#music'))
document.body.classList.toggle('radio222',radio)
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const cut=(el,from=1)=>{if(reduced.matches)return;el.getAnimations().forEach(a=>a.cancel());el.animate([{opacity:.3,translate:(from*2)+'vw 0'},{opacity:1,translate:'0 0'}],{duration:210,easing:'ease-out'})}
let room,log,path,phase,mistakes,checked,receipt
const choice=(host,label,act)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(b.isConnected)act()};host.append(b)
}
const add=(name,desc)=>{log.set(name,{name,desc});$('#memo').textContent='卷宗 '+log.size}
const refs=ids=>{let host=$('#law');host.replaceChildren();for(const id of ids){const a=document.createElement('a');a.textContent='刑訴 §'+id;a.target='_blank';a.rel='noopener';a.href='https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno='+id;host.append(a)}}
import {lesson} from './bench223.js'
const learned=new Set()
function teach(key){
 learned.add(key)
 $('#law').innerHTML=lesson(key)
}
function digest(){return '<details><summary>法條與裁判筆記　／　'+learned.size+'</summary>'+[...learned].map(lesson).join('')+'</details>'}
function guide(key,go,label){
 talk(null,'刑事訴訟法　／　程序指引','',[[label,go],['離開案件',()=>{if(confirm('離開將清除本次紀錄。'))exit()}]])
 teach(key)
}
function face(i){
 room.hideActor(i==null?-1:i%3);const host=$('#portrait');host.replaceChildren()
 $('#stage').dataset.speaker=i==null?'none':String(i%3);$('#stage').classList.toggle('reaction',i>=3);if(i==null)return
 host.append(room.sheets[i])
 cut(host,i%3===1?-1:1)
}
function talk(i,title,text,actions=[['回到現場',field]],ids=[]){
 room.pause(true);$('#hud').hidden=true;$('#stage').hidden=false;face(i)
 $('#talk strong').textContent=title;$('#line').textContent=text;$('#options').replaceChildren()
 for(const [name,fn] of actions)choice($('#options'),name,fn)
 const unit=({
 '沈杭　／　詢問前':'rights','林澄　／　門前':'door','沈岑　／　工作室門口':'consent','沈岑':'consent',
 '林澄　／　第三人的工作室':'request','林澄　／　提出聲請':'request','林澄　／　17:24':'show','沈岑　／　異議':'breach',
 '林澄　／　確認扣押範圍':'seize','證物桌　／　A-17':'seal','沈岑　／　離開前':'report','沈岑　／　校樣台':'weight',
 '證據調查　／　第三輪':path==='over'?'balance':'weight','唐禾　／　台方授權':'radio','唐禾　／　維修工單':'record',
 '閱卷　／　22:05':'night','原音譯文　／　22:12':'night','原音譯文　／　22:13':'stop','同步比對　／　22:16':'tape',
 '辯護意見　／　其餘不利陳述':'exclude','刑訴第 158 條之 2':'exclude','審判長　／　最後一問':'proof'
 })[title]
 if(unit)teach(unit);else refs(ids);$('#talk').scrollTop=0;cut($('#line'),-.45)
}
const names={cop:'拘提紀錄',lin:'沈杭陳述',sis:'使用關係',slip:'買家匯款單',press:'校樣紀錄'}
function next(){
 if(radio)return radioNext()
 if(!path)return ['cop','lin','slip','sis','print'].find(k=>!log.has(k==='print'?'展示版':names[k]))||'door'
 return !room.open?'door':!checked?'press':!room.pulled?'drawer':'proof'
}
function field(){
 const wasTalking=!$('#stage').hidden;if(wasTalking)cut($('#world'),0)
 room.hideActor(-1);$('#stage').hidden=true;$('#hud').hidden=false
 const n=next();room.aim(n);$('#travel').hidden=!room.open||!['press','drawer','proof','mic','pc','cop'].includes(n);$('#travel').textContent=n==='cop'?'回接待區':'前往調查點';$('#travel').onclick=()=>{room.jump(n==='cop'?'entry':n==='press'||n==='mic'?n:'desk');field()}
 $('#goal').textContent=radio?radioGoals[n==='cop'&&room.open?'review':n]:({print:'查看客廳右側牆上的展示版',cop:'找林澄核對執行依據',lin:'詢問沈杭，確認工作室由誰使用',slip:'檢視茶几上的報案資料袋',sis:'向沈岑確認工作室權限',door:'到青色門前決定如何進行搜索',press:'進入工作室，檢查左邊的校樣台',drawer:'找窗下書桌的黃銅把手',proof:'低頭查看拉開的抽屜'})[n]
 $('#loc b').textContent=room.p.z< -4.25?'02':'01'
 room.pause(false)
}
function folder(title,html,buttons=[],back=field){
 const d=$('#folder');room.pause(true);d.classList.toggle('evidence222',html.includes('class="paper"'));d.innerHTML='<small>FIELD FILE　／　'+(radio?'FM 93.7':'17')+'</small><h2>'+title+'</h2>'+html
 const shut=()=>{d.close();back()}
 for(const [label,fn] of buttons)choice(d,label,()=>{d.close();fn()})
 choice(d,'收起',shut);d.oncancel=e=>{e.preventDefault();shut()};d.showModal();d.scrollTop=0;cut(d,-1)
}
function note(){
 folder('現場卷宗',digest()+[...log.values()].map(x=>'<article><strong>'+x.name+'</strong><p>'+x.desc+'</p></article>').join('')+'<p>拖曳畫面轉向，搖桿或 WASD 走動。點人物、物件或按 E 調查。環顧或 Q 轉向下一個調查目標。平面圖可快速移動。</p>',[['重新開始',()=>confirmRestart()]])
}
function confirmRestart(){talk(null,'重新調查','這會清除本次案件紀錄。',[['保留紀錄',field],['重新開始',start]])}
function map(){
 if(radio)return radioMap()
 const x=155+room.p.x*30,y=312+room.p.z*28
 folder('林蔭街 17 號　／　現場平面圖','<svg viewBox="0 0 310 448"><g stroke="#ffda75" stroke-width="4" fill="#222847"><rect x="35" y="32" width="240" height="392"/><path d="M35 200H179M227 200H275"/></g><g fill="#987465"><rect x="60" y="70" width="57" height="31"/><rect x="147" y="59" width="109" height="36"/><rect x="41" y="268" width="40" height="97"/><rect x="100" y="315" width="52" height="32"/></g><g fill="white" font-size="13" text-anchor="middle"><text x="88" y="90">校樣台</text><text x="200" y="81">書桌</text><text x="150" y="140">工作室</text><text x="203" y="193">'+(room.open?'已開門':'門')+'</text><text x="150" y="292">客廳</text><text x="125" y="336">茶几</text><text x="95" y="246">沈杭</text><text x="150" y="246">林澄</text><text x="242" y="246">沈岑</text></g><circle r="9" fill="#66ffe3" stroke="white" cx="'+x+'" cy="'+y+'"/></svg><p>藍點是你目前的位置。選擇要移動到的地方。</p>',[['客廳入口','entry'],['門前','door'],...(room.open?[['校樣台前','press'],['書桌前','desk']]:[])].map(([t,k])=>[t,()=>{room.jump(k);field()}]))
}
function paper(title,stamp,copy,go,close=field){
 folder(title,'<div class="paper">'+(stamp==='17 / 30'?'<div class="detail"></div>':'')+'<b>'+stamp+'</b><p>'+copy+'</p></div>',[go],close)
}
function warn(key,text,ids,retry){
 mistakes.add(key);talk(radio||document.body.classList.contains('court')?null:3,(radio||document.body.classList.contains('court')?'爭點提示':'林澄')+'　／　'+key,text,[['重新判斷',retry]],ids)
}
function use(id){
 if(radio)return radioUse(id)
 if(['press','shelf','drawer','proof','pc'].includes(id)&&(!room.open||room.p.z> -4.25))return talk(null,'門檻','先走進工作室，或從平面圖移動到桌邊。')
 switch(id){
 case 'cop':
  add(names.cop,'16:10 依法持拘票在客廳拘提沈杭。已有員警近身控制，無法跨房接觸書桌。')
  return talk(0,'林澄　／　司法警察','「沈杭已經在客廳被拘提了。這張是拘票。我們還沒搜過裡面的工作室，屋裡也沒有第三個嫌疑人。」',[['詢問急迫情況',urgent],['記入卷宗',field]])
 case 'lin':
  if(!log.has('詢問前告知'))return rights()
  add(names.lin,'沈杭在客廳，無工作室鑰匙，拒絕代為同意。否認出售重複編號的版畫。')
  return talk(1,'沈杭　／　涉嫌詐欺','「十七號我只賣過一次。有人拿同一張照片冒名收款，關我什麼事？印刷間是我姊租的，只有她有鑰匙。」',[['追問編號',()=>talk(4,'沈杭','「每張都是手寫編號！你們要找，就找右下角那個月台印記。我沒權讓你們搜她的房間。」')],['結束詢問',field]])
 case 'sis':
  add(names.sis,'沈岑是工作室唯一承租、管理人。沈杭不能自由進出。租約和鑰匙已核對。')
  return talk(2,'沈岑　／　版畫師','「那間房我單獨承租，平常都鎖著。你看，這是租約。有人說我弟拿同一個編號賣給兩個人？」',[['確認她的意思',()=>talk(5,'沈岑','「我願意聽你們說要找什麼。可別把我讓你們進客廳當成同意搜工作室。電腦裡都是客戶的稿件。」')],['記下租用關係',field]])
 case 'slip':
  return paper('檔案 01 ／ 被害人提供','已收件','《末班夜車》　限量三十張\n許小姐　6 月 2 日　18,000 元\n陳先生　6 月 5 日　18,000 元\n兩張匯款單的備註均為「17 / 30」。附圖可見相同月台印記。',['比對兩筆交易',()=>{add(names.slip,'不同買家分別匯款購買同一編號 17/30，均附月台印記照片。');field()}])
 case 'print':add('展示版','展示用版畫無編號，和買家照片有相同月台圖案。');return talk(null,'牆上的《末班夜車》','山脊上方的紅日、藍色列車，和買家附圖一樣。這張右下方只有「展示用」，沒有版次。')
 case 'door':return next()==='door'?doorChoice():talk(null,'工作室　／　尚未進入','先核對客廳的執行紀錄、交易資料、兩位當事人的說法及牆上的展示版。')
 case 'pc':return warn('電磁紀錄','「我們找的是紙本校樣與版畫。主機在桌上，不代表能查它裡頭的檔案。沒有其他依據，先別開機。」',[128,'131-1'],field)
 case 'shelf':return talk(null,'工作室　／　書架','架上有攝影集與客戶的封套，沒有資料顯示與本案相關。這次先保留原狀。')
 case 'press':return paper('校樣台 ／ 印製表','樣張','《末班夜車》\n16 / 30　印一次　6 月 1 日\n17 / 30　印兩次　6 月 2、5 日\n18 / 30　印一次　6 月 6 日\n註記　重印品移至窗下書桌。',['抄錄版次和日期',()=>{add(names.press,'第十七號重印一次，兩次日期與匯款日相符。僅抄錄，未扣押印製表。');edition()}])
 case 'drawer':
  room.pull();field();room.face('proof');return
 case 'proof':return inspect()
 }
}
function urgent(){talk(0,'林澄　／　通聯紀錄','「沒有追人、屋內犯罪或即將滅證的具體跡象，也沒有檢察官指揮緊急搜索。單憑擔心證物被藏起來，能直接進去嗎？」',[['記錄現況',()=>{add('通聯紀錄','沒有急迫滅證事實，亦未受指揮逕行搜索。');field()}]],[131])}
function doorChoice(){
 if(!log.has('拘提位置'))return guide('reach',inspectClue,'還原現場位置')
 talk(0,'林澄　／　門前','「茶几就在他旁邊，印刷桌卻隔著這扇門。接下來，你打算依什麼進去？」',[['徵詢沈岑',consent],['聲請搜索票',thirdParty],['主張附帶搜索',over],['考慮緊急搜索',emergency],['退回客廳',field]])
}
function emergency(){warn('急迫性','本案只有重複匯款資料。沒有可供逕行搜索的現場情形，也欠缺非迅速搜索、二十四小時內即有滅證等危險的相當理由。司法警察不能僅憑猜測自行援用第 131 條第 2 項。',[131],doorChoice)}
function consent(){
 talk(5,'沈岑　／　工作室門口','「你們可以先解釋範圍嗎？如果我說不，你們就會把我弟關起來嗎？」',[['出示證件，說明可拒絕及搜索範圍',()=>talk(2,'沈岑','「我知道可以拒絕，沒有人逼我。我同意你們看校樣台和窗下書桌的紙本，也包括抽屜。電腦不行。我會在旁邊看。」',[['將自願同意及範圍記入筆錄',()=>enter('consent')],['不做筆錄就進入',()=>warn('同意筆錄','出示證件之外，執行人員還要把當事人的同意意旨記在筆錄中。',['131-1'],consent)]])],['以羈押施壓',()=>warn('同意自願性','不能用是否羈押家人交換同意。停止施壓，改走聲請搜索票程序。',['131-1'],thirdParty)],['改走持票程序',thirdParty]])
}
function warrant(){
 paper('17:20　法院核發 ／ 教學節錄','法官簽發','詐欺案　沈杭\n範圍　林蔭街 17 號後側工作室\n標的　末班夜車紙本校樣、版畫\n有效期間　本日 17:00 至 18:00（日沒前）\n執行後交還。未列電磁紀錄。',['返回現場',()=>talk(0,'林澄　／　17:24','「現在還在有效期間，沈岑在門口。要請她進來嗎？」',[['向沈岑出示搜索票，請她在場',()=>enter('warrant')],['搜完再給她看',()=>warn('在場及出示','本案工作室管理人在場。應命其在場，執行時向她出示搜索票。',[145,148],warrant)]])],doorChoice)
}
function over(){talk(5,'沈岑　／　異議','「我不同意！他連門把都碰不到，為什麼拘提他就能搜我的印刷間？」',[['停止，重新確認依據',doorChoice],['違法模擬｜仍以附帶搜索進入，記下異議',()=>enter('over')]])}
const basis={consent:['同意筆錄','16:18 出示證件，沈岑自由同意檢查校樣台及書桌含抽屜的紙本，排除電腦。已記明筆錄。'],warrant:['搜索票與執行筆錄','17:24 向在場管理人出示法官簽發之有效搜索票，限工作室內紙本校樣、版畫。'],over:['現場測繪圖','沈杭已在客廳被控制，距書桌逾六公尺，隔門且無鑰匙。沈岑明確拒絕，無搜索票或急迫事由。']}
function enter(k){
 if(k==='over')mistakes.add('違法附帶搜索（未補正）');path=k;add(...basis[k]);room.jump('door');room.door();field()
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
 music('court')
 if(n===2)return talk(2,'證人席　／　沈岑　　3 · 3','「你們有記下我在校樣台說的話嗎？」',[['進入詰問',lastTrial],['核對補印說明',()=>folder('補印說明','<p>'+log.get('補印說明').desc+'</p>',[],()=>court(2))]])
 phase=n;document.body.classList.add('court')
 talk(0,'證人席　／　林澄　　'+(n+1)+' · 3',n?'「你問我有沒有把印製表帶回去？我記得整理證物袋時……」':'數週後，你改以辯護人身分核實筆錄。從左輪選取現場紀錄，對矛盾的證詞發射。可先暫停再選取。',[['進入詰問',trial],['翻閱紀錄',()=>folder('辯方卷宗',digest()+[...log.values()].map(x=>'<article>'+x.name+'<p>'+x.desc+'</p></article>').join(''),[],()=>court(n))],['離開案件',()=>folder('離開案件？','<p>離開後本次紀錄將清除。</p>',[['確認離開',exit]],()=>court(n))]])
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
  talk(3,'林澄　／　更正證詞',n?'「對……印製表只抄了日期。封起來的是畫，兩張。收據上也是這樣寫的。」':{warrant:'「我說得太廣了。票上只列了工作室裡的版畫和校樣。」',consent:'「筆錄上寫的是紙本。她有特別交代電腦不能碰。」',over:'「我記錯了，他能碰到的是茶几。那張書桌在另一個房間。」'}[path],[[n?'審查證據':'追問扣押經過',n?review:()=>court(1)]])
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
 talk(null,'結案　／　第十七張夜車',basis[path][1]+'\n'+log.get('扣押收據').desc+'\n三輪詰問完成　／　'+(mistakes.size?'爭點紀錄　'+[...mistakes].join('、'):'無提示修正'),[['重回工作室門前',()=>{document.body.classList.remove('court');for(let k of [...log.keys()])if(!['拘提位置','展示版','詢問前告知',...Object.values(names).slice(0,4)].includes(k)&&k!=='案情摘要')log.delete(k);reset();room.jump('door');field()}],['下一案｜消失的七分鐘',()=>changeCase('radio')],['重新調查',start],['離開',exit]],[133,139])
}
function reset(){music('field');room.reset();mistakes=new Set;path='';checked=false;$('#memo').textContent='卷宗 '+log.size}
function start(){
 music('field')
 $('#veil').hidden=true;document.body.classList.remove('court');log=new Map;learned.clear();reset()
 if(radio)return guide('radio',radioStart,'核對訪查權限，進入現場')
 add('案情摘要','兩名買家都訂了同一張限量版畫。買家提供工作室寄件標籤和照片，指向林蔭街 17 號後側工作室。')
 guide('train',field,'區分拘提與搜索，進入現場')
}
function exit(){if(parent!==window)parent.postMessage('atelier214-exit',location.origin);else location.href='./index.html?v=224'}
function rights(){
 const again=()=>warn('詢問前告知','拘提後準備詢問犯罪嫌疑人，應先具體告知犯罪嫌疑與全部罪名、緘默權、選任辯護人及依法請求法扶的權利、請求調查有利證據的權利。偵查中的警詢準用訊問規定。',[95,'100-2'],rights)
 talk(1,'沈杭　／　詢問前','「你們剛剛只給我看拘票。現在要問匯款的事，我一定得答嗎？」',[
 ['先問款項，做筆錄時再補告知',again],
 ['開始全程連續錄音，完整告知四項權利',()=>talk(0,'林澄　／　錄音開始','「你涉嫌把同一張版畫重複出售收款，涉嫌詐欺取財。你可以保持緘默、不必違背意思陳述，可以選任辯護人，符合法定資格可以請求法扶，也能請求調查對你有利的證據。」',[['確認理解及辯護需求',()=>{add('詢問前告知','全程連續錄音。沈杭表示理解，未選任辯護人，自願回答。');use('lin')}]],[95,'100-1','100-2'])]
 ])
}
function thirdParty(){
 talk(0,'林澄　／　第三人的工作室','「沈杭不能進去。聲請書裡，哪一點能說明我們為什麼要搜沈岑租的房間？」',[
 ['他們是姊弟，住在同一門牌',()=>warn('第三人處所','親屬關係本身不足。須有相當理由可信嫌疑人或應扣押物、電磁紀錄在該處。',[122],thirdParty)],
 ['比對兩筆訂單、寄件標籤和版畫照片',()=>talk(0,'林澄　／　提出聲請','「買家收到的寄件標籤都標明後側工作室，訂單也附上那裡的校樣照片。把要找的紙本、地點和理由寫清楚。」',[
 ['報請檢察官許可後，向法院書面聲請',warrant],
 ['檢察官許可後直接搜',()=>warn('核票權限','司法警察官報請許可是聲請程序的一步；本案仍須向管轄法院聲請，搜索票由法官簽發。',[128,'128-1'],thirdParty)]
 ],[122,'128-1'])]
 ])
}
function edition(){
 talk(2,'沈岑　／　校樣台','「六月五日那張，是我看到第一張有刮痕才補印的。你們覺得我弟一定知道？」',[
 ['對照買家附圖和牆上展示版',()=>{checked=true;add('補印說明','沈岑稱首張有刮痕而補印。展示品無版次，需另查沈杭何時知情。');field();room.face('drawer')}],
 ['兩次印製就證明兩次故意詐欺',()=>warn('證明範圍','印製表只確認印製時間。還要查誰收款、對買家說了什麼、沈杭當時是否知情。',[154],edition)]
 ])
}
function review(){
 const bad=path==='over'
 talk(null,'證據調查　／　第三輪',bad?'辯方聲請排除違法搜索取得的兩張畫，哪一種審查方法合理？':'檢方提出兩張版畫。辯方指出第一張有刮痕，沈岑有補印的理由。這影響哪個問題？',[
 [bad?'只要扣押有收據就可以用':'有刮痕就沒有證據能力',()=>warn('證據能力與證明力',bad?'收據無法補正違法搜索。先查有無特別規定，再衡量取得過程。':'補印原因影響推論的強度。證物能否進入審判使用，須另查取得程序等要件。',[154,'158-4'],review)],
 [bad?'查有無特別規定，再衡量人權與公益':'檢驗重印事實對故意的證明力',searchHearing]
 ],bad?['158-4']:[154])
}
function searchHearing(){
 const again=()=>warn('取得過程','要解釋公務員為何能侵入那個範圍。找到證物、事後交付收據，都不能回頭證明進入合法。',['158-4'],searchHearing)
 talk(null,'審判長　／　違法取證的權衡',path==='over'?'檢方主張，畫是真的，不能排除。哪一項事實能支持辯方的排除主張？':'變更事實｜假設員警明知範圍只限紙本，仍強行翻查電腦。除了沒有其他合法依據，還要提出什麼事實支持排除？',[
 ['明知越界，沒有急迫性，仍侵入私人領域',()=>court(2)],['取得的內容是真的，且有收據',again]])
 teach('balance')
}
function lastTrial(){
 const items=['買家匯款單','補印說明','扣押收據','校樣紀錄'].map(k=>log.get(k))
 duel(2,'第十七張夜車','哪份紀錄能直接反駁她對補印原因的說法？',items,1,['第一張印在六月二日。','我從沒說過第一張有刮痕。','兩張都放在抽屜。'],1,'沈岑','「對，我當時說過刮痕的事。至於他有沒有看過那張畫，你們得另外查。」',end,()=>court(2))
}
function duel(who,title,ask,items,answer,lines,target,speaker,reply,done,back){
 document.body.classList.add('trial')
 const stop=()=>document.body.classList.remove('trial'),hit=(_,i)=>i===answer
 wheel205(document.body,{title,ask,context:ask,items,backLabel:'回卷宗',sequence:lines.map((text,i)=>({text,seat:0,speaker,target:i===target})),isHit:hit,
 classic:()=>{stop();back()},submit:i=>{
  stop()
  if(i!==answer){mistakes.add(ask);return talk(null,'審判長','「這份資料記的是另一件事。」'+items[i].desc,[['重新核對',back]])}
  talk(who+3,speaker+'　／　更正',reply,[['繼續審理',done]])
 }})
}
const radioGoals={cop:'向林澄領取夜間警詢卷',lin:'聽陸言還原當晚對話',sis:'請唐禾說明節目訊號來源',slip:'核對左側櫃台值班紀錄',door:'到錄音間門口確認查核範圍',press:'進錄音間，查看左側混音台',pc:'查右側排程螢幕的播出時間',mic:'檢查門內左側的訪談麥克風',review:'回接待區找林澄，比對警詢原音'}
const radioKeys={cop:'移送摘要',lin:'詢問異議',sis:'錄音師說法',slip:'值班紀錄',door:'授權範圍',press:'混音通道',pc:'自動排程',mic:'麥克風工單'}
function radioNext(){if(log.has('自動排程')&&log.has('混音通道')&&!log.has('播出還原'))return 'pc';return Object.keys(radioKeys).find(k=>!log.has(radioKeys[k]))||'cop'}
function radioIntro(){
 document.title='消失的七分鐘｜刑訴現場'
 $('#logo small').textContent='刑事訴訟法　／　現場篇　02'
 $('#logo h1').textContent='消失的七分鐘'
 $('#load').textContent='募款帳號被人調換。主持人說他當時正在直播，警詢筆錄卻寫著他認了罪。你是辯護人，回到電台查核這七分鐘。'
 choice($('#load'),'09:30　進入電台',start)
 
 choice($('#load'),'返回選單',exit)
}
function radioStart(){
 add('案情摘要','詐欺取財案。案發當晚 21:07，公益節目的收款帳號遭置換。陸言已獲釋。今天依電台邀請訪查，警詢卷來自起訴後閱卷。')
 field()
}
function inspectClue(){
 const clock=radio
 const d=$('#folder')
 const prompt=clock?'點出 21:07 前一刻送到播出端的訊號。':'依拘提紀錄，點出沈杭伸手就能碰到的物件。'
 const positions=clock?[[5,22,28,44,'現場麥克風'],[35,22,33,44,'訪談備檔'],[70,22,25,44,'現場麥克風']]:[[8,63,32,23,'茶几'],[9,10,32,24,'校樣台'],[59,10,31,24,'書桌']]
 const clues=clock?
 '<div class="ruler"><span>20:58</span><span>21:00</span><span>21:07</span><span>21:09</span></div><div class="now">21:06:59</div>':
 '<div class="wall222"></div><span class="held">● 沈杭</span><span class="lock">上鎖</span><span class="place">客廳</span>'
 folder(clock?'播出軌　／　訊號交接':'拘提現場　／　可觸及範圍','<p>'+prompt+'</p><div class="puzzle '+(clock?'clock':'flat')+'">'+clues+'</div><p class="hint222" role="status">'+(clock?'對照混音通道與排程，注意切換的一秒。':'圖示只供定位，請一併考量隔間、鑰匙與控制狀態。')+'</p>',[],field)
 const board=d.querySelector('.puzzle'),hint=d.querySelector('.hint222')
 positions.forEach(([x,y,w,h,name],i)=>{
  const b=document.createElement('button')
  b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
  b.textContent=name;b.onclick=()=>{
   if(i!==(clock?1:0)){
    mistakes.add(clock?'播出來源':'可觸及範圍')
    hint.textContent=clock?'當時主麥克風還沒切回。看中間那段七分鐘的排程。':'隔著上鎖的門，沈杭也沒有鑰匙。看看他在客廳的位置。'
    b.classList.add('wrong');return
   }
   d.close()
   if(clock){add('播出還原','21:06:59 仍在播放備檔。主持人的聲音不能直接證明他本人在棚內。');field()}
   else{add('拘提位置','拘提時茶几近在手邊。後側工作室上鎖，書桌不在立即可觸及範圍。');doorChoice()}
  }
  board.append(b)
 })
}

function radioMap(){
 const x=155+room.p.x*30,y=312+room.p.z*28
 folder('松山　／　調頻電台','<svg viewBox="0 0 310 448"><g fill="#17263f" stroke="#57d7ce" stroke-width="3"><rect x="35" y="32" width="240" height="392"/><path d="M35 200H179M227 200H275"/></g><g fill="#944346"><rect x="65" y="94" width="84" height="36"/><rect x="182" y="60" width="78" height="38"/><rect x="46" y="150" width="58" height="34"/><rect x="41" y="287" width="57" height="68"/></g><g fill="white" text-anchor="middle" font-size="13"><text x="107" y="116">混音台</text><text x="221" y="83">排程</text><text x="75" y="172">麥克風</text><text x="155" y="156">錄音間</text><text x="70" y="327">值班表</text><text x="158" y="246">林澄</text><text x="104" y="271">陸言</text><text x="241" y="304">唐禾</text><text x="165" y="378">接待區</text></g><circle r="8" fill="#79ffcd" stroke="white" cx="'+x+'" cy="'+y+'"/></svg>',[['接待區','entry'],['門口','door'],...(room.open?[['混音台前','press'],['排程台前','desk'],['麥克風旁','mic']]:[])].map(([label,k])=>[label,()=>{room.jump(k);field()}]))
}
function radioUse(id){
 const save=(desc)=>{add(radioKeys[id],desc);field()}
 if(['press','pc','mic'].includes(id)&&(!room.open||room.p.z> -4.25))return talk(null,'隔音門','先跟唐禾確認授權，進入錄音間後再查核。')
 if(id==='cop'){
  if(log.has('麥克風工單')&&radioNext()==='cop'&&room.open&&['press','pc'].every(k=>log.has(radioKeys[k])))return audit()
  return talk(0,'訪查紀錄　／　原承辦員警林澄','「當晚十點我們持拘票帶陸言到所。筆錄記著他承認改了帳號。至於是不是他動的手，電台應該有紀錄。」',[['核對移送時間',()=>save('案發日 22:00 拘提到場，日沒 18:21。22:05 核對身分，22:12 開始詢問帳號。警詢全程有錄音。')]])
 }
 if(id==='lin')return talk(1,'陸言　／　委任人','「我承認的是改過節目標題！那七分鐘全台灣都聽到我的聲音，我怎麼可能離開麥克風？」',[['追問警詢開始前',()=>talk(4,'陸言','「他問我姓名，我答了。後來我說律師已經委任了，等她來再問。我哪有答應半夜繼續？」',[['記下爭執',()=>save('陸言否認明示同意夜詢。他稱已選任辯護人，明確要求等候，且只承認改標題。')]])]])
 if(id==='sis')return talk(2,'唐禾　／　錄音師','「紅燈亮著，只代表訊號送出去了。我在副控聽到他說九點整，七分鐘以後才切回現場。」',[['確認誰能操作',()=>save('主持人和兩名導播都能操作公用控台。紅燈不能區分現場和預錄。唐禾負責保管機房。')]])
 if(id==='slip')return paper('接待台　／　電台提供的值班表','21:00 — 21:15','20:58　主持人進棚\n21:00　兩名導播輪值\n21:07　募款頁出現新帳號\n門禁只記進入，不記離開。',['記下紀錄的限制',()=>save('三人當班。門禁只有進入紀錄，無法證明陸言整段時間都在棚內。')])
 if(id==='door'){
  if(radioNext()!=='door')return talk(null,'錄音間','請先向三人查證並核對值班表。')
  return talk(2,'唐禾　／　台方授權','「台方讓你看播出排程、通道紀錄和麥克風工單。旁邊的聽眾捐款資料，跟這次授權無關。」',[
   ['只查核三份指定資料',()=>{room.jump('door');room.door();save('辯方依台方同意訪查，沒有強制搜索權。');$('#goal').textContent='走入錄音間，或用平面圖前往混音台'}],
   ['要求交出全部聽眾名冊',()=>warn('辯護人權限','辯護人不能自行強制搜索。若有具體調查需要，可向法院聲請調查證據。',[163],()=>radioUse('door'))]
  ])
 }
 if(id==='press')return paper('主控紀錄　／　通道 03','PGM · PLAY','21:00:00　MIC 1 關閉\n21:00:00　播放通道開始\n21:07:00　切回 MIC 1\n紅燈全程亮起。',['抄錄通道切換',()=>save('21:00 到 21:07 是播放通道，並非現場人聲通道。')])
 if(id==='pc'&&log.has('混音通道')&&log.has('自動排程')&&!log.has('播出還原'))return inspectClue()
 if(id==='pc')return paper('播出排程　／　唯讀','07:00','檔名　公益訪談・備播\n錄製　前一日下午\n排播　21:00 起，共七分鐘\n排程帳號　共用製作組。',['保留排程摘要',()=>{add('自動排程','前一天錄好的訪談排在 21:00。共用帳號無法直接識別操作者。');if(log.has('混音通道'))inspectClue();else field()}])
 if(id==='mic')return talk(2,'唐禾　／　維修工單','「主麥克風接頭壞了，我才安排播備檔。工單上有我的簽名。你能從這點斷定是他換了帳號嗎？」',[
  ['只能推翻全程直播的說法',()=>{save('工單記載 21:00 至 21:07 換線。直播抗辯動搖，仍無法鎖定更換帳號之人。');if(radioNext()==='cop'){room.jump('entry');field()}}],
  ['他有空檔，就是他做的',()=>warn('推論跳躍','不在場抗辯動搖，不等於檢方已證明行為人身分。仍須調查實際操作紀錄。',[154],()=>radioUse('mic'))]
 ])
}
function audit(){
 talk(0,'閱卷　／　22:05','「當晚已經日沒。我先核對姓名、出生日期，確認拘提對象無誤。這段能問嗎？」',[
 ['夜間連身分都不能確認',()=>warn('查驗身分','夜間拘提或逮捕到場，查驗其人有無錯誤屬例外。不能因此擴大到犯罪事實。',['100-3'],audit)],
 ['可以查驗身分，另查實質詢問依據',night]
 ],['100-3'])
}
function night(){
 talk(4,'原音譯文　／　22:12','陸言：「我不想現在答。」員警：「現在就說，誰換帳號？」\n卷內確認無急迫情形、無檢察官或法官許可，亦未請求立即詢問。',[
 ['指出欠缺夜詢例外',()=>{add('夜詢時間軸','查驗身分結束後另問案情。無明示同意、無許可或急迫情形，陸言也未請求立即詢問。');counsel()}],
 ['回答過姓名，表示同意整晚詢問',()=>warn('夜間詢問','身分查驗和案情不同。另須明示同意、檢察官或法官許可、急迫等法定事由。嫌疑人請求立即詢問時則應即時為之。',['100-3'],night)]
 ])
}
function counsel(){
 talk(1,'原音譯文　／　22:13','錄音中已有完整權利告知。陸言：「我已經委任許律師了，她還沒到。我不同意繼續。」警方仍接著問。',[
 ['告知過就能繼續',()=>warn('已選任辯護人','已告知權利，不代表他同意續問。無辯護人在場而表示已選任時，原則應即停問。',[95,'100-2'],counsel)],
 ['標出應停問的時間點',()=>{add('辯護紀錄','22:13 已選任，辯護人未在場，陸言明確不同意續問。');compareAudio()}]
 ],[95,'100-2'])
}
function compareAudio(){
 talk(null,'同步比對　／　22:16','原音譯文　「我改了標題，沒改帳號。」\n警詢筆錄　「我改了標題，也改了帳號。」\n本案有完整錄音，沒有急迫例外。',[
 ['把整份筆錄一律作廢',()=>warn('不符的範圍','依錄音與筆錄不符的規定，排除不符部分。其餘另查夜詢與辯護權等爭點。',['100-1','100-2'],compareAudio)],
 ['標出「也改了帳號」',()=>{add('警詢原音','原音否認改帳號。筆錄記載「也改了帳號」與錄音不符，該不符部分不得作為證據。');exclusion()}]
 ])
}
function exclusion(){
 talk(null,'辯護意見　／　其餘不利陳述','檢方還想用「我改了標題」證明他能登入後台。這句和原音一致，還要查什麼？',[
 ['直接適用一般權衡',()=>warn('特別排除規定','先適用第 158 條之 2。違法夜詢及本案受拘提者的停止詢問保障均有特別規定。',['158-2','158-4'],exclusion)],
 ['先審查夜詢和停問違規的特別規定',()=>talk(null,'刑訴第 158 條之 2','違法夜詢取得的不利陳述原則排除。本案受拘提者另有違反停問義務的情形，準用同一規則。要適用例外，須證明哪些事項？',[
  ['只要內容可信',()=>warn('例外要件','須證明程序違反非出於惡意，且陳述出於自由意志。內容可信不能代替兩項要件。',['158-2'],exclusion)],
  ['違反非出於惡意，且陳述出於自由意志',()=>{add('排除主張','檢方只說內容可信，未證明非惡意與任意性，依題示資料主張排除。');burden()}]
 ],['158-2'])]
 ])
}
function burden(){
 talk(null,'審判長　／　誰負舉證責任？','辯方已提出錄音，具體指出拒絕夜詢與要求停問的時點。檢方若要主張例外，接下來由誰證明？',[
 ['辯方再證明員警故意違法',()=>warn('舉證分配','釋明違規爭點後，檢方不能只要求辯方證明惡意。請對照裁判理由。',['158-2'],burden)],
 ['由檢方證明例外要件',()=>hearing(0)]])
 teach('exclude')
}
const rounds=[
 [2,'紅燈亮著就等於現場收音嗎？',['當晚我在副控。','紅燈始終亮著。','七分鐘裡主麥克風一直開著。'],'混音通道','「我把播出跟收音說混了。亮燈的是播出端，播放的是備檔。」'],
 [0,'哪份資料直接記下陸言對律師到場的意思？',['他同意律師來之前繼續問。','那時已過晚上十點。','我接著問後台帳號。'],'辯護紀錄','「他說不同意。我們應該在那裡停下來。」'],
 [0,'用原音核對筆錄所謂的自白。',['他有提到標題。','他說自己也改了帳號。','當晚有全程錄音。'],'警詢原音','「原音是『沒改』。筆錄把否認寫成了肯定。」']
]
function hearing(n){
 music('court')
 document.body.classList.add('court')
 const [i,ask,lines,key,reply]=rounds[n],name=i?'唐禾':'林澄'
 const items=['自動排程','辯護紀錄','混音通道','警詢原音','夜詢時間軸'].map(k=>log.get(k))
 talk(i,'證人席　／　'+name+'　'+(n+1)+' · 3',ask,[
 ['進入詰問',()=>duel(i,'消失的七分鐘',ask,items,items.indexOf(log.get(key)),lines,[2,0,1][n],name,reply,()=>n===2?verdict():hearing(n+1),()=>hearing(n))],
 ['翻閱卷宗',()=>folder('辯方卷宗',digest()+items.map(v=>'<article>'+v.name+'<p>'+v.desc+'</p></article>').join(''),[],()=>hearing(n))],
 ['離開案件',()=>folder('離開案件？','進度將清除。',[['確認離開',exit]],()=>hearing(n))]
 ])
}
function radioPractice(){
 folder('沒有明示同意，供述就一定排除嗎？','<article><strong>最高法院 111 年度台上字第 3027 號刑事判決</strong><p>先確認夜詢有無合法例外。被告釋明程序違反而形成爭點後，檢察官須證明警察違規非出於惡意，且自白具任意性。是否惡意要看整體詢問經過和外部情境。</p></article><article><strong>對照兩案</strong><p>判決討論了清點證物延至凌晨、詢問語氣及受詢問者反應。本遊戲的陸言已明白拒絕續問。不能只因警方曾告知權利，就當作他同意夜詢。再者，筆錄把否認改為承認，還有獨立的錄音比對問題。</p></article><a target="_blank" rel="noopener" href="https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TPSM,111,%E5%8F%B0%E4%B8%8A,3027,20240229,1">司法院　／　閱讀裁判全文 ↗</a>',[],radioEnd)
}
function verdict(){
 talk(null,'審判長　／　最後一問','假設另有一份合法、自願且內容與事實相符的自白，能否只憑它判有罪？',[
 ['自白合法就夠了',()=>warn('補強證據','被告或共犯自白不得作為有罪判決的唯一證據。仍應調查其他必要證據。',[156],verdict)],
 ['仍須調查其他必要證據',radioEnd]
 ])
}
function radioEnd(){talk(null,'結案　／　消失的七分鐘','預錄推翻了全程直播的說法，卻沒有證明誰更換帳號。筆錄中虛構的承認不能使用，其餘不利陳述另受特別排除規定限制。依現有資料，仍應查核登入裝置與收款流向。\n三輪詰問完成　／　'+(mistakes.size?'回顧　'+[...mistakes].join('、'):'無提示修正'),[['實務研讀',radioPractice],['檢視爭點',()=>folder('爭點回顧',[...log.values()].map(v=>'<article>'+v.name+'<p>'+v.desc+'</p></article>').join(''),[],radioEnd)],['重新調查',start],['返回夜車案',()=>changeCase('train')],['離開',exit]],[154,156,'100-1','100-2','158-2'])
}

$('#exit').onclick=()=>folder('離開現場？','<p>離開會結束這次調查。</p>',[['離開案件',exit]])
addEventListener('message',e=>{
 if(e.source!==parent||e.origin!==location.origin||e.data!=='confirm-exit'||document.querySelector('dialog[open]'))return
 if(!$('#veil').hidden)return exit()
 if(confirm('離開案件會清除這次調查。確定離開？'))exit()
})
$('#map').onclick=map;$('#memo').onclick=note
try{
 room=await build(use,radio)
 if(radio)radioIntro();else{
 $('#load').textContent='兩名買家，都付了第十七張版畫的錢。你是執行拘提的司法警察官。先與林澄核對現場，再決定能否進入工作室。'
 choice($('#load'),'16:10　開始調查',start)
 
 choice($('#load'),'查看三人立繪',()=>preview(0))
 choice($('#load'),'返回選單',exit)}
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
