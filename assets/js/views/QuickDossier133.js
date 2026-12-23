// Quick dossier launcher: independent of the rotating mode selector.
const entries=[
 ['刑事訴訟法','刑事訴訟法章節','criminalMenu',null,'⚖'],
 ['刑事訴訟法','刑事程序實戰','criminal','route','📂'],
 ['刑法','刑法總則與分則','openLaw97',0,'📕'],
 ['刑法','檢察官案件實戰','criminalSubject','penal','⚔'],
 ['民法／民訴','民事教學模式','openCivil94',null,'📜'],
 ['民法／民訴','訴訟代理人模式','showRoleSelect',null,'🏛'],
 ['行政法／憲法','行政法、警察法規、憲法','openLaw97',1,'📘'],
 ['強制執行','查封與強制執行','openField122',null,'🔏'],
 ['現場勘驗','第三人稱現場勘驗','beginInspection',null,'🔎'],
 ['民事案件','歷審案件卷宗','openReturn',null,'🗂']
];
const css=`
#quick-dossier-trigger{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:8000;padding:11px 17px;border:1px solid #f7dc8c;border-radius:14px;background:linear-gradient(125deg,#202342,#12152d);color:#fff0bd;font:900 14px "Noto Sans TC",sans-serif;box-shadow:0 5px 22px #000a,0 0 17px #f5bf6240;cursor:pointer}
#quick-dossier[hidden],#quick-dossier-trigger[hidden]{display:none!important}
#quick-dossier{position:fixed;inset:0;z-index:8100;background:#030612d9;backdrop-filter:blur(10px);display:grid;place-items:center;padding:12px}
#quick-dossier .qd-panel{position:relative;width:min(860px,96vw);max-height:min(88dvh,720px);display:flex;flex-direction:column;overflow:hidden;border:1px solid #e8c47d;border-radius:18px;background:radial-gradient(ellipse at 90% 0%,#3a315b 0%,transparent 45%),linear-gradient(145deg,#151a32,#090d1e);box-shadow:0 25px 90px #000,0 0 30px #e8b7663b}
#quick-dossier .qd-head{display:flex;justify-content:space-between;align-items:center;padding:16px 20px 10px;border-bottom:1px solid #c6b2a244}
#quick-dossier h2{font:900 clamp(18px,3vw,26px) "Noto Sans TC",sans-serif;color:#ffe4a4;margin:0}
#quick-dossier .qd-close{background:#27304b;color:#fff;border:1px solid #8d96b0;border-radius:8px;padding:7px 13px;cursor:pointer}
#quick-dossier .qd-search{margin:13px 18px 10px;width:calc(100% - 36px);background:#060c1b;color:#fff;border:1px solid #7894bd;border-radius:10px;padding:12px;font:600 15px "Noto Sans TC",sans-serif}
#quick-dossier .qd-tabs{display:flex;gap:7px;overflow:auto;padding:0 18px 12px;flex-shrink:0}
#quick-dossier .qd-tabs button{flex-shrink:0;padding:7px 12px;border-radius:99px;border:1px solid #52617f;background:#17233b;color:#e0eaff;cursor:pointer}
#quick-dossier .qd-tabs button[aria-pressed=true]{background:#ead09b;color:#17142a;border-color:#ffe8b2;font-weight:900}
#quick-dossier .qd-list{overflow:auto;padding:4px 18px 20px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#quick-dossier .qd-item{display:flex;text-align:left;align-items:center;gap:12px;min-height:75px;padding:12px;border:1px solid #596687;border-radius:12px;color:white;background:linear-gradient(110deg,#28314c,#151a30);cursor:pointer}
#quick-dossier .qd-item:hover,#quick-dossier .qd-item:focus-visible{border-color:#ffdc91;background:#35405d}
#quick-dossier .qd-icon{font-size:26px}#quick-dossier .qd-item strong{display:block;font-size:15px}#quick-dossier .qd-item small{display:block;color:#b9c6e0;margin-top:5px}
@media(max-width:540px){#quick-dossier .qd-list{grid-template-columns:1fr}#quick-dossier .qd-item{min-height:59px}#quick-dossier .qd-head{padding:12px}#quick-dossier-trigger{font-size:12px;padding:9px 12px}}
@media(max-height:480px){#quick-dossier .qd-panel{max-height:94dvh}#quick-dossier .qd-head{padding:8px 14px}#quick-dossier .qd-search{margin:7px 14px;width:calc(100% - 28px);padding:8px}#quick-dossier .qd-tabs{padding-bottom:6px}#quick-dossier .qd-list{grid-template-columns:repeat(2,minmax(0,1fr));padding-bottom:10px}}
`;
let ready=false,active='全部',search='';
export function installQuickDossier(run){
 if(!ready){
  ready=true;
  const style=document.createElement('style');style.textContent=css;document.head.append(style);
  const trigger=document.createElement('button');trigger.id='quick-dossier-trigger';trigger.textContent='✦ 快捷卷宗';trigger.setAttribute('aria-haspopup','dialog');document.body.append(trigger);
  const overlay=document.createElement('div');overlay.id='quick-dossier';overlay.hidden=true;
  overlay.innerHTML='<section class="qd-panel" role="dialog" aria-modal="true" aria-label="快捷卷宗"><div class="qd-head"><h2>✦ 快捷卷宗 · QUICK ACCESS</h2><button class="qd-close" type="button">✕ 關閉</button></div><input class="qd-search" aria-label="搜尋章節" placeholder="搜尋法律科目或遊戲模式…"><nav class="qd-tabs" aria-label="科目分類"></nav><div class="qd-list"></div></section>';
  document.body.append(overlay);
  const close=()=>{overlay.hidden=true;trigger.focus()};
  const draw=()=>{
   const tabs=['全部',...new Set(entries.map(e=>e[0]))];
   overlay.querySelector('.qd-tabs').replaceChildren(...tabs.map(t=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',String(active===t));b.onclick=()=>{active=t;draw()};return b}));
   const matches=entries.filter(e=>(active==='全部'||e[0]===active)&&e.slice(0,2).join(' ').includes(search));
   const list=overlay.querySelector('.qd-list');list.replaceChildren(...matches.map(e=>{const b=document.createElement('button');b.className='qd-item';b.innerHTML='<span class="qd-icon"></span><span><strong></strong><small></small></span>';b.querySelector('.qd-icon').textContent=e[4];b.querySelector('strong').textContent=e[1];b.querySelector('small').textContent=e[0]+' · 直接進入';b.onclick=()=>{overlay.hidden=true;run(e[2],e[3]);};return b}));
   if(!matches.length){const p=document.createElement('p');p.textContent='找不到符合的章節';list.append(p)}
  };
  trigger.onclick=()=>{overlay.hidden=false;draw();overlay.querySelector('input').focus()};
  overlay.querySelector('.qd-close').onclick=close;
  overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
  overlay.querySelector('input').oninput=e=>{search=e.target.value.trim();draw()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden){e.stopImmediatePropagation();close()}},true);
  const refresh=()=>{const playing=!!document.querySelector('#app-frame :is(.discussion78,.court125,.frame98,.l94 iframe,.law97 .brief97,.c79,.reaction125)');if(playing){trigger.hidden=true;overlay.hidden=true;}};
  new MutationObserver(refresh).observe(document.getElementById('app-frame')||document.body,{childList:true,subtree:true});
  refresh();
 }
}

export function syncQuickDossier(m){
 const trigger=document.getElementById('quick-dossier-trigger');
 const overlay=document.getElementById('quick-dossier');
 if(!trigger||!overlay)return;
 // Never display this launcher over a playable scene, even if model role lags.
 const playing=!!document.querySelector('#app-frame :is(.discussion78,.court125,.frame98,.l94 iframe,.law97 .brief97,.c79,.prosecutionDesk,.reaction125)');
 const menu=!playing&&['select','criminalMenu','returnPicker','hall116'].includes(m?.role);
 trigger.hidden=!menu;
 if(!menu)overlay.hidden=true;
}
