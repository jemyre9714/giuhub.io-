import {wheel205} from './Wheel212.js';

export function openSearch212(){
 if(document.querySelector('#search212'))return;
 const root=document.createElement('dialog');
 root.id='search212';root.setAttribute('aria-label','刑事訴訟法特別劇情　六公尺之外');
 root.innerHTML='<div class="room"><div class="art"></div><div class="pins"></div></div><div class="top"><b></b><button>離開劇情</button></div><div class="story"><div class="who"></div><p aria-live="polite"></p><div class="choices"></div><div class="refs"></div></div>';
 const $=s=>root.querySelector(s);
 document.body.append(root);
 root.onclose=e=>{if(e.target===root)root.remove()};
 const quit=()=>root.close();
 $('button').onclick=quit;
 root.showModal();
 let early,notes,errors,scene;
 const law=(...ids)=>{
  $('.refs').replaceChildren();
  for(const id of ids){
   const a=document.createElement('a');a.textContent='刑訴 §'+id;a.target='_blank';a.rel='noopener';
   a.href='https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno='+id;$('.refs').append(a)
  }
 };
 function button(label,fn,x,y){
  const b=document.createElement('button');b.textContent=label;b.onclick=fn;
  if(x){b.style.left=x+'%';b.style.top=y+'%';$('.pins').append(b)}
  else $('.choices').append(b);
  return b
 }
 function draw(i,place,who,line,choices=[],ids=[]){
  root.classList.remove('trial');
  $('.pins').replaceChildren();$('.choices').replaceChildren();
  $('.art').style.backgroundPosition=(i%2?99.5:.5)+'% '+(i<2?.5:99.5)+'%';
  if(i!==scene&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   $('.art').animate([{opacity:.42,transform:'scale(1.045) translateX(-1.5%)'},{opacity:1,transform:'none'}],{duration:440,easing:'ease-out'});
  scene=i;
  $('.top b').textContent=place;$('.who').textContent=who;$('p').textContent=line;
  for(const [label,fn] of choices)button(label,fn);
  law(...ids);$('.story').scrollTop=0;
 }
 const facts=[
  ['詢問林澤',23,64,'林澤','「我開門，是要跟你們走。那間是我的書房，我不同意你們進去翻。」','住戶錄音','林澤只開門配合拘提，明確拒絕搜索。'],
  ['核對票據',58,47,'許警員','「拘票上的人就是他，已經依法拘提。手上只有拘票。沒人要逃，也沒有人在銷毀東西。」','執行紀錄','08:12 在沙發旁拘提，當時沒有搜索票或其他急迫事由。'],
  ['查看走廊',87,35,'你的現場速寫','林澤雙手上銬，兩名員警在旁。從沙發到書房書桌相隔六公尺，得先穿過走廊，再開抽屜。','現場位置圖','沙發與抽屜相隔六公尺，中間還有走廊。']
 ];
 function start(){
  errors=new Set();notes=new Map();early=false;
  draw(0,'刑訴特別篇  01　／　搜索與扣押','六公尺之外　·　模擬案件','三筆貨款匯進同一個空殼帳戶。報案人說，真正的收款人都寫在一本藍帳冊裡。你是到場的司法警察官，搭檔已在客廳拘提林澤。',[['08:12　進入現場',()=>lounge()]])
 }
 function lounge(j){
  const f=facts[j];
  if(f)notes.set(f[5],{name:f[5],desc:f[6]});
  draw(0,'08:12　客廳　／　紀錄 '+notes.size+' of 3',f?f[3]:'許警員',f?f[4]:'「有人說帳冊在書房。趁他還在，我們能順便搜嗎？」　點選畫面上的三個位置，查清現場情況。',notes.size===3?[['回應搭檔',decide]]:[]);
  facts.forEach(([name,x,y,,,key],i)=>{button((notes.has(key)?'✓ ':'')+name,()=>lounge(i),x,y).classList.toggle('seen',notes.has(key))});
 }
 function decide(){
  draw(0,'08:15　客廳　／　行動分歧','許警員','「書房就在走廊另一頭。要現在去找，還是先把報案人的資料送交檢察官？」',[['以附帶搜索進書房',()=>{early=true;study()}],['暫停搜索，報請檢察官聲請搜索票',warrant],['回看現場',()=>lounge()]])
 }
 function retry(key,tip,ids,go){
  errors.add(key);
  draw(scene,'程序檢核　／　暫停執行','搭檔提醒',tip,[['修正操作',go]],ids)
 }
 function warrant(){
  draw(0,'14:20　返回林宅　／　搜索票摘要','許警員','「法官依匯款紀錄、報案人證述核發搜索票了。限本日白天，在林宅書房找藍色貨款帳冊。共同居住的林姊姊在門口等。」',[['向林姊出示搜索票，請她在場',study],['先搜完，再給她看',()=>retry('出示搜索票','票已帶到現場。執行前應向在場的住居人出示，並請她在場。',[145,148],warrant)]])
 }
 function study(){
  draw(1,early?'08:16　書房　／　未持搜索票':'14:23　書房　／　已出示搜索票','許警員',early?'「我把進入時間記下了。林澤還在客廳，從那裡看不到這張桌子。」':'「林姊在旁邊看著。她說弟弟習慣把每筆貨款都寫在檯燈底下。」');
  button('書桌抽屜',drawer,33,73);
  button('查看書架',()=>draw(1,'書房　／　書架','現場觀察','整排是裝訂成套的舊雜誌。夾在旁邊的小紙條寫著「對帳後收回左邊抽屜」。',[['回書桌',study]]),82,38);
 }
 function drawer(){
  draw(2,'書房　／　左側抽屜','許警員','「這本的內頁有匯款日期和收款人，和報案人的三筆匯款相符。旁邊那封是家書，沒有其他涉案跡象。」');
  button('藍色帳冊',ledger,34,56);
  button('一併扣押家書',()=>retry('扣押範圍','沒有資料顯示家書能證明本案或屬可沒收之物。不要因為兩件東西擺在一起就全部帶走。',[133],drawer),73,42)
 }
 function ledger(){
  draw(2,'物證 A01　／　藍色貨款帳冊一冊','封存台','你在扣押物品目錄記下發現位置、時間與冊數。許警員拿著物證袋，等你確認交接手續。',[['封緘、蓋印並交付明細收據',receipt],['只拍照，帶走原件',()=>retry('扣押收據','帶走原件應詳列扣押物並交付收據，扣押物也要封緘或加上其他標識並蓋印。',[139],ledger)]])
 }
 function receipt(){
  const stamp=early?'08:19':'14:27';
  notes.set('扣押收據',{name:'扣押收據',desc:stamp+'　只扣押藍色貨款帳冊一冊，編號 A01。'});
  if(!early)notes.set('搜索票與筆錄',{name:'搜索票與筆錄',desc:'14:20 已向在場住居人出示。範圍為林宅書房內的藍色貨款帳冊。'});
  draw(2,stamp+'　／　A01 已封存','許警員',early?'「收據交給林澤了。他要我在筆錄上寫清楚，他從來沒同意我們進書房。」':'「收據交給帳冊所有人林澤了。執行結果也陳報核票法院了。」',[['數週後　出庭作證',brief]])
 }
 function brief(){
  draw(3,'準備程序　／　調查取證經過','審判長','「請把拘提、進入書房、取得帳冊的時間說清楚。」你現在代表辯方核對許警員的說法。切換左輪中的紀錄，對有矛盾的那一句發射。',[['開始詰問',trial],['翻閱現場紀錄',review]])
 }
 function review(i=0){
  const list=[...notes.values()];
  draw(3,'辯方卷宗　／　'+(i+1)+' of '+list.length,list[i].name,list[i].desc,[['下一份',()=>review((i+1)%list.length)],['開始詰問',trial]])
 }
 function trial(){
  root.classList.add('trial');
  const items=[...notes.values()],answer=early?'現場位置圖':'搜索票與筆錄';
  const lines=early?['拘提是在客廳完成的。','當時他一伸手，就能拉開書房的抽屜。','我們只帶走了一本藍色帳冊。']:['一開始，我們只有拘票。','林澤確實拒絕過搜索。','進書房以前，沒向任何人出示過搜索票。'];
  wheel205(root,{title:'六公尺之外',context:'找出許警員的記憶和現場紀錄不符之處。',ask:'哪份紀錄可以直接反駁這句話？',items,
   sequence:lines.map((text,i)=>({text,speaker:'許警員',seat:0,target:i===(early?1:2)})),
   classic:brief,backLabel:'回卷宗',isHit:(_,d)=>items[d].name===answer,
   submit:d=>{
    if(items[d].name===answer)return end();
    errors.add('證詞核對');
    draw(3,'詰問　／　尚未突破','辯護人',items[d].desc+'　這份紀錄還不能直接推翻她剛才的話。'+(early?'要確認當時能不能碰到抽屜。':'要區分第一次和第二次到場。'),[['重新詰問',trial],['核對卷證',review]])
   }})
 }
 function end(){
  draw(3,'庭訊更正　／　'+(early?'距離':'時間'),'許警員',early?'「等等……伸手就碰得到的是茶几，不是書桌。我把兩個位置記混了。那時我們還沒拿到搜索票。」':'「我漏掉下午那趟了。上午確實只有拘票，下午有向林姊出示搜索票。筆錄上的簽名是我的。」',[['聽取法庭分析',analysis]])
 }
 function analysis(){
  draw(3,early?'結局 B　／　越過走廊':'結局 A　／　兩次到場','審判長　·　模擬講評',early?'合法拘提不當然容許搜遍全屋。六公尺外的抽屜不在立即可觸及範圍，住戶拒絕，也沒有其他無票事由。事後封存無法補正。除另有規定，證據能力仍須衡量人權保障與公共利益。':'上午未搜書房，下午另有法官核發的搜索票，在票載範圍內找帳冊，住居人在場且已看過票。拒絕同意不妨礙這次持票搜索。帳冊與匯款相符可作證據，是否足以定罪還要另行判斷。',[['查看行動紀錄',summary]],early?[130,131,'131-1','158-4']:[128,133,145,148])
 }
 function summary(){
  const route=early?'08:16 無票進入 → 08:19 扣押':'14:20 出示搜索票 → 14:27 扣押';
  draw(2,'刑訴特別篇　／　結案','六公尺之外　·　'+notes.size+' 份紀錄','08:12 拘提 → '+route+' → A01 封緘及交付收據。'+(errors.size?'曾修正的操作　'+[...errors].join('、'):'操作未經提示修正。'),[['重回分歧',()=>{notes=new Map([...notes].slice(0,3));early=false;errors.clear();decide()}],['重新調查',start],['離開',quit]],[130,133,139])
 }
 start()
}
