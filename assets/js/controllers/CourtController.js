import { createCourtModel } from '../models/CourtModel.js?v=117';
import { createCourtView } from '../views/CourtView.js?v=194';
async function start() {
  const model = createCourtModel(location.search, location.hash);
  const {
    opts,
    mood,
    guest,
    guestView,
    returns,
    presets,
    initial,
    zoom
  } = model;
  const hall=opts.get('hall')||'district';
  document.body.dataset.hall=hall;
  const label={district:'一般法庭',high:'高等法院',supreme:'最高法院',constitutional:'憲法法庭'}[hall]||'一般法庭';
  const badge=document.createElement('div');badge.id='venue118';badge.textContent=opts.get("public98")==="4"?"地方法院・民事執行處":opts.get('admin')==='1'&&hall==='supreme'?'最高行政法院':opts.get('admin')==='1'&&hall==='high'?'高等行政法院':label;
  document.body.append(badge);
  const view = await createCourtView(model);
  const c = view.canvas;
  let speaker=initial,manual=false;
 const panel=document.createElement('div');panel.className='camera128';
 panel.innerHTML='<button aria-expanded="false">視角</button><div hidden><button>全景</button><button>合議庭</button><button>跟拍</button><button aria-label="拉近">＋</button><button aria-label="拉遠">－</button></div>';
 document.body.append(panel);
 const [toggle,wide,bench,follow,near,far]=panel.querySelectorAll('button'),menu=panel.querySelector('div');
 toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))};
 function frame128(n){manual=true;select(n);toggle.textContent=n===0?'全景':n===1?'合議庭':'視角'}
 wide.onclick=()=>frame128(0);bench.onclick=()=>frame128(1);
 follow.onclick=()=>{manual=false;select(speaker);toggle.textContent='視角';if(!menu.hidden)toggle.click()};
 near.onclick=()=>{manual=true;zoom(.82)};far.onclick=()=>{manual=true;zoom(1.22)};
 function talk128(n){speaker=n;if(!manual)select(n)}
 const fingers=new Map();
 const gap=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 
  let shot=null, latest=0;
  function finish192(){
    if(!shot)return;
    const {id,timer,cue}=shot;
    shot=null;clearTimeout(timer);
    clearTimeout(cue);view.glance193(null);
    parent.postMessage({type:'end192',id},location.origin);
  }
  window.addEventListener('message',e=>{
    if(e.origin!==location.origin||e.source!==parent)return;
    const {type,seat,id}=e.data||{};
    if(type==='cancel192'&&shot?.id===id){finish192();return}
    if(type!=='insert192'||!Number.isInteger(id)||id<=latest||![9,10,4].includes(seat)||guest||manual||fingers.size||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    latest=id;finish192();
    const before=[...model.goal], [x,z,base,size,angle]=model.seats[seat];
    const dest=seat===4?[angle,.085,x,base+size*.54,z,2.25]:presets[guestView+seat-9];
    if(before[2]===x&&before[4]===z)return;
    view.glance193(dest);
    const cue=setTimeout(()=>parent.postMessage({type:'shown192',id},location.origin),330);
    shot={id,cue,timer:setTimeout(finish192,1560)};
  });
  for(const event of ['pointerdown','wheel','keydown'])window.addEventListener(event,finish192,true);
  function select(index) {
    finish192();
    model.select(index);
    view.highlight(index);
  }
  if(opts.has('civil'))window.addEventListener('message',e=>{
    if(e.origin===location.origin&&e.source===window.parent&&e.data?.type==='civil94'&&[2,3,7].includes(e.data.view)){
      talk128(e.data.view);view.play189(e.data.view,e.data.line||'');
    }
  });
  let beats=[];
  window.addEventListener('message',e=>{
    const data=e.data;
    if(e.origin!==location.origin||e.source!==window.parent||data?.type!=='court78-speaker'||![2,3,7].includes(data.view))return;
    beats.forEach(clearTimeout);
    beats=[];
    talk128(data.view);
    view.play189(data.view,data.line||'');view.setProsecutorPose(data.pose);
    const line=typeof data.line==='string'?data.line:'';
    if(!line||data.view!==3||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const change=(pose,delay)=>beats.push(setTimeout(()=>view.setProsecutorPose(pose),delay));
    const emphasis=/異議|質疑|不能|矛盾|不得|究竟|怎麼|直接支持|必須|不可能|一律|違法|不成立/;
    const file=/卷內|卷證|證據|筆錄|援引|法條/;
    const verdict=/我的判斷|我主張|我選擇/;
    const pause=Math.max(850,Math.min(1850,(line.search(/[。？！；：]/)+1)*110));
    if(/異議/.test(line)){
      change(file.test(line)?'read':'close',Math.max(1500,pause));
    }else if(verdict.test(line)){
      change(/是否|不成立|不得|違反|不能/.test(line)?'argument':'close',pause);
    }else if(emphasis.test(line)){
      if(file.test(line)&&data.pose!=='read')change('read',pause);
      change(data.pose==='argument'?(opts.get('prosecutor')==='hsu'?'close':'counter'):'argument',file.test(line)&&data.pose!=='read'?pause+1250:pause);
    }else if(file.test(line)){
      change(data.pose==='read'?'close':'read',pause);
    }else if(line.length>=10){
      change(data.pose==='argument'?'close':'argument',pause);
    }
  });
  view.mountControls(index => {
    if ([2, 3].includes(index - guestView)) {
      const q=new URLSearchParams(opts);q.set('guest',9+index-guestView);q.set('v','118');location.search=q.toString();
    } else if (index < presets.length) select(index);else zoom(index === presets.length ? .82 : 1.22);
  });
  let anchor=null;
  c.onpointerdown=e=>{anchor=[e.clientX,e.clientY];fingers.set(e.pointerId,e);c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{
   const p=fingers.get(e.pointerId);if(!p)return;
   if(fingers.size===1&&anchor&&Math.hypot(e.clientX-anchor[0],e.clientY-anchor[1])<7)return;
   anchor=null;
   const before=fingers.size===2?gap():0;fingers.set(e.pointerId,e);
   if(before>0){zoom(before/Math.max(1,gap()));manual=true}
   else if(fingers.size===1){model.rotate(e.clientX-p.clientX,e.clientY-p.clientY);manual=true}
  };
  c.onlostpointercapture=c.onpointerup=c.onpointercancel=e=>fingers.delete(e.pointerId);
  c.ondblclick=()=>frame128(0);
  c.onwheel=e=>{if(e.ctrlKey)return;e.preventDefault();manual=true;zoom(Math.exp(Math.max(-.25,Math.min(.25,e.deltaY*.001))))};
  if (!opts.has('view') && !guest) {
    let b = document.createElement('button');
    b.textContent = mood ? '一般表情' : '反應預覽';
    b.onclick = () => {
      const q=new URLSearchParams(opts);if(mood)q.delete('mood');else q.set('mood','012345');location.search=q.toString();
    };
    document.querySelector('nav').append(b);
  }
  window.addEventListener('resize', view.resize);
  view.resize();
  view.highlight(initial);
  view.draw();view.play189(initial);
  window.addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data?.type==='stage189')view.play189(initial,e.data.line||'')});
  if(window.parent!==window)window.parent.postMessage({type:'court83-ready'},location.origin);
}
start().catch(error => {
  const header = document.querySelector('header');
  header.style.display = 'block';
  header.textContent = '場景載入失敗，請重新整理';
  console.error(error);
});
