import {build} from './world228.js'
import {wheel205} from './assets/js/views/Wheel226.js'
import {score} from './score222.js'
import {watch,photo} from './files228.js'
const $=s=>document.querySelector(s),clock=new URLSearchParams(location.search).get('case')==='watch'
const {title,place,law,code,actors,intro,names,notes,rounds,finish}=clock?watch:photo
const key='scene228-'+code,music=score($('#music'))
let room,st
const fresh=()=>({flags:[],wins:0,miss:0,done:false})
const has=k=>st.flags.includes(k)
function save(){room.sync(st.flags);try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
function add(k){if(!has(k))st.flags.push(k);save()}
function side(){document.body.style.setProperty('--side',(clock?room.p.x< -1.6:room.p.z< -1.07)?'100%':'0%')}
function choice(el,label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(b.isConnected)fn()};el.append(b)}
function refs(ids){return law+' '+ids.split(' ').map(k=>'<a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+code+'&flno='+k+'">§'+k+' ↗</a>').join(' ')}
function talk(i,who,text,actions=[['返回現場',field]],id=''){
 side();room.pause(true);$('#hud').hidden=true;$('#stage').hidden=false;room.hideActor(i==null?-1:i%3)
 const host=$('#portrait');host.replaceChildren()
 $('#stage').dataset.speaker=i==null?'none':i%3;$('#stage').classList.toggle('reaction',i>=3)
 if(i!=null){host.append(room.sheets[i]);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)host.animate([{opacity:.2,translate:(i%3===1?'-3':'3')+'vw 0'},{opacity:1,translate:'0 0'}],{duration:190})}
 $('#talk strong').textContent=who;$('#line').textContent=text;$('#law').innerHTML=id?refs(id):'';$('#options').replaceChildren()
 actions.forEach(a=>choice($('#options'),...a));$('#talk').scrollTop=0
}
function folder(label,content,actions=[],back=field){
 const d=$('#folder');room.pause(true);d.innerHTML='<small>'+place+'　／　'+law+'</small><h2>'+label+'</h2>'+content
 for(const [t,f] of [...actions,['收起',back]])choice(d,t,()=>{d.close();f()})
 d.oncancel=e=>{e.preventDefault();d.close();back()};d.showModal();d.scrollTop=0
}
const records=()=>st.flags.filter(k=>notes[k])
function goal(){
 if(st.done||st.wins===4)return clock?'officer':'keeper'
 if(clock){
  if(!has('officer'))return 'officer'
  if(!has('maker'))return 'maker'
  if(!has('ledger'))return 'ledger'
  if(!has('repair'))return 'repair'
  if(st.wins<2)return 'maker'
  if(!has('clock'))return 'clock'
  if(!has('island'))return 'island'
  if(st.wins===3&&!has('seal'))return 'island'
  return 'officer'
 }
 if(!has('order'))return 'order'
 if(!has('keeper'))return 'keeper'
 if(!has('camera'))return 'camera'
 if(st.wins<1)return 'keeper'
 if(!has('gate'))return 'gate'
 if(!has('safe'))return 'safe'
 if(!has('light'))return 'light'
 if(!has('pouch'))return 'tray'
 return 'keeper'
}
function field(){
 if(st.done)return end()
 if(st.wins===4)return finalForm()
 music('field');$('#stage').hidden=true;$('#hud').hidden=false;room.hideActor(-1);room.pause(false)
 const id=goal();room.aim(id)
 $('#memo').textContent='卷宗 '+records().length
 $('#goal').textContent=({
 officer:has(id)?'找紀衡核對查封紀錄':'向紀衡領取執行卷',maker:has(id)?'回維修區追問姜時雨':'問鐘錶師如何營業',ledger:'查西南角的寄修存根',repair:'翻看維修桌上的錶牌',clock:'查看東北角三座落地鐘',island:has(id)?'到中央展櫃指認查封物':'檢視中央座鐘的估價',
 order:'在長廊左側核對正本',keeper:has(id)?'向白朔核對說法':'確認看守人身分',camera:'只查看借展相機的公開銘牌',gate:'到紅色遮光門前辦理出示',safe:'調閱暗房的沖印編號',light:'開燈比對第零格',tray:'到沖洗盤確認封存對象'
 })[id]
}
function note(){
 folder('調查卷宗　'+st.wins+' / 4',records().map(k=>'<article><strong>'+notes[k][0]+'</strong><p>'+notes[k][1]+'</p></article>').join('')+rounds.slice(0,st.wins).map(r=>'<article>'+refs(r[4])+'<p>'+r[5]+'</p></article>').join(''),[['重新開始',()=>confirm('清除本案調查進度？')?start(false):field()]],st.done?end:field)
}
function map(){
 const points=Object.keys(room.stops).filter(k=>clock||room.stops[k][1]>-1.07||has('gate')).filter(k=>k!=='gate'||!has(k))
 const xy=(x,z)=>[160+x*(clock?22:18),156+z*(clock?28:17)]
 const mark=(k,j)=>{const [x,y]=xy(...room.stops[k]);return '<text x="'+x+'" y="'+y+'" fill="'+(k===goal()?'#ffdf77':'#fff')+'">'+(j+1)+'</text>'}
 const [x,y]=xy(room.p.x,room.p.z)
 folder(place,'<svg viewBox="0 0 320 320"><g fill="#24314a" stroke="#ffde85" stroke-width="2">'+(clock?'<rect x="28" y="30" width="264" height="252"/><circle cx="160" cy="163" r="31"/><path d="M40 50h68v36H40Z M228 33h55v28h-55Z"/>':'<rect x="97" y="20" width="126" height="272"/><path d="M97 138H183M214 138H223"/>')+'</g><circle cx="'+x+'" cy="'+y+'" r="11" fill="#178c92"/><g font-size="16" text-anchor="middle">'+points.map(mark).join('')+'</g></svg><p>藍點是你的位置。拖曳轉向，搖桿或 WASD 移動。點選目標或按 E 調查。</p>',points.map((k,j)=>[(j+1)+' '+names[k],()=>{room.jump(k);field()}]))
}
function read(k,label='收入卷宗',after=field){
 const [name,desc]=notes[k]
 folder(name,'<div class="paper"><p>'+desc+'</p></div>',[[has(k)?'核對完畢':label,()=>{add(k);after()}]])
}
function wrong(i,msg,back,ids){st.miss++;save();talk(i==null?null:i+3,i==null?'重新核對':actors[i],msg,[['重查現場',back]],ids)}
function challenge(){
 const [i,issue,claim,best,ids,rule,reply]=rounds[st.wins]
 if(!has(best))return field()
 talk(i,actors[i],'「'+claim+'」',[['進入言彈',()=>{
  const choices=records().filter(k=>k!==best).slice(-3)
  choices.splice((st.wins+1)%(choices.length+1),0,best)
  const items=choices.map(k=>({name:notes[k][0],desc:notes[k][1]}))
  const lines=(clock?[
   ['我替客人修錶。','錶牌上寫了編號。'],['校時器只有這一組。','每天都要用它。'],['座鐘是待售品。','還有三座落地鐘。'],['已交保管人。','現場也拍了照片。']
  ]:[
   ['這台相機在長廊。','暗房有一道紅門。'],['今天是我當值。','館裡還有人參觀。'],['有兩批底片。','一批是私人照片。'],['這是封存袋一號。','裡面有三條底片。']
  ])[st.wins]
  const target=(clock?[2,0,1,2]:[1,2,0,1])[st.wins]
  lines.splice(target,0,claim)
  document.body.classList.add('trial');music('court')
  const stop=()=>document.body.classList.remove('trial')
  wheel205(document.body,{title:issue,ask:'選取卷證，反駁有問題的那一句。',context:issue,items,backLabel:'回到調查',sequence:lines.map((text,k)=>({speaker:actors[i].split('　')[0],seat:0,text,target:k===target})),isHit:(_,k)=>choices[k]===best,classic:()=>{stop();field()},submit:k=>{
   stop()
   if(choices[k]!==best)return wrong(i,items[k].desc+'　這份資料還沒回答剛才的爭點。',challenge,ids)
   st.wins++;save()
   talk(i+3,actors[i],reply+'　'+rule,[[st.wins===4?'核對文書':'繼續調查',st.wins===4?finalForm:!clock&&st.wins===2?gate:field]],ids)
  }})
 }],['查閱卷宗',note],['回到現場',field]],ids)
}
function gate(){
 talk(0,actors[0],'「你們要進去的話，請讓我確認票上的房間。」',[['出示正本，請白朔在場',()=>{add('gate');field();room.jump('safe')}],['口頭轉述後獨自進入',()=>wrong(0,'看守人就在眼前，這次也沒有免用搜索票的例外。',gate,'145 148')]],'145 148')
}
function pack(){
 if(st.wins===2)return challenge()
 if(has('pouch'))return read('pouch')
 folder('底片封存袋','<div class="paper"><p>左盤　F-42　婚紗照<br>右盤　F-24　窗框與斜裂紋</p></div>',[['封存左盤',()=>wrong(0,'翻看第零格。這一批與本案無關。',pack,'133')],['封存右盤',()=>{add('pouch');field();room.jump('tray')}]])
}
function seal(){
 folder('指認查封物','<p>紀衡已核對估值，等待你指出應記入清單的物件。</p>',[['銀懷錶 R-16',()=>wrong(1,'這件已經查明是顧客寄修，請再看錶牌。',seal,'17')],['座鐘 S-08',()=>{add('seal');field();room.jump('island')}],['連落地鐘一起',()=>wrong(0,'核對本金及費用之和，再查看估值單。',seal,'50')]])
}
function use(k){
 const next=goal()
 if(st.done)return end()
 if(st.wins===4)return finalForm()
 if(k===next&&((k==='maker'&&has('maker')&&has('repair'))||(k==='officer'&&has('officer'))||(k==='keeper'&&has('camera')&&has('keeper'))))return challenge()
 switch(k){
 case 'officer':return talk(0,actors[0],'「我是執達員紀衡。債權人查報店內全部鐘錶。你跟我核對卷內金額，別把客人寄放的東西寫進去。」',[['核對確定判決',()=>read(k)],['離開',field]],'4 6')
 case 'maker':return talk(1,actors[1],'「這間店只剩我一個師傅。銀懷錶不能賣，那組校時器也不能拿走。」',[['追問校時器用途',()=>read(k)],['詢問懷錶',()=>talk(1,actors[1],'「請看紅皮帳簿，別只看錶面。寄修牌的背面刻了號碼。」')]])
 case 'repair':
  if(!has('ledger'))return talk(null,'錶背的字','刻著 R-16。先去紅皮帳簿找相同號碼的存根。')
  add('tag');return read(k,'翻牌並註記')
 case 'island':if(st.wins===3&&!has('seal'))return seal();return read(has('seal')?'seal':k)
 case 'keeper':return talk(0,actors[0],'「我是白朔，今天由我看守乙暗房。長廊的東西是借來展覽的。」',[['確認在場身分',()=>read(k)],['詢問片號',()=>talk(0,actors[0],'「看檔櫃的沖印單。F-24 跟 F-42 很容易看反。」')]])
 case 'gate':if(next!==k)return talk(null,'遮光門','先完成票面與現場核對。'+$('#goal').textContent);return st.wins===1?challenge():gate()
 case 'light':
  if(!has('safe'))return talk(null,'燈箱','眼前有兩批底片。到檔櫃核對片號和沖印特徵。')
  return folder('第零格　／　開啟燈箱','<p>一條底片的片頭有斜裂紋，畫面中央正是缺角窗框。</p>',[['比對 F-42',()=>wrong(null,'婚紗照沒有缺角窗框，請再讀沖印登記。',()=>use(k))],['比對 F-24',()=>{add('light');field();room.jump('light')}]])
 case 'tray':return has('light')?pack():talk(null,'沖洗盤','先從沖印紀錄和透光比對確認片號。')
 default:return read(k)
 }
}
function finalForm(){
 const labels=clock?['查封清單節錄','S-08 座鐘一座，另附保管紀錄','S-08 座鐘及三座落地鐘','54']:['扣押收據','F-24 黑白底片三條，交付白朔','照片一批，留在卷內即可','139']
 const ok=()=>{st.done=true;save();end()},bad=()=>wrong(null,'對照'+(clock?'保管交接單，確認查封數量。':'封存袋標籤，核對物品名目、數量與領受人。'),finalForm,labels[3])
 talk(null,labels[0],notes[clock?'seal':'pouch'][1],clock?[[labels[2],bad],[labels[1],ok]]:[[labels[1],ok],[labels[2],bad]],labels[3])
}
function end(){music('field');talk(clock?1:0,'結案　／　'+title,finish+'　更正 '+st.miss+' 次。',[['閱卷與法條',note],['重玩',()=>start(false)],['返回選單',exit]])}
function exit(){if(parent!==window)parent.postMessage('atelier214-exit',location.origin);else location.href='./index.html?v=228'}
function start(resume){
 if(!resume)st=fresh()
 room.reset();save();$('#veil').hidden=true
 if(resume&&!st.done&&st.wins<4)room.jump(goal())
 field()
}
function preview(i,j=0){
 $('#veil').hidden=true
 talk(i+j,actors[i],j?'「等一下，讓我再看一眼那份紀錄！」':clock?(i?'「每只錶都有自己的來歷。」':'「先確認標的，再動封條。」'):'「眼睛會騙人，底片也會。」',[[j?'查看交談':'查看動搖',()=>preview(i,3-j)],['回到封面',()=>{room.hideActor(-1);$('#stage').hidden=true;$('#veil').hidden=false}]])
}
document.body.style.setProperty('--row',clock?'0%':'100%')
$('h1').textContent=document.title=title;$('#logo small').textContent=law+'　／　'+place
$('#exit').onclick=exit;$('#memo').onclick=note;$('#map').onclick=map
$('#travel').hidden=false;$('#travel').textContent='前往線索';$('#travel').onclick=()=>room.jump(goal())
addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data==='confirm-exit'&&!$('dialog[open]'))exit()})
try{
 room=await build(use,names,clock)
 try{st=JSON.parse(localStorage.getItem(key))}catch{}
 const el=$('#load');el.textContent=intro;el.append(document.createElement('br'))
 if(st?.flags.length)choice(el,st.done?'查看結案':'繼續調查',()=>start(true))
 choice(el,'進入現場',()=>start(false))
 actors.forEach((a,i)=>choice(el,'查看'+a.split('　')[0],()=>preview(i)))
 choice(el,'返回選單',exit)
}catch(e){console.error(e);$('#load').textContent='場景載入失敗。';choice($('#load'),'重新載入',()=>location.reload());choice($('#load'),'返回選單',exit)}
