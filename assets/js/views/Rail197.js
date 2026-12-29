// Optional criminal procedure picker. Selection stays local until the player confirms both entries.
const skin197=`
dialog#rail197{position:fixed;inset:max(9px,env(safe-area-inset-top)) auto max(9px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));width:min(40vw,410px);height:fit-content;max-height:calc(100dvh - 22px - env(safe-area-inset-top) - env(safe-area-inset-bottom));max-width:none;margin:auto 0;overflow:auto;border:0;background:transparent;color:#fff;padding:0 12px 0 0;box-sizing:border-box;font:600 14px/1.45 system-ui;overscroll-behavior:contain}
#rail197::backdrop{background:linear-gradient(90deg,#06091599,transparent 65%)}
#rail197 *{box-sizing:border-box}
#rail197 button{font:inherit;line-height:1.3;cursor:pointer;min-height:34px;padding:5px 8px;border:none;color:#f3f2ed;background:#171a2cf2;border-radius:3px;box-shadow:none;text-align:left;touch-action:manipulation}
#rail197 button:focus-visible{outline:2px solid #8af3eb;outline-offset:-2px}
#rail197 header,#rail197 footer,#rail197 nav{position:static;display:flex;align-items:center;gap:4px;width:100%;background:#101325ef;padding:4px}
#rail197 header{border-top:2px solid #ffcf71;color:#ffe3a0;font-size:13px}
#rail197 header b{flex:1;padding-left:6px;letter-spacing:2px}
#rail197 nav button{flex:1;text-align:center}
#rail197 nav button[aria-pressed=true]{background:#ecce8e;color:#1e1820}
#rail197 .track{margin:7px 0;display:grid;gap:4px;border-left:3px solid #d9ab62;touch-action:none;user-select:none}
#rail197 .track button{touch-action:none;display:flex;align-items:center;gap:8px;width:95%;min-width:0;background:linear-gradient(105deg,#13162af7,#20263dec);border-bottom:1px solid #837558;clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%);padding-right:16px}
#rail197 .track em{font:700 12px monospace;color:#e8c580;letter-spacing:1px}
#rail197 .track span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
#rail197 .track [aria-current=true]{width:100%;background:linear-gradient(100deg,#b01e47,#801c3b);border-left:4px solid #ffe4a6;color:white;box-shadow:inset 0 1px #ffc784}
#rail197 .readout{padding:8px 10px;background:#101325f5;border-left:3px solid #78dad9;max-height:21dvh;overflow:auto;overflow-wrap:anywhere;font-size:14px;white-space:pre-line}
#rail197 footer button{font-size:14px;text-align:center}
#rail197 footer button:last-child{flex:1;background:#f6cf7b;color:#25182b;font-weight:900}
#rail197 footer button:last-child:disabled{background:#43485b;color:#ddd}
#rail197 .counter{color:#9cf3e5;font:700 12px monospace;padding:0 3px}
#rail197 .fact{color:#fff;background:#191e31;padding:8px;max-height:28dvh;overflow:auto;white-space:pre-line}
#rail197 .fact[hidden]{display:none}
@media(orientation:portrait){dialog#rail197{width:min(95vw,480px);inset:auto 0 max(8px,env(safe-area-inset-bottom));margin:0 auto;padding:0;max-height:64dvh}#rail197 .readout{max-height:13dvh}}
@media(orientation:landscape) and (max-height:540px){dialog#rail197{width:min(46vw,410px);font-size:13px}#rail197 .readout{max-height:18dvh;font-size:13px;padding:4px 8px}#rail197 .track{margin:3px 0;gap:2px}#rail197 .track span{-webkit-line-clamp:1}#rail197 button{min-height:31px;padding:3px 5px}#rail197 .counter{font-size:11px}}
`;
export function rail197(data,pick,save,classic,done){
 const d=document.createElement('dialog');
 d.id='rail197';d.setAttribute('aria-label','卷證快選');
 d.innerHTML='<style>'+skin197+'</style><header><b>卷證快選</b><button>陳述</button><button>原版</button><button aria-label="關閉快選">✕</button></header><div class="fact" hidden></div><nav><button></button><button></button></nav><div class="track"></div><div class="readout" aria-live="polite"></div><footer><button aria-label="上一筆">▲</button><span class="counter"></span><button aria-label="下一筆">▼</button><button></button></footer>';
 const q=s=>d.querySelector(s),buttons=s=>[...d.querySelectorAll(s+' button')];
 const [recap,old,exit]=buttons('header'),tabs=buttons('nav'),[up,down,send]=buttons('footer');
 const track=q('.track'),detail=q('.readout'),fact=q('.fact'),names=['主張','卷證'];
 const cursor=data.rows.map((list,k)=>Math.max(0,list.findIndex(r=>r[0]===pick[k])));
 let side=pick[0]==null?0:1,locked=false,startY=null,moved=false,wheelAt=-Infinity;
 function close(){d.close();d.remove()}
 function draw(){
   const list=data.rows[side],i=cursor[side],row=list[i];
   tabs.forEach((b,k)=>{b.textContent=(pick[k]!=null?'✓ ':'')+names[k];b.setAttribute('aria-pressed',String(k===side))});
   const count=Math.min(list.length,matchMedia('(max-height:540px),(orientation:portrait)').matches?3:5);
   const first=Math.max(0,Math.min(i-Math.floor(count/2),list.length-count));
   track.replaceChildren();
   for(let j=first;j<first+count;j++){
     const b=document.createElement('button'),num=document.createElement('em'),label=document.createElement('span');
     num.textContent=String(j+1).padStart(2,'0');label.textContent=list[j][1];
     b.append(num,label);b.setAttribute('aria-current',String(j===i));
     b.onclick=()=>{if(!moved){cursor[side]=j;draw()}};
     track.append(b);
   }
   const argument=data.rows[0].find(x=>x[0]===pick[0]);
   detail.textContent=row[1]+(row[2]?'\n'+row[2]:'')+(side&&argument?'\n已選主張 ｜ '+argument[1]:'');
   detail.scrollTop=0;q('.counter').textContent=(i+1)+' / '+list.length;
   send.textContent=side?(pick[0]==null?'請先選主張':'異議！提出'):'確定主張 ›';
   send.disabled=!!side&&pick[0]==null;
 }
 function step(delta){const n=data.rows[side].length;cursor[side]=(cursor[side]+delta+n)%n;draw()}
 function confirm(){
   if(locked||send.disabled)return;
   pick[side]=data.rows[side][cursor[side]][0];save(pick);
   if(!side){side=1;draw();send.focus({preventScroll:true});return}
   locked=true;close();done(...pick);
 }
 fact.textContent=data.fact;
 recap.onclick=()=>{fact.hidden=!fact.hidden};
 old.onclick=()=>{close();classic()};
 exit.onclick=close;d.oncancel=e=>{e.preventDefault();close()};
 tabs.forEach((b,k)=>b.onclick=()=>{side=k;draw()});
 up.onclick=()=>step(-1);down.onclick=()=>step(1);send.onclick=confirm;
 d.onkeydown=e=>{
   e.stopPropagation();
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();step(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1);
   }else if(e.key==='Enter'&&![exit,old,recap,...tabs,up,down].includes(e.target)){e.preventDefault();if(!e.repeat)confirm()}
 };
 track.addEventListener('wheel',e=>{if(e.ctrlKey||!e.deltaY)return;e.preventDefault();if(e.timeStamp-wheelAt>95){wheelAt=e.timeStamp;step(Math.sign(e.deltaY))}},{passive:false});
 track.onpointerdown=e=>{moved=false;startY=e.clientY};
 track.onpointermove=e=>{
   if(startY===null||!e.buttons)return;
   const dy=e.clientY-startY;
   if(Math.abs(dy)>26){moved=true;track.setPointerCapture(e.pointerId);startY=e.clientY;step(dy<0?1:-1)}
 };
 track.onpointerup=track.onpointercancel=()=>{startY=null};
 document.body.append(d);draw();d.showModal();send.focus({preventScroll:true});
}
