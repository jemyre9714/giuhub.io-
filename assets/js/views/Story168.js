const stills=['entry170','scene169','walk170','drawer169','take170','answer169'];
const duration=18;
export function playStory168(c){
 if(c?.id!=='p-search')return;
 const [arrest,control,limits,action]=c.fact.split('，');
 const [warrant,rest]=limits.split('、'),[consent,exception]=rest.split('且');
 const beats=[[0,arrest],[2.25,control],[4.3,warrant],[5.9,consent],[7.3,exception],
  [9.5,action.split('翻找')[0]],[12.35,'翻找抽屜'],[14.9,'取得證物。']];
 if(beats.map(b=>b[1]).join('')!==c.fact.replace(/[，、且]/g,''))return;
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
 <header>刑訴　／　拘捕之後的抽屜</header><footer><button>暫停</button><progress max="18" value="0" aria-label="播放進度"></progress><button>下一幕</button><button>回法庭</button></footer>`;
 document.body.append(d);d.showModal();
 const [pause,next,close]=d.querySelectorAll('button'),line=d.querySelector('p'),bar=d.querySelector('progress'),ctx=d.querySelector('canvas').getContext('2d',{alpha:false});
 const music=document.querySelector('#faultline-player'),vol=music?.volume;
 if(music)music.volume=vol*.16;
 let time=0,origin=0,raf=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,ready=false,frame=-1;
 const stop=()=>{if(!d.isConnected)return;cancelAnimationFrame(raf);if(music)music.volume=vol;d.close();d.remove();document.removeEventListener("visibilitychange",visibility)};
 close.onclick=stop;d.oncancel=e=>{e.preventDefault();stop()};
 d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')seek(Math.max(0,frame-1))};
 const pictures=stills.map(url=>{const i=new Image();i.src='assets/'+url+'.webp';return i});
 const shade=ctx.createLinearGradient(0,0,0,648);
 ['#05091588','#05091500','#05091500','#020712ed'].forEach((c,i)=>shade.addColorStop([0,.22,.61,1][i],c));

 const smooth=x=>{x=Math.min(1,Math.max(x,0));return x*x*(3-2*x)};
 function shot(sheet,cell,size=.96,ax=.5,ay=.5){
  const image=pictures[sheet],cols=sheet>=2&&sheet<=4?3:2,w=image.width/cols,h=image.height/cols;
  const k=Math.floor(cell);
  const paint=(cell,alpha)=>{
   ctx.globalAlpha=alpha;
   ctx.drawImage(image,(cell%cols+(1-size)*ax)*w,(Math.floor(cell/cols)+(1-size)*ay)*h,w*size,h*size,0,0,1152,648)
  };
  paint(k,1);if(cell>k)paint(k+1,cell-k);ctx.globalAlpha=1
 }
 function record(t){
  const g=ctx.createLinearGradient(0,0,760,0);
  g.addColorStop(0,'#090a17f8');g.addColorStop(.6,'#100f21e6');g.addColorStop(1,'#13132300');
  ctx.fillStyle=g;ctx.fillRect(0,0,760,648);
  ctx.save();ctx.translate(78,150);ctx.textAlign='left';
  ctx.fillStyle='#ebc58b';ctx.font='bold 34px system-ui';ctx.fillText(c.evidence[1].name,0,0);
  ctx.fillRect(0,25,375,2);
  for(let j=0;j<3;j++){
   const age=t-beats[j+2][0];if(age<0)continue;
   const y=103+j*83;
   ctx.globalAlpha=.45+.55*smooth(age/.2);
   ctx.fillStyle=t<beats[j+3][0]?'#fff5dc':'#c3c2d2';
   ctx.font='bold 37px system-ui';ctx.fillText(beats[j+2][1].replace(/^警方/,''),30,y);
   ctx.fillStyle='#ebc58b';ctx.fillRect(0,y-30,6,33)
  }
  ctx.restore()
 }
 function draw(){
  const n=beats.findLastIndex(b=>time>=b[0]),t=time;
  if(frame!==n){frame=n;line.textContent=beats[n][1]}
  const step=(start,times)=>{
   const age=t-start;
   for(let i=0;i<times.length;i++)if(age<times[i]){
    const span=Math.min(.085,(times[i]-(times[i-1]||0))*.57);
    return i+smooth(1+(age-times[i])/span)
   }
   return times.length
  };
  if(t<2.25){
   shot(0,step(0,[.88,1.25,1.49]),.966-.09*smooth(t/2.25))
  }else if(t<4.3){
   shot(1,0,.93-.115*smooth((t-2.25)/2.05),.44,.52)
  }else if(t<9.5){
   const u=smooth((t-4.3)/5.2);
   shot(5,t>=5.76&&t<5.9||t>=8.85&&t<8.97?1:0,.96-.095*u,.32,.43);
   record(t)
  }else if(t<11.45){
   const i=step(9.5,[.24,.39,.55,.69,.83,.98,1.13,1.30]);
   const z=.96-.06*smooth((t-9.5)/1.95);
   shot(2,i,z,.68);
   ctx.save();ctx.beginPath();ctx.rect(0,0,604,648);ctx.clip();shot(2,0,z,.68);ctx.restore()
  }else if(t<12.35){
   shot(1,2,.95-.055*smooth((t-11.45)/.9))
  }else if(t<14.18){
   shot(3,step(12.35,[.18,.33,.45,.58,.75,.89,1.02,1.17]),.954-.045*smooth((t-12.35)/1.83))
  }else if(t<14.9){
   shot(1,3,.84-.085*smooth((t-14.18)/.72))
  }else{
   shot(4,step(14.9,[.12,.23,.35,.47,.63,.79,.93,1.08]),.953-.18*smooth((t-15.6)/2.4))
  }
  ctx.fillStyle=shade;ctx.fillRect(0,0,1152,648);
  if(!paused){
   const a=Math.max(0,1-t/.26,(t-17.48)/.52);
   if(a){ctx.fillStyle='rgba(3,7,13,'+a+')';ctx.fillRect(0,0,1152,648)}
  }
  if(Math.abs(bar.value-t)>.08)bar.value=t;
 }
 function tick(now){
  time=Math.max(0,(now-origin)/1000);
  if(time>=duration)return stop();
  draw();raf=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(raf);origin=performance.now()-time*1000;pause.textContent=paused?'播放':'暫停';
  if(ready){draw();if(!paused)raf=requestAnimationFrame(tick)}
 }
 function seek(i){
  if(!ready)return;
  if(i>=beats.length)return stop();
  time=beats[i][0]+(paused?[1.55,.4,.4,.4,.4,1.69,1.26,1.4][i]:.06);sync()
 }
 document.addEventListener('visibilitychange',visibility);
 function visibility(){if(document.hidden&&!paused){paused=true;sync()}}
 pause.onclick=()=>{paused=!paused;sync()};next.onclick=()=>seek(frame+1);
 Promise.all(pictures.map(i=>i.decode())).then(()=>{if(d.isConnected){ready=true;sync()}}).catch(()=>{line.textContent='畫面載入失敗，可關閉後重試。';pause.hidden=next.hidden=true});
}
