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
 if(s.rain?.night||s.rain&&s.type!=='story'||!s.rain&&s.type!=='trial')return '';
 const r=s.rain,id=s.ans?.[0];
 const seq=s.sequence?s.sequence:r?rain[r.id]:s.phase?course[s.shot]:extra[id]||rain[Number(id.slice(1))];
 if(!seq)throw Error('Missing scene '+s.title+' '+id);
 const fact=r?s.text:s.hint.split('　從「')[0].split(' ｜ ').at(-1);
 const claim=r?r.exhibit:'模擬主張「'+s.statements[s.target].text+'」';
 const focus=r?r.q:s.statements[s.target].pressQ;
 const text=[fact,claim,focus];
 const key=encodeURIComponent(s.title+fact).replace(/'/g,'%27');
 return `<hearing-strip data-key="${key}" style="display:block;max-width:620px;margin:10px auto;background:#0b101b;color:#fff0d6;text-align:left;padding:10px;line-height:1.6">
 <small style="color:#ffc17b">案情演示　／　共用情境插畫，案情以字幕為準</small>
 <div style="aspect-ratio:1.55;overflow:hidden;position:relative">${[...seq].map((ch,i)=>{
 const n=ch.charCodeAt(0)-65;
 return `<div role="img" aria-label="${shots[n]}" style="position:absolute;inset:0;transform:scale(1.085);background:url(assets/action70-${Math.floor(n/5)}.svg) 0% ${n%5*25}%/400% 500%;visibility:${i?'hidden':'visible'}"></div>`
 }).join('')}</div>
 ${text.map((line,i)=>`<p ${i?'hidden':''} style="padding:8px 0;margin:0"><b style="color:#f8b985">${i+1} / 3　${['案情',r?'卷內資料':'待檢驗的主張','辯護爭點'][i]}</b><br>${line}</p>`).join('')}
 <input style="width:100%;accent-color:#ef6042" type="range" min="0" max="1000" value="0" aria-label="劇情進度">
 ${['播放','上一幕','下一幕','重播','略過'].map(x=>'<button style="padding:7px 9px;margin:2px;background:#313847;color:white;cursor:pointer">'+x+'</button>').join('')}</hearing-strip>`;
}
let current;
if(typeof customElements!=='undefined')customElements.define('hearing-strip',class extends HTMLElement{
 connectedCallback(){
  queueMicrotask(()=>{
   if(!this.isConnected)return;
   const images=[...this.querySelectorAll('[role=img]')],lines=[...this.querySelectorAll('p')],bar=this.querySelector('input');
   const [play,back,next,restart,skip]=this.querySelectorAll('button');
   const offsets=[0];
   for(const p of lines)offsets.push(offsets.at(-1)+Math.max(4300,p.textContent.length*142));
   const limit=offsets[3];
   if(current?.key!==this.dataset.key)current={key:this.dataset.key,t:0,run:!matchMedia('(prefers-reduced-motion: reduce)').matches};
   const state=current;
   let prev=0,idx=0,last=-1;
   const draw=()=>{
    idx=state.t<offsets[1]?0:state.t<offsets[2]?1:2;
    const elapsed=state.t-offsets[idx];
    const pose=Math.min(3,Math.floor(elapsed/480));
    if(last!==idx*4+pose){
     last=idx*4+pose;
     images.forEach((im,i)=>{im.style.visibility=i===idx?'visible':'hidden';lines[i].hidden=i!==idx});
     images[idx].style.backgroundPositionX=pose*100/3+'%';
    }
    bar.value=state.t*1000/limit;
   };
   const loop=now=>{
    if(!this.isConnected||!state.run)return;
    if(prev)state.t=Math.min(limit,state.t+Math.min(100,now-prev));
    prev=now;draw();
    if(state.t>=limit)set(false);else this.frame=requestAnimationFrame(loop);
   };
   const set=run=>{
    cancelAnimationFrame(this.frame);prev=0;state.run=run;
    if(run&&state.t>=limit)state.t=0;
    play.textContent=run?'暫停':'播放';draw();
    if(run)this.frame=requestAnimationFrame(loop);
   };
   play.onclick=()=>set(!state.run);
   back.onclick=()=>{state.t=offsets[Math.max(0,idx-1)];set(true)};
   next.onclick=()=>{state.t=offsets[idx+1];set(idx<2)};
   restart.onclick=()=>{state.t=0;set(true)};
   bar.oninput=()=>{state.t=limit*bar.value/1000;set(false)};
   skip.onclick=()=>{state.t=limit;set(false);this.nextElementSibling?.scrollIntoView({block:'center'})};
   draw();
   const sources=[...new Set(images.map(im=>im.style.backgroundImage.slice(5,-2)))];
   Promise.allSettled(sources.map(src=>{let img=new Image();img.src=src;return img.decode()})).then(()=>{if(this.isConnected)set(state.run)});
  });
 }
 disconnectedCallback(){cancelAnimationFrame(this.frame)}
});

