import {lessons,urls,reading} from '../models/CivilLessons94.js';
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
</style>`;
function btn(t,op,i=0,on=false,disabled=false){return '<button data-action="civil94" data-arg0="'+op+'" data-arg1="'+i+'" class="'+(on?'on':'')+'" '+(disabled?'disabled':'')+'>'+t+'</button>'}
function books(indices){return '<details><summary>學說導讀與出處</summary><small>以下為延伸閱讀與研習提示。案例、選項及評議為原創練習。</small>'+indices.map(i=>{const [author,title,guide]=reading[i].split('｜');return '<div class="box"><a href="https://'+urls[i]+'" target="_blank" rel="noopener">'+author+' · '+title+' ↗</a><p>'+guide+'</p></div>'}).join('')+'</details>'}
function order(a,k){return a.slice(k).concat(a.slice(0,k))}
export function move94(s,op,i){
 if(op==='subject'){Object.assign(s,{subject:i,ch:null});return}
 if(op==='chapter'){Object.assign(s,{ch:i,q:0,phase:0,reason:null,doc:null,score:0,log:[]});return}
 if(s.ch==null||s.q>=lessons[s.ch][3].length)return;
 if(op==='next'&&s.phase<2)s.phase++;
 else if(op==='reason'&&s.phase===2)s.reason=i;
 else if(op==='doc'&&s.phase===2)s.doc=i;
 else if(op==='send'&&s.phase===2&&s.reason!==null&&s.doc!==null)s.phase=3;
 else if(op==='reply'&&s.phase===3)s.phase=4;
 else if(op==='judge'&&s.phase===4){
   s.phase=5;const points=(s.reason===0?6:0)+(s.doc===0?4:0);s.score+=points;s.log.push(points)
 }else if(op==='advance'&&s.phase===5){s.q++;s.reason=null;s.doc=null;s.phase=0}
}
export function render94(root,header,s){
 const old=root.querySelector('.l94 iframe');
 const a=s.subject||0,title=titles[a];
 let h=css+'<section class="l94">';
 if(s.ch==null){
  h+='<nav><strong>06　民事教學</strong><button data-action="showRoleSelect">返回模式</button></nav><div class="gallery">'+names.map((n,i)=>'<div><span style="--col:'+i*100/3+'%"></span>'+n+'</div>').join('')+'</div><div class="tools">'+titles.map((t,i)=>btn(t,'subject',i,a===i)).join('')+'</div><p>你是回應方的訴訟代理人。每案選一個理由和一份最有用的卷證，經對方追問後聽取評議。</p><div class="chapters">';
  for(const [number,i] of (a?[6,7,8,9,10,11,12,13,14,15,16,17,18,19]:[0,1,2,3,4,5,20,21,22,23]).entries())h+=btn('<small>第 '+(number+1)+' 章　／　'+lessons[i][3].length+' / 50 題（持續擴充）</small><h3>'+lessons[i][0]+'</h3>'+lessons[i][1],'chapter',i);
  h+='</div>'+books(a?[8,9]:[0,1,2,3,4,5,6,7]);
 }else{
  const [topic,method,refs,items]=lessons[s.ch],i=s.q,p=s.phase;
  h+='<nav><strong>'+title+' · '+topic+'</strong>'+btn('章節','subject',a)+'</nav>';
  if(i===items.length){
   h+='<h2>庭後複習　'+s.score+' / '+(items.length*10)+'</h2>'+items.map((q,j)=>'<details><summary>'+q[0]+'　'+s.log[j]+' / 10</summary><p>'+q[5]+'。'+q[9]+'</p>'+law(a,q)+'</details>').join('')+'<div class="tools">'+btn('重練本章','chapter',s.ch)+btn('返回章節','subject',a)+'</div>'+books(refs)
  }else{
   const q=items[i],actor=(i+s.ch)%4,other=(actor+1)%4,view=[7,3,7,2,3,7][p];
   const docs=[q[8],items[(i+1)%4][8],items[(i+3)%4][8]];
   const speakers=['審判長',names[other]+' 律師','審判長',names[actor]+' 律師',names[other]+' 律師','審判長'];
   const lines=[q[1],q[2],'請回應「'+q[2]+'」並指出最能支持判斷的卷證。', '我方主張「'+q[5+s.reason]+'」，請看「'+docs[s.doc]+'」。', ['這份資料能證明哪個關鍵事實？','即使採信這份資料，法律效果就一定如你所說嗎？','請分清楚卷證能證明的事實和你的法律判斷。','若欠缺這項證明，剛才的主張還能成立嗎？'][i],q[9]];
   h+='<iframe title="民事教學法庭" src="./court3d.html?v=94&civil='+actor+'&view='+view+'"></iframe><nav><small>'+ (i+1)+'/'+items.length+'　'+q[0]+' · 我方 '+names[actor]+'</small><span class="score">'+s.score+' / '+(items.length*10)+'</span></nav><div class="box"><strong>'+speakers[p]+'</strong><p>'+lines[p]+'</p></div>';
   if(p===2){
    h+='<details><summary>法庭紀錄 · 案情</summary>'+q[1]+'</details><h3>選擇理由</h3>'+law(a,q)+'<div class="answer">'+order([0,1,2],(i+2*s.ch+1)%3).map(j=>btn(q[5+j],'reason',j,s.reason===j)).join('')+'</div><h3>提出卷證</h3><div class="answer">'+order([0,1,2],(2*i+s.ch+2)%3).map(j=>btn(docs[j],'doc',j,s.doc===j)).join('')+'</div>'+btn('送出主張','send',0,true,s.doc===null||s.reason===null)
   }else if(p===5){
    h+='<div class="box"><strong>理由 '+(s.reason===0?'✓ 6':'✗ 0')+'　卷證 '+(s.doc===0?'✓ 4':'✗ 0')+'</strong><p>適當理由：'+q[5]+'</p><p>關鍵資料：'+q[8]+'</p>'+law(a,q)+'</div>'+btn(i===items.length-1?'結案複習':'下一案','advance',0,true)
   }else h+=btn(['聽取對方主張','回應爭點','','對方追問','聽取評議'][p],p<2?'next':p===3?'reply':'judge',0,true);
   h+='<details><summary>判斷方法</summary><p>'+method+'</p></details>'+books(refs);
   if(old&&old.dataset.case===s.ch+'-'+i){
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
  frame.dataset.case=s.ch+'-'+s.q;frame.dataset.view='7';
  frame.onload=()=>frame.contentWindow?.postMessage({type:'civil94',view:Number(frame.dataset.view)},location.origin)
 }
 root.querySelector('.l94')?.scrollIntoView({block:'start'});
}
function law(a,q){
 return '<div><small>'+titles[a]+' · '+q[3].split('、').map(n=>'<a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+(a?'B0000001':'B0010001')+'&flno='+n+'">第 '+n+' 條 ↗</a>').join('、')+'　要旨</small><p>'+q[4]+'</p></div>'
}