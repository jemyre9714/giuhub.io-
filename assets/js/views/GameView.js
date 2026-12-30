import {renderLaw} from './Law97.js?v=210';
import {render94} from './Civil94.js?v=189';
import {legacyProsecutor81,castName81,speaker81,portrait81} from './Cast81.js?v=83';
import {allCases78,courtroom77,courtTurn78} from './PenalCourt77.js?v=204';
import {loadCastArt} from './Prosecution76.js?v=83';
import {rainStory} from './Rainport.js?v=156';
import { teachingHint, criminalMenu, recap, teachingRecord, schoolHeader } from './Teaching.js?v=156';
import { modeCards } from './CriminalTrial.js?v=156';
import { rulings, partyNames } from '../models/Rulings.js';
import { clearedCase } from '../services/Progress.js';
import { rulingModes, rulingCounsel } from '../models/RulingEvents.js';
import { advocatePortrait, courtStaffPortrait, evidenceArtwork, fileArtwork } from './Artwork.js?v=57';
import { sfx, playCouncilVoice } from '../services/Audio.js';
import { ESCORT_DURATION } from '../models/GameModel.js?v=40';
import { front, hearingsGuide } from '../models/Cases.js';
import { ALL_EVIDENCE, STATUTES_DATA, galleryRoles, outtakes } from '../models/Evidence.js?v=39';
export const settings = {

  steadyCourt: false
};
export function showBurst(text, cls) {
  const flash = document.getElementById('flash-overlay');
  const wrap = document.getElementById('decisive-text');
  const inner = document.getElementById('decisive-inner');
  if (!flash || !wrap || !inner) return;
  inner.innerText = text;
  inner.className = `burst-badge ${cls}`;
  flash.classList.remove('flash-active');
  wrap.classList.remove('decisive-active');
  void flash.offsetWidth;
  flash.classList.add('flash-active');
  wrap.classList.add('decisive-active');
}
// 內建精緻 SVG 角色頭像備援（確保無外部檔案時依然生動呈現）
function makeFallbackSvgDataUrl(type) {
  const svgs = {
    melon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="none"/><path d="M26 116 L34 74 L86 74 L94 116 Z" fill="#1e293b"/><polygon points="56,74 64,74 62,102 58,102" fill="#dc2626"/><circle cx="60" cy="48" r="22" fill="#fde68a"/><path d="M36 46 Q40 20 62 20 Q84 20 84 52 Q76 34 60 34 Q44 34 36 46 Z" fill="#7e22ce"/><circle cx="52" cy="48" r="2.8" fill="#0f172a"/><circle cx="68" cy="48" r="2.8" fill="#0f172a"/><path d="M53 58 Q60 63 67 58" stroke="#991b1b" stroke-width="2.5" fill="none"/><circle cx="76" cy="84" r="4" fill="#facc15"/></svg>`,
    melon_point: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120"><path d="M18 116 L26 74 L78 74 L86 116 Z" fill="#1e293b"/><rect x="74" y="74" width="44" height="14" rx="5" fill="#1e293b"/><rect x="114" y="76" width="18" height="7" rx="3" fill="#fde68a"/><polygon points="48,74 56,74 54,102 50,102" fill="#dc2626"/><circle cx="52" cy="48" r="22" fill="#fde68a"/><path d="M28 46 Q32 20 54 20 Q76 20 76 52 Q68 34 52 34 Q36 34 28 46 Z" fill="#7e22ce"/><circle cx="45" cy="48" r="2.8" fill="#0f172a"/><circle cx="60" cy="48" r="2.8" fill="#0f172a"/><ellipse cx="53" cy="59" rx="5" ry="4" fill="#dc2626"/><circle cx="68" cy="84" r="4" fill="#facc15"/></svg>`,
    water: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M24 116 L32 74 L88 74 L96 116 Z" fill="#475569"/><polygon points="56,74 64,74 62,102 58,102" fill="#991b1b"/><circle cx="60" cy="48" r="22" fill="#fed7aa"/><path d="M36 44 Q42 18 60 18 Q80 18 84 44 L78 36 L60 32 L42 36 Z" fill="#94a3b8"/><circle cx="52" cy="48" r="2.8" fill="#0f172a"/><circle cx="68" cy="48" r="2.8" fill="#0f172a"/><path d="M52 59 Q60 55 68 59" stroke="#7f1d1d" stroke-width="2.5" fill="none"/></svg>`,
    water_point: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120"><path d="M54 116 L62 74 L114 74 L122 116 Z" fill="#475569"/><rect x="22" y="74" width="44" height="14" rx="5" fill="#475569"/><rect x="8" y="76" width="18" height="7" rx="3" fill="#fed7aa"/><polygon points="84,74 92,74 90,102 86,102" fill="#991b1b"/><circle cx="88" cy="48" r="22" fill="#fed7aa"/><path d="M64 44 Q70 18 88 18 Q108 18 112 44 L106 36 L88 32 L70 36 Z" fill="#94a3b8"/><circle cx="80" cy="48" r="2.8" fill="#0f172a"/><circle cx="95" cy="48" r="2.8" fill="#0f172a"/><path d="M80 58 L95 58" stroke="#7f1d1d" stroke-width="3"/></svg>`,
    judge: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M20 116 L30 72 L90 72 L100 116 Z" fill="#0f172a"/><path d="M46 72 L60 94 L74 72 Z" fill="#3b82f6"/><circle cx="60" cy="46" r="22" fill="#fde68a"/><path d="M36 44 Q42 18 60 18 Q78 18 84 44" fill="#cbd5e1"/><path d="M42 54 Q60 72 78 54 L72 68 L48 68 Z" fill="#e2e8f0"/><circle cx="52" cy="44" r="2.8" fill="#0f172a"/><circle cx="68" cy="44" r="2.8" fill="#0f172a"/></svg>`,
    judge_side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M24 116 L34 74 L86 74 L96 116 Z" fill="#1e293b"/><circle cx="60" cy="48" r="20" fill="#fde68a"/><path d="M40 44 Q45 22 60 22 Q75 22 80 44" fill="#1e293b"/><rect x="36" y="44" width="6" height="10" rx="2" fill="#38bdf8"/><rect x="78" y="44" width="6" height="10" rx="2" fill="#38bdf8"/><circle cx="53" cy="47" r="2.5" fill="#0f172a"/><circle cx="67" cy="47" r="2.5" fill="#0f172a"/></svg>`,
    bailiff: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M26 116 L34 74 L86 74 L94 116 Z" fill="#1e3a8a"/><circle cx="60" cy="48" r="20" fill="#fed7aa"/><rect x="38" y="24" width="44" height="12" rx="3" fill="#172554"/><rect x="34" y="34" width="52" height="4" fill="#facc15"/><circle cx="53" cy="48" r="2.5" fill="#0f172a"/><circle cx="67" cy="48" r="2.5" fill="#0f172a"/></svg>`
  };
  return "data:image/svg+xml;utf8," + encodeURIComponent(svgs[type] || svgs.judge);
}
const CHAR_ASSETS = {
  melon: {
    local: 'lawyer_melon.png',
    fb: makeFallbackSvgDataUrl('melon')
  },
  melon_point: {
    local: 'lawyer_melon_point.png',
    fb: makeFallbackSvgDataUrl('melon_point')
  },
  water: {
    local: 'lawyer_water.png',
    fb: makeFallbackSvgDataUrl('water')
  },
  water_point: {
    local: 'lawyer_water_point.png',
    fb: makeFallbackSvgDataUrl('water_point')
  },
  judge: {
    local: 'judge.png',
    fb: makeFallbackSvgDataUrl('judge')
  },
  judge_left: {
    local: 'judge_left.png',
    fb: makeFallbackSvgDataUrl('judge_side')
  },
  judge_right: {
    local: 'judge_right.png',
    fb: makeFallbackSvgDataUrl('judge_side')
  },
  bailiff: {
    local: 'bailiff.png',
    fb: makeFallbackSvgDataUrl('bailiff')
  }
};
function inkPortrait(slot, cls = '', label = '') {
  return `<span class="ink-portrait ${cls}" style="--portrait:${slot}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}></span>`;
}
function renderAvatarTag(caseNo, key, cls = '', alt = '') {
  if(caseNo==='criminal' && /^(melon|water)(_point)?$/.test(key))return `<span class="${cls}" role="img" aria-label="${alt}" style="display:block;width:100%;height:100%;aspect-ratio:1;background:url(assets/defense61.webp) ${key.startsWith('melon')?0:100}% ${key.endsWith('_point')?100:0}% / 200% 200%"></span>`;
  if (caseNo < 0) {
    if (key === 'melon' || key === 'melon_point') return `<span class="hanlinFace ${cls}" role="img" aria-label="漢臨代理人" style="background-position:${key==='melon'?'50%':'100%'} 100%"></span>`;
    if (key === 'water' || key === 'water_point') key = key.replace('water', 'melon');
  }
  const portrait = advocatePortrait(key, cls, alt) || courtStaffPortrait(key, cls, alt);
  if (portrait) return portrait;
  if (key === 'judge') return inkPortrait(2, cls, alt);
  const a = CHAR_ASSETS[key];
  return `<img src="${a.fb}" data-local="${a.local}" class="${cls}" alt="${alt}">`;
}
export function showEvidenceCutIn(title, artwork, onContinue, council = false, label = '出示證物') {
  const dialog = document.getElementById('evidence-cut-in');
  if (dialog.open) return;
  dialog.dataset.council = String(council);
  dialog.querySelector('.cut-in-label').textContent = label;
  dialog.querySelector('h2').textContent = title;
  dialog.querySelector('.cut-in-art').innerHTML = artwork;
  dialog.querySelector('.cut-in-source').textContent = '';
  dialog.addEventListener('close', onContinue, {
    once: true
  });
  dialog.showModal();
  if (council) playCouncilVoice(dialog);
}
export class GameView {
  constructor(r) {
    window.addEventListener('message',e=>{
      if(e.origin!==location.origin||e.data?.type!=='court83-ready')return;
      const frame=this.r?.querySelector('iframe[src*="court3d.html"]');
      if(!frame||frame.contentWindow!==e.source)return;
      const stage=frame.closest('.discussion78');
      if(stage)stage._send?.();
      else if(frame.send98)frame.send98();
      else if(frame.matches('.civil-stage'))e.source.postMessage({type:'civil94',view:Number(frame.dataset.view),line:frame.dataset.line},location.origin);
      else e.source.postMessage({type:'stage189',line:this.r.querySelector('.speech125')?.textContent||''},location.origin);
    });
    this.r = r;
  }
  renderHeader(m) {
    const muteLabel = sfx.muted ? '🔇 操作音效關閉' : '🔊 操作音效開啟';
    return `
      <div class="cps2-bar">
        <div class="text-cyan-400">${m.caseNo==='criminal'||m.role==='criminalMenu'||m.role==='prosecutionDesk'?'刑事模擬法庭':''}</div>

        <div class="flex items-center gap-2">
          ${['melon', 'water', 'ruling'].includes(m.role) ? `<button data-action="openRecord" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded border border-blue-300 cursor-pointer">📁 法庭紀錄</button>` : ''}
          <button data-action="toggleMute" aria-pressed="${!sfx.muted}" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-600 cursor-pointer">${muteLabel}</button>
          <button data-action="title" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-600 cursor-pointer">🏠 TITLE</button>
        </div>
      </div>
    `;
  }
  renderTopBar(m) {
    const mel = Math.max(0, Math.min(100, m.trustMelon));
    const wat = Math.max(0, Math.min(100, m.trustWater));
    const total = mel + wat || 1;
    const melPct = mel / total * 100;
    const watPct = wat / total * 100;
    const rotate = Math.round(melPct) === Math.round(watPct) ? 0 : (melPct - 50) * 0.45;
    const badges = Array.from({
      length: 5
    }, (_, idx) => `<span class="${idx < m.lives ? 'text-yellow-400' : 'text-slate-700'}">★</span>`).join('');
    return `
      <div class="trust-bar-wrap">
        ${m.trustChange ? `<div class="trust-float" style="color:${m.trustChangeColor};">${m.trustChange}</div>` : ''}
        <div class="flex items-center justify-between gap-3">
          <div class="text-left leading-tight shrink-0">
            <div class="text-xs sm:text-sm font-black text-emerald-400">${m.caseNo==='criminal'?'辯護人':m.caseNo < 0 ? '漢臨企業' : '西瓜寮'} ${Math.round(melPct)}%</div>
            ${m.role === 'melon' || m.role === 'water' ? `<div class="text-xs tracking-wider" title="合議庭耐性">${badges}</div>` : ''}
          </div>
          <div class="flex-1 relative h-7 flex items-center">
            <div class="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden flex border-2 border-slate-600 shadow-inner">
              <div class="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-500" style="width:${melPct}%"></div>
              <div class="h-full bg-gradient-to-r from-rose-500 to-rose-700 transition-all duration-500" style="width:${watPct}%"></div>
            </div>
            <div class="absolute left-1/2 -top-1 text-2xl transition-transform duration-500" style="transform:translateX(-50%) rotate(${rotate}deg);">⚖️</div>
          </div>
          <div class="text-right leading-tight shrink-0">
            <div class="text-xs sm:text-sm font-black text-rose-400">${m.caseNo==='criminal'?'檢察官':m.caseNo < 0 ? '西瓜寮' : '第三河川局'} ${Math.round(watPct)}%</div>
            <button type="button" popovertarget="trust193" style="background:transparent;border:0;color:#ffe2a5;font-size:12px;cursor:pointer;padding:2px">心證天秤 ▸</button>
            <div popover id="trust193" style="position:fixed;inset: max(52px,env(safe-area-inset-top)) auto auto 12px;margin:0;max-width:calc(100vw - 24px);max-height:65dvh;overflow:auto;box-sizing:border-box;width:258px;border:1px solid #cfa95b;background:#101626f5;color:#f9ece0;border-radius:9px;padding:12px;text-align:left;font:14px/1.6 system-ui">
              <button type="button" popovertarget="trust193" popovertargetaction="hide" aria-label="關閉心證" style="float:right;padding:1px 7px;color:white;background:none;border:0">✕</button>
              <b style="color:#ffdb8c">合議庭心證</b>
              <div style="height:5px;margin:9px 0;background:linear-gradient(90deg,#34d399 ${melPct}%,#fb7185 ${melPct}%)"></div>
              <div>${m.caseNo==='criminal'?'辯護人':m.caseNo<0?'漢臨企業':'西瓜寮'}　${Math.round(melPct)}%</div>
              <div>${m.caseNo==='criminal'?'檢察官':m.caseNo<0?'西瓜寮':'第三河川局'}　${Math.round(watPct)}%</div>
              <small style="color:#bcd3e4">本局心證 · ${Math.round(melPct)===Math.round(watPct)?'雙方持平':m.role==='melon'||m.role==='water'?((m.role==='melon')===(melPct>watPct)?'我方暫時領先':'我方暫時落後'):'目前比例'}</small>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  renderEffects(m) {
    if (!m.effect) return '';
    let html = '<div class="effect-layer">';
    if (m.effect === 'wig_fall') {
      html += `<svg class="falling-wig" viewBox="0 0 16 16"><use href="#i-wig"/></svg>`;
    } else if (m.effect === 'bugs') {
      for (let i = 0; i < 10; i++) {
        html += `<div class="fly-item" style="top:${10 + Math.random() * 75}%; animation-delay:${Math.random() * 0.6}s;">🐛</div>`;
      }
    } else if (m.effect === 'notes') {
      for (let i = 0; i < 8; i++) {
        html += `<div class="fly-item" style="top:${15 + Math.random() * 65}%; animation-delay:${Math.random() * 0.5}s;">🎵</div>`;
      }
    } else if (m.effect === 'gun') {
      for (let i = 0; i < 6; i++) {
        html += `<div class="bullet-hole" style="left:${10 + Math.random() * 80}%; top:${10 + Math.random() * 80}%;"></div>`;
      }
    } else if (m.effect === 'tumbleweed') {
      html += `<div class="fly-item" style="top:55%;">🌿</div>`;
    }
    html += '</div>';
    return html;
  }
  renderCourt(m, activeSpeaker) {
    const line91 = m.cur?.statement || m.cur?.statements?.[m.statementIdx]?.text || m.cur?.text || '';
    const pose91 = m.res?.ok ? 'shock' : m.res?.ok===false ? 'counter' :
      /檢察官/.test(activeSpeaker) ? (/筆錄|卷內|依據|條文/.test(line91)?'read':/結論|綜上|請求/.test(line91)?'close':'argument') :
      /辯護/.test(activeSpeaker)?'think':/審判長/.test(activeSpeaker)?'notes':'neutral';

    const cue = m.courtCue;
    const player = (m.rulingSide ?? m.role) === 'water' ? 1 : 0;
    const opponent = 1 - player;
    const pressed = m.pressedSet?.has(m.cur?.ruling ? m.statementIdx : m.i + '_' + m.statementIdx);
    const failed = m.res?.ok === false || !m.res && m.cur?.type === 'ruling_testimony' && m.rulingFeedback;
    const speaking = activeSpeaker?.startsWith?.('參加人') ? 8 : m.caseNames && activeSpeaker === m.caseNames.melon ? 2 : m.caseNames && activeSpeaker === m.caseNames.water ? 3 : /西瓜寮/.test(activeSpeaker) ? 2 : /水利局|第三河川局/.test(activeSpeaker) ? 3 : m.caseNo==='criminal'&&/檢察官/.test(activeSpeaker)?3:m.caseNo==='criminal'&&/辯護/.test(activeSpeaker)?2:6;
    const novelty = m.effect || failed && !m.cur?.ruling && !m.res?.type;
    const view = settings.steadyCourt ? 6 : m.bailiffShock ? 5 : m.charPopup?.avatarKey === 'judge_left' ? 1 : novelty ? 4 : activeSpeaker === '審判長' ? 7 : failed || m.res?.ok || m.pressPopup?.step === 0 ? player + 2 : speaking;
    const moods = m.bailiffShock ? '2345' : novelty ? '234' : failed ? player + '4' : m.res?.ok ? opponent + '3' : pressed ? opponent + '4' : '';
    const ruling = m.cur?.ruling;
    const counsel = m.caseNames ? Object.entries(m.caseNames).map(([k, v]) => [k, v, v, k === "melon" ? "left" : "right"]) : ruling ? [['melon', 'left'], ['water', 'right']].map(([key, side]) => {
      const label = rulingCounsel(ruling, key);
      return [key, label, label, side];
    }) : [['melon', '西瓜寮代理人', '上訴人西瓜寮訴訟代理人', 'left'], ['water', '水利局代理人', '被上訴人水利局訴訟代理人', 'right']];
    return `
      ${this.renderTopBar(m)}
      <div class="court125">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;color:#ffd691;font-size:13px">
          <span>${counsel.map(row => row[0]==='water'&&this.activeProsecutor81?castName81(this.activeProsecutor81)+' 檢察官':row[1]).join('　／　')}${m.caseNo < 0 ? '　／　參加人・第三河川局' : ''}</span>

          ${'<button class="arcade-secondary" data-action="toggleCamera">' + (settings.steadyCourt ? '啟用自動跟拍' : '固定中景')  + '</button>'}
        </div>
        <iframe title="立體法庭，可拖曳旋轉" src="./court3d.html?v=189&hall=${this.hall118}&${m.caseNo==='criminal'?'criminal=1&'+(this.activeProsecutor81?'prosecutor='+this.activeProsecutor81+'&pose='+pose91+'&':''):''}front=${m.caseNo < 0 ? 1 : 0}&view=${view}&mood=${moods}&point=${m.res?.type==='strong'?player:''}" style="display:block;width:100%;height:clamp(285px,44vh,480px);border:1px solid #ac7246"></iframe>
        ${cue ? `<div role="status" class="court-cue ${cue.cool ? 'cool' : ''}">${cue.text}</div>` : ''}
    `;
  }
  renderDialoguePanel(speaker, text, theme = 'gold') {
    speaker=speaker81(speaker,this.activeProsecutor81);
    const borderMap = {
      gold: 'border-amber-400',
      green: 'border-emerald-400',
      red: 'border-rose-500',
      blue: 'border-sky-400'
    };
    const badgeMap = {
      gold: 'bg-amber-400 text-slate-950',
      green: 'bg-emerald-400 text-slate-950',
      red: 'bg-rose-600 text-white',
      blue: 'bg-sky-500 text-white'
    };
    return `
      <div class="speech125 mt-4 bg-slate-950/95 border-4 ${borderMap[theme] || borderMap.gold} rounded-lg p-4 sm:p-5 relative shadow-2xl">
        <span class="absolute -top-3.5 left-4 px-3.5 py-0.5 text-xs sm:text-sm font-black border-2 border-slate-950 -skew-x-12 ${badgeMap[theme] || badgeMap.gold}">${speaker}</span>
        <div class="mt-2 text-sm sm:text-lg leading-relaxed font-bold text-slate-100 whitespace-pre-wrap">${text}</div>
      </div>
    `;
  }
  renderEvidenceVisual(ev, sizeClass = '') {
    if (ev.id === 'j_67') return `<span class="sixSeven ${sizeClass}" role="img" aria-label="Six Seven"><b>6</b><b>7</b></span>`;
    if (Number.isInteger(ev.tile)) return `<span class="${sizeClass}" style="display:block;background:url(assets/extra-props.webp) ${ev.tile % 3 * 50}% ${Math.floor(ev.tile / 3) * 50}% / 300% 300%" role="img" aria-label="${ev.name}"></span>`;
    if (ev.art) return fileArtwork(ev.art, sizeClass);
    return evidenceArtwork(ev.id, sizeClass) || `<svg class="${sizeClass}" viewBox="0 0 16 16" aria-hidden="true"><use href="#${ev.icon}"/></svg>`;
  }
  renderCourtRecordModal(m) {
    if(m.caseNo==='criminal')return teachingRecord(m);
    const bagIds = m.recordBag;
    const selectedId = bagIds[m.selectedSlot] || bagIds[0];
    const selectedEv = m.evidence(selectedId);
    return `
      <div class="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
        <div class="art-court-record w-full max-w-4xl bg-gradient-to-b from-slate-900 to-slate-950 border-4 border-amber-400 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
          <div class="bg-slate-950 border-b-2 border-amber-400/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-xs rounded">COURT RECORD</span>
              <h3 class="text-base sm:text-lg font-black text-white">法庭紀錄檔案櫃</h3>
            </div>
            <div class="flex items-center gap-2">
              <button data-action="switchRecordTab" data-arg0="evidence" class="px-3 py-1 text-xs sm:text-sm font-black rounded cursor-pointer ${m.recordTab === 'evidence' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'}">證物一覽</button>
              <button data-action="switchRecordTab" data-arg0="statutes" class="px-3 py-1 text-xs sm:text-sm font-black rounded cursor-pointer ${m.recordTab === 'statutes' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300'}">法條</button>
              <button data-action="closeRecord" class="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-black rounded cursor-pointer">✕ 關閉</button>
            </div>
          </div>

          <div class="p-4 overflow-y-auto space-y-4">
            ${m.recordTab !== 'statutes' ? `
              <div class="flex flex-col sm:flex-row gap-4 items-center bg-slate-950/90 border-2 border-slate-700 rounded-xl p-4">
                <div class="evidence-preview shrink-0 flex items-center justify-center bg-slate-900 border-2 border-yellow-500/60 rounded-xl p-1.5 shadow-inner overflow-hidden">
                  ${this.renderEvidenceVisual(selectedEv, 'w-full h-full')}
                </div>
                <div class="flex-1 text-left">
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="px-2 py-0.5 text-xs font-black rounded ${selectedEv.joke ? 'bg-rose-600 text-white' : 'bg-blue-600 text-white'}">${selectedEv.joke ? (selectedEv.danger ? '出示即退庭' : '耐性 −1 ★　心證 −'+(selectedEv.fatal?35:15)+'%') : selectedEv.category}</span>
                    <span class="text-xs text-slate-400 font-bold">${selectedEv.origin}</span>
                  </div>
                  <h4 class="text-lg sm:text-xl font-black text-yellow-300 mb-1">${selectedEv.name}</h4>
                  <p class="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">${selectedEv.desc}</p>
                </div>
              </div>

              <div class="recordItems grid grid-cols-3 sm:grid-cols-6 gap-2 max-h-56 overflow-y-auto p-1">
                ${bagIds.map((id, idx) => {
      const ev = m.evidence(id);
      const active = idx === m.selectedSlot;
      return `
                    <button data-action="selectEvidenceSlot" data-arg0="${idx}" class="p-2 rounded-lg border-2 text-center transition cursor-pointer relative flex flex-col items-center justify-between ${active ? 'bg-blue-950/90 border-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.5)]' : 'bg-slate-900/90 border-slate-700 hover:border-slate-500'}">
                      <span class="absolute top-1 right-1 w-2 h-2 rounded-full ${ev.joke ? 'bg-rose-500' : 'bg-sky-400'}"></span>
                      <div class="evidence-thumbnail flex items-center justify-center mb-1 overflow-hidden">
                        ${this.renderEvidenceVisual(ev, 'w-full h-full')}
                      </div>
                      <div class="text-[11px] font-bold text-slate-100 leading-tight line-clamp-2">${ev.name}</div>
                    </button>
                  `;
    }).join('')}
              </div>

              ${!m.recordReadOnly ? `
                <div class="pt-1 flex justify-center">
                  <button data-action="presentSelectedEvidence" class="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-rose-600 via-red-600 to-rose-600 hover:from-rose-500 hover:to-rose-500 text-white font-black text-base sm:text-lg rounded-xl border-2 border-yellow-300 shadow-[0_6px_0_#7f1d1d] active:translate-y-1 cursor-pointer">
                    ${selectedEv.joke ? '出示' : '指證！提出'}「${selectedEv.name}」
                  </button>
                </div>
              ` : ''}
            ` : `
              <div class="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                ${(m.statutes||STATUTES_DATA).map(st => `
                  <div class="bg-slate-950 border border-slate-700 rounded-xl p-3.5 text-left">
                    <div class="text-xs font-black text-sky-400 mb-0.5">${st.code}</div>
                    <div class="text-sm font-black text-amber-300 mb-1">${st.title}</div>
                    <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${st.text}</p>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
  renderPressModal(m) {
    const p = m.pressPopup;
    if (!p) return '';
    const isStep0 = p.step === 0;
    const speaker = isStep0 ? p.mySpeaker : p.oppSpeaker;
    const avatarKey = isStep0 ? p.myAvatar : p.oppAvatar;
    const color = isStep0 ? p.myColor : p.oppColor;
    const bodyText = isStep0 ? `「${p.pressQ}」` : `「${p.pressA}」`;
    return `
      <div class="fixed inset-0 z-50 bg-slate-950/85 flex items-end justify-center p-3 sm:p-6" data-action="advancePress">
        <div class="w-full max-w-2xl flex flex-col items-center" data-action="ignore">
          <div class="w-40 h-40 sm:w-52 sm:h-52 -mb-5 z-10 speaking-anim" style="filter: drop-shadow(0 0 28px ${color});">
            ${renderAvatarTag(m.caseNo, avatarKey, 'w-full h-full object-contain', speaker)}
          </div>
          <div class="w-full bg-slate-950 border-4 rounded-xl p-5 shadow-2xl relative" style="border-color:${color};">
            <span class="absolute -top-3.5 left-4 px-3.5 py-0.5 text-xs sm:text-sm font-black text-slate-950 -skew-x-12" style="background:${color};">${speaker}</span>
            <div class="mt-2 text-base sm:text-xl font-bold text-white leading-relaxed">${bodyText}</div>
            ${!isStep0 ? `
              <div class="mt-3 p-3 bg-amber-950/60 border border-amber-400/70 rounded-lg text-xs sm:text-sm text-amber-200 font-bold">
                ${p.contradictionHint}
              </div>
            ` : ''}
            <div class="mt-4 flex flex-wrap justify-end gap-2">
              ${isStep0 ? `
                <button data-action="advancePress" class="px-5 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm rounded-lg cursor-pointer">聽取對造辯解 ▶</button>
              ` : `
                <button data-action="advancePress" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-lg cursor-pointer">返回陳述</button>
                <button data-action="objectFromPress" class="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-black text-sm rounded-lg border border-yellow-300 cursor-pointer">⚡ 立即異議指證！</button>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  }
  renderCharPopup(m) {
    const c = m.charPopup;
    if (!c) return '';
    return `
      <div class="fixed inset-0 z-50 bg-slate-950/85 flex items-end justify-center p-3 sm:p-6" data-action="closePopup">
        <div class="w-full max-w-2xl flex flex-col items-center">
          <div class="w-40 h-40 sm:w-52 sm:h-52 -mb-5 z-10 speaking-anim" style="filter: drop-shadow(0 0 30px ${c.color});">
            ${renderAvatarTag(m.caseNo, c.avatarKey, 'w-full h-full object-contain', c.speaker)}
          </div>
          <div class="w-full bg-slate-950 border-4 rounded-xl p-5 shadow-2xl relative text-left" style="border-color:${c.color};">
            <span class="absolute -top-3.5 left-4 px-3.5 py-0.5 text-xs sm:text-sm font-black text-slate-950 -skew-x-12" style="background:${c.color};">${c.speaker}</span>
            <div class="mt-2 text-base sm:text-xl font-bold text-white leading-relaxed">${c.text}</div>
            <div class="mt-3 text-right text-xs text-slate-400 font-bold">點擊任意處繼續 ▼</div>
          </div>
        </div>
      </div>
    `;
  }
  renderCalc(m, s) {
    const disabled = !m.calcInput.qty || !m.calcInput.price || !m.calcInput.cost;
    return `
      ${this.renderDialoguePanel('合議庭算帳', '請依據卷宗不爭執事項與苗栗縣政府函文，填入以下三項損害賠償計算參數：', 'blue')}
      <div class="mt-4 bg-slate-900 border-2 border-amber-400 rounded-xl p-4 space-y-2">
        <div class="text-sm font-black text-amber-300 mb-2">📑 卷宗核算基準事實</div>
        ${s.facts.map(f => `
          <div class="flex justify-between items-center py-1.5 border-b border-slate-800 last:border-none text-xs sm:text-sm">
            <span class="text-slate-400 font-bold">${f.label}</span>
            <span class="text-yellow-300 font-black">${f.value}</span>
          </div>
        `).join('')}
      </div>

      ${!m.res ? `
        <div class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="bg-slate-900 border border-slate-700 rounded-xl p-3">
            <label class="block text-xs font-black text-sky-400 mb-1.5">1. 系爭土石數量 (立方公尺)</label>
            <input type="text" value="${m.calcInput.qty}" placeholder="例：559221" data-input="qty" class="w-full px-3 py-2.5 bg-slate-950 border-2 border-slate-600 focus:border-amber-400 rounded-lg text-center text-yellow-300 font-black text-base outline-none">
          </div>
          <div class="bg-slate-900 border border-slate-700 rounded-xl p-3">
            <label class="block text-xs font-black text-sky-400 mb-1.5">2. 起訴時市價 (元/立方公尺)</label>
            <input type="text" value="${m.calcInput.price}" placeholder="例：275" data-input="price" class="w-full px-3 py-2.5 bg-slate-950 border-2 border-slate-600 focus:border-amber-400 rounded-lg text-center text-yellow-300 font-black text-base outline-none">
          </div>
          <div class="bg-slate-900 border border-slate-700 rounded-xl p-3">
            <label class="block text-xs font-black text-sky-400 mb-1.5">3. 平均清運費 (元/立方公尺)</label>
            <input type="text" value="${m.calcInput.cost}" placeholder="例：47.5" data-input="cost" class="w-full px-3 py-2.5 bg-slate-950 border-2 border-slate-600 focus:border-amber-400 rounded-lg text-center text-yellow-300 font-black text-base outline-none">
          </div>
        </div>
        <div class="mt-4 flex justify-center">
          <button id="btnSubmitCalc" ${disabled ? 'disabled' : ''} class="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black text-base rounded-xl border-2 border-white shadow-lg cursor-pointer">
            確認並核算最終判賠金額
          </button>
        </div>
      ` : `
        <div class="mt-4 p-4 rounded-xl border-2 ${m.res.ok ? 'bg-emerald-950/60 border-emerald-400 text-emerald-100' : 'bg-rose-950/60 border-rose-500 text-rose-100'}">
          <div class="font-black text-lg mb-2">${m.res.ok ? '✔ 損益相抵核算完全正確！' : '✘ 數字有誤，請重新核對卷宗基準！'}</div>
          ${m.res.ok ? `
            <div class="overflow-x-auto mt-3">
              <table class="w-full text-left border-collapse text-xs sm:text-sm bg-slate-950/90 rounded-lg overflow-hidden">
                <thead>
                  <tr class="bg-slate-800 text-amber-300">
                    <th class="p-2.5 border border-slate-700">核算項目</th>
                    <th class="p-2.5 border border-slate-700">計算式與法律依據</th>
                    <th class="p-2.5 border border-slate-700 text-right">金額（新臺幣）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="p-2.5 border border-slate-700 font-bold">起訴時市價總額（履行利益）</td>
                    <td class="p-2.5 border border-slate-700 text-slate-300">275 元 × 559,221 立方公尺（民法第213、216條）</td>
                    <td class="p-2.5 border border-slate-700 text-right font-black text-white">153,785,775 元</td>
                  </tr>
                  <tr>
                    <td class="p-2.5 border border-slate-700 font-bold">減：免支出之清運費（損益相抵）</td>
                    <td class="p-2.5 border border-slate-700 text-slate-300">47.5 元 × 559,221 立方公尺（民法第216條之1）</td>
                    <td class="p-2.5 border border-slate-700 text-right font-black text-rose-400">- 26,562,998 元</td>
                  </tr>
                  <tr class="bg-emerald-950/70">
                    <td class="p-2.5 border border-slate-700 font-black text-emerald-300">最終判賠本金淨額</td>
                    <td class="p-2.5 border border-slate-700 text-emerald-200">自99年6月8日起至清償日止按週年利率5%計息</td>
                    <td class="p-2.5 border border-slate-700 text-right font-black text-yellow-300 text-base">127,222,777 元</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="overflow-x-auto mt-4">
              <div class="text-xs font-black text-sky-300 mb-1.5">📒 判決確定之雙邊會計分錄（會計科目明細表）</div>
              <table class="w-full text-left border-collapse text-xs sm:text-sm bg-slate-950/90 rounded-lg overflow-hidden">
                <thead>
                  <tr class="bg-slate-800 text-sky-300">
                    <th class="p-2 border border-slate-700">當事人別</th>
                    <th class="p-2 border border-slate-700">借／貸</th>
                    <th class="p-2 border border-slate-700">會計科目代碼與名稱</th>
                    <th class="p-2 border border-slate-700 text-right">入帳金額</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="p-2 border border-slate-700 font-bold text-emerald-300" rowspan="2">上訴人<br>西瓜寮公司</td>
                    <td class="p-2 border border-slate-700 text-amber-300 font-bold">借方</td>
                    <td class="p-2 border border-slate-700">1178 其他應收款－訴訟賠償款</td>
                    <td class="p-2 border border-slate-700 text-right font-bold">127,222,777 元</td>
                  </tr>
                  <tr>
                    <td class="p-2 border border-slate-700 text-sky-300 font-bold">貸方</td>
                    <td class="p-2 border border-slate-700">7190 營業外收入－訴訟賠償收入</td>
                    <td class="p-2 border border-slate-700 text-right font-bold">127,222,777 元</td>
                  </tr>
                  <tr>
                    <td class="p-2 border border-slate-700 font-bold text-rose-300" rowspan="2">被上訴人<br>水利署三河局</td>
                    <td class="p-2 border border-slate-700 text-amber-300 font-bold">借方</td>
                    <td class="p-2 border border-slate-700">5503 賠償及補償支出（損害賠償）</td>
                    <td class="p-2 border border-slate-700 text-right font-bold">127,222,777 元</td>
                  </tr>
                  <tr>
                    <td class="p-2 border border-slate-700 text-sky-300 font-bold">貸方</td>
                    <td class="p-2 border border-slate-700">2104 應付賠償款</td>
                    <td class="p-2 border border-slate-700 text-right font-bold">127,222,777 元</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ` : ''}
        </div>
        <div class="mt-4 flex justify-center gap-3">
          ${!m.res.ok ? `<button id="btnRetryCalc" class="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-lg cursor-pointer">重新填寫</button>` : ''}
          <button id="btnNext" class="px-8 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-lg cursor-pointer">進入終局宣判 →</button>
        </div>
      `}
    `;
  }
  renderRuling(m, scene) {
    const {
      ruling
    } = scene;
    const header = `
      <header>
        <span>${ruling.stage}・${ruling.court}</span>
        <h2>${hearingsGuide[m.rulingIndex][0]}</h2>
        ${m.rulingSide ? `<button class="arcade-secondary" data-action="chooseHearing" data-arg0="${m.rulingSide}">‹ 選案</button>　我方：${rulingCounsel(ruling, m.rulingSide)}` : ''}
        <p>${ruling.number}・民國 ${ruling.date}</p>
      </header>`;
    let content;
    if (scene.type === 'ruling_brief') {
      const setting = ruling.river ? '<figure class="river-stage"><figcaption>大安溪河床・民國91年</figcaption></figure>' : '';
      content = `${setting}<p>${ruling.context}</p>
        <div class="ruling-grid" role="group" aria-label="選擇本審級的代理人">
          <button class="ruling-entry" data-action="selectRuling" data-arg0="${m.rulingIndex}" data-arg1="melon">
            ${advocatePortrait('melon', 'testimony-file-art')}<strong>扮演${rulingCounsel(ruling, 'melon')}</strong><small>${partyNames.melon}</small>
          </button>
          <button class="ruling-entry" data-action="selectRuling" data-arg0="${m.rulingIndex}" data-arg1="water">
            ${advocatePortrait('water', 'testimony-file-art')}<strong>扮演${rulingCounsel(ruling, 'water')}</strong><small>${partyNames.water}</small>
          </button>
        </div>`;
    } else if (scene.type === 'ruling_opening') {
      content = `${this.renderCourt(m, scene.speaker)}</div>
        ${this.renderDialoguePanel(scene.speaker, scene.statement, 'gold')}
        <button class="arcade-secondary" id="btnNext">${scene.next}</button>`;
    } else if (scene.type === 'ruling_testimony') {
      content = `${this.renderCourt(m, m.res?.ok ? scene.player : scene.speaker)}</div>
        ${this.renderRulingTestimony(m, ruling, scene.speaker)}`;
    } else {
      content = `${this.renderCourt(m, '審判長') + '</div>'}<div class="ink-verdict" style="display:block"><div>
        <p>史實裁判・${ruling.number}</p><h3>${ruling.result}</h3><p>${ruling.reason}</p>
        ${m.rulingIndex < 7 ? `<button class="arcade-secondary" data-action="selectRuling" data-arg0="${m.rulingIndex + 1}" data-arg1="${m.rulingSide}">下一審　→　${hearingsGuide[m.rulingIndex + 1][0]}</button>` : ''}
        <button class="arcade-secondary" data-action="selectRuling" data-arg0="${m.rulingIndex}" data-arg1="${m.rulingSide === 'melon' ? 'water' : 'melon'}">換邊挑戰</button>
        <button class="arcade-secondary" data-action="showRoleSelect">返回模式選單</button>
        </div></div>`;
    }
    return `<section class="ruling-play">${header}${content}</section>`;
  }
  renderRulingTestimony(m, ruling, speaker) {
    const index = m.statementIdx;
    const [statement, clue] = ruling.statements[index];
    const resolved = m.res?.ok;
    const canAct = !resolved && m.lives > 0;
    return `
      <div class="testimony-sheet">
        <div class="testimony-counter"><span>${speaker}・模擬陳述 ${index + 1} / ${ruling.statements.length}</span><span>舉證機會 ${m.lives} / 5</span></div>
        <p class="testimony-line">「${statement}」</p>
        ${m.pressedSet.has(index) ? `<p class="testimony-clue"><strong>追問線索</strong> ${clue}</p>` : ''}
        ${m.rulingFeedback ? `<p class="ruling-feedback" role="status">${m.rulingFeedback}</p>` : ''}
        ${canAct ? `
          <div class="testimony-actions">
            <button class="arcade-secondary" data-action="moveRuling" data-arg0="-1" ${m.rulingFiles ? 'disabled' : ''}>← 上一句</button>
            <button class="arcade-secondary" data-action="moveRuling" data-arg0="1" ${m.rulingFiles ? 'disabled' : ''}>下一句 →</button>
            <button class="arcade-secondary" data-action="pressRuling">追問</button>
            <button class="arcade-secondary testimony-object" data-action="toggleRulingFiles" aria-expanded="${m.rulingFiles}">
              ${m.rulingFiles ? '收起卷證' : '出示卷證'}
            </button>
          </div>
          ${m.rulingFiles ? `<section class="testimony-files" aria-label="本關卷證"><h3>針對第 ${index + 1} 句出示</h3>
            <div class="ruling-grid">${ruling.files.map(([title, description, art], file) => `
              <article class="testimony-file">${fileArtwork(art, 'testimony-file-art')}<strong>${title}</strong><p>${description}</p>
              <button class="arcade-secondary" data-action="presentRulingFile" data-arg0="${file}" aria-label="出示${title}">出示此卷證</button>
</article>`).join('')}</div></section>` : ''}
        ` : resolved ? closing(m) : '<button class="arcade-secondary" data-action="retryRuling">重新詰問</button>'}
        <button class="arcade-secondary" data-action="showRoleSelect">返回模式選單</button>
      </div>`;
  }
  renderReaction(m) {
    const {id, lines, index, reason} = m.reaction;
    const {speaker, text, actor} = lines[index];
    const ev = m.evidence(id);
    const guest = actor >= 9;
    const tile = guest ? actor - 9 : actor;
    const camera = actor === 5 ? 'view=5&mood=2345' : actor === 3 ? 'view=1&left=1&mood=234' : guest ? 'guest='+actor : 'view=4&mood=234';
    const scene = `<iframe title="${speaker}發言" src="./court3d.html?v=189&hall=${this.hall118}&${m.caseNo==='criminal'?'criminal=1&'+(this.activeProsecutor81?'prosecutor='+this.activeProsecutor81+'&':''):''}front=${m.caseNo < 0 ? 1 : 0}&${camera}" style="display:block;width:100%;height:100%;border:0"></iframe>`;
    return `<section class="reaction125" style="max-width:960px;margin:auto;padding:12px;background:#100e19;color:#ffd691">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><div style="width:52px;height:52px;overflow:hidden">${this.renderEvidenceVisual(ev,'w-full h-full')}</div><b>${ev.name}</b><small style="margin-left:auto">${reason?'命令退庭':m.trustChange}</small></div>
      <div style="position:relative;overflow:hidden;height:min(56dvh,640px);border:1px solid #ac7246;background:radial-gradient(#82332c,#130d18)">${scene}${m.effect==='gun'?'':this.renderEffects(m)}</div>
      ${this.renderDialoguePanel(speaker,text,reason?'red':'gold')}
      <div style="margin-top:12px;text-align:right">${reason ? '法警即將帶離法庭' : `<button class="arcade-secondary" style="min-height:48px" data-action="advanceReaction">${index+1<lines.length?'聽下一句 ›':'回到辯論'}</button>`}</div>
    </section>`;
  }
  paintCourt(html) {
    const frame=this.r.querySelector('.court125 > iframe');
    if(frame && html.includes('court3d.html')){
      const template=document.createElement('template');
      template.innerHTML=html;
      const next=template.content.querySelector('.court125 > iframe');
      if(next && frame.isEqualNode(next)){
        // Preserve the connected iframe and every ancestor. Detaching one reloads WebGL.
        const chain=[[frame,next]];
        let a=frame.parentNode,b=next.parentNode;
        while(a!==this.r && b!==template.content && a.cloneNode(false).isEqualNode(b.cloneNode(false))){
          chain.push([a,b]);a=a.parentNode;b=b.parentNode;
        }
        if(a===this.r && b===template.content){
          for(const [oldNode,newNode] of chain){
            while(oldNode.previousSibling)oldNode.previousSibling.remove();
            while(oldNode.nextSibling)oldNode.nextSibling.remove();
            while(newNode.previousSibling)oldNode.before(newNode.parentNode.firstChild);
            while(newNode.nextSibling)oldNode.parentNode.append(newNode.nextSibling);
          }
          return;
        }
      }
    }
    this.r.innerHTML=html;
  }
  render(m) {
    const hall=courtroomStyle(m)+(m.trial115?.admin?'&admin=1':'');
    this.hall118=hall;
    this.activeProsecutor81=legacyProsecutor81(m);
    if (m.reaction) {
      this.r.innerHTML = this.renderReaction(m);
      return;
    }
    let h = this.renderHeader(m);
    if(m.role==='hall116'){this.r.innerHTML=h+'<section class="hall116"></section>';return;}
    if(m.role==='law97'){renderLaw(this.r,h,m.law,hall);return;}
    if(m.role==='civil94'){render94(this.r,h.replace('西瓜寮裁判所','民事模擬法庭'),m.civil,hall);return;}
    if(m.role==='criminalMenu'){this.r.innerHTML=h+criminalMenu(m.criminalSubject||'procedure',m.prosecutor76);if(m.criminalSubject==='penal')this.r.querySelector('.pen72')?.insertAdjacentHTML('afterbegin','<button class="open97" data-action="openLaw97" data-arg0="0"><strong>刑法總則與分則　判斷實戰</strong><span>52 案 · 260 題　›</span></button>');loadCastArt(this.r);return;}

    if(m.role==='prosecutionDesk'){
      const turn=courtTurn78(m), url='./court3d.html?v=189&hall='+hall+'&criminal=1&prosecutor='+encodeURIComponent(turn.prosecutor||'')+'&view='+turn.view+'&pose='+turn.pose;
      const existing=this.r.querySelector('.discussion78');
      const body=courtroom77(m);
      if(existing&&existing.dataset.hall===hall&&existing.dataset.prosecutor===String(turn.prosecutor||'')){
        const frame=existing.querySelector('iframe');
        if(existing.dataset.view!==String(turn.view)||existing.dataset.pose!==turn.pose||existing._line!==turn.text){existing.dataset.view=String(turn.view);existing.dataset.pose=turn.pose;}
        existing.querySelector('.discussion78-body').innerHTML=body;
      }else{
        this.r.innerHTML=h+'<section class="discussion78" data-hall="'+hall+'" data-view="'+turn.view+'" data-prosecutor="'+(turn.prosecutor||'')+'" data-pose="'+turn.pose+'"><iframe title="3D刑事模擬法庭" src="'+url+'" style="display:block;width:100%;height:clamp(285px,49vh,540px);border:1px solid #ac7246"></iframe><div class="discussion78-body">'+body+'</div></section>';
        const stage=this.r.querySelector('.discussion78');
        
      }
      const stage=this.r.querySelector('.discussion78');
      const signature=JSON.stringify([turn.view,turn.pose,turn.text,m.prosecution77?.panel]);
      if(stage._signature!==signature){
        stage._signature=signature;
        stage._line=turn.text;
        const frame=stage.querySelector('iframe');
        const message={type:'court78-speaker',view:turn.view,pose:turn.pose,
          line:m.prosecution77?.panel?'':turn.text};
        stage._send=()=>frame.contentWindow?.postMessage(message,location.origin);
        stage._send();
      }
      return;
    }
    // 1. 街機封面
    if (!m.role) {
      h += `
        <section class="casePoster" aria-labelledby="posterTitle">
          <img src="assets/cover168.webp" fetchpriority="high" width="1672" height="941" alt="西瓜寮裁判所：檢察官、書記官、證人、鑑定人與通譯" onload="if(this.getAttribute('src')==='assets/cover168.webp')this.closest('.casePoster').classList.add('cover84-ready')" onerror="this.onerror=null;this.width=1536;this.height=1024;this.alt='西瓜寮代理人站在十二人法庭群像前方，兩側為漫畫表情分鏡';this.src='assets/cover58.webp'">
          <div class="posterBand">
            <div class="coverLogo"><h1 id="posterTitle">西瓜寮裁判所</h1>
            <svg aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="3"><circle cx="30" cy="30" r="27"/><path d="M30 9v37M15 18h30M19 46h22M16 18L8 34h16zM44 18l-8 16h16z"/><circle cx="30" cy="18" r="3" fill="currentColor"/></svg>
            <p>THE WEIGHT OF JUSTICE</p></div>
            <button type="button" data-action="showRoleSelect">PRESS START</button>
          </div>
        </section>
      `;
      this.paintCourt(h);
      return;
    }
    if (m.role === 'inspect') {
      this.r.innerHTML = '<iframe src="./investigate.html?v=210" title="大安溪現場勘驗" style="display:block;width:100%;height:100dvh;border:0"></iframe>';
      this.r.querySelector("iframe").onload = e => e.target.contentWindow.focus();
      return;
    }

    // 2. 角色與模式選擇畫面
    if (m.role === 'returnPicker') {
      this.r.innerHTML = returnPicker();
      return;
    }
    if (m.role === 'docket') {
      this.r.innerHTML = docket(m.rulingSide);
      return;
    }
    if(m.caseNo==='criminal'){
      const scene=m.cur;
      h+=schoolHeader(m);
      if(scene.rain&&scene.type==='story'){
        this.r.innerHTML=h+rainStory(m)+(m.bag?this.renderCourtRecordModal(m):'');
        return;
      }
      if(m.gameover||scene.type==='criminalJudgment'){
        h+=this.renderCourt(m,'審判長')+'</div>'+this.renderDialoguePanel('審判長',m.gameover?'本次演練機會用盡。請重試本爭點，這不影響史實判決。':'本組演練完成。展開庭後複習，對照當時的主張、法律依據及裁判理由。');
        h+=`<div class="trial60">${m.gameover?'<button data-action="retryDefense">重試本爭點</button>':''}<button data-action="criminal" data-arg0="${m.track}">重新辯護</button><button data-action="criminalMenu">返回子模式</button></div>`;
        if(!m.gameover)h+=recap(m);
        if(m.bag)h+=this.renderCourtRecordModal(m);
        this.paintCourt(h);return;
      }
    }
    if (m.role === 'select') {
      h += modeCards();
      this.paintCourt(h);
      return;
    }

    // 3. Game Over 與法警帶離動畫
    if (m.gameover) {
      h += `
        <div class="p-10 text-center bg-slate-950 min-h-[420px] flex flex-col items-center justify-center">
          <div class="text-5xl sm:text-7xl font-black italic text-rose-500 mb-4" style="text-shadow: 4px 4px 0 #fff;">GAME OVER</div>
          <p class="text-base sm:text-xl font-bold text-slate-200 mb-6">${m.res?.reason || "合議庭心證崩盤"}，你已被法警請出法庭！</p>
          <button data-action="title" class="px-8 py-3 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-xl border-2 border-white cursor-pointer">重新開始審理</button>
        </div>
      `;
      this.paintCourt(h);
      return;
    }
    if (m.bailiffAnim) {
      const actor = m.caseNo < 0 ? (m.role === 'melon' ? 'hanlin' : 'melon') : m.role;
      const party = {hanlin:'漢臨企業', melon:'西瓜寮', water:'第三河川局'}[actor];
      h += `
        <section class="escort-scene" aria-label="法警帶離法庭">
          <div class="escort-frames escort-${actor}" style="--escort-duration:${ESCORT_DURATION}ms" role="img"
            aria-label="法警走近${party}代理人，示意離席，兩人走向法庭出口"></div>
          <p role="status">${m.res?.reason}。法警：「請跟我離開法庭。」</p>
        </section>
      `;
      this.paintCourt(h);
      return;
    }
    const s = m.cur;
    if (m.role === 'ruling') {
      h += this.renderRuling(m, s);
      if (m.bag) h += this.renderCourtRecordModal(m);
      this.paintCourt(h);
      return;
    }

    // 4. 終局宣判畫面
    if (m.caseData) {
      h += `<div class="p-2 text-amber-200"><button class="arcade-secondary" data-action="caseList">‹ 選案</button>　${m.caseData.number}　／　我方：${m.caseNames[m.role]}　${s.type === 'trial' ? s.title : ''}</div>`;
      if (s.type === 'actual') {
        const n = m.caseNo,
          other = m.role === 'melon' ? 'water' : 'melon';
        h += this.renderCourt(m, '審判長') + '</div>' + this.renderDialoguePanel('史實裁判', m.caseData.result + '　' + m.caseData.reason, 'gold') + `<div class="p-4">${n < 0 ? '<button class="arcade-secondary" data-action="openReturn">返回返還案選單</button>' : `<button class="arcade-secondary" data-action="fullTrial" data-arg0="${n + 1}" data-arg1="${m.role}">下一審</button>`}<button class="arcade-secondary" data-action="fullTrial" data-arg0="${n}" data-arg1="${other}">換邊</button></div>`;
        if (m.bag) h += this.renderCourtRecordModal(m);
        this.paintCourt(h);
        return;
      }
    }
    if (s.type === 'end') {
      h += this.renderCourt(m, '審判長');
      h += `<p class="ending-kind">遊戲結局・依本局心證裁判</p>`;
      const isTie = Math.round(m.trustMelon) === Math.round(m.trustWater);
      const isMelonWin = m.trustMelon > m.trustWater;
      if (isMelonWin) {
        h += this.renderDialoguePanel('審判長（主文宣判）', '原判決關於駁回上訴人後開第二項之訴部分均廢棄。\n被上訴人水利局應給付上訴人西瓜寮新臺幣 1 億 2,722 萬 2,777 元，及自民國99年6月8日起至清償日止，按週年利率5%計算之利息！', 'green');
        h += `<div class="mt-4 flex justify-center"><button data-action="playVictory" data-arg0="true" class="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg rounded-xl border-2 border-white shadow-xl cursor-pointer">🎉 觀看勝訴判決結果</button></div>`;
      } else if (isTie) {
        h += this.renderDialoguePanel('審判長', '兩造攻防勢均力敵，心證 50% / 50%，請行使最終裁判權：', 'gold');
        h += `
          <div class="mt-4 flex flex-wrap justify-center gap-3">
            <button data-action="playVictory" data-arg0="true" class="px-6 py-3 bg-emerald-500 text-slate-950 font-black rounded-xl cursor-pointer">判決西瓜寮勝訴</button>
            <button data-action="playVictory" data-arg0="false" class="px-6 py-3 bg-rose-600 text-white font-black rounded-xl cursor-pointer">判決水利局勝訴</button>
          </div>
        `;
      } else {
        h += this.renderDialoguePanel('審判長（主文宣判）', '上訴人西瓜寮開發股份有限公司之上訴及假執行之聲請均駁回。訴訟費用由上訴人負擔。', 'red');
        h += `<div class="mt-4 flex justify-center"><button data-action="playVictory" data-arg0="false" class="px-8 py-3 bg-rose-600 hover:bg-rose-500 text-white font-black text-lg rounded-xl border-2 border-white shadow-xl cursor-pointer">觀看水利局勝訴結果</button></div>`;
      }
      h += `</div>`;
      this.paintCourt(h);
      return;
    }

    // 代理人模式的開庭陳述、尋問與金額核算
    if (s.type === 'story') {
      h += this.renderCourt(m, s.speaker);
      h += this.renderDialoguePanel(s.speaker, s.text, 'gold');
      h += `<div class="mt-4 flex justify-center"><button id="btnNext" class="px-8 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base rounded-xl border-2 border-white shadow-lg cursor-pointer">${s.btn} →</button></div>`;
    } else if (s.type === 'trial') {
      const st = s.statements[m.statementIdx];
      const activeSpk = !m.res || m.res.type !== 'strong' ? s.speaker : m.caseNames?.[m.role] || (m.role === 'melon' ? '上訴人西瓜寮訴訟代理人' : '被上訴人水利局訴訟代理人');
      h += this.renderCourt(m, activeSpk);
      if (m.pressPopup) {
        const p = m.pressPopup;
        h += this.renderDialoguePanel(p.step ? p.oppSpeaker : p.mySpeaker, p.step ? p.pressA : p.pressQ, 'blue');
        if (p.step) h += `<p class="mt-3 text-amber-200">${p.contradictionHint}</p>`;
        h += `<div class="mt-3 flex flex-wrap gap-2 justify-end">
          <button class="arcade-secondary" data-action="advancePress">${p.step ? '返回證言' : '聽取對造辯解 ▶'}</button>
          ${p.step ? '<button class="arcade-secondary" data-action="objectFromPress">立即異議指證</button>' : ''}
        </div>`;
      } else if (m.charPopup && !m.res?.ok) {
        h += this.renderDialoguePanel(m.charPopup.speaker, m.charPopup.text);
        if (m.res?.retry) h += '<button id="btnRetry" class="arcade-secondary mt-3">重新開啟法庭紀錄</button>';
      } else if (!m.res || m.res.type !== 'strong') {
        // 證言進度指示器與前後切換列
        h += `
          <div class="mt-3 flex items-center justify-between bg-slate-900/90 border border-slate-700 rounded-lg px-3 py-1.5">
            <button data-action="navStatement" data-arg0="-1" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-black text-cyan-300 rounded cursor-pointer">◀ 上一句</button>
            <div class="flex items-center gap-2">
              <span class="text-xs font-black text-amber-300">${m.caseNo==='criminal'?'檢方陳述':'～尋問～ 證言'} ${m.statementIdx + 1} / ${s.statements.length}</span>
              <div class="flex gap-1">
                ${s.statements.map((_, idx) => `<button data-action="jumpStatement" data-arg0="${idx}" class="w-2.5 h-2.5 rounded-full cursor-pointer ${idx === m.statementIdx ? 'bg-amber-400' : 'bg-slate-600'}"></button>`).join('')}
              </div>
            </div>
            <button data-action="navStatement" data-arg0="1" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-black text-cyan-300 rounded cursor-pointer">下一句 ▶</button>
          </div>
        `;
        h += this.renderDialoguePanel(s.speaker, `「${st.text}」`, m.role === 'melon' ? 'red' : 'green');
        h += `<div class="mt-3 p-3 bg-blue-950/75 border border-sky-400 rounded-lg text-xs sm:text-sm text-sky-100 font-bold">${m.caseNo==='criminal'?'案情｜':'💡 '}${s.hint}</div>`;
        if(m.caseNo==='criminal') h+=teachingHint(m);
        h += `
          <div class="mt-4 grid grid-cols-2 gap-3">
            <button data-action="pressNow" class="py-3.5 px-4 bg-gradient-to-b from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 text-white font-black text-base sm:text-xl italic rounded-xl border-2 border-cyan-300 shadow-[0_5px_0_#1e3a8a] active:translate-y-1 cursor-pointer">
              ${m.caseNo==='criminal'?'追問檢方':'✋ 威懾（待った！）'}
            </button>
            <button id="btnObj" class="py-3.5 px-4 bg-gradient-to-b from-rose-600 to-red-800 hover:from-rose-500 hover:to-red-700 text-yellow-300 font-black text-base sm:text-xl italic rounded-xl border-2 border-yellow-300 shadow-[0_5px_0_#7f1d1d] active:translate-y-1 cursor-pointer">
              ${m.caseNo==='criminal'?'異議！出示卷證':'⚡ 異議あり！（指證）'}
            </button>
          </div>
        `;
      } else {
        h += this.renderDialoguePanel(activeSpk, `「${m.res.line}」`, m.role === 'melon' ? 'green' : 'red');
      }
      if (m.res && !(m.charPopup && !m.res.ok)) {
        h += `
          <div class="mt-4 p-4 rounded-xl border-2 text-sm sm:text-base font-bold ${m.res.ok ? 'bg-emerald-950/75 border-emerald-400 text-emerald-100' : 'bg-rose-950/75 border-rose-500 text-rose-100'}">
            <div class="font-black text-base mb-1">${m.res.ok ? '✔ 決定性反擊！動搖合議庭心證！' : m.caseNo==='criminal'?'請再對照本題爭點':'✘ 舉證不足或無關證物！'}</div>
            ${m.res.fb || ''}
          </div>
        `;
        if (m.res.ok) {
          h += `<div class="mt-4 flex justify-center"><button id="btnNext" class="px-8 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base rounded-xl border-2 border-white shadow-lg cursor-pointer">進入下一爭點 →</button></div>`;
        } else if (m.res.retry) {
          h += `<div class="mt-4 flex justify-center"><button id="btnRetry" class="px-8 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-xl border-2 border-white cursor-pointer">重新開啟法庭紀錄</button></div>`;
        }
      }
    } else if (s.type === 'calc') {
      h += this.renderCourt(m, '審判長');
      h += this.renderCalc(m, s);
    }
    h += `</div>`;
    if (m.bag) h += this.renderCourtRecordModal(m);

    this.paintCourt(h);
  }
}
function returnPicker() {
  return `<section class="docket returnPicker"><div class="dockrow"><h2>返還所有物　／　臺中地院</h2><button class="arcade-secondary" data-action="showRoleSelect">返回</button></div>
 <p>原告　漢臨企業有限公司<br>被告　西瓜寮開發股份有限公司<br>參加人　經濟部水利署第三河川局（輔助被告）</p>
 ${front.map((r, i) => `<h3>${r.number}　·　${r.title}</h3><div class="dockets"><button data-action="fullTrial" data-arg0="${i - 2}" data-arg1="melon"><small>原告代理人</small><strong>漢臨企業</strong>請求返還 →</button><button data-action="fullTrial" data-arg0="${i - 2}" data-arg1="water"><small>被告代理人</small><strong>西瓜寮開發</strong>提出答辯 →</button></div>`).join('')}
 <p style="margin-top:18px">依更三審判決第 4 至 5 頁回溯重建，攻防為模擬演出。</p></section>`;
}
function docket(side) {
  const name = side === 'melon' ? '西瓜寮' : '第三河川局';
  return `<section class="docket"><div class="dockrow"><h2>${name}　／　損害賠償歷審</h2><button class="arcade-secondary" data-action="showRoleSelect">返回</button></div>
 <button class="arcade-secondary" data-action="chooseHearing" data-arg0="${side === 'melon' ? 'water' : 'melon'}">切換至${side === 'melon' ? '第三河川局' : '西瓜寮'}</button>
  <button class="fullcase"  data-action="selectRole" data-arg0="${side}"><small>完整主線　／　107 年度重上更三字第 17 號</small><strong>大安溪土石求償案　→</strong>法庭攻防　·　損害試算　·　終局宣判</button>
 <div class="dockrow"><h3>歷審攻防</h3><span>本方完成　${rulingModes.filter((_, i) => clearedCase(side, i)).length} / 8</span></div>
 <div class="dockets">${rulingModes.map((r, i) => `<button data-action="fullTrial" data-arg0="${i}" data-arg1="${side}"><small>0${i + 1}　${r.stage}　／　${r.positions[side]} ${clearedCase(side, i) ? '✓' : ''}</small><strong>${hearingsGuide[i][0]}</strong>${r.number}</button>`).join('')}</div></section>`;
}
function closing(m) {
  if (m.closedCase) return '<button class="arcade-secondary" id="btnNext">查看史實裁判</button>';
  const [, question, a, b] = hearingsGuide[m.rulingIndex];
  return `<div class="summation"><small>審判長　／　卷證確認</small><h3>${question}</h3>${[0, 1].map(i => `<button data-action="sumUp" data-arg0="${i}">${m.correctChoice === i ? a : b}</button>`).join('')}</div>`;
}
function staffArt196(k){
 const [sheet,x,y,w,h]=[['bench',544,561,428,439],['guest',37,12,402,491],['bench',1030,503,484,498],['guest',510,513,492,498],['bench',14,530,529,470]][k];
 const size=Math.max(w,h);
 return `<div style="width:${100*w/size}%;height:${100*h/size}%;background:url(assets/${sheet}189.webp) ${100*x/(1536-w)}% ${100*y/(1024-h)}% / ${153600/w}% ${102400/h}% no-repeat"></div>`;
}
export function openGallery(id) {
  const d = document.getElementById('gallery31'),
    a = outtakes[id];
  const staffRoles=[...galleryRoles,['法警','請保持安靜，讓證人把話說完。']];
  function show(i, line) {
    const k = a ? a[i] : i;
    d.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;color:#edbb75"><b>${a ? '庭間花絮 · ' + ALL_EVIDENCE[id].name : '庭內人物 · 模擬對話'}</b><button data-action="closeGallery">返回</button></div>
 <div style="margin:12px 0;background:radial-gradient(#82332c,#130d18);border-bottom:2px solid #d7a460"><div style="height:min(32vh,265px);aspect-ratio:1;margin:auto;display:grid;place-items:center">${staffArt196(k)}</div></div>
 <p><b style="color:#7fe2df">${staffRoles[k][0]}</b>　${line || staffRoles[k][1]}</p>
 <div style="display:grid;grid-template-columns:${a ? '1fr' : 'repeat(2,1fr)'};gap:5px">${a ? '<button data-next>' + (i ? '回到辯論' : '聽下一句 ›') + '</button>' : staffRoles.map(([name], j) => '<button data-person="' + j + '" aria-pressed="' + (j === i) + '">' + name + '</button>').join('')}</div>
 <small style="color:#c0af99">遊戲演出，非本案證詞或到庭紀錄。</small>`;
    d.querySelectorAll('[data-person]').forEach(b => b.onclick = () => show(+b.dataset.person));
    if (a) d.querySelector('[data-next]').onclick = () => i ? d.close() : show(2, a[3]);
  }
  show(0, a?.[1]);
  d.showModal();
}
;
export function playVictory(isMelonWin) {
  const overlay = document.getElementById('victory-overlay');
  const title = document.getElementById('victory-title');
  const sub = document.getElementById('victory-sub');
  if (isMelonWin) {
    title.innerText = '西瓜寮勝訴！';
    title.style.color = '#4ade80';
    sub.innerText = '被上訴人水利局應給付上訴人西瓜寮 1 億 2,722 萬 2,777 元，及自99年6月8日起按週年利率5%計算之利息。';
  } else {
    title.innerText = '水利局勝訴！';
    title.style.color = '#fb7185';
    sub.innerText = '上訴人西瓜寮之上訴及假執行之聲請均駁回，訴訟費用由上訴人負擔。';
  }
  overlay.classList.add('show');
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.top = '-12px';
      c.style.backgroundColor = ['#facc15', '#ef4444', '#22c55e', '#38bdf8', '#fff'][Math.floor(Math.random() * 5)];
      c.style.animationDuration = Math.random() * 2.5 + 2 + 's';
      overlay.appendChild(c);
      setTimeout(() => c.remove(), 4500);
    }, i * 22);
  }
}
;
export function showAside(line) {
  const el=document.createElement('div');
  el.setAttribute('role','status');
  el.style.cssText='position:fixed;top:max(8px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:max-content;max-width:94vw;z-index:9998;pointer-events:none;background:#100e1af5;color:#ffdc93;padding:9px 15px;border-left:3px solid #ffc456;font:bold 15px/1.5 system-ui;box-shadow:0 3px 16px #0009';
  el.textContent=line;
  document.getElementById('app-frame').append(el);
  setTimeout(()=>el.remove(),2400);
}




export function courtroomStyle(m){
 const trial=m.trial115;
 if(trial)return trial.hall||'district';
 const ruling=m.cur?.ruling||m.caseData||rulings[m.rulingIndex??m.caseNo];
 const tag=[ruling?.court,ruling?.stage,ruling?.number].join(' ');
 if(/憲法法庭|憲判字/.test(tag))return 'constitutional';
 if(/最高|第三審|台上字|台抗字/.test(tag))return 'supreme';
 if(/高等|第二審|更[一二三四五六七八九]|重上/.test(tag))return 'high';
 if(m.role==='law97'&&m.law?.subject===3)return 'constitutional';
 if((m.role==='melon'||m.role==='water')&&m.caseNo!=='criminal'&&m.caseNo==null)return 'high';
 const item=m.role==='civil94'?m.civil?.items?.[m.civil.q]:m.role==='law97'?m.law?.deck?.[m.law.pos]:null;
 const topic=m.role==='prosecutionDesk'?allCases78[m.prosecution77?.caseId]?.title:item?.q?.[m.role==='law97'?1:0];
 if(/最高法院|最高行政法院|第三審|大法庭|非常上訴/.test(topic||''))return 'supreme';
 if(/高等法院|高等行政法院|第二審|二審/.test(topic||''))return 'high';
 return 'district'
}
