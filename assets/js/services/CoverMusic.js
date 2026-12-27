// One persistent player: rerendering dialogue must never restart the song.
const player=document.createElement('audio');
player.preload='none';
player.src=new URL('../../music/FaultLine-game.mp3',import.meta.url).href;
player.loop=true;
player.volume=.48;
player.id='faultline-player';
const toggle=document.createElement('button');
toggle.id='faultline-toggle';
toggle.type='button';
toggle.style.cssText='position:fixed;right:calc(6px + env(safe-area-inset-right));top:38%;z-index:9900;border-radius:18px;border:1px solid #fff5;background:#101427ce;color:white;font:600 13px system-ui;min-height:36px;padding:6px 9px;cursor:pointer';
let playing=false,enabled=true,pending=false;
try{enabled=localStorage.getItem('faultline-music')!=='off'}catch{}
function label(){
 const on=!player.paused;
 toggle.textContent=on?'♫ Ⅱ':'♫ ▶';
 toggle.title=on?'暫停 FaultLine':'播放 FaultLine';
 toggle.setAttribute('aria-label',toggle.title);
 toggle.setAttribute('aria-pressed',String(on));
}
function resume(){
 if(!playing||!enabled||document.hidden||!player.paused||pending)return;
 pending=true;
 player.play().catch(()=>{}).finally(()=>{pending=false;label()});
}
function update(target){
 playing=!!target;
 if(!playing){
  player.pause();
  if(player.currentTime)player.currentTime=0;
  toggle.remove();
  return;
 }
 if(!player.isConnected)document.body.append(player);
 if(toggle.parentElement!==target)target.append(toggle);
 label();resume();
}
toggle.onclick=e=>{
 e.stopPropagation();
 enabled=player.paused;
 try{localStorage.setItem('faultline-music',enabled?'on':'off')}catch{}
 if(enabled)resume();else player.pause();
 label();
};
player.onplay=player.onpause=label;
for(const type of ['pointerup','keydown','click']){
 document.addEventListener(type,e=>{if(e.target!==toggle)resume()},true);
}
document.addEventListener('visibilitychange',()=>document.hidden?player.pause():resume());
window.addEventListener('pagehide',()=>player.pause());
window.addEventListener('pageshow',resume);
export function fieldMusic(dialog){
 if(!dialog)return;
 update(dialog);
 dialog.addEventListener('close',()=>{if(toggle.parentElement===dialog)update(null)},{once:true});
}
export function syncMusic(root,m){
 let active=false;
 switch(m.role){
  case 'prosecutionDesk':active=!root.querySelector('[data-action="prosecutionCase"]');break;
  case 'inspect':active=true;break;
  case 'civil94':active=m.civil?.ch!=null&&m.civil.q<m.civil.items?.length;break;
  case 'law97':active=m.law?.unit!=null&&m.law.pos<m.law.deck?.length;break;
  case 'water':case 'melon':case 'ruling':
   active=m.cur&&!['end','actual','criminalJudgment'].includes(m.cur.type);break;
 }
 update(active&&!m.gameover?document.body:null);
}
