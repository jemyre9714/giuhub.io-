import {lesson204,exchange204} from './Bench204.js';
import {cases165,sections165} from '../models/Special165.js';
import {action91} from './Prosecutor91.js?v=94';
import {drills} from '../models/ChapterDrills86.js';
import {criminal,procedure,theory,extraSources,constitution} from '../models/LawNotes86.js';
import {ensembleCover81,caseProsecutor81,castName81,speaker81} from './Cast81.js?v=83';
import {renderRecord80,recordCSS80} from './CourtRecord80.js?v=115';
// V77 separate criminal substantive-law hearing engine; V76 roster/portraits retained.
import {cases77,chaptersG,chaptersS,courseG,courseS,sources} from '../models/PenalCases77.js?v=77';
import {procCases,procSources,procChapters,linCourse} from '../models/ProcedureCases78.js?v=78';
import {pairedCases} from '../models/PairedCases.js';
// 保留原有案件的編號，新增卷宗只接在最後。
export const allCases78=[...cases77,...procCases,...pairedCases,...drills,...cases165];
const procedureSections=[...procChapters,'偵查與起訴門檻','上訴期間與程序救濟'];
const pairHelp='<p class="case77-note">對照卷每案有兩個版本。先判原案，再依變更的事實重判。兩版卷證放在同一卷內，請選當輪的直接依據。可隨時開啟「判斷方法」。</p>';
export {cases77};
export const fresh77=(caseId=0)=>({caseId,step:0,score:0,argument:null,evidence:null,results:[],submitted:false,reviewed:false,dialogue:'opening',panel:null,recordTab:'evidence',recordIndex:0,authorities:[]});
export function select77(state,kind,id){
 if(!state||state.submitted||!['argument','evidence'].includes(kind)||!Number.isInteger(id))return false;
 const c=allCases78[state.caseId],q=c?.questions[state.step];
 if(!q||id<0||id>=(kind==='argument'?q.options.length:c.evidence.length))return false;
 state[kind]=id;state.panel=null;return true;
}
export function submit77(state){
 const c=allCases78[state?.caseId],q=c?.questions[state?.step];
 if(!q||state.submitted||state.argument===null||(!c.lesson&&state.evidence===null))return false;
 const arg=state.argument===q.correct,ev=state.evidence===q.evidence;
 const earned=c.lesson?(arg?10:0):(arg?6:0)+(ev?4:0);
 state.score+=earned;state.results.push({arg,ev,earned,argument:state.argument,evidence:state.evidence,authorities:[...(state.authorities||[])]});state.submitted=true;state.panel=null;
 return true;
}
export function next77(state){
 if(!state?.submitted)return false;
 state.step++;state.argument=null;state.evidence=null;state.submitted=false;state.reviewed=false;state.dialogue=allCases78[state.caseId].lesson?'question':'claim';state.panel=null;state.authorities=[];state.recordTab='evidence';state.recordIndex=0;return true;
}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(action,arg,label,active=false)=>'<button type="button" data-action="'+action+'" data-arg0="'+arg+'" aria-pressed="'+active+'">'+esc(label)+'</button>';
const href=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' ↗</a>';
const css='<style>.p77{color:#f6ead7;background:#12131e;padding:clamp(12px,3vw,28px);line-height:1.7;text-align:left}.p77 h2,.p77 h3{color:#e6c8ff;line-height:1.35}.p77 small{color:#bbaed2}.p77 a{color:#b8d8ff;overflow-wrap:anywhere}.p77 button{background:#272738;color:#fff1de;border:1px solid #6a547b;border-left:4px solid #ba85dd;text-align:left;min-height:44px;padding:12px;cursor:pointer;font-weight:bold}.p77 button[aria-pressed=true]{background:#654286;outline:2px solid #e5b2ff}.p77 button:disabled{opacity:.55;cursor:default}.p77 .cases{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(245px,100%),1fr));gap:8px}.p77 details{border-top:1px solid #584662;padding:10px 0}.p77 summary{cursor:pointer;font-weight:bold}.p77 .hearing{background:#242134;border-left:4px solid #e78991;padding:14px;margin:12px 0}.p77 .record{display:grid;gap:8px}.p77 .record button{font-weight:normal}.p77 .answer{background:#1e2a31;border-left:4px solid #7bc8c2;padding:12px}.p77 .case77-head{display:flex;align-items:center;gap:10px}.p77 .portrait77{flex:none;width:88px;aspect-ratio:3/4;background-image:url(assets/prosecutors82.webp?v=82);background-size:400% auto;background-position:var(--x) 0%;border:1px solid #80638e}.p77 .score77{font-variant-numeric:tabular-nums}.p77 .case77-step{height:6px;background:#343243;overflow:hidden;margin:9px 0}.p77 .case77-step span{display:block;height:100%;background:#bc87df}.p77 .source{padding:10px;border-bottom:1px solid #4a4358}.p77 .source strong{display:block}.p77 .case77-note{font-size:13px;color:#b8b0bc}.p77 .case77-recall{animation:reveal77 .4s ease-out}@keyframes reveal77{from{opacity:.3;transform:translateY(4px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.p77 .case77-recall{animation:none}}</style>';
function specialMenu165(){
 const start=allCases78.length-cases165.length;
 return '<h3>刑法分則 · 法益別攻防</h3><p>五區共 50 案，每案 5 題。選一項主張及相符卷證，再聽取辯方與審判長意見。</p>'+
 sections165.map((name,j)=>'<details data-block165="'+j+'"><summary>'+name+' · 10 案／50 題</summary><div class="cases">'+
 cases165.map((c,i)=>c.section165===j?'<button data-action="prosecutionCase" data-arg0="'+(start+i)+'" data-topic165="'+j+'" data-icon165="'+c.icon165+'"><small>刑法分則 · '+name+' · §'+c.law[0]+'</small><strong>'+esc(c.title)+'</strong></button>':'').join('')+'</div></details>').join('');
}
export function penalMenu77(selected){
 const sections=[['g','刑法總則',chaptersG],['s','刑法分則',chaptersS],['x','刑罰與其他法益',['刑罰及沒收','財產犯罪','文書犯罪','偽證及誣告']]];
 const groups=sections.map(([g,label,chapters])=>'<details open><summary>'+label+'　'+chapters.length+' 章</summary>'+chapters.map((name,i)=>{
  const n=g==='g'&&i===15?18:i+1;
  const rows=allCases78.map((c,j)=>[c,j]).filter(([c])=>c.group===g&&c.chapter===n);
  const list=study=>rows.filter(([c])=>!!c.lesson===study).map(([c,j])=>button('prosecutionCase',j,c.title)).join('');
  const count=rows.reduce((sum,[c])=>sum+(c.lesson?c.questions.length:0),0);
  return '<details><summary>第'+(i+1)+'章 '+esc(name)+'　研習 '+count+' 題</summary><p>'+esc(theory[g+n])+'</p><b>法庭攻防</b><div class="cases">'+list(false)+'</div><b>分卷練習 · 每卷 10 題</b><div class="cases">'+list(true)+'</div></details>';
 }).join('')+'</details>').join('');
 return css+'<section class="p77">'+ensembleCover81(false)+specialMenu165()+'<h3>案件與理論研習</h3><p class="case77-note">展開章節，先讀理論再選卷。研習題只選理由，法庭攻防另須提出卷證。選項上方可展開條文與實務來源。</p>'+groups+pairHelp+
 '<details><summary>教材與命題參考</summary><p>章節及爭點參考 '+href(courseG,'臺大刑法總則')+'、'+href(courseS,'臺大刑法分則')+'。未繳回款項的案例參照 '+href('https://wwwq.moex.gov.tw/exam/wHandExamQandA_File.ashx?c=201&code=114120&q=1&s=0504&t=Q','考選部114年四等法院書記官刑法概要')+' 的爭點。研習題為自擬，並非官方試題或標準答案。</p></details>'+
 '<details><summary>實務與解釋索引</summary>'+Object.values({...sources,...extraSources}).filter(s=>s[0]!=='教材').map(s=>'<div class="source"><small>'+esc(s[0])+'</small><strong>'+href(s[2],s[1])+'</strong>'+esc(s[3])+'</div>').join('')+'</details><p class="case77-note">舊判例效力依法院組織法第57條之1辨別。條文摘要僅供學習，全文請查官方連結。</p></section>';
}
const lessonNotes={paper:['10','00:43:24 可罰違法性；00:54:00 實務見解'],chance:['10','01:05:47 偶然防衛；01:11:38 論罪方式'],risk:['8','02:25:24 義務違反關聯性'],object:['9','01:28:07 構成要件錯誤'],defend:['11','01:11:15 正當防衛'],legality:['3','00:44:41 禁止類推；01:44:01 禁止溯及'],act:['6','02:51:26 受意思支配'],attempt:['13','01:39:34 未遂要件；01:42:49 著手'],partners:['15','00:14:35 共同正犯要件；00:42:42 行為分擔'],concurrence:['16','00:11:07 競合區別；01:21:34 法律效果']};
export function procedureMenu78(){return css+'<section class="p77">'+ensembleCover81(true)+'<h3>程序攻防案件</h3>'+pairHelp+procedureSections.map((name,i)=>'<details open><summary>'+esc(name)+'</summary><div class="cases">'+allCases78.map((c,j)=>[c,j]).filter(([c])=>c.group==='p'&&c.chapter===i+1).map(([c,j])=>button('prosecutionCase',j,c.title)).join('')+'</div></details>').join('')+'<details><summary>裁判資料庫</summary>'+Object.values(procSources).filter(s=>/憲判字|釋字|判決|大法庭|判例/.test(s[0])).map(s=>'<div class="source"><small>'+esc(s[0])+'</small><strong>'+href(s[2],s[1])+'</strong>'+esc(s[3])+'</div>').join('')+'</details></section>'}
// V79: one speaker, one bubble; optional drawers are never part of the resting layout.
export function advanceDialogue79(st){
 if(!st||st.submitted||!allCases78[st.caseId]?.questions[st.step])return false;
 if(st.dialogue==='opening')st.dialogue=allCases78[st.caseId].lesson?'question':'claim';
 else if(st.dialogue==='claim')st.dialogue='question';
 else return false;
 st.panel=null;return true;
}
export function togglePanel79(st,panel){
 if(!st||!['argument','evidence','record','law','recap','method','basis','close'].includes(panel))return false;
 const c=allCases78[st.caseId],q=c?.questions[st.step];
 if(!c)return false;
 if(['argument','evidence'].includes(panel)&&(!q||st.submitted||st.dialogue!=='question'))return false;
 if(panel==='method'&&!c.method)return false;
 if(panel==='recap'&&q)return false;
 st.panel=panel==='close'||st.panel===panel?null:panel;
 if(st.panel==='law'||st.panel==='evidence'){st.recordTab=st.panel==='law'?'law':'evidence';st.recordIndex=0;st.panel='record';}return true;
}
export function courtTurn78(m){const turn=baseCourtTurn81(m),c=allCases78[(m.prosecution77||fresh77()).caseId],id=caseProsecutor81(c);return {...turn,speaker:speaker81(turn.speaker,id),prosecutor:id,pose:action91(m.prosecution77||fresh77(),c,turn,id)};}
function reply92(c,q,st){
 const choice=q.options[st.argument];
 const fact=q.claim.replace(/^[^：]*：/,'').replace(/[。？！]+$/,'');
 if(c.lesson){
   const example=q.contrast?.[st.argument];
   const text=/救人.*破窗/.test(fact)
     ? '檢方選了「'+choice+'」。請分開說明，破窗這個動作和救人的目的，分別影響哪一步判斷？'
     : [
       '檢方把「'+fact+'」歸在「'+choice+'」。請指出，哪個事實讓你排除其他選項？',
       '等等。把「'+fact+'」和「'+example+'」放在一起看，兩者的判斷依據相同嗎？',
       '我想追問的是「'+fact+'」。從這個事實到「'+choice+'」，中間還要做什麼判斷？',
       '如果換成「'+example+'」，檢方還會主張「'+choice+'」嗎？請說明兩個例子的關鍵差別。'
     ][example?(st.caseId+st.step)%4:0];
   return {speaker:'辯護人',text,view:2,theme:'blue'};
 }
 const evidence=c.evidence[st.evidence].desc.replace(/[。]+$/,'');
 const p=c.group==='p';
 const point=String(q.stage||'本案爭點');
 const text=[
   '關於「'+point+'」，'+(p?'辯方':'檢方')+'引用了「'+evidence+'」。這份卷證能直接支持剛才的結論嗎？',
   '請看卷內記載：「'+evidence+'」。我方質疑的是，從這裡怎麼推到「'+choice+'」？',
   '異議！「'+choice+'」是對方的主張。請先說明「'+evidence+'」究竟證明了哪個事實。',
   '我方請求釐清「'+point+'」。即使採信「'+evidence+'」，還有哪些條件必須審查？'
 ][(st.step+(c.trialIndex??st.caseId))%4];
 return {speaker:p?'檢察官':'辯護人',text,view:p?3:2,theme:p?'red':'blue'};
}
function baseCourtTurn81(m){
 const st=m.prosecution77||fresh77(),c=allCases78[st.caseId],q=c.questions[st.step],p=c.group==='p';
 if(!q)return {speaker:'審判長',text:c.outcome,view:7,theme:'gold'};
 const exchange=!m.trial115&&exchange204(st,c,q);
 if(exchange)return exchange;
 if(st.submitted&&st.reviewed)return {speaker:'審判長',text:assessment(c,q,st.results.at(-1)),view:7,theme:'gold'};
 if(st.submitted&&st.dialogue==='reply')return reply92(c,q,st);
 if(c.lesson&&st.submitted)return {speaker:'檢察官',text:q.claim.slice(4)+['就這個事實，我主張應從「','我的判斷是「','回到本題，我選擇「'][st.step%3]+q.options[st.argument]+(st.step%3===0?'」著手。':'」。'),view:3,theme:'red'};
 if(st.submitted)return {speaker:p?'辯護人':'檢察官',text:q.options[st.argument]+'。卷內依據：'+c.evidence[st.evidence].desc+((st.authorities||[]).length?'。援引：'+st.authorities.map(a=>a.name).join('、')+'。':''),view:p?2:3,theme:p?'blue':'red'};
 if(st.dialogue==='opening')return {speaker:'審判長',text:c.fact,view:7,theme:'gold'};
 if(c.lesson&&st.dialogue!=='opening')return {speaker:'審判長',text:q.ask,view:7,theme:'gold'};
 if(st.dialogue==='question')return {speaker:'審判長',text:q.ask,view:7,theme:'gold'};
 const split=q.claim.indexOf('：'),speaker=split<0?'審判長':q.claim.slice(0,split);
 return {speaker,text:split<0?q.claim:q.claim.slice(split+1),view:speaker.includes('檢察官')?3:speaker.includes('辯護人')?2:7,theme:speaker.includes('檢察官')?'red':speaker.includes('辯護人')?'blue':'gold'};
}
const compactCss79=`<style>
.discussion78{position:relative;background:#0e111b;isolation:isolate}
.discussion78>iframe{height:clamp(205px,49dvh,520px)!important}
.discussion78-body{position:relative}
.c79{position:relative;background:#131621;color:#f3eee5;font:500 15px/1.5 system-ui,sans-serif;text-align:left;padding:7px 10px 9px;--ink:#e5b76c}
.c79[data-theme="red"]{--ink:#ef7f8b}.c79[data-theme="blue"]{--ink:#81bfe9}
.c79-top,.c79-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.c79-top{font-size:11px;color:#d5c7b6;justify-content:space-between;margin:0 0 3px}
.c79-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.c79-bubble{display:block;border:2px solid var(--ink);border-radius:8px;padding:9px 12px 10px;box-shadow:0 4px 16px #0007;background:#0d111b}
.c79-name{display:inline-block;background:var(--ink);color:#181019;font-weight:900;padding:1px 10px;margin:0 0 4px;border-radius:2px;transform:skew(-6deg)}
.c79-text{max-height:24dvh;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font-size:clamp(14px,2.4vw,18px);line-height:1.5}
.c79-controls{margin-top:7px}
.c79 button{min-height:36px;cursor:pointer;border:1px solid #736b80;border-radius:5px;background:#252737;color:#fff;padding:5px 10px;font-size:12px;line-height:1.35;font-weight:700}
.c79 button[aria-pressed=true]{border-color:var(--ink);background:#463b4e}
.c79 button:disabled{opacity:.45;cursor:default}
.c79 button:focus-visible,.c79 a:focus-visible{outline:2px solid #fff;outline-offset:2px}
.c79 .primary79{background:var(--ink);color:#181019;border-color:var(--ink);margin-left:auto}
.c79 .drawer79{position:absolute;bottom:calc(100% + 4px);left:8px;right:8px;z-index:5;background:#151927;border:1px solid var(--ink);border-radius:9px;box-shadow:0 -5px 30px #000b;padding:9px;max-height:min(40dvh,360px);overflow:auto;overscroll-behavior:contain}
.c79 .drawer-head79{display:flex;justify-content:space-between;align-items:center;gap:8px;position:sticky;top:-9px;background:#151927;padding:4px 0;z-index:1;color:var(--ink);font-weight:bold}
.basis86{font-size:13px;color:#efdcba;line-height:1.55;margin-bottom:7px;overflow-wrap:anywhere}.basis86 summary{padding:6px;cursor:pointer;background:#282739;border-bottom:1px solid #53516a}.basis86 p{color:#faf7ed}.c79-controls button{overflow-wrap:anywhere;max-width:100%}
.c79 .drawer-list79{display:grid;gap:6px}.c79 .drawer-list79 button{text-align:left;min-height:42px;font-size:14px}
.c79 .drawer79 p{margin:5px 0;font-size:13px}.c79 .drawer79 a{color:#b9d9ff;overflow-wrap:anywhere}.c79 .drawer79 .source{padding:5px 0;border-bottom:1px solid #3f4050}.c79 .drawer79 .source strong{display:block}.c79 .drawer79 small{color:#c7bad6}
.c79 .feedback79{color:#d4d8be;font-size:12px;margin-top:5px}
@media(max-height:550px) and (orientation:landscape){.discussion78>iframe{height:clamp(125px,43dvh,240px)!important}.c79{padding:4px 7px}.c79-bubble{padding:5px 9px}.c79-text{max-height:23dvh;font-size:14px}.c79-controls{margin-top:4px}.c79 button{min-height:32px;padding:4px 8px}.c79 .drawer79{max-height:43dvh}}
</style>`;
const act79=(action,label,arg,cls='',disabled=false)=>'<button type="button" class="'+cls+'" data-action="'+action+'"'+(arg===undefined?'':' data-arg0="'+esc(arg)+'"')+(disabled?' disabled':'')+'>'+esc(label)+'</button>';
const panel79=(st,key,label)=>'<button type="button" data-action="courtPanel79" data-arg0="'+key+'" aria-expanded="'+(st.panel===key)+'" aria-pressed="'+(st.panel===key)+'">'+esc(label)+'</button>';
const lawAddress=(code,n)=>'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+code+'&flno='+n;
function sourcePanel(c){if(c.basis115)return c.basis115;
 const p=c.group==='p', table=p?procedure:criminal;
 const laws=c.law.map(n=>[(p?'刑訴法':'刑法')+'第'+n.replace('-','條之')+(n.includes('-')?'':'條'),p?'C0010001':'C0000001',n,table[n]]);
 if(c.group==='g'&&[2,3].includes(c.chapter))laws.push(...constitution);
 const refs=c.refs.map(k=>(p?procSources:sources)[k]||extraSources[k]).filter(Boolean);
 return '<div class="basis86"><details><summary>條文與要旨（引號為原文）　'+laws.map(x=>esc(x[0])).join('、')+'</summary>'+
 laws.map(([name,code,n,desc])=>'<div class="source"><b>'+href(lawAddress(code,n),name+' 全文')+'</b><p>'+esc(desc)+'</p></div>').join('')+
 '</details>'+refs.map(([type,name,url,desc])=>'<details><summary>'+esc(type)+' · '+esc(name)+'</summary><p>'+esc(desc)+'</p>'+href(url,'查閱來源')+'</details>').join('')+'</div>';
}
function assessment(c,q,r){if(r.missed)return '未在時間內回應，本題 0 分。'+q.reason;
 if(!c.lesson)return lesson204(c,c.questions.indexOf(q))?.reason||q.reason;
 const j=r.arg?(q.correct+1)%q.options.length:r.argument;
 return q.reason+'\n對照「'+q.options[j]+'」的例子是「'+q.contrast[j]+'」。';
}
function review86(c,st){
 return (c.method?'<p>'+esc(c.method)+'</p>':'')+sourcePanel(c)+c.questions.map((x,i)=>{
  const r=st.results[i];
  return '<div class="source"><b>'+esc(x.stage)+' ｜ '+(r?.earned??0)+' / 10</b><p>'+esc(x.claim)+'</p>'+
  (r?'<p>你的選擇　'+esc(r.missed?'逾時':x.options[r.argument])+'</p>':'')+'<p>'+esc(r?assessment(c,x,r):x.reason)+'</p>'+
  (c.lesson?'':'<p>卷證　'+esc(c.evidence[x.evidence].name)+'</p>')+'</div>';
 }).join('');
}

