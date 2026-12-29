import {sfx} from '../services/Audio.js';
let last='', cleanup=()=>{};
function keys(){
  if(!sfx.init())return;
  const ctx=sfx.ctx;
  const buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.055),ctx.sampleRate);
  const out=buf.getChannelData(0);
  for(let i=0;i<out.length;i++){
    const t=i/ctx.sampleRate;
    out[i]=(.11*(2*Math.random()-1)*Math.exp(-t*220)+.045*Math.sin(t*2260)*Math.exp(-t*92));
  }
  const source=ctx.createBufferSource();
  source.buffer=buf;source.playbackRate.value=.79+Math.random()*.4;
  source.connect(sfx.output);source.start();
}
export function cutaway(root,m){
  const frame=root.querySelector('iframe[src*="court3d.html"]');
  if(!frame||m.prosecution77?.panel&&m.role==='prosecutionDesk'||m.reaction){
    cleanup();last='';return;
  }
  const law=m.role==='law97'?m.law:null,civ=m.role==='civil94'?m.civil:null;
  const trial=m.role==='prosecutionDesk'?m.prosecution77:null;
  const box=root.querySelector('.c79-text,.speech125,.l94 .box,.law97 h3');
  const line=box?.textContent.trim()||'';
  if(frame.closest('.court125,.reaction125'))frame.contentWindow?.postMessage({type:'stage189',line},location.origin);
  const key=[m.role,m.caseNo,law?.subject,law?.pos,law?.phase,law?.answer,civ?.q,civ?.phase,trial?.step,trial?.dialogue,line].join('|');
  if(last===key&&frame===cutaway.frame)return;
  cleanup();cutaway.frame=frame;last=key;
  if(!line||law?.phase===2&&law.answer==null||civ?.phase===2||trial?.dialogue==='question'&&!trial.reviewed)return;
  const exec=law?.subject===4;
  const recording=law?law.answer!=null||law.phase===0:civ?civ.phase===5||civ.phase===0:trial?trial.reviewed||trial.dialogue==='opening':!!m.res||/審判長|宣判/.test(line);
  let [sheet,i,caption]=recording?[exec?'execart':'bench',exec?2:4,'書記官　⌨ 喀答、喀答…']:
   /通譯|翻譯/.test(line)?['guest',0,'通譯　側耳聆聽']:
   /證人|證詞/.test(line)?['guest',3,'證人　回想經過']:
   /鑑定/.test(line)?['bench',5,'鑑定人　出示圖表']:
   /退庭|入庭|法警/.test(line)?['bench',3,'法警　引導動線']:
   exec?['execart',0,'司法事務官　核對清冊']:['bench',1,'陪席法官　摘記爭點'];
  const tag=document.createElement('aside');
  tag.className='aside189';tag.role='status';
  const portrait=document.createElement('i');
  portrait.style.cssText='width:clamp(48px,11vh,96px);aspect-ratio:1;background:url(assets/'+sheet+'189.webp) '+i%3*50+'% '+Math.floor(i/3)*100+'% /300% 200% no-repeat';
  tag.append(portrait,document.createTextNode(caption));
  const time=[];
  function stop(){time.forEach(clearTimeout);tag.remove();window.removeEventListener('scroll',stop,true);window.removeEventListener('resize',stop);document.removeEventListener('pointerdown',stop,true)}
  cleanup=stop;
  time.push(setTimeout(()=>{
    if(!frame.isConnected||document.hidden||document.querySelector('dialog[open]'))return;
    const r=frame.getBoundingClientRect();
    if(r.height<110||r.bottom<100||r.top>innerHeight-100)return;
    tag.style.cssText='position:fixed;z-index:19;pointer-events:none;display:flex;align-items:center;gap:6px;padding:0 13px 0 3px;background:linear-gradient(110deg,#11122aee,#122333e6);color:#e9fffe;font:bold 12px system-ui;border-left:3px solid #65e7dc;border-radius:0 8px 8px 0;left:'+Math.max(0,r.left)+'px;bottom:'+Math.max(4,innerHeight-r.bottom+4)+'px';
    document.body.append(tag);
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)tag.animate?.([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:190});
    if(recording)[0,96,167,307,490,569,657,869].forEach(ms=>time.push(setTimeout(()=>{if(tag.isConnected&&!document.hidden)keys()},ms)));
    time.push(setTimeout(stop,1680));
    window.addEventListener('scroll',stop,true);window.addEventListener('resize',stop);
  },650));
  document.addEventListener('pointerdown',stop,true);
}