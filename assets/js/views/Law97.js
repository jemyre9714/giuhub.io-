import {units,laws} from '../models/LawCases97.js';
const modes=['爭點辨識','法條定位','關鍵卷證','規範配對','法庭攻防'];
const tasks=['本案應優先討論哪個爭點？','本案最直接的條文依據為何？','哪項卷證最能幫助判斷？','哪件事實最符合這項法律分析？','對造的理由能成立嗎？請選擇適當回應。'];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cite=q=>laws[q[0][0]][0]+'第'+q[0].slice(1).replace('-','條之')+(q[0].includes('-')?'':'條');
const url=q=>'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+laws[q[0][0]][1]+'&flno='+q[0].slice(1);
export function question(unit,i,k){
 const list=units[unit].cases,q=list[i],other=shuffle(list.filter(x=>x[0]!==q[0]));
 const val=x=>[x[1],cite(x),x[5],x[2],x[4]][k];
 const answers=k===4?[q[4],q[3]]:[...new Set([val(q),...other.map(val)])].slice(0,3);
 return {unit,i,k,q,proof:shuffle([q[5],other[0][5],other[1][5]]),answers,order:shuffle(answers.map((_,i)=>i)),stem:k===3?q[4]:q[2]};
}
export const freshLaw=subject=>({subject,k:4,unit:null,deck:[],pos:0,log:[],answer:null});
function start(s,deck){Object.assign(s,{deck,pos:0,log:[],answer:null,claim:null,proof:null})}
export function playLaw(s,op,n){
 if(op==='home'){s.unit=null;return}
 if(op==='subject'){Object.assign(s,freshLaw(n));return}
 if(op==='kind'){s.k=n;return}
 if(op==='unit'){
  s.unit=n;const qs=units[n].cases;
  start(s,(s.k===5?[0,1,2,3,4]:[s.k]).flatMap(k=>shuffle(qs.map((q,i)=>question(n,i,k)))));return
 }
 if(op==='retry'){start(s,s.deck.filter((_,i)=>s.log[i]!==0).map(t=>question(t.unit,t.i,t.k)));return}
 if(s.pos>=s.deck.length)return;
 if(op==='pick'&&s.answer===null){
  if(s.deck[s.pos].k===4){s.claim=n;return}
  s.answer=n;s.log.push(n)
 }else if(op==='proof'&&s.answer===null&&s.claim!=null){
  const t=s.deck[s.pos];s.answer=s.claim;s.proof=t.proof[n];s.log.push(s.claim||Number(s.proof!==t.q[5]));s.claim=null
 }
 else if(op==='next'&&s.answer!==null){s.pos++;s.answer=null;s.proof=null}
}
const button=(label,op,n=0,on=false)=>'<button data-action="law97" data-arg0="'+op+'" data-arg1="'+n+'" class="'+(on?'hot':'')+'">'+label+'</button>';
const casesLink={'384':310565,'400':310581,'445':310626,'603':310784,'644':310825,'684':310865,'689':310870,'748':310929,'755':310936,'785':310966,'522':310703,'812':310993,'775':310956,'525':310706,'469':310650,'535':310716};
function citation(t){
 if(t.includes('113年憲判字第9號'))return t.replace('113年憲判字第9號','<a target="_blank" rel="noopener" href="https://cons.judicial.gov.tw/docdata.aspx?fid=97&id=352966">113年憲判字第9號 ↗</a>');
 const m=t.match(/釋字第?(\d+)號/),id=m?casesLink[m[1]]:null;
 return id?t.replace(m[0],'<a target="_blank" rel="noopener" href="https://cons.judicial.gov.tw/docdata.aspx?fid=100&id='+id+'">'+m[0]+' ↗</a>'):t
}
const panel=(u,q)=>'<div class="file97"><small>法條要旨與本案判斷</small><h3><a target="_blank" rel="noopener" href="'+url(q)+'">'+cite(q)+' ↗</a> · '+q[1]+'</h3><p>'+citation(q[4])+'。</p><p>應調查　'+q[5]+'</p><h3>要件審查順序</h3>'+u.path+'<details><summary>本章學理與實務延伸</summary><p>'+u.theory+'</p>'+citation(u.court)+'</details></div>';
const subjectNames=['刑法','行政法','警察法規','憲法'];
function lobby(s){
 const a=s.subject,sub=subjectNames[a],list=units.map((u,i)=>({...u,i})).filter(u=>u.name===sub);
 return '<header><small>西瓜寮裁判所　／　THE WEIGHT OF JUSTICE</small><h2>'+sub+'</h2><p>'+['犯罪階層與法益','行政決定與人民救濟','現場執法與權利界線','基本權與國家權力'][a]+'　·　'+list.length+' 章</p></header>'+
 ([1,2].includes(a)?'<nav>'+button('行政法','subject',1,a===1)+button('警察法規','subject',2,a===2)+'</nav>':'')+
 '<p>每章 10 案，選一種練 10 題，或以五種題型練完 50 題。自編案例，附法條原文連結。</p><nav>'+[...modes,'全章練習'].map((x,i)=>button(x,'kind',i,s.k===i)).join('')+'</nav><div class="grid97">'+list.map((u,j)=>button('<small>卷 0'+(j+1)+'　／　'+(s.k===5?50:10)+' 題</small><h3>'+u.title+'</h3>'+u.path,'unit',u.i)).join('')+'</div>'
}
export function drawLaw(s){
 const back=s.subject===0?'<button data-action="criminalMenu">返回刑法</button>':'<button data-action="showRoleSelect">返回模式</button>';
 let h='<section class="law97 tone'+s.subject+'"><nav>'+back+(s.unit!==null?button('返回章節','home'):'')+'</nav>';
 if(s.unit===null)return h+lobby(s)+'</section>';
 const u=units[s.unit],score=s.log.filter(x=>x===0).length,t=s.deck[s.pos];
 h+='<small>'+u.name+'　／　'+u.title+'　·　答對 '+score+' 題</small>';
 if(!t)return h+'<h2>結案　'+score+' / '+s.deck.length+'</h2><nav>'+(score<s.deck.length?button('重練錯題','retry',0,true):'')+button('再練一次','unit',s.unit)+'</nav>'+s.deck.map(({q,k},i)=>'<details><summary>'+(s.log[i]===0?'✓ ':'✕ ')+modes[k]+' · '+q[1]+'</summary>'+q[2]+panel(u,q)+'</details>').join('')+'</section>';
 const {q,k,order,answers,stem}=t;
 h+='<div class="brief97"><small>'+modes[k]+'　'+(s.pos+1)+' / '+s.deck.length+'</small><h3>'+stem+'</h3>'+(k===4?'<p>對方主張「'+q[3]+'」</p>':'')+'</div>';
 if(k===4&&s.answer===null&&s.claim!=null)h+='<p>你的主張　'+answers[s.claim]+'</p><h3>請提出關鍵卷證</h3><div class="opts97">'+t.proof.map((d,j)=>button(d,'proof',j)).join('')+'</div>';
 else if(s.answer===null)h+='<p>'+tasks[k]+'</p><div class="opts97">'+order.map((id,j)=>button('<b>'+('ABC'[j])+'</b>　'+answers[id],'pick',id)).join('')+'</div>';
 else h+='<h3>'+(s.log[s.pos]===0?'✓ 判斷正確':'✕ 再看一次')+'</h3><p>你的答案　'+answers[s.answer]+(s.proof?' ／ '+s.proof:'')+'</p>'+(s.answer?'<p>參考答案　'+answers[0]+'</p>':'')+panel(u,q)+button(s.pos+1===s.deck.length?'結案複習':'下一題','next',0,true);
 return h+'</section>'
}