function drawer79(st,c,q){
 if(!st.panel)return '';
 if(['record','law','evidence'].includes(st.panel))return renderRecord80(st,c);
 const titles={basis:'本題法源',method:'判斷方法',argument:'選擇理由 · 本題法源',evidence:'選擇支持卷證',record:'案情及卷證',law:'法條、學說與實務',recap:'庭後複習'};
 let content=st.panel==='basis'?sourcePanel(c):'';
 const lesson=lesson204(c,st.step);
 if(st.panel==='basis'&&lesson&&st.reviewed)content='<div class="source"><b>辯方示範</b><p>'+esc(lesson.answer)+'</p><b>檢方追問</b><p>'+esc(lesson.reply)+'</p><b>法庭評議</b><p>'+esc(lesson.reason)+'</p></div>'+content;
 if(st.panel==='argument'&&q)content=sourcePanel(c)+'<div class="drawer-list79">'+q.options.map((o,i)=>button('penalArgument77',i,o,st.argument===i)).join('')+'</div>';
 
 
 
 if(st.panel==='method')content=(c.lesson?'<p>'+esc(c.fact)+'</p>':'')+'<div class="source"><b>'+esc(c.method.split('｜')[0])+'</b><p>'+esc(c.method.split('｜')[1])+'</p></div>'+sourcePanel(c);
 if(st.panel==='recap')content=review86(c,st);
 return '<aside class="drawer79" role="region" aria-label="'+titles[st.panel]+'"><div class="drawer-head79">'+titles[st.panel]+act79('courtPanel79','關閉 ×','close')+'</div>'+content+'</aside>';
}
export function courtroom77(m){
 const st=m.prosecution77||fresh77(),c=allCases78[st.caseId],q=c.questions[st.step],p=c.group==='p',turn=courtTurn78(m);
 let h=compactCss79+recordCSS80+'<section class="c79" data-theme="'+turn.theme+'"><div class="c79-top"><span class="c79-title">'+esc(c.title)+' ・ '+esc(castName81(turn.prosecutor))+' 檢察官 ・ '+(q?esc(q.stage):'法庭評議・法律結論')+'</span><span>'+(q?(st.step+1)+'/'+c.questions.length:'結案')+'　'+st.score+'/'+c.questions.length*10+' 分</span>'+act79('criminalMenu','返回')+'</div><div class="c79-bubble" role="group" aria-label="角色對話"><div class="c79-name">'+esc(turn.speaker)+'</div><div class="c79-text" aria-live="polite">'+esc(turn.text)+'</div>';
 if(q&&st.submitted&&st.reviewed){const r=st.results.at(-1);h+=c.lesson?'<div class="feedback79">'+(r.arg?'答對 +10':'再想想 · 0 / 10')+'</div>':'<div class="feedback79">論證 '+r.earned+' / 10　・　主張'+(r.arg?'✓':'待修正')+'　卷證'+(r.ev?'✓':'待修正')+'</div>';}
 h+='</div>'+drawer79(st,c,q)+'<div class="c79-controls">';
 if(!c.lesson)h+=panel79(st,'record','法庭紀錄');
 if(c.method&&q)h+=panel79(st,'method','判斷方法');
 if(q&&st.submitted&&st.reviewed)h+=panel79(st,'basis','本題法源');
 if(!q)h+=panel79(st,'recap','庭後複習')+act79('prosecutionCase','重新開庭',st.caseId,'primary79');
 else if(st.submitted&&!st.reviewed)h+=act79('courtReview78',st.dialogue==='reply'?'聽取評議 ›':p&&!c.lesson?'檢方回應 ›':'辯方追問 ›',undefined,'primary79');
 else if(st.submitted&&st.reviewed)h+=act79('penalNext77',st.step+1===c.questions.length?'結案 ›':'下一爭點 ›',undefined,'primary79');
 else if(st.dialogue!=='question')h+=act79('courtDialogue79',st.dialogue==='claim'&&!m.trial115&&lesson204(c,st.step)?'開始交鋒 ›':'下一句 ›',undefined,'primary79');
 else if(c.lesson)h+=panel79(st,'argument',st.argument===null?'選擇理由':'改選 · '+q.options[st.argument])+act79('penalSubmit77','送出理由',undefined,'primary79',st.argument===null);
 else h+=panel79(st,'argument',(p?'辯方主張':'控方主張')+(st.argument!==null?' ✓':''))+panel79(st,'evidence',(p?'異議！':'提出卷證')+(st.evidence!==null?' ✓':''))+act79('penalSubmit77','向法庭陳述',undefined,'primary79',st.argument===null||st.evidence===null);
 return h+'</div></section>';
}


export {sourcePanel};