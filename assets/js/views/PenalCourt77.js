// V77 separate criminal substantive-law hearing engine; V76 roster/portraits retained.
import {cases77,chaptersG,chaptersS,courseG,courseS,sources} from '../models/PenalCases77.js?v=77';
import {roster76,prosecutor,cast76} from './Prosecution76.js?v=76';
export {cases77};
export const fresh77=(caseId=0)=>({caseId,step:0,score:0,argument:null,evidence:null,results:[],submitted:false});
export function select77(state,kind,id){
 if(!state||state.submitted||!['argument','evidence'].includes(kind)||!Number.isInteger(id))return false;
 const c=cases77[state.caseId],q=c?.questions[state.step];
 if(!q||id<0||id>=(kind==='argument'?q.options.length:c.evidence.length))return false;
 state[kind]=id;return true;
}
export function submit77(state){
 const c=cases77[state?.caseId],q=c?.questions[state?.step];
 if(!q||state.submitted||state.argument===null||state.evidence===null)return false;
 const arg=state.argument===q.correct,ev=state.evidence===q.evidence;
 const earned=(arg?6:0)+(ev?4:0);
 state.score+=earned;state.results.push({arg,ev,earned,argument:state.argument,evidence:state.evidence});state.submitted=true;
 return true;
}
export function next77(state){
 if(!state?.submitted)return false;
 state.step++;state.argument=null;state.evidence=null;state.submitted=false;return true;
}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(action,arg,label,active=false)=>'<button type="button" data-action="'+action+'" data-arg0="'+arg+'" aria-pressed="'+active+'">'+esc(label)+'</button>';
const href=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' ↗</a>';
const article=n=>href('https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno='+n,'刑法 §'+n);
const ch=(g,n)=>g==='g'?(n===18?chaptersG[15]:chaptersG[n-1]):g==='s'?chaptersS[n-1]:'刑罰論補充';
const css='<style>.p77{color:#f6ead7;background:#12131e;padding:clamp(12px,3vw,28px);line-height:1.7;text-align:left}.p77 h2,.p77 h3{color:#e6c8ff;line-height:1.35}.p77 small{color:#bbaed2}.p77 a{color:#b8d8ff;overflow-wrap:anywhere}.p77 button{background:#272738;color:#fff1de;border:1px solid #6a547b;border-left:4px solid #ba85dd;text-align:left;min-height:44px;padding:12px;cursor:pointer;font-weight:bold}.p77 button[aria-pressed=true]{background:#654286;outline:2px solid #e5b2ff}.p77 button:disabled{opacity:.55;cursor:default}.p77 .cases{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(245px,100%),1fr));gap:8px}.p77 details{border-top:1px solid #584662;padding:10px 0}.p77 summary{cursor:pointer;font-weight:bold}.p77 .hearing{background:#242134;border-left:4px solid #e78991;padding:14px;margin:12px 0}.p77 .record{display:grid;gap:8px}.p77 .record button{font-weight:normal}.p77 .answer{background:#1e2a31;border-left:4px solid #7bc8c2;padding:12px}.p77 .case77-head{display:flex;align-items:center;gap:10px}.p77 .portrait77{flex:none;width:88px;aspect-ratio:3/4;background-image:url(assets/cast76.webp);background-size:400% 200%;background-position:var(--x) 0%;border:1px solid #80638e}.p77 .score77{font-variant-numeric:tabular-nums}.p77 .case77-step{height:6px;background:#343243;overflow:hidden;margin:9px 0}.p77 .case77-step span{display:block;height:100%;background:#bc87df}.p77 .source{padding:10px;border-bottom:1px solid #4a4358}.p77 .source strong{display:block}.p77 .case77-note{font-size:13px;color:#b8b0bc}.p77 .case77-recall{animation:reveal77 .4s ease-out}@keyframes reveal77{from{opacity:.3;transform:translateY(4px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.p77 .case77-recall{animation:none}}</style>';
export function penalMenu77(selected){
 const sections=[['g','刑法總則',chaptersG,courseG],['s','刑法分則・個人專屬法益',chaptersS,courseS]];
 return css+'<section class="p77"><small>PROSECUTION / CASE METHOD</small><h2>刑法・檢察官模擬法庭</h2><p>依王皇玉教授臺大公開課程體系排列。由事實、證據、構成要件、違法性、罪責及法律效果逐步論證；法庭為學習模擬，不預設有罪。</p>'+roster76(selected).replace('進入檢察官工作台 ›','進入首宗模擬案件 ›')+'<h3>課程與案件</h3>'+sections.map(([g,label,chapters,url])=>'<details open><summary>'+label+'　'+cases77.filter(c=>c.group===g).length+' 案已製作</summary><p>'+href(url,'臺大課程影片')+'　'+href(url+'/resources','正式講義')+'</p>'+chapters.map((name,i)=>{
 const n=g==='g'&&i===15?18:i+1, rows=cases77.map((c,j)=>[c,j]).filter(([c])=>c.group===g&&c.chapter===n);
 return '<details '+(rows.length?'open':'')+'><summary>第'+n+'章 '+esc(name)+'　'+(rows.length?rows.length+'案':'尚無可玩案例')+'</summary><div class="cases">'+rows.map(([c,j])=>button('prosecutionCase',j,c.title+' ｜ '+c.origin)).join('')+'</div></details>';
 }).join('')+'</details>').join('')+'<details open><summary>刑罰論及法益類型補充</summary><div class="cases">'+cases77.map((c,j)=>[c,j]).filter(([c])=>c.group==='x').map(([c,j])=>button('prosecutionCase',j,c.title)).join('')+'</div><p>公開分則課程現列個人專屬法益九章；財產、社會及國家法益另以現行刑法補充，不冒稱已取得未公開的授課內容。總則第16、17章不在公開清單中。</p></details><details><summary>裁判資料庫・按來源區分</summary>'+Object.values(sources).filter(s=>s[0]!=='教材').map(s=>'<div class="source"><small>'+esc(s[0])+'</small><strong>'+href(s[2],s[1])+'</strong>'+esc(s[3])+'</div>').join('')+'</details><p class="case77-note">教材頁面的公開授權另有條件；本遊戲不複製整份講義、影片或未取得授權的題庫。舊判例按法院組織法第57條之1區別其現行效力，非當然具一般拘束力。標示為自擬的案情及論證非教授原文或指定解答。</p></section>';
}
const lessonNotes={paper:['10','00:43:24 可罰違法性；00:54:00 實務見解'],chance:['10','01:05:47 偶然防衛；01:11:38 論罪方式'],risk:['8','02:25:24 義務違反關聯性'],object:['9','01:28:07 構成要件錯誤'],defend:['11','01:11:15 正當防衛'],legality:['3','00:44:41 禁止類推；01:44:01 禁止溯及'],act:['6','02:51:26 受意思支配'],attempt:['13','01:39:34 未遂要件；01:42:49 著手'],partners:['15','00:14:35 共同正犯要件；00:42:42 行為分擔'],concurrence:['16','00:11:07 競合區別；01:21:34 法律效果']};
function dossier(c){return '<details><summary>法條與司法資料</summary><div class="source">'+c.law.map(article).join('　')+'</div>'+c.refs.map(k=>{const s=sources[k];return '<div class="source"><small>'+s[0]+'</small><strong>'+href(s[2],s[1])+'</strong>'+esc(s[3])+'</div>'}).join('')+'<p>'+(lessonNotes[c.id]?href(courseG+'/'+lessonNotes[c.id][0],'本案對應影片・'+lessonNotes[c.id][1]):href(c.group==='s'?courseS:courseG,'課程總目錄'))+'　'+href('https://judgment.judicial.gov.tw/FJUD/default.aspx','裁判查詢')+'</p></details>'}
export function courtroom77(m){
 const st=m.prosecution77||fresh77(),c=cases77[st.caseId],q=c.questions[st.step],p=prosecutor(m.prosecutor76),pi=cast76.indexOf(p);
 let h=css+'<section class="p77"><button data-action="criminalMenu">‹ 返回刑法課程</button><div class="case77-head"><div class="portrait77" style="--x:'+(pi*100/3)+'%" role="img" aria-label="'+p.name+'"></div><div><small>承辦檢察官・'+p.name+'</small><h2>'+esc(c.title)+'</h2><small>'+esc(ch(c.group,c.chapter))+' ／ '+esc(c.origin)+'</small></div></div><p>'+esc(c.fact)+'</p>';
 h+='<div class="case77-step"><span style="width:'+Math.min(100,st.step/c.questions.length*100)+'%"></span></div><div class="score77">論證 '+st.score+' / '+c.questions.length*10+' 分</div>';
 if(!q)return h+'<h3>法庭評議・法律結論</h3><div class="answer">'+esc(c.outcome)+'</div>'+c.questions.map((x,i)=>'<details><summary>'+esc(x.stage)+' ｜ '+(st.results[i]?.earned??0)+' / 10</summary><p>'+esc(x.reason)+'</p><p>相關卷證：'+esc(c.evidence[x.evidence].name)+'</p></details>').join('')+dossier(c)+'<button data-action="prosecutionCase" data-arg0="'+st.caseId+'">重新開庭</button><button data-action="criminalMenu">返回課程</button></section>';
 h+='<div class="hearing"><small>第 '+(st.step+1)+' 回合 / '+c.questions.length+'　'+esc(q.stage)+'</small><h3>'+esc(q.claim)+'</h3><p>'+esc(q.ask)+'</p></div><h3>一、提出法律論證</h3><div class="record">'+q.options.map((o,i)=>button('penalArgument77',i,o,st.argument===i)).join('')+'</div><h3>二、指出支持論證的具體卷證</h3><div class="record">'+c.evidence.map((e,i)=>button('penalEvidence77',i,e.name+'｜'+e.desc,st.evidence===i)).join('')+'</div>'+dossier(c);
 if(st.submitted){const r=st.results.at(-1);h+='<div class="answer case77-recall" role="status"><b>審判長・論證 '+r.earned+' / 10</b><p>'+esc(q.reason)+'</p><p>關鍵事證回顧：'+esc(c.evidence[q.evidence].desc)+'</p><p>法律論證 '+(r.arg?'正確':'須修正')+'；卷證 '+(r.ev?'正確':'須修正')+'。</p></div><button data-action="penalNext77">'+(st.step+1===c.questions.length?'進入法庭評議':'下一爭點')+' ›</button>'}
 else h+='<button data-action="penalSubmit77" '+(st.argument===null||st.evidence===null?'disabled':'')+'>提出論證與卷證</button>';
 return h+'</section>';
}
