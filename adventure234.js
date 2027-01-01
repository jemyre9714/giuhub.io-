import {dialogue,exchanges} from './voices234.js'
import {wheel205} from './assets/js/views/Wheel226.js'
import {score} from './score222.js'
import {chapters as zero} from './station234.js'
import {lessons as course} from './library225.js'
import {chapters as paper,lessons as law,facts} from './harbor226.js'
import {files} from './extra226.js'
const selected=new URLSearchParams(location.search).get('course')
const mini=files[selected], indexMode=selected==='all'
const harbor=!!mini||indexMode||new URLSearchParams(location.search).get('case')==='harbor',chapters=harbor?paper:zero,lessons=mini?mini[3].map(row=>[mini[2],...row]):harbor?law:course
const titleGame=harbor?'封條之後':'第零軌',subject=mini?mini[0]:harbor?'強制執行法':'刑事訴訟法'
if(harbor){document.body.classList.add('harbor');document.title=titleGame+'｜民事執行處';document.querySelector('#home').textContent=titleGame;document.querySelector('#book').textContent='執行分章'}
const $=s=>document.querySelector(s),main=$('main'),actor=$('#actor'),music=score($('#music'))
const names=['唐禾','林澄','陸言'],portraits=[['tang224-tape','tang224-recoil'],['lin225','linShock225'],['lu225','luShock225']]
const refs=[
 ['最高法院 111 年度台上字第 5303 號','TPSM,111,台上,5303,20221229,1','拘捕當時是否立即可及，要看行動能力、控制狀態、距離與上鎖情形。'],
 ['最高法院 111 年度台上字第 3027 號','TPSM,111,台上,3027,20240229,1','就違規取供釋明而形成爭點後，檢方須證明違規非出於惡意及自白出於自由意志。'],
 ['司法院釋字第 582 號','https://cons.judicial.gov.tw/docdata.aspx?fid=100&id=310763','共同被告在其他被告的案件中有證人性質，應保障被告詰問的機會。'],
 ['最高法院 114 年度台上字第 6199 號','TPSM,114,台上,6199,20260903,1','即使同一共犯多次為一致供述，也要另查補強證據。']
]
const parts=[...new Set(lessons.map(x=>x[0]))],key=mini?'plant-v226-'+selected:harbor?'enforcement-harbor-v226':'criminal-zero-v225'
let data={act:0,seen:[],won:[],wrong:[],passed:[],review:[]},disk=true
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{disk=false}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{disk=false}if(!disk)$('#location').textContent='無法儲存，僅本次有效'}
const add=(arr,n)=>{if(!arr.includes(n))arr.push(n);save()}
function set(i){
 const k=mini?Number(selected)*2+i%2:harbor?26+i:22+i
 document.body.style.setProperty('--illustration','url(plate230-'+Math.floor(k/4)+'.webp)')
 document.body.style.setProperty('--room',k%2*100+'% '+(Math.floor(k/2)%2)*100+'%')
}
function face(n,react=false,center=false){
 actor.hidden=n==null;$('#staff')?.remove()
 if(n==null)return
 if(harbor){
  actor.hidden=true
  const el=document.createElement('div');el.id='staff';el.className=center?'center':''
  el.style.backgroundImage='url(faces233.webp)';el.style.backgroundPosition=(n*50)+'% '+(react?'100%':'0%');el.setAttribute('role','img');el.setAttribute('aria-label',['岑知衡','夏拓','林硯'][n]);main.before(el);return
 }
 actor.className=['','lin','man'][n]+(center?' hit':'')
 actor.src=portraits[n][+react]+'.webp';actor.alt=names[n];void actor.offsetWidth;actor.classList.add('pop')
}
let walk,version=0
function render(k,html,who,react=false,type=''){
 version++;walk?.pause()
 main.hidden=false;main.className=type;face(who,react)
 $('#location').textContent=k
 main.innerHTML='<section class="panel">'+html+'<div class="actions"></div></section>'
}
function button(label,fn,cls='',host=$('.actions')){
 const b=document.createElement('button');b.textContent=label;b.type='button';b.className=cls;b.onclick=fn;host.append(b);return b
}
function source(title,url){return '<a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>'}
function rule(ids,text){
 return '<div class="rules">'+subject+' '+ids.split(' ').map(id=>source('§'+id,'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+(mini?mini[1]:harbor?'B0010004':'C0010001')+'&flno='+id)).join(' ')+'<p>'+text+'</p></div>'
}
function practice(i){
 if(i==null)return ''
 const [name,url,note]=refs[i]
 return '<div class="rules">'+source(name,url.startsWith('https')?url:'https://judgment.judicial.gov.tw/FJUD/printData.aspx?id='+url)+'<p>'+note+'</p></div>'
}
function leave(){if(parent!==window)parent.postMessage('atelier214-exit',location.origin);else location.href='./index.html?v=234'}
$('#leave').onclick=leave
$('#home').onclick=home
$('#book').onclick=library
addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data==='confirm-exit'&&!$('dialog[open]'))leave()})
function home(){
 if(indexMode)return courses()
 if(mini)return field()
 set(0)
 render(subject,'<small>現場篇　／　四幕連續案件</small><h1>'+titleGame+'</h1><p>'+(harbor?'「封條貼上去之前，先告訴我，這台機器究竟是誰的？」':'「箱子還在，母帶不見了。律師，你相信一段沒有聲音的錄音嗎？」')+'</p><progress value="'+data.won.length+'" max="12"></progress><small>劇情 '+data.won.length+' / 12　・　分章 '+data.passed.length+' / '+lessons.length+'</small>',0)
 button(data.won.length===12?'查看結局':data.won.length||data.seen.length?'繼續調查':harbor?'接手執行卷':'接下委任',()=>data.won.length===12?ending():intro(),'go')
 button(harbor?'執行分章練習':'刑訴分章練習',library)
 if(data.seen.length)button('重開劇情',()=>{if(confirm('重開四幕劇情？分章成績會保留。')){Object.assign(data,{act:0,seen:[],won:[],wrong:[]});save();intro()}})
}
const chapter=()=>chapters[data.act],rows=()=>chapter()[3],base=()=>3*data.act,place=()=>chapter()[1]
function intro(){
 set(data.act);music(data.act<2?'field':'court')
 const [title,loc,intro]=chapter()
 render(loc,'<small>第 '+(data.act+1)+' 幕　／　'+loc+'</small><h2>'+title+'</h2><p>'+intro+'</p>'+(data.act===0?'<p>搖桿或 WASD 移動，拖曳轉向。靠近物件按「調查」或 E。</p>':''),[0,2,1,0][data.act])
 button('進入'+loc,field,'go')
 if(data.won.length)button('回顧卷宗',journal)
}
function journal(){
 render('劇情卷宗','<small>'+titleGame+'　／　取得順序</small><h2>卷證與審查紀錄</h2>'+data.seen.map(n=>{
  const r=chapters[Math.floor(n/3)][3][n%3]
  return '<h3>'+r[4]+'</h3>'+r[5]+rule(r[6],r[7])+(data.won.includes(n)?'<p>'+r[9]+'</p>'+practice(r[11]):'')
 }).join(''),null,false,'shelf')
 button('返回調查',field,'go')
}
const speakers=['唐禾','林澄','陸言','岑知衡','夏拓','林硯']
const hints=[
 [
  '我去取皮箱的時候，陸言還在售票機旁邊。等我發現母帶不見，有人已經在喊抓小偷了。',
  '我打開的是自己的紅皮箱。警察想撬的那個櫃子是陸言租的，別把兩件事記在一起。',
  '剛才站務員說六點就會覆寫。律師，那段影像還救得回來嗎？',
  '幸好你把東側的畫面保住了。那個穿灰外套的人，我在月台上沒見過。'
 ],[
  '林警員說我認了。律師，你聽聽看，我到底認了什麼？',
  '我有回答名字。可是一問到母帶，我就說晚上不想再談了。',
  '把錄音往後放。第二分鐘我說要等你，第四分鐘才提到那個盒子。',
  '空盒和母帶，明明是兩樣東西。怎麼到了紙上，就變成我拿了母帶？'
 ],[
  '那天是我整理的訪談摘要。修理工本人今天還沒來。',
  '維修單上的確只簽了一個「陸」字。我沒在維修站，不能替修理工認人。',
  '你問這三份附件？我把錄音轉成文字，後來又印了一份。',
  '三個附件編號，對應的是同一段錄音。你看這裡，起訖時間都一樣。'
 ],[
  '陸言把信封也留下了。他說，法院收到上訴狀的那天，判決書還沒寄到。',
  '那張上訴狀很短，只有「不服」兩個字。他一直擔心自己寫得太少。',
  '我最想知道的是，當我打開皮箱以前，陸言到底站在哪裡。',
  '我把畫面停在灰衣人伸手的那一秒。你看右下角，售票機前的那個人。'
 ],
 '先翻到主文。紙業公司有兩張文件，你得看清楚每張上面欠錢的人是誰。',
 '我拍了整排機器。可要是把照片順序打亂，你還能指出被查封的是哪一台嗎？',
 '投標箱空了，不代表程序結束。把估價、拍次和繳款日期各寫成一行。',
 '這筆費用我好像看過兩次。分配日就在下週，先把帳冊攤開比一比。'
]
function trainingScene(part){
 if(harbor)return 26+['異議與救濟','動產與生計','拍賣與分配','債權執行'].indexOf(part)
 if(/訊問|偵查|辯護/.test(part))return 23
 if(/期間|救濟與執行|特殊程序|告訴/.test(part))return 25
 if(/拘捕|搜索|強制/.test(part))return 22
 return 24
}
function drill(label,ids,j){
 if(mini)return study(label,ids,j)
 const n=ids[j],[part,title,fact,claim,law,reason,note,src,url,ask]=lessons[n]
 const id=trainingScene(part),person=(harbor?3:0)+n%3
 const returnHere=()=>drill(label,ids,j)
 const seen=data.stations?.[n]||[]
 const labels=['案情紀錄','爭議主張','法條索引']
 const content=[fact,'「'+claim+'」',rule(law,note)]
 const investigate=i=>{
  render(title,'<small>'+subject+'　／　'+part+'</small><h2>'+labels[i]+'</h2><p>'+content[i]+'</p>',(n+i)%3)
  button(seen.includes(i)?'回到現場':'記入卷宗',()=>{
   if(!seen.includes(i)){seen.push(i);(data.stations??={})[n]=seen;save()}
   returnHere()
  },'go')
 }
 return roam(id,labels,labels.map((_,i)=>seen.includes(i)),title,investigate,person,
  ask||'「'+title+'」這一卷，先看案情，再對照爭議主張。你能指出對方漏了哪個要件嗎？',
  returnHere,()=>catalog(label,ids),()=>study(label,ids,j))
}
function field(){
 const id=mini?[1,3,4,6,0,11,12][Number(selected)]:(harbor?26:22)+data.act
 const names=mini?lessons.map(r=>r[1]):rows().map(r=>r[2])
 const seen=names.map((_,i)=>mini?data.passed.includes(i):data.seen.includes(base()+i))
 const count=seen.filter(Boolean).length,loc=mini?mini[2]:place()
 const investigate=i=>mini?study(mini[2],[0,1,2],i):inspect(i)
 const person=mini?null:[0,2,1,0,3,4,3,5][id-22]
 return roam(id,names,seen,loc,investigate,person,harbor?hints[id-22]:hints[data.act][data.act===0&&data.won.includes(0)?3:Math.min(count,data.act===0?2:3)],field,mini?()=>catalog(mini[2],[0,1,2]):null,mini?null:advance)
}
async function roam(id,names,seen,loc,inspectPoint,person,hint,resume,choose,finish){
 const count=seen.filter(Boolean).length
 const investigate=i=>{
  if(i!==3)return inspectPoint(i)
  render(loc,'<small>現場交談</small><h2>'+speakers[person]+'</h2><p>'+hint+'</p>',person%3)
  button('回到現場',resume,'go')
 }
 const ticket=++version
 set(mini?id%2:id-(harbor?26:22));face(null);music(id===24||id===25||id===28?'court':'field')
 $('#location').textContent=loc+'　'+count+'/3'
 main.hidden=false;main.className='roam';main.innerHTML='<p>正在進入'+loc+'…</p>'
 const host=$('#walk'),tools=host.querySelector('.tools')
 tools.replaceChildren()
 if(choose)button('選卷',choose,'',tools)
 else if(data.seen.length)button('卷宗',journal,'',tools)
 const next=host.querySelector('.next')
 next.hidden=count===3
 if(finish&&count===3)button(!choose&&data.won.length===base()+3?'整理本幕':'核對主張',finish,'go',tools)
 if(person!=null){names=[...names,speakers[person]];seen=[...seen,true]}
 try{
  if(!walk){
   const {explorer}=await import('./walk233.js')
   if(ticket!==version)return
   walk=explorer(host)
  }
  await walk.open(id,names,seen,investigate,person)
  if(ticket===version)main.hidden=true
 }catch(error){
  if(ticket!==version)return
  console.error(error)
  render(loc,'<h2>'+loc+'</h2><p>目前無法啟動立體場景，可重試或從清單調查。</p>',null)
  names.forEach((name,i)=>button((seen[i]?'✓ ':'◇ ')+name,()=>investigate(i)))
  button('重試場景',resume)
  if(finish&&count===3)button('核對主張',finish,'go')
 }
}
function inspect(i){
 const r=rows()[i]
 const sourceName=harbor?'現場調查':['站務員','拘捕紀錄','唐禾','陸言','警詢錄音','閱卷比對','訪談摘要','庭訊紀錄','附件核對','收狀紀錄','上訴狀','二審勘驗'][base()+i]
 render(place(),'<small>'+sourceName+'　／　'+r[2]+'</small><h2>'+r[4]+'</h2><p>'+r[3]+'</p>'+rule(r[6],r[7]),harbor?[[1,1,0],[2,2,2],[1,1,0],[1,2,0]][data.act][i]:[null,null,0,2,2,null,null,null,null,null,2,null][base()+i])
 button(data.seen.includes(base()+i)?'回到現場':'記入卷宗',()=>{add(data.seen,base()+i);field()},'go')
}
function advance(){
 const i=rows().findIndex((_,j)=>!data.won.includes(base()+j))
 if(i<0){
  if(data.act===3)return ending()
  data.act++;save();return intro()
 }
 review(i)
}
function review(i){
 const r=rows()[i];music('court')
 if(!harbor){
  const id=base()+i
  render(place(),'<small>'+place()+'　／　'+(i+1)+' · 3</small><h2>'+exchanges[id][3]+'</h2><p>選擇卷證，反駁有問題的推論。</p>',names.indexOf(exchanges[id][0])<0?null:names.indexOf(exchanges[id][0]))
  button('進入交鋒',()=>fight(i),'go');button('翻閱卷宗',journal)
  return
 }
 render(place(),'<small>程序攻防　／　'+(i+1)+' · 3</small><h2>'+(harbor?['受理執行','現場查封','拍賣變價','扣押與分配']:['車站調查','警詢爭議','證據調查','上訴審查'])[data.act]+'</h2>'+rule(r[6],r[7])+'<p>聽完陳述，選一份卷證，對著有問題的那一句發射。可以暫停或逐句核對。</p>',[1,2,0][i])
 button('進入交鋒',()=>fight(i),'go');button('翻閱卷宗',journal)
}
function shuffled(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function duel(title,context,lines,items,correct,back,submit,who){
 main.hidden=true;$('#bar').hidden=true;face(who,false,true)
 const finish=fn=>{main.hidden=false;$('#bar').hidden=false;fn()}
 wheel205(document.body,{title,context,sequence:lines,items,ask:'選取卷證或主張，反駁錯誤推論。',backLabel:'回到爭點',isHit:(_,n)=>items[n].id===correct,classic:()=>finish(back),submit:n=>finish(()=>submit(items[n]))})
}
function sequence(a,b,c,target){
 const list=[{speaker:'卷內紀錄',text:a,target:false},{speaker:'審判長',text:c,target:false}]
 list.splice(target,0,{speaker:'爭議主張',text:b,target:true});return list
}
function fight(i){
 const r=rows()[i],id=base()+i
 const items=shuffled(rows().map((s,j)=>({name:s[4],desc:s[5],id:j})))
 const lines=harbor?sequence(facts[data.act][i],r[8],'請指出這個判斷的依據。',[1,2,0,2,1,0,1,0,2,0,2,1][id]):dialogue(id,r[8])
 const who=harbor?[1,2,0][i]:names.indexOf(exchanges[id][0])
 const portrait=who<0?null:who
 duel(r[2],harbor?r[7]:exchanges[id][3],lines,items,i,()=>review(i),item=>{
  const ok=item.id===i
  if(ok)add(data.won,id);else add(data.wrong,id)
  render(place(),'<small>'+ (ok?'反駁成立':'證物不符')+'　／　'+item.name+'</small><h2>'+(ok?(harbor?r[10]:r[2]+' · 核對完成'):'這份資料能證明什麼？')+'</h2>'+(ok&&!harbor?'<p>'+r[10]+'</p>':'')+'<p>'+(ok?r[9]:item.desc+'　重新比對「'+r[8]+'」')+'</p>'+rule(r[6],r[7])+practice(r[11]),portrait,ok)
  button(ok?(i===2?'完成本幕':'下一爭點'):'重新反駁',ok?advance:()=>fight(i),'go')
  button('回到現場',field)
 },portrait)
}
function ending(){
 set(3);music('field')
 render('終幕',(harbor?'<small>民事執行處　／　結案</small><h2>清單上少了一台機器</h2><p>查封清冊、拍賣價款和分配表終於核對完畢。夏拓傳來一段聲音。那台誤封的老印刷機，今晚又開工了。</p>':'<small>第零軌　／　判決日</small><h2>沒有聲音的證人</h2><p>二審撤銷原判決，改判陸言無罪。母帶仍下落不明。</p><p>唐禾把空盒放在桌上。「那天我請他幫我拿這個。沒想到，最後得靠一段無聲的畫面，才有人相信他說的是空盒。」</p>')+'<p>首次答對 '+(12-data.wrong.length)+' / 12　'+data.wrong.map(n=>chapters[Math.floor(n/3)][3][n%3][4]).join('、')+'</p>',0)
 button(harbor?'進入執行分章':'進入刑訴分章',library,'go');button('回顧卷宗',journal);button('回首頁',home)
}
function library(){
 if(mini||indexMode)return courses()
 set(3)
 render(subject,'<small>分章演練　／　各案獨立</small><h2>'+subject+'　'+data.passed.length+' / '+lessons.length+'</h2><div class="list"></div>',null,false,'shelf')
 const list=$('.list')
 function entry(label,ids){
  const b=button(label,()=>catalog(label,ids),'',list)
  b.innerHTML+='<b>'+ids.filter(n=>data.passed.includes(n)).length+' / '+ids.length+'</b>'
 }
 if(data.review.length)entry('錯題重練',[...data.review])
 parts.forEach(part=>entry(part,lessons.flatMap((r,n)=>r[0]===part?[n]:[])))
 button('回到'+titleGame,home)
}
function catalog(label,ids){
 render(label,'<small>'+(mini?subject+'　／　':'')+'選擇卷次</small><h2>'+label+'</h2><div class="list"></div>',null,false,'shelf')
 ids.forEach((n,j)=>button((data.review.includes(n)?'↺ ':data.passed.includes(n)?'✓ ':'')+(j+1)+'　'+lessons[n][1],()=>drill(label,ids,j),'',$('.list')))
 button('返回分章',library);if(mini)button('回到現場',field)
}
function study(label,ids,j){
 const n=ids[j],[part,title,fact,claim,law,reason,note,src,url,ask]=lessons[n]
 set(mini?n%4:trainingScene(part)-(harbor?26:22));music('court')
 const back=()=>study(label,ids,j)
 render(label,'<small>'+part+'　／　'+(j+1)+' · '+ids.length+'</small><h2>'+title+'</h2><p>'+fact+'</p>'+rule(law,note)+(ask?'<p>'+ask+'</p>':''),n%3)
  const pool=shuffled(lessons.flatMap((x,k)=>x[0]===part&&x[4]!==law&&x[1]!==title?[k]:[]))
  const items=shuffled([n,...pool.slice(0,2)]).map(id=>({id,name:lessons[id][5].split(/[。；，]/)[0].slice(0,19),desc:lessons[id][5]}))
  function answer(item){
   const ok=item.id===n
   if(ok){data.review=data.review.filter(v=>v!==n);add(data.passed,n)}else add(data.review,n)
   render(label,'<small>'+(ok?'反駁成立':'重查爭點')+'</small><h2>'+title+'</h2><p>「'+claim+'」</p>'+rule(law,reason)+(src&&src!=='刑事訴訟法'?source(src,url):''),n%3,ok)
   button(ok?(j+1===ids.length?'回到分章':'下一卷'):'重試本卷',ok?j+1===ids.length?library:()=>drill(label,ids,j+1):back,'go')
   button('分章索引',library);button('回到現場',mini?field:()=>drill(label,ids,j))
  }
 if(mini){
  button('進入交鋒',()=>duel(part,fact,sequence(fact,claim,ask||'哪一項理由能直接反駁對方？',n%3),items,n,back,answer,n%3),'go')
 }else{
  const group=document.createElement('div')
  group.className='reasons'
  group.innerHTML='<p>「'+claim+'」</p><strong>哪個理由能反駁這句話？</strong>'
  $('.actions').before(group)
  items.forEach(item=>button(item.desc,()=>answer(item),'reason',group))
 }
 button('返回選卷',()=>catalog(label,ids));button('回到現場',mini?field:()=>drill(label,ids,j))
}
function courses(){
 set(1);render('跨科卷宗','<small>港灣印刷廠　／　跨科卷宗</small><h2>廠區風波</h2><div class="list"></div>',null,false,'shelf')
 files.forEach((row,i)=>button(row?row[0]+' · '+row[2]:'強制執行法 · 封條之後',()=>location.replace('./zero225.html?'+(row?'course='+i:'case=harbor')),'',$('.list')))
 button('刑事訴訟法 · 第零軌',()=>location.replace('./zero225.html'))
}
if(mini||indexMode){
 document.title='廠區風波｜'+(mini?subject:'跨科卷宗')
 $('#home').textContent=mini?mini[0]:'廠區風波';$('#book').textContent='換科目'
 set(1)
}
if(location.hash==='#library')library();else home()
