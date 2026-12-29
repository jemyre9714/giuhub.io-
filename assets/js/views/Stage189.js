import {sfx} from '../services/Audio.js';
let last=-1, nextShot=0, ticket=0, cleanup=()=>{};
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
export function cutaway(root,m,completed=false){
  cleanup();
  const frame=root.querySelector('iframe[src*="court3d.html"]');
  if(!frame)return;
  if(frame.closest('.court125,.reaction125'))frame.contentWindow?.postMessage({type:'stage189',line:root.querySelector('.speech125')?.textContent||''},location.origin);
  if(!completed||m.reaction||m.charPopup||m.bailiffAnim||document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches||performance.now()<nextShot||Math.random()>=.4)return;
  const names=[...root.querySelectorAll('.c79-name,.speech125>span,.l94 .box strong,.law97 strong,.law97 h3')].map(n=>n.textContent).join(' ');
  const pool=(m.role==='law97'&&m.law?.subject===4?[9]:[9,10,4]).filter(id=>!({9:/書記官|林硯/,10:/通譯/,4:/陪席|合議庭/})[id].test(names));
  const choices=pool.length>1?pool.filter(n=>n!==last):pool;
  if(!choices.length)return;
  const seat=choices[Math.floor(Math.random()*choices.length)],id=++ticket,timers=[];
  const post=type=>frame.contentWindow?.postMessage({type,id,seat},location.origin);
  let active=true,received=false;
  function stop(){
    if(!active)return;
    active=false;timers.forEach(clearTimeout);
    window.removeEventListener('message',listen);
    document.removeEventListener('pointerdown',stop,true);
    document.removeEventListener('visibilitychange',stop);
    post('cancel192');
  }
  function send(){
    if(!frame.isConnected||document.hidden)return stop();
    const film=document.querySelector('#reel171[open],#memory168[open]');
    if(film){film.addEventListener('close',()=>{if(active)send()},{once:true});return}
    if(!document.querySelector('dialog[open]'))post('insert192');
  }
  function listen(e){
    if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
    if(e.data?.type==='court83-ready'&&!received){timers.push(setTimeout(send,100));return}
    if(e.data?.id!==id)return;
    if(e.data.type==='end192')return stop();
    if(e.data.type!=='shown192'||received)return;
    received=true;last=seat;nextShot=performance.now()+14000;
    if(seat===9)[0,91,160,290,467,569,680,859].forEach(ms=>timers.push(setTimeout(()=>{if(frame.isConnected&&!document.hidden)keys()},ms)));
  }
  cleanup=stop;
  window.addEventListener('message',listen);
  document.addEventListener('pointerdown',stop,true);
  document.addEventListener('visibilitychange',stop);
  timers.push(setTimeout(send,240));
}