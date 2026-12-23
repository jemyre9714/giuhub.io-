import {lessons,urls,reading} from '../models/CivilLessons94.js?v=95';
const names=['江以澄','林昭禾','周定遠','唐映秋'];
const titles=['民事訴訟法','民法'];
const css=`<style>
.l94{background:linear-gradient(145deg,#211926,#101424 70%);color:#f6f0e7;padding:clamp(9px,2vw,20px);text-align:left;font:16px/1.55 system-ui;min-height:52vh}
.l94 h2,.l94 h3{color:#ffda96;margin:8px 0;font-weight:800;font-size:1.22em}
.l94 button,.l94 summary{color:#fff3de;background:#282637;border:1px solid #967153;border-radius:5px;padding:9px 12px;cursor:pointer;text-align:left;font:inherit}
.l94 button.on,.l94 button:hover{background:#8b2541;border-color:#ffce83}.l94 button:disabled{opacity:.44}
.l94 nav,.l94 .tools{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0}
.l94 nav{justify-content:space-between}.l94 small,.l94 a{color:#ffd790}.l94 a{text-decoration:underline}
.l94 .chapters,.l94 .gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.l94 .gallery{grid-template-columns:repeat(4,1fr);text-align:center;font-size:14px}
.l94 .gallery span{display:block;background:url(assets/agents94.webp) var(--col) top/400% 200%;aspect-ratio:3/4}
.l94 .gallery div{border-bottom:2px solid #deaf6c;background:linear-gradient(135deg,#452636,#22283e)}
.l94 .box{border:1px solid #c18b50;padding:12px;background:#101220;border-radius:6px;margin:8px 0;overflow-wrap:anywhere}
.l94 .answer{display:grid;gap:6px;margin:7px 0}.l94 strong{color:#ffe0a5}
.l94 iframe{width:100%;height:clamp(190px,38dvh,390px);border:1px solid #9c714f}
.l94 details{margin-top:8px}.l94 p{margin:6px 0}.l94 .score{color:#97e4cd}
@media(max-width:520px){.l94 .chapters{grid-template-columns:1fr}.l94 button{font-size:14px;padding:8px}.l94 .gallery{font-size:12px}}
.l94 .covers{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}
.l94 .covers button{padding:0;overflow:hidden;border-radius:13px;border:2px solid #887355;min-width:0}
.l94 .covers button.on{border-color:#ffda92;box-shadow:0 0 12px #f8bc625e}
.folio{position:relative;isolation:isolate;container-type:inline-size;overflow:hidden;aspect-ratio:1.74;background:radial-gradient(ellipse at 43% 45%,#acc0be,#255668 47%,#10172d 85%);text-align:center}
.folio.f1{background:radial-gradient(ellipse at 48% 42%,#ffdbad,#893e51 48%,#211527 85%)}
.folio:before{content:"";position:absolute;inset:6% 13% -34%;border:2px solid #ffdc9488;border-radius:50%;box-shadow:0 0 0 6px #ffe4ab27,0 0 0 22px #ffe4ab0c}
.folio i{position:absolute;top:-3%;left:15%;width:54%;aspect-ratio:3/4;background-image:url(assets/agents94.webp);background-size:400% 200%;filter:drop-shadow(3px 5px 4px #08091899);z-index:2}
.folio i:nth-child(2){left:48%;width:42%;top:0;z-index:1;filter:brightness(.82)}
.folio i:nth-child(n+3){width:17%;top:24%;left:3%;border:1px solid #efce87;background-color:#491f39;border-radius:6px;transform:rotate(-9deg)}
.folio i:nth-child(4){left:79%;top:31%;background-color:#144654;transform:rotate(8deg)}
.folio div{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;background:linear-gradient(transparent 36%,#0d102488 60%,#090c20 98%);padding-bottom:4%;z-index:3;font:800 3.2cqw/1.5 system-ui;color:#ffe3b4;text-shadow:0 2px 4px #030516;letter-spacing:.09em}
.folio div small{font-size:2.2cqw;color:#ffe8c6}
.folio b{font:italic 1000 10cqw/1.16 system-ui;color:#fff6df;-webkit-text-stroke:.22cqw #e4b371;text-shadow:0 .6cqw #684221,0 1cqw 2cqw #000;margin-bottom:1.5%}
.l94 .covers button:not(.on) .folio{filter:saturate(.72)}
@media(max-width:620px){.l94 .covers{grid-template-columns:1fr;gap:8px}.l94 .covers button:not(.on) .folio{aspect-ratio:4}.l94 .covers button:not(.on) .folio div{align-items:flex-start;padding:0 0 3% 5%;background:linear-gradient(90deg,#10122a 8%,#10122aab 55%,transparent)}.l94 .covers button:not(.on) .folio b{font-size:6cqw}.l94 .covers button:not(.on) .folio i:first-child{left:55%;width:36%}.l94 .covers button:not(.on) .folio i:nth-child(2){left:36%;width:32%}}
</style>`;
function btn(t,op,i=0,on=false,disabled=false){return '<button data-action="civil94" data-arg0="'+op+'" data-arg1="'+i+'" class="'+(on?'on':'')+'" '+(disabled?'disabled':'')+'>'+t+'</button>'}
function books(indices){return '<details><summary>學說導讀與出處</summary><small>以下為延伸閱讀與研習提示。案例、選項及評議為原創練習。</small>'+indices.map(i=>{const [author,title,guide]=reading[i].split('｜');return '<div class="box"><a href="https://'+urls[i]+'" target="_blank" rel="noopener">'+author+' · '+title+' ↗</a><p>'+guide+'</p></div>'}).join('')+'</details>'}
function order(a,k){return a.slice(k).concat(a.slice(0,k))}
function cover(a,active){
 const order=a?[1,2,0,3]:[3,0,2,1];
 const art=order.map((n,j)=>'<i style="background-position:'+n*100/3+'% '+(j===0?'100%':'0%')+'"></i>').join('');
 return btn('<div class="folio f'+a+'">'+art+'<div><small>西瓜寮裁判所　 THE WEIGHT OF JUSTICE</small><b>'+titles[a]+'</b>— '+(a?'權利與責任的界線':'主張與證明的攻防')+' —</div></div>','subject',a,active);
}
const guidance=["處分權主義讓當事人決定請求範圍。法院可闡明不明的聲明，不能替當事人追加請求。","依規範說，主張權利者證明發生事實，主張權利消滅者證明消滅事實。另檢查法律特別規定及顯失公平例外。","既判力以經裁判的訴訟標的為核心。爭點效著眼誠信與充分攻防，不可把每段理由都當成既判力。","利益衡量應比較准駁兩種結果的損害，並問是否有侵害較小的替代安排。保全階段的釋明程度低於本案證明。","程序主體資格、獨立進行訴訟的能力及特定訴訟的實施權應分開。管轄則回答由哪個法院審理。","審級利益與裁判安定須兼顧。通常上訴阻止確定，再審則以法定事由例外突破確定力。","效力未定保留追認空間，無效則原則自始不生效。先區分負擔與處分行為，再各自判斷效力。","區分契約成立與履行。瑕疵擔保著眼危險移轉時的品質，不完全給付另查可歸責性，不可重複填補。","先問若無該行為是否仍生損害，再問該風險是否在保護範圍內。責任成立與賠償範圍分開論證。","物上請求權回復物的支配，不當得利調整無法律原因的財產移動。先寫清請求返還的是原物或利益。","意思主義重內心真意，表示主義重交易信賴。撤銷改變行為效力，時效完成通常只生拒絕給付抗辯。","危險來源由誰控制，影響注意義務與舉證分配。推定過失容許提出免責證明，與無過失責任有別。","權利能力決定能否享有權利，行為能力決定能否獨立交易。物的分類則影響公示方式。","無權代理涉及效果能否歸屬本人，無權處分涉及能否移轉權利。外觀保護需查本人可歸責性與相對人信賴。","先區分不能、遲延或瑕疵，再查歸責及催告。解除處理契約拘束，賠償另問履行利益受損。","給付型從給付目的找欠缺的法律原因。無因管理另問有無為他人管理意思及是否符合本人利益與意思。","租賃重持續使用收益，承攬重工作成果，委任重處理事務。契約名稱不能取代給付內容。","債權合意產生履行義務，物權變動另有公示要求。區分法律行為取得與法定取得。","身分行為涉及法定方式與身分安定。財產與扶養爭議須另衡量家庭分工、需要及負擔能力。","概括繼承說明權利義務的移轉，有限責任限制清償範圍。應繼分和特留分須分兩步算。","普通共同訴訟以獨立為原則，必要共同訴訟重合一確定。輔助參加則先問判決如何影響第三人的法律地位。","訴訟標的理論影響新舊請求是否同一。再從程序經濟與防禦權檢查能否利用原有資料。","形式證據力回答文書是否真正，實質證據力回答內容能證明什麼。自由心證仍受論理與經驗法則拘束。","程序利益著眼時間與費用是否符合爭議規模。簡化審理仍須保留陳述與依法救濟機會。"];
function practice(ch){
 if(ch===3)return '最高法院107年度台抗字第358號裁定｜定暫時狀態處分衡量准駁損害、相對人不利益及公共利益。';
 if([8,11].includes(ch))return '最高法院48年台上字第481號｜有損害仍須證明責任原因與損害之間具有相當因果關係。';
 if([9,17,1,22].includes(ch))return '最高法院72年度台上字第1552號｜所有權不爭執而占有人主張有權占有，應由占有人證明權源。';
 if(ch===19)return '釋字第771號｜繼承回復請求權與個別物上請求權分別存在，應各自檢查時效。';
 if(ch===18)return '釋字第587號｜子女知悉血統來源涉及人格權，親子關係爭議須兼顧身分安定。';
 if(ch>=6&&ch<=19)return '最高法院17年上字第1118號｜解釋契約應探求真意，文字已能表達真意時不得反捨文字曲解。';
 return '釋字第574號｜訴訟權保障依正當程序公平審判，審級與救濟要件得由法律合理設計。';
}
const drills=['爭點辨識','法條定位','卷證選擇','規範配對','法庭攻防'];
const prompts=['本案最直接的爭點是什麼？','哪組條文最直接規範本案核心爭點？','哪份資料最適合用來調查本案？','哪個案例最直接適用這項規範？','請選擇最合適的法律分析及卷證。'];
function build(ch,mode){
 const cases=lessons[ch][3],out=[];
 for(const k of mode<0?[4,0,1,2,3]:[mode])cases.forEach((q,i)=>{
  const options=cases.slice(i+1).concat(cases.slice(0,i)).filter(r=>!r[3].split('、').some(n=>q[3].split('、').includes(n)));
  if(options.length>2)options.push(...options.splice(0,(i*7+k*3)%options.length));
  const field=[0,3,8,1,5][k],format=r=>k===1?'§ '+r[3]:r[field].replace('自編｜','');
  const choices=[...new Set([format(q),...options.map(format)])].slice(0,3);
  const docs=[...new Set([q[8],...options.map(r=>r[8])])].slice(0,3);
  if(k===4&&q[6]&&!q[6].startsWith('不問')&&!q[6].startsWith('只看')&&!q[6].startsWith('只要有損害'))choices.splice(1,2,q[6],q[7]);
  out.push({q,k,choices,docs,stem:k===3?q[4]:q[1],ask:prompts[k]});
 });
 return out;
}
function review(a,ch,q){if(q.basis115)return q.basis115;
 return '<div class="box"><strong>'+q[0]+'</strong><p>'+q[1]+'</p>'+law(a,q)+'<h3>要件審查</h3>'+lessons[ch][1]+'<p>對照卷證 · '+q[8]+'</p><p>'+[...new Set([q[5],q[9]])].join(' ｜ ')+'</p><details><summary>章節學理與實務延伸</summary><p>'+guidance[ch]+'</p><p>'+practice(ch)+'</p></details></div>'
}
export function move94(s,op,i){
 i=Number(i);
 if(op==='subject'){Object.assign(s,{subject:i,ch:null});return}
 if(op==='mode'){s.mode=i;return}
 if(op==='chapter'){Object.assign(s,{ch:i,q:0,phase:0,reason:null,doc:null,score:0,log:[],items:build(i,s.mode??-1)});return}
 if(s.ch==null||s.q>=s.items.length)return;
 const dual=s.items[s.q].k===4;
 if(op==='next'&&s.phase<2)s.phase=2;
 else if(op==='reason'&&s.phase===2)s.reason=i;
 else if(op==='doc'&&s.phase===2)s.doc=i;
 else if(op==='send'&&s.phase===2&&s.reason!==null&&(!dual||s.doc!==null)){
  if(dual){s.phase=3;return}
  grade(s,false)
 }else if(op==='reply'&&s.phase===3)s.phase=4;
 else if(op==='judge'&&s.phase===4)grade(s,true);
 else if(op==='advance'&&s.phase===5){s.q++;s.reason=null;s.doc=null;s.phase=0}
}
function grade(s,dual){
 s.phase=5;
 const points=(s.reason===0?(dual?6:10):0)+(dual&&s.doc===0?4:0);
 s.score+=points;s.log.push(points)
}
export function render94(root,header,s,hall='district'){
 const old=root.querySelector('.l94 iframe');
 const a=s.subject||0,title=titles[a],mode=s.mode??-1;
 let h=css+'<section class="l94">';
 if(s.ch==null){
  h+='<nav><strong>06　民事教學</strong><button data-action="showRoleSelect">返回模式</button></nav><div class="covers">'+cover(1,a===1)+cover(0,a===0)+'</div><h2>'+title+'　練習方式</h2><div class="tools">'+['全章練習',...drills].map((t,i)=>btn(t,'mode',i-1,mode===i-1)).join('')+'</div><p>每案 5 種練習，可選一種專練。法庭攻防要同時選理由和卷證。題目為自編，法條要旨附原文連結。</p><div class="chapters">';
  for(const [number,i] of (a?[6,7,8,9,10,11,12,13,14,15,16,17,18,19]:[0,1,2,3,4,5,20,21,22,23]).entries()){
   const [t,m,,qs]=lessons[i];
   h+=btn('<small>第 '+(number+1)+' 章　'+qs.length+' 案 · '+qs.length*(mode<0?5:1)+' 題</small><h3>'+t+'</h3>'+m,'chapter',i);
  }
  h+='</div>'+books(a?[8,9]:[0,1,2,3,4,5,6,7]);
 }else{
  const [topic,method,refs]=lessons[s.ch],i=s.q,p=s.phase,items=s.items;
  h+='<nav><strong>'+title+' · '+(s.trialTitle||topic)+'</strong>'+btn('章節','subject',a)+'</nav>';
  if(i===items.length){
   h+='<h2>庭後複習　'+s.score+' / '+(items.length*10)+'</h2>'+items.map(({q,k},j)=>'<details><summary>'+drills[k]+' · '+q[0]+'　'+s.log[j]+' / 10</summary>'+review(a,s.ch,q)+'</details>').join('')+'<div class="tools">'+btn('重練本章','chapter',s.ch)+btn('返回章節','subject',a)+'</div>'+books(refs)
  }else{
   const {q,k,choices,docs,stem,ask}=items[i],dual=k===4,actor=(i+s.ch)%4,other=(actor+1)%4,view=[7,3,7,2,3,7][p];
   const speakers=['審判長','', '審判長',names[actor]+' 律師',names[other]+' 律師','審判長'];
   const lines=[stem,'',ask,'我方主張「'+choices[s.reason]+'」，請看「'+docs[s.doc]+'」。',['這份資料能證明哪個關鍵事實？','即使採信這份資料，法律效果就一定如你所說嗎？','請分清楚卷證能證明的事實和你的法律判斷。','若欠缺這項證明，剛才的主張還能成立嗎？'][i%4],'本題得分　'+(s.log[i]??0)+' / 10'];
   h+='<iframe title="民事教學法庭" src="./court3d.html?v=128&hall='+hall+'&civil='+actor+'&view='+view+'"></iframe><nav><small>'+ (i+1)+'/'+items.length+'　'+drills[k]+' · '+names[actor]+'</small><span class="score">'+s.score+' / '+(items.length*10)+'</span></nav><div class="box"><strong>'+speakers[p]+'</strong><p>'+lines[p]+'</p></div>';
   if(p===2){
    h+='<p>'+stem+'</p><div class="answer">'+order([0,1,2],(i+2*s.ch+1)%3).map(j=>btn(choices[j],'reason',j,s.reason===j)).join('')+'</div>';
    if(dual)h+='<h3>提出卷證</h3><div class="answer">'+order([0,1,2],(2*i+s.ch+2)%3).map(j=>btn(docs[j],'doc',j,s.doc===j)).join('')+'</div>';
    h+=btn('送出主張','send',0,true,(dual&&s.doc===null)||s.reason===null)
   }else if(p===5){
    h+='<p>你的答案　'+choices[s.reason]+(dual?' ／ '+docs[s.doc]:'')+'</p><strong>參考答案　'+choices[0]+(dual?' ／ '+docs[0]:'')+'</strong>'+review(a,s.ch,q)+(s.trialTitle?'':btn(i===items.length-1?'結案複習':'下一題','advance',0,true)+books(refs))
   }else if(!p){
    if(dual&&q[2]&&!/只要提出|只要當事人|未見直接/.test(q[2]))h+='<p>對方律師　'+q[2]+'</p>';
    h+=btn('開始作答','next',0,true)
   }else h+=btn(p===3?'對方追問':'聽取評議',p===3?'reply':'judge',0,true);
   if(old&&old.dataset.hall===hall&&old.dataset.case===s.ch+'-'+i){
     const temp=document.createElement('template');temp.innerHTML=h+'</section>';
     const section=root.querySelector('.l94');
     while(old.nextSibling)old.nextSibling.remove();
     const marker=temp.content.querySelector('iframe');while(marker.nextSibling)section.append(marker.nextSibling);
     old.dataset.view=view;
     old.contentWindow?.postMessage({type:'civil94',view},location.origin);
     if(p!==2)section.scrollIntoView({block:'start'});
     return
   }
  }
 }
 root.innerHTML=header+h+'</section>';
 const frame=root.querySelector('.l94 iframe');
 if(frame){
  frame.dataset.hall=hall;frame.dataset.case=s.ch+'-'+s.q;frame.dataset.view='7';
  frame.onload=()=>frame.contentWindow?.postMessage({type:'civil94',view:Number(frame.dataset.view)},location.origin)
 }
 root.querySelector('.l94')?.scrollIntoView({block:'start'});
}
function law(a,q){
 return '<div><small>'+titles[a]+' · '+q[3].split('、').map(n=>'<a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+(a?'B0000001':'B0010001')+'&flno='+n+'">第 '+n+' 條 ↗</a>').join('、')+'　要旨</small><p>'+q[4]+'</p></div>'
}
export {review};