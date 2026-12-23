import {chapterMemory} from './ChapterMemory.js?v=73';
import {nightMemory} from './Rainport.js?v=156';
// Each letter selects one four-pose shot. Rows follow the five illustrated sheets.
const shots='檢方陳述 辯方發言 證人陳述 專業說明 法庭裁判 路邊攔查 拘捕帶離 物品檢查 室內搜索 檢體送驗 文書送達 遞狀收件 比對卷證 合議討論 醫療評估 被告陳述 夜間詢問 接見 走查現場 數位還原 發現失物 交接封袋 回看錄影 律師到場 核對筆錄'.split(' ');
const rain=[
 'VMB','MCB','LMN','MNB','XMB','YXB','MKM','KLM','KMB','AMB',
 'XYB','AMB','OAN','IMB','SMB','VAB','YMB','CMB','WDB','SMB',
 'WTB','NEM','BPE','VMA','UMA','ALM','VCB','ULM','EMA','ELM',
 'LMN','MNB','RLB','TML','EML','AMN','MBA','MAB','UML','EKM',
 'ULB','OMB','ODB','', 'OMD','PMB','MBN','MAB','SMB'];
const course=('UMA XMB XAB MMB AMB FMB FGB GMB FHB HMB HMB IMB HMB IMB IMB IMB IMB IMB IMB GMA GMB QMB QMB AMB ANB AMB JMB JMB JLB MAB KLM KLB AMN AMN ALM MAB MAN AMB AMB QMB QMB QMB MAB MAB MAB QCB QCB CMB ACB CMB MAB DMB DMB CMB CMB AMB ABE BPE MNB KLM LMB ELB EMB EML MAN KLB MNB').split(' ');
const extra={cr4:'CMB',p737:'AMB',p762:'MAB',p752:'ELB',p14:'MNB',huang:'QMB',lin:'CMB',hsu:'CMB',a0:'ANB',a1:'AMB',a2:'CMB',a3:'QMB',a4:'HMB',a5:'IMB',a6:'IMB',a7:'XAB'};
export function screening(s){
 if(s.rain?.night)return nightMemory();
 if(Number.isInteger(s.chapterMemoryGroup))return chapterMemory(s.chapterMemoryGroup,s.hint);
 const r=s.rain,id=s.ans?.[0];
 const seq=s.sequence?s.sequence:r?rain[r.id]:s.phase?course[s.shot]:extra[id]||rain[Number(id.slice(1))];
 if(!seq)throw Error('Missing scene '+s.title+' '+id);
 const fact=r?s.hint.split(' ｜ ').at(-1):s.hint.split('　從「')[0].split(' ｜ ').at(-1);
 const claim=r?r.exhibit:'模擬主張「'+s.statements[s.target].text+'」';
 const focus=r?r.q:s.statements[s.target].pressQ;
 const text=[fact,claim,focus];
 return [...seq].map((ch,i)=>{
  const n=ch.charCodeAt(0)-65;
  return {title:['案情回想',r?'卷內線索':'檢方主張','回到爭點'][i],line:text[i],poses:[0,1,2,3].map(j=>'url(assets/action70-'+Math.floor(n/5)+'.svg) '+j*100/3+'% '+n%5*25+'%/400% 500%')};
 });
}
const seen=new WeakSet();
export function recall(s){
 if(seen.has(s))return;
 const beats=screening(s);
 const d=document.createElement('dialog');
 d.className='memory72';
 d.setAttribute('aria-label','案情回憶');
 d.innerHTML=`<style>
 .memory72{margin:auto;width:min(94vw,640px);max-height:94dvh;overflow:auto;background:#12141e;color:#fff1d9;padding:16px;border:1px solid #bd9669;box-shadow:0 15px 60px #000}
 .memory72::backdrop{background:#090912db}
 .memory72 figure{margin:12px auto;aspect-ratio:1.55;max-height:43dvh;background-color:#262638;filter:sepia(.27)}
 .memory72 p{font-size:17px;line-height:1.65;margin:12px 0}
 .memory72 button{padding:11px;background:#363747;color:white;cursor:pointer}
 .memory72 button:last-child{background:#a32e30;margin-left:auto}
 .memory72 footer{display:flex;gap:6px}
 </style><strong style="color:#ffcb88"></strong><figure></figure><p aria-live="polite"></p>
 <footer><button>略過</button><button>前一幕</button><button></button></footer>`;
 const [skip,back,next]=d.querySelectorAll('button'),pic=d.querySelector('figure');
 let i=0,timer;
 function draw(){
  clearInterval(timer);
  const {title,line,poses}=beats[i];
  d.querySelector('strong').textContent='回憶  '+(i+1)+' / '+beats.length+'　'+title;
  d.querySelector('p').textContent=line;
  back.hidden=i===0;
  next.textContent=i===beats.length-1?'回到法庭 ›':'繼續回想 ›';
  let j=0;
  pic.style.background=poses[0];
  if(poses.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   timer=setInterval(()=>{pic.style.background=poses[++j];if(j===poses.length-1)clearInterval(timer)},380);
  d.scrollTop=0;
 }
 d.onclose=()=>{clearInterval(timer);d.remove()};
 skip.onclick=()=>d.close();
 back.onclick=()=>{if(i){i--;draw()}};
 next.onclick=()=>{if(++i===beats.length)d.close();else draw()};
 d.onkeydown=e=>e.stopPropagation();
 document.body.append(d);draw();d.showModal();next.focus({preventScroll:true});seen.add(s);
}
