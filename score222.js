// Two sections of one original recording, with short crossfades at the loop seams.
export function score(button){
 let context,decoded,loading,current,enabled=true,scene='field',active=false
 try{enabled=localStorage.getItem('scene222music')!=='off'}catch{}
 function label(){
  button.textContent=enabled?'♫ 開':'♫ 關'
  button.title=enabled?'關閉配樂':'開啟配樂'
  button.setAttribute('aria-label',button.title);button.setAttribute('aria-pressed',String(enabled))
 }
 function stop(){
  if(!current)return
  const {gain,node,timer}=current,t=context.currentTime
  clearTimeout(timer);current=null
  gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(0,t,.07);node.stop(t+.4)
 }
 function play(){
  if(!decoded||!enabled||!active||document.hidden)return
  if(current?.scene===scene)return
  stop()
  const node=context.createBufferSource(),gain=context.createGain(),t=context.currentTime
  node.buffer=decoded;node.connect(gain);gain.connect(context.destination)
  const offset=scene==='court'?30:0,d=Math.min(30,decoded.duration-offset)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.28,t+.45)
  gain.gain.setValueAtTime(.28,t+d-.6);gain.gain.linearRampToValueAtTime(0,t+d)
  node.start(t,offset,d)
  current={node,gain,scene,timer:setTimeout(()=>{if(current?.node===node){current=null;play()}},(d-.46)*1000)}
 }
 function start(){
  if(!enabled||!active||document.hidden)return
  try{
   context??=new (window.AudioContext||window.webkitAudioContext)()
   context.resume().catch(()=>{})
   loading??=fetch('./score222.mp3').then(r=>r.arrayBuffer()).then(data=>context.decodeAudioData(data)).then(buf=>decoded=buf)
   loading.then(play).catch(()=>{loading=null;enabled=false;label()})
  }catch{enabled=false;label()}
 }
 button.onclick=()=>{enabled=!enabled;label();try{localStorage.setItem('scene222music',enabled?'on':'off')}catch{};if(enabled){active=true;start()}else stop()}
 label()
 document.addEventListener('visibilitychange',()=>document.hidden?stop():start())
 addEventListener('pagehide',stop);addEventListener('pageshow',start)
 return name=>{scene=name;active=true;start()}
}
