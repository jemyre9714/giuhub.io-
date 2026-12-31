import {build} from './mill227.js'
import {wheel205} from './assets/js/views/Wheel226.js'
import {score} from './score222.js'
import {scenes,dossier} from './cases227.js'
const $=s=>document.querySelector(s),params=new URLSearchParams(location.search)
const n=/^[0-6]$/.test(params.get('course'))?Number(params.get('course')):4
const exec=n===4,s=scenes[n],[law,code,title,rounds]=dossier(n)
const names={cop:'林澄　／　聯絡人',lin:'沈杭　／　'+(exec?'債權人代表':'現場證人'),sis:'梁硯　／　印刷師',slip:exec?'確定判決':'收件袋',print:'牆上樣張',door:'機房門',shelf:exec?'寄倉檔案':'維修日誌',press:'雙聯印刷機',drawer:'黃銅把手',pc:'廠務終端',proof:'抽屜內的原件'}
const music=score($('#music')),saveKey='mill227-'+n
let room,st
function fresh(){return {visited:[],book:[],wins:0,miss:0,route:'',seal:false,done:false}}
function save(){try{localStorage.setItem(saveKey,JSON.stringify(st))}catch{}}
const has=k=>st.visited.includes(k)
function add(k,name,desc){if(has(k))return;st.visited.push(k);if(name)st.book.push({name,desc});save()}
function choice(el,label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(b.isConnected)fn()};el.append(b)}
function refs(ids){return law+' '+ids.split(' ').map(k=>'<a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+code+'&flno='+k+'">§'+k+' ↗</a>').join(' ')}
function talk(i,who,text,actions=[['返回現場',field]],id=''){
 room.pause(true);$('#hud').hidden=true;$('#stage').hidden=false;room.hideActor(i==null?-1:i%3)
 const host=$('#portrait');host.replaceChildren()
 $('#stage').dataset.speaker=i==null?'none':i%3;$('#stage').classList.toggle('reaction',i>=3)
 if(i!=null){host.append(room.sheets[i]);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)host.animate([{opacity:.2,translate:(i%3===1?'-3':'3')+'vw 0'},{opacity:1,translate:'0 0'}],{duration:190})}
 $('#talk strong').textContent=who;$('#line').textContent=text;$('#law').innerHTML=id?refs(id):'';$('#options').replaceChildren()
 actions.forEach(a=>choice($('#options'),...a));$('#talk').scrollTop=0
}
function folder(label,content,actions=[],back=field){
 const d=$('#folder');room.pause(true);d.innerHTML='<small>港灣印刷廠　／　'+law+'</small><h2>'+label+'</h2>'+content
 for(const [t,f] of [...actions,['收起',back]])choice(d,t,()=>{d.close();f()})
 d.oncancel=e=>{e.preventDefault();d.close();back()};d.showModal();d.scrollTop=0
}
function note(){folder('現場卷宗',st.book.map(x=>'<article><strong>'+x.name+'</strong><p>'+x.desc+'</p></article>').join('')+rounds.slice(0,st.wins).map(r=>'<article>'+refs(r[3])+'<p>'+r[5]+'</p></article>').join(''),[['重開本案',()=>{if(confirm('重開這一件現場案？'))start(false);else field()}]])}
function goal(){
 const first=['cop','lin','sis','slip'].find(k=>!has(k))
 if(first)return first
 if(st.done||st.wins===rounds.length)return 'cop'
 if(!st.wins||!room.open)return 'door'
 if(!has('press'))return 'press'
 if(!has('drawer'))return 'drawer'
 if(!has('proof'))return 'proof'
 if(st.wins===1)return 'sis'
 if(exec&&!has('shelf'))return 'shelf'
 if(!has('pc'))return 'pc'
 if(exec&&st.wins>=4&&!st.seal)return 'press'
 return 'cop'
}
function field(){
 $('#stage').hidden=true;$('#hud').hidden=false;room.hideActor(-1);room.pause(false);music('field')
 const id=goal();room.aim(id);$('#memo').textContent='卷宗 '+st.book.length
 $('#goal').textContent=({cop:has('cop')?'回接待區核對卷宗':'先向林澄了解委託',lin:'詢問沈杭',sis:room.open?'帶原件回去追問梁硯':'向梁硯追問鑰匙',slip:'查看桌上文件袋',door:'到青色門前核對說法',press:has('press')?'回到印刷機執行標封':'查看機身銘牌',drawer:'拉開桌下抽屜',proof:'查看抽屜內的原件',shelf:'從書架調出寄倉單',pc:'查詢廠務終端'})[id]
 $('#travel').hidden=false;$('#travel').textContent='前往線索';$('#travel').onclick=()=>room.jump(goal())
}
function map(){
 const options=['cop','lin','sis','slip','print',...(!room.open?['door']:['press','pc',room.pulled?'proof':'drawer','shelf'])]
 folder('接待區　／　機房','<svg viewBox="0 0 320 220"><path d="M20 10H300V210H20Z M20 104H188M244 104H300" fill="#25243b" stroke="#ffc776" stroke-width="3"/><g fill="#fff" font-size="13"><text x="38" y="34">書架　　雙聯機　　　廠務桌</text><text x="206" y="99">'+(room.open?'已開':'門')+'</text><text x="66" y="141">沈杭　　 林澄　　　 梁硯</text><text x="95" y="174">文件袋</text></g><circle cx="'+(160+room.p.x*35)+'" cy="'+(153+room.p.z*14)+'" r="6" fill="#69ffee"/></svg><p>拖曳轉向，搖桿或 WASD 移動。環顧對準線索，點物件或按 E 調查。</p>',options.map(k=>[names[k],()=>{room.jump(k);field()}]))
}
function paper(k,label,stamp,text){
 folder(label,'<div class="paper"><b>'+stamp+'</b><p>'+text+'</p></div>',[[has(k)?'放回原處':'登錄卷證',()=>{add(k,label,text);field()}]])
}
function use(k){
 if(['press','drawer','proof','shelf','pc'].includes(k)&&(!room.open||room.p.z> -4.25))return talk(null,'門檻','先到機房內再查看。')
 if(k==='cop'){
  if(goal()==='cop'&&has(k))return returnToScene()
  return talk(0,'林澄　／　接待區',exec?'「你是隨行書記官。執行人員已出示證明，廠方在場。沈杭想多封幾樣東西，幫我核對判決主文。」':'「我把原始資料放在桌上。請先讓兩位在場人各自說一遍，再到機房調紀錄。」',[['接下卷宗',()=>{add(k,'到場紀錄',exec?'債務人為港灣印刷公司，執行人員與廠方代表在場。':'先保存原始資料，再比對在場人說法。');field()}]])
 }
 if(k==='lin')return talk(1,names.lin,exec?'「公司欠貨款，股東也跟我們借過錢。他那輛車就停外面，省得跑兩趟。」':s[1],[[exec?'追問兩筆債務':'追問時間順序',()=>talk(4,'沈杭',exec?'「車子是股東私人的。借據有他的簽名，沒去法院告過他。」':'「我只看見前半段。後來的事，你得看終端機裡那一份。」',[['記下供述',()=>{add(k,exec?'股東借據':'沈杭陳述',exec?'普通私人借據，未另取得執行名義。':s[1]);field()}]])],['先離開',field]])
 if(k==='sis'){
  if(has('proof')&&st.wins===1)return review()
  return talk(2,names.sis,exec?'「兩部機器共用一把鑰匙。你覺得能開機的人，就是物主？」':s[2],[['追問鑰匙',()=>talk(2,'梁硯　／　交付鑰匙',exec?'「我代表公司開門配合。想查所有人？看機頭銅牌，再去找窗下抽屜裡的原件。」':'「我有權帶你進去看這批紀錄。先核機台編號，才找得到對應的原件。」',[['接過鑰匙',()=>{add(k,'機房鑰匙','廠方同意開門，鑰匙只能證明能進入機房。');field()}]])],['先離開',field]])
 }
 if(k==='print')return paper(k,'試印樣張','17 / 71','兩個編號都有同樣的港灣浮水印。這是廠名，沒有記載所有人。')
 if(k==='slip')return paper(k,exec?'確定判決主文':s[3],'01',exec?'被告港灣印刷公司應給付海棠紙業新臺幣九十萬元。已附確定證明書。':s[4])
 if(k==='door'){
  if(goal()!=='door')return talk(null,'機房門','還缺資料。'+$('#goal').textContent)
  if(!st.wins)return review()
  return unlock()
 }
 if(k==='press'){
  if(exec&&st.wins>=4&&!st.seal)return seal()
  return paper(k,'機身拓印','A / B','左機 A-17，右機 B-71。兩部機身都印著港灣商標。'+(st.seal?'右機已標封。':''))
 }
 if(k==='drawer'){
  if(!has('press'))return talk(null,'兩個檔號','先到左側機台確認銘牌，避免調錯卷。')
  room.pull();add(k);field();room.face('proof');return
 }
 if(k==='proof')return paper(k,exec?'機號租約':s[5],'02',exec?'A-17 的原始發票、租約和機號完全相符，所有人是梁硯。B-71 是公司買入，與股東無關。':s[6])
 if(k==='shelf')return paper(k,exec?'寄倉單':'維修日誌','附卷',exec?'貨運行主張紙捲歸它所有，債權人否認，卷內單據相互矛盾。':'機台例行保養日為週二。沒有記載案發當日的操作人。')
 if(k==='pc')return paper(k,exec?'估值清冊':s[7],'03',exec?'本案債權九十萬，應負擔費用二萬。B-71 可清償淨額估計一百萬元，無優先權或其他併案，不需追加備用機。':s[8])
}
function unlock(){
 const enter=which=>{st.route=which;room.door();save();field();room.jump(which);room.face(which)}
 talk(2,'梁硯　／　機房門','「鑰匙轉兩圈。你先看機器，還是要我開終端給你看？」',[['先驗機台',()=>enter('press')],['先調電子檔',()=>enter('pc')]])
}
function seal(){
 const retry=()=>{st.miss++;save();talk(5,'梁硯','「左邊那台的租約，你才剛拿給我看過！」執行人員暫停標封，請重新核對機身。',[['再核機號',seal]],'17')}
 talk(0,'查封現場　／　執行人員','「請指認應由執行人員實施占有、交付保管並標封的機器。」',[['左機 A-17',retry],['右機 B-71',()=>{
  st.seal=true;room.seal();add('seal','空白筆錄','執行人員已占有右機、交付適當保管人並標封，目前只有照片，筆錄及清單尚空白。');field();room.jump('press')
 }]],'47 50')
}
function review(){
 if(st.done)return end()
 const j=st.wins,r=rounds[j],i=j===1?2:j===0?1:0
 const line=exec?['「借據就夾在卷裡，還有什麼好等的？」','「沈杭也核對過發票了，確實沒有爭議。怎麼查報單上還有我的機器？」','「貨運行剛來電，說要提告。那執行要不要停？」','「這張估值清冊有把執行費用算進去嗎？」','「有人提議直接把照片當作全部紀錄，我們來檢查一下。」'][j]:[s[1],s[2],'「我把最後一份檔案印出來了。你再聽一次這段說法。」'][j]
 talk(i,names[['cop','lin','sis'][i]],line,[['核對爭議發言',()=>battle(i,r)],['先翻卷宗',note],['返回現場',field]],r[3])
}
function battle(i,r){
 const j=st.wins,main=st.book.find(x=>x.name===r[4])
 if(!main)return field()
 const items=st.book.filter(x=>x!==main).slice(-3)
 items.splice((j+1)%(items.length+1),0,main)
 const speaker=['林澄','沈杭','梁硯'][i],target=[1,2,0,2,1][j]
 const lines=[r[1],exec?['我們帶來兩份文件。','兩部機器都印著廠名。','雙方對紙捲歸屬仍有爭議。','這份估值清冊是今天取得的。','這部機器在機房右側。'][j]:'這些資料都已經入卷。']
 lines.splice(target,0,r[2])
 document.body.classList.add('trial');music('court')
 const stop=()=>document.body.classList.remove('trial')
 wheel205(document.body,{title:r[0],ask:'用現場取得的卷證反駁有問題的說法。',context:r[1],items,backLabel:'回到現場',sequence:lines.map((text,k)=>({text,speaker,seat:0,target:k===target})),isHit:(_,k)=>items[k]===main,classic:()=>{stop();field()},submit:k=>{
  stop()
  if(items[k]!==main){st.miss++;save();return talk(i,speaker,'「'+items[k].desc+'」這份資料跟剛才的說法有什麼關係？',[['重新交鋒',review],['回現場',field]])}
  st.wins++;save()
  const after=()=>{if(st.wins===rounds.length)return exec?record():end();if(st.wins===1)return unlock();if(exec&&st.wins===3)return review();field()}
  talk(i+3,speaker+'　／　'+(j===1?'「等一下……」':'重新核對'),r[5],[[st.wins===1?'開啟機房':st.wins===rounds.length?(exec?'製作查封紀錄':'整理卷宗'):'繼續調查',after]],r[3])
  if(exec&&j===1)$('#law').innerHTML+='　<a target="_blank" rel="noopener" href="https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=TCHV%2C112%2C%E9%87%8D%E4%B8%8A%2C197%2C20260701%2C1">臺中高分院 112 重上 197 ↗</a>'
 }})
}
function record(){
 folder('查封筆錄及清單節錄','<div class="paper"><b>現場核對</b><p>港灣印刷廠機房　／　右側印刷機一部<br>狀態良好，已實施占有、交付保管並標封。<br>保管人已受告知。請依現場拓印填入機號。</p></div>',[['登錄 A-17',()=>{st.miss++;save();talk(5,'梁硯','「那是我的機號！看右邊那條封條。」',[['更正清單',record]])}],['登錄 B-71',()=>{add('signed','查封清單節錄','右機 B-71 一部；左機 A-17 排除。');end()}]],field)
}
function end(){
 st.done=true;save();music('field')
 talk(2,'結案　／　'+title,exec?'「今天只有右邊那台停下來。」梁硯將左機重新上墨。你把清單交回執行處，紙捲權屬爭議另列。':s[9],[['閱卷與法條',note],['重玩現場',()=>start(false)],['離開',exit]])
}
function exit(){if(parent!==window)parent.postMessage('atelier214-exit',location.origin);else location.href='./index.html?v=227'}
function start(resume){
 if(!resume)st=fresh()
 room.reset();$('#veil').hidden=true;music('field')
 if(st.route)room.door()
 if(has('drawer'))room.pull()
 if(st.seal)room.seal()
 save()
 if(st.done)return end()
 if(st.wins===rounds.length)return exec?record():end()
 field()
}
function returnToScene(){
 if(st.done)return end()
 if(st.wins===rounds.length)return exec?record():end()
 review()
}
$('#exit').onclick=exit;$('#memo').onclick=note;$('#map').onclick=map
addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data==='confirm-exit'&&!$('dialog[open]'))exit()})
$('#logo small').textContent=law+'　／　港灣印刷廠';document.title=$('h1').textContent=title
try{
 room=await build(use,names)
 try{st=JSON.parse(localStorage.getItem(saveKey))}catch{}
 const el=$('#load')
 el.textContent=exec?'兩台機器，一把鑰匙。你是隨行書記官，請在封條貼錯之前，查清誰是債務人、哪台機器能查封。':s[1]+'　與在場人交談，進入機房取證，以言彈核對矛盾。'
 el.append(document.createElement('br'))
 if(st?.visited.length)choice(el,st.done?'查看結案':'接續調查',()=>start(true))
 choice(el,'進入現場',()=>start(false))
 const preview=i=>{
  $('#veil').hidden=true
  const done=()=>{$('#stage').hidden=true;room.hideActor(-1);$('#veil').hidden=false}
  talk(i?5:2,'梁硯　／　印刷師',i?'「等一下，你手上那一份……哪裡找到的？」':'「這把鑰匙可以開門。至於門後的東西，你得自己查。」',[[i?'查看交談':'查看動搖',()=>preview(1-i)],['回到封面',done]])
 }
 choice(el,'查看梁硯',()=>preview(0))
 choice(el,'分章練習',()=>location.replace('./zero225.html?'+(exec?'case=harbor#library':'course='+n)))
 choice(el,'返回選單',exit)
}catch(e){console.error(e);$('#load').textContent='場景載入失敗。';choice($('#load'),'重新載入',()=>location.reload());choice($('#load'),'返回選單',exit)}
