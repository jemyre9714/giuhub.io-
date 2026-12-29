import {executionBanner} from './Execution119.js?v=122';
import {units as baseUnits,laws as baseLaws,courses} from '../models/LawCases97.js?v=103';
import {enforcementUnits} from '../models/Enforcement119.js?v=188';
const units=[...baseUnits,...enforcementUnits],laws={...baseLaws,強:['強制執行法','B0010004'],險:['保險法','G0390002'],事:['民事訴訟法','B0010001']};
const modes=['爭點辨識','法條定位','關鍵卷證','規範配對','法庭攻防'];
const tasks=['本案應優先討論哪個爭點？','本案最直接的條文依據為何？','哪項卷證最能幫助判斷？','哪件事實最符合這項法律分析？','對造的理由能成立嗎？請選擇適當回應。'];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cite=q=>laws[q[0][0]][0]+'第'+q[0].slice(1).replace('-','條之')+(q[0].includes('-')?'':'條');
const url=q=>'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+laws[q[0][0]][1]+'&flno='+q[0].slice(1);
export function question(unit,i,k){
 const list=units[unit].cases,q=list[i],other=shuffle(list.filter(x=>x!==q&&x[1]!==q[1]&&x[5]!==q[5]&&(k!==1||x[0]!==q[0])));
 const val=x=>[x[1],cite(x),x[5],x[2],x[4]][k];
 const paired=q[6]?.test;
 const answers=k===3&&paired?[q[2],q[6].contrast+'。']:k===4?[q[4],q[3]]:[...new Set([val(q),...other.map(val)])].slice(0,3);
 return {unit,i,k,q,proof:shuffle([q[5],other[0][5],other[1][5]]),answers,order:shuffle(answers.map((_,i)=>i)),stem:k===3?q[4]:q[2]+(paired&&k===1?'請定位「'+q[1]+'」的直接依據。':'')};
}
export const freshLaw=subject=>({subject,k:4,unit:null,deck:[],pos:0,log:[],answer:null});
function start(s,deck){Object.assign(s,{deck,phase:0,pressed:false,pos:0,log:[],answer:null,claim:null,proof:null})}
export function playLaw(s,op,n){
 if(op==='home'){s.unit=null;return}
 if(op==='subject'){Object.assign(s,freshLaw(n));return}
 if(op==='kind'){s.k=n;return}
 if(op==='lesson'){
  const unit=Math.floor(n/100),i=n%100;
  s.unit=unit;s.lesson=n;
  start(s,(s.k===5?[0,1,2,3,4]:[s.k]).flatMap(k=>shuffle(units[unit].cases.flatMap((q,j)=>q[6].n===units[unit].cases[i][6].n?[question(unit,j,k)]:[]))));return
 }
 if(op==='unit'){
  s.lesson=null;
  s.unit=n;const qs=units[n].cases;
  start(s,(s.k===5?[0,1,2,3,4]:[s.k]).flatMap(k=>shuffle(qs.map((q,i)=>question(n,i,k)))));return
 }
 if(op==='retry'){start(s,s.deck.filter((_,i)=>s.log[i]!==0).map(t=>question(t.unit,t.i,t.k)));return}
 if(s.pos>=s.deck.length)return;
 if(s.trialUnit&&op==='reply'){s.phase=4;return}if(s.trialUnit&&op==='judge'){s.phase=5;return}if(op==='hear'){s.phase=1;return}
 if(op==='object'){s.phase=2;return}
 if(op==='press'){s.pressed=true;return}
 if(op==='pick'&&s.answer===null){
  if(s.deck[s.pos].k===4){s.claim=n;return}
  s.answer=n;s.log.push(n)
 }else if(op==='proof'&&s.answer===null&&s.claim!=null){
  const t=s.deck[s.pos];if(s.trialUnit)s.phase=3;s.answer=s.claim;s.proof=t.proof[n];s.log.push(s.claim||Number(s.proof!==t.q[5]));s.claim=null
 }
 else if(op==='next'&&s.answer!==null){s.pos++;s.phase=0;s.pressed=false;s.answer=null;s.proof=null}
}
const button=(label,op,n=0,on=false)=>'<button data-action="law97" data-arg0="'+op+'" data-arg1="'+n+'" class="'+(on?'hot':'')+'">'+label+'</button>';
const casesLink={718:310899,'384':310565,'400':310581,'445':310626,'603':310784,'644':310825,'684':310865,'689':310870,'748':310929,'755':310936,'785':310966,'522':310703,'812':310993,'775':310956,'525':310706,'469':310650,'535':310716};
function citation(t){
 if(t.includes('113年憲判字第9號'))return t.replace('113年憲判字第9號','<a target="_blank" rel="noopener" href="https://cons.judicial.gov.tw/docdata.aspx?fid=97&id=352966">113年憲判字第9號 ↗</a>');
 const m=t.match(/釋字第?(\d+)號/),id=m?casesLink[m[1]]:null;
 return id?t.replace(m[0],'<a target="_blank" rel="noopener" href="https://cons.judicial.gov.tw/docdata.aspx?fid=100&id='+id+'">'+m[0]+' ↗</a>'):t
}
const reading103=[{"程6":"30、53","程8":"18、33、34","程5":"43","職3":"25"},{"程92":"3、6","程114":"24","程110":"7","程101":"25","程119":"14、23","程123":"17、21"},{"程150":"2","程165":"12","程157":"4","程166":"12","程136":"18","程148":"20"},{"職6":"13、14、15、16、23","職7":"19、20、21","職8":"23、24、25","職9":"29、30、38"},{"職19":"4、5、6","職21":"11","職26":"25、26","職29":"30、31、32、33","職31":"30、36、37、38"},{"社2":"5","社8":"15、16","社9":"16","社12":"19","社13":"20","社14":"20"},{"社55":"22、23","社58":"22、27","社48":"9","社59":"27"},{"社63":"3","社72":"7","社85":"22","社87":"25、26"},{"械1":"2、3","械6":"15、23、30","械7":"5、23、30","械8":"23","械9":"16、23","械10":"24、31"},{"集8":"6","集26":"21","集2":"3","憲14":"2、9、11"},{"執27":"26、33","執32":"34","執6":"4","執9":"6、35","執29":"27"},{"警2":"3、23","警8":"14","警9":"5","程19":"25"},{"人3":"3","人4":"4","人5":"5","人7":"14、18","人8":"9"},{"中5":"12","中6":"13","中7":"8","中9":"8、15"},{"保25":"14","保27":"17","保30":"17","保77":"26","保78":"29"},{"賠2":"9、10、11、12、19","賠3":"15、19","賠10":"16","職30":"9","職31":"17、18、19"},{}];
function study(q,u){
 const m=q[6];if(!m)return '';
 const a=u.name==='行政法'?1:2;
 const pages=a===2?reading103[m.n-1]?.[q[0]]:null;
 const point=a===1?({4:'附款的容許性及救濟 15:27',18:'國賠成立要件（一）13:24 · 委託與助手'})[m.n]:({4:'身分查證（二）10:36',5:'警職法救濟 11:53 · 當場異議'})[m.n];
 return '<p>第 '+m.n+' 章 · '+m.title+(pages?'　講義複習 p.'+pages:'')+'</p>'+(m.rule?'<h3>判斷依據</h3><p>'+citation(m.rule)+'</p><p>本案　'+q[2]+'</p><p>對照案　'+m.contrast+'。因此'+(m.positive?'不符合':'符合')+'「'+m.test+'」的判準。</p>':'')+'<p>'+m.theory+'</p><a target="_blank" rel="noopener" href="'+course(a,m.n-Number(a===2))+'">回看本章講義與影片'+(point?' · '+point:'')+' ↗</a>'
}
const panel=(u,q)=>q.basis115||'<div class="file97"><small>法條要旨與本案判斷</small><h3><a target="_blank" rel="noopener" href="'+url(q)+'">'+cite(q)+' ↗</a> · '+q[1]+'</h3><p>'+citation(q[4])+'。</p><p>應調查　'+q[5]+'</p><h3>要件審查順序</h3>'+(q[6]?.path||u.path)+(q[6]?study(q,u):'<details><summary>'+(u.name==='強制執行法'?'本章審查提示':'本章學理與實務延伸')+'</summary><p>'+u.theory+'</p>'+citation(u.court)+'</details>')+'</div>';
const subjectNames=['刑法','行政法','警察法規','憲法','強制執行法'];
function course(a,i){return 'https://app.wordup.com.tw/en/materials/'+courses[a][0]+'/chapter/'+courses[a][1][i]}
function lobby(s){
 const a=s.subject,sub=subjectNames[a],list=units.map((u,i)=>({...u,i})).filter(u=>u.name===sub);
 const count=list.reduce((n,u)=>n+u.cases.length,0);
 return (a===4?executionBanner(false)+'<nav><button data-action="openField122">3D 查封現場</button><button data-action="openField122" data-arg0="dossier">連續實務案件・分流與分配</button></nav>':a?'<img style="display:block;width:min(100%,560px,66vh);height:auto;margin:0 auto 12px;border-radius:12px" width="1672" height="941" alt="'+['','行政法・權力的界線','警察法規・街頭的裁量','憲法・自由的尺度'][a]+'" src="assets/cover106-'+a+'.webp">':'')+(a?'':'<header><small>西瓜寮裁判所　／　THE WEIGHT OF JUSTICE</small><h2>'+sub+'</h2><p>'+['犯罪階層與法益','行政決定與人民救濟','現場執法與權利界線','基本權與國家權力'][a]+'　·　'+list.length+' 章</p></header>')+
 ([1,2].includes(a)?'<nav>'+button('行政法','subject',1,a===1)+button('警察法規','subject',2,a===2)+'</nav>':'')+
 '<p>'+list.length+(a===1||a===2?' 卷 · ':' 章 · ')+count+' 件自編案例 · 五種練習共 '+count*5+' 題。法庭攻防需提出理由與卷證。</p><nav>'+[...modes,'全章練習'].map((x,i)=>button(x,'kind',i,s.k===i)).join('')+'</nav><div class="grid97">'+list.map((u,j)=>'<div>'+button('<small>卷 '+String(j+1).padStart(2,'0')+'　／　'+(u.cases.length*(s.k===5?5:1))+' 題</small><h3>'+u.title+'</h3>'+(u.ref?'<small>新卷 · '+u.ref+'</small><br>':'')+u.path,'unit',u.i)+(u.cases[0][6]?'<details><summary>挑選單章練習（全章練習每章 50 題）</summary><nav>'+u.cases.map((q,i)=>i&&u.cases[i-1][6].n===q[6].n?'':button((q[6].n===0?'導讀　':'第 '+q[6].n+' 章　')+q[6].title+' · '+(s.k===5?50:10)+' 題','lesson',100*u.i+i)).join('')+'</nav></details>':'')+'</div>').join('')+'</div>'
}
export function drawLaw(s){
 const back=s.subject===0?'<button data-action="criminalMenu">返回刑法</button>':'<button data-action="showRoleSelect">返回模式</button>';
 let h='<section class="law97 tone'+s.subject+'"><nav>'+back+(s.unit!==null?button('返回章節','home'):'')+'</nav>';
 if(s.unit===null)return h+lobby(s)+'</section>';
 const u=s.trialUnit||units[s.unit],score=s.log.filter(x=>x===0).length,t=s.deck[s.pos];
 h+='<small>'+u.name+'　／　'+u.title+(s.lesson!=null?' ／ '+u.cases[s.lesson%100][6].title:'')+'　·　答對 '+score+' 題</small>';
 if(!t)return h+'<h2>結案　'+score+' / '+s.deck.length+'</h2><nav>'+(score<s.deck.length?button('重練錯題','retry',0,true):'')+button('再練一次',s.lesson!=null?'lesson':'unit',s.lesson??s.unit)+'</nav>'+s.deck.map(({q,k},i)=>'<details><summary>'+(s.log[i]===0?'✓ ':'✕ ')+modes[k]+' · '+q[1]+'</summary>'+q[2]+panel(u,q)+'</details>').join('')+'</section>';
 const {q,k,order,answers,stem}=t;
 const step=s.trialUnit&&s.answer!==null&&s.phase<5?(s.phase===3?'我方陳述':'對方追問'):s.answer!==null?'評議與解析':k!==4?'選擇答案':s.phase===0?'閱卷':s.phase===1?(s.pressed?'釐清爭點':'聽取主張'):s.claim==null?'選擇主張':'提出卷證';
 h+='<small style="color:#89e3d9">　▸ '+step+'</small>';
 const role=[['檢察官','辯護人'],['葉澄夏','褚明謙'],['江凜','顧霜凌'],['陸宸之','方墨言'],['岑知衡','夏拓（代讀）']][s.subject];
 if(s.trialUnit&&s.answer!==null&&s.phase<5){return h+'<h3>'+ (s.phase===3?role[0]+'　我方主張「'+answers[s.answer]+'」，提出「'+s.proof+'」。':role[1]+'　這份卷證如何支持你對「'+q[1]+'」的判斷？')+'</h3>'+button(s.phase===3?'對方追問':'聽取評議',s.phase===3?'reply':'judge',0,true)+'</section>'} if(k===4&&s.answer===null&&s.phase<2){
 h+='<div class="brief97"><small>審判長　／　第 '+(s.pos+1)+' 案</small><h3>'+stem+'</h3></div>';
 if(!s.phase)return h+button(s.subject===4?'聽取爭議主張':'聽取對方主張','hear',0,true)+'</section>';
 return h+'<h3>'+role[1]+'　「'+q[3]+'」</h3>'+(s.pressed?'<p>審判長　請依序說明。'+(q[6]?.rule||q[6]?.path||u.path)+'</p><p>待查爭點　'+q[1]+'</p>':button('威懾','press'))+button('異議！','object',0,true)+'</section>'
 }
 h+='<strong>'+(k===4&&s.answer===null?role[0]:'審判長')+'</strong>';
 h+='<div class="brief97"><small>'+modes[k]+'　'+(s.pos+1)+' / '+s.deck.length+'</small><h3>'+stem+'</h3>'+(k===4?'<p>對方主張「'+q[3]+'」</p>':'')+'</div>';
 if(k===4&&s.answer===null&&s.claim!=null)h+='<p>你的主張　'+answers[s.claim]+'</p><h3>請提出關鍵卷證</h3><div class="opts97">'+t.proof.map((d,j)=>button(d,'proof',j)).join('')+'</div>';
 else if(s.answer===null)h+='<p>'+tasks[k]+'</p><div class="opts97">'+order.map((id,j)=>button('<b>'+('ABC'[j])+'</b>　'+answers[id],'pick',id)).join('')+'</div>';
 else h+='<h3>'+(s.log[s.pos]===0?'✓ 判斷正確':'✕ 再看一次')+'</h3><p>你的答案　'+answers[s.answer]+(s.proof?' ／ '+s.proof:'')+'</p>'+(s.answer?'<p>參考答案　'+answers[0]+'</p>':'')+panel(u,q)+(u.ref?'<p><a style="color:#ffda91" target="_blank" rel="noopener" href="'+course(s.subject,u.chapter)+'">'+u.ref+' ↗</a></p>':'')+button(s.pos+1===s.deck.length?'結案複習':'下一題','next',0,true);
 return h+'</section>'
}
export function renderLaw(root,h,s,hall='district'){
 const t=s.unit===null?null:s.deck[s.pos],html=drawLaw(s),cr=s.subject===0;
 let frame=root.querySelector('.frame98');
 if(!t){root.innerHTML=h+html;root.querySelector('.law97').scrollIntoView({block:'start'});return}
 if(!frame||frame.dataset.hall!==hall||frame.dataset.subject!==String(s.subject)){
 root.innerHTML=h+'<iframe class="frame98" title="模擬法庭" src="court3d.html?v=189&hall='+hall+'&view=7&'+(cr?'criminal=1&prosecutor=shen':'public98='+s.subject+'&civil=0')+'"></iframe>'+html;
 frame=root.querySelector('.frame98');
 frame.dataset.hall=hall;frame.dataset.subject=s.subject
 }else root.querySelector('.law97').outerHTML=html;
 const view=s.trialUnit&&s.phase===3?(cr?3:2):s.trialUnit&&s.phase===4?(cr?2:3):t.k!==4||!s.phase||s.answer!==null?7:s.phase===1?(cr?2:3):(cr?3:2);
 frame.send98=()=>frame.contentWindow?.postMessage({type:cr?'court78-speaker':'civil94',view,line:s.trialUnit&&s.phase>=3?(s.phase===3?t.answers[s.answer]:s.phase===4?'這份卷證如何支持你的主張？':t.q[4]):view===7?t.stem:t.q[s.phase===1?3:4],pose:s.phase===5?'close':s.claim!=null?'read':s.phase===1?'think':s.phase===0?'notes':'argument'},location.origin);
 frame.send98();frame.scrollIntoView({block:'start'})
}
export function reason114(t){return "<p>"+t.q[2]+"</p>"+panel(units[t.unit],t.q)}