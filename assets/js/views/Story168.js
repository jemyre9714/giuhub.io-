// Opt-in reconstructions. Each frame is painted separately. No new facts enter the record.
const stills=['assets/scene169.webp','assets/drawer169.webp','assets/answer169.webp'];
const beats=[
 [0,'員警　「甲已經控制住了。」'],
 [2.3,'甲　「等一下……那間是臥室。」'],
 [4.8,'審判長　「你進了另一間房？」'],
 [7,'員警　「是。」'],
 [8.4,'審判長　「當時，有搜索票嗎？」'],
 [10.7,'員警　「沒有。」'],
 [12,'審判長　「甲同意了嗎？」'],
 [13.8,'員警　「沒有。當時也不緊急。」'],
 [16,'審判長　「那麼，依據是什麼？」']
];
const duration=18;
export function playStory168(done=()=>{},preview=false){
 if(document.querySelector('#memory168'))return;
 const d=document.createElement('dialog');
 d.id='memory168';d.setAttribute('aria-label','案情回憶　拘捕之後的抽屜');
 d.innerHTML=`<style>
 #memory168{position:fixed;inset:0;margin:auto;width:100vw;height:100dvh;max-width:none;max-height:none;padding:0;border:none;background:#06090e;color:#fff7e6;font:16px system-ui;overflow:hidden}
 #memory168::backdrop{background:#06090e}
 #memory168 article{position:absolute;inset:0;margin:auto;width:min(100%,177.77dvh);height:min(56.25vw,100dvh)}
 #memory168 canvas{width:100%;height:100%;display:block}
 #memory168 p{position:absolute;bottom:10%;width:100%;margin:0;box-sizing:border-box;text-align:center;padding:10px;font:500 clamp(17px,2vw,30px)/1.65 'Noto Serif TC','Songti TC',serif;letter-spacing:.08em;text-shadow:0 1px 5px #000,0 1px 9px #000}
 #memory168 header,#memory168 footer{position:absolute;left:5%;right:5%;display:flex;align-items:center;gap:10px}
 #memory168 header{top:max(env(safe-area-inset-top),4%);font-size:13px;color:#f0d7ae;letter-spacing:.16em;text-shadow:0 2px 5px black}
 #memory168 footer{bottom:max(env(safe-area-inset-bottom),3%)}
 #memory168 button{background:#090f17bb;border:1px solid #ffe8bb70;padding:9px 14px;min-height:40px;border-radius:30px;color:inherit;font:14px system-ui;cursor:pointer}
 #memory168 progress{flex:1;width:10px;height:3px;accent-color:#e4bb7d}
 @media(max-aspect-ratio:6/5){#memory168 p{top:101%;bottom:auto}#memory168 footer{bottom:7%}#memory168 header{top:9%}}
 @media(max-height:480px) and (orientation:landscape){#memory168 p{bottom:14%;padding:0}#memory168 header{font-size:11px}}
 </style><article><canvas width="1152" height="648"></canvas><p>正在載入案情…</p></article>
 <header>刑訴　／　拘捕之後的抽屜</header><footer><button>暫停</button><progress max="18" value="0" aria-label="播放進度"></progress><button>下一幕</button><button>${preview?'結束':'回法庭'}</button></footer>`;
 document.body.append(d);d.showModal();
 const [pause,next,close]=d.querySelectorAll('button'),line=d.querySelector('p'),bar=d.querySelector('progress'),ctx=d.querySelector('canvas').getContext('2d');
 const music=document.querySelector('#faultline-player'),vol=music?.volume;
 if(music)music.volume=vol*.16;
 let time=0,last=0,raf=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,ready=false,frame=-1;
 const stop=()=>{if(!d.isConnected)return;cancelAnimationFrame(raf);if(music)music.volume=vol;d.close();d.remove();done()};
 close.onclick=stop;d.oncancel=e=>{e.preventDefault();stop()};
 d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')seek(Math.max(0,frame-1))};
 const pictures=stills.map(url=>{const i=new Image();i.src=url;return i});
 const shade=ctx.createLinearGradient(0,0,0,648);
 ['#05091588','#05091500','#05091500','#020712ed'].forEach((c,i)=>shade.addColorStop([0,.22,.61,1][i],c));
 function draw(){
  const n=beats.findLastIndex(b=>time>=b[0]),elapsed=time-beats[n][0],u=elapsed/((beats[n+1]?.[0]||duration)-beats[n][0]);
  if(frame!==n){frame=n;line.textContent=beats[n][1]}
  // Hold the camera on the brass knob while the hand and drawer move.
  const at=(list,rate)=>list[Math.min(list.length-1,Math.floor(elapsed*rate))];
  let sheet=0,cell=n;
  if(n===3){sheet=2;cell=at([0,0,1,2,3,2,2,2],10)}
  if(n===4){sheet=1;cell=at([0,0,1,2,3,3,4,5,6,7,8],7)}
  if(n===5){sheet=2;cell=at([0,1,2,3,2,3,2],9)}
  if(n===6){sheet=1;cell=8}
  if(n===7){sheet=2;cell=at([2,3,2,3,2,2,2,3,2,3,2,3,2,3,2,2],9)}
  if(n===8){sheet=0;cell=3}
  const pic=pictures[sheet],cols=sheet===1?3:2,w=pic.width/cols,h=pic.height/cols;
  const z=sheet===2||n===4?.96:n===6?.82-.10*u:n===8?.79-.13*u:.97-.055*u;
  const x=(cell%cols+(1-z)*(n===6?.57:.5))*w;
  const y=(Math.floor(cell/cols)+(1-z)*(n===8?.47:.5))*h;
  ctx.drawImage(pic,x,y,w*z,h*z,0,0,1152,648);
  ctx.fillStyle=shade;ctx.fillRect(0,0,1152,648);
  if(!paused){
   const opacity=Math.max(0,1-time/.3,(time-17.35)/.65,...[4.8,8.4,16].map(t=>.55-Math.abs(t-time)*4));
   ctx.fillStyle='rgba(3,7,13,'+opacity+')';ctx.fillRect(0,0,1152,648)
  }
  bar.value=time;
 }
 function tick(now){
  if(!paused&&ready){
   if(now-last>=1000/30){time+=Math.min(.1,(now-last)/1000);last=now;if(time>=duration)return stop();draw()}
   raf=requestAnimationFrame(tick)
  }
 }
 function sync(){
  cancelAnimationFrame(raf);last=performance.now();pause.textContent=paused?'播放':'暫停';
  if(ready){draw();if(!paused)raf=requestAnimationFrame(tick)}
 }
 function seek(i){if(!ready)return;if(i>=beats.length)return stop();time=beats[i][0]+(paused&&i===4?1.6:.32);sync()}
 pause.onclick=()=>{paused=!paused;sync()};next.onclick=()=>seek(frame+1);
 Promise.all(pictures.map(i=>i.decode())).then(()=>{if(d.isConnected){ready=true;sync()}}).catch(()=>{line.textContent='畫面載入失敗，可關閉後重試。';pause.hidden=next.hidden=true});
}
