import {defenseWheel} from '../views/Defense223.js';
import {debate199,eligible199,wheel205,follow208} from '../views/Wheel223.js';
import {cutaway} from '../views/Stage189.js?v=194';
import {rewards} from '../../moon184/rewards186.js';
import {gallery128} from '../views/Gallery223.js';
let timer124;
const windows124=new WeakMap();
function live124(app){
 clearInterval(timer124);
 document.querySelector('.beat127')?.remove();
 const root=app.v.r, stage=root.querySelector('.discussion78');
 if(!stage)return;
 const st=app.m.prosecution77, q=s=>stage.querySelector(s), bar=q('.c79-controls'), line=q('.c79-text');
 if(!st||!bar||!line)return;
 const full=line.textContent, reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const fresh=stage.lastSpeech!==full;
 stage.lastSpeech=full;
 const question=st.dialogue==='question'&&!st.submitted&&bar.querySelector('[data-arg0="argument"]');
 let w=windows124.get(st);
 if(!w||w.step!==st.step){w={step:st.step};windows124.set(st,w)}
 const record=bar.querySelector('[data-arg0="record"]');
 if(!st.submitted&&record)record.remove();
 const ev=bar.querySelector('[data-arg0="evidence"]');
 if(ev)ev.textContent='挑選卷證'+(st.evidence!==null?' ✓':'');
 function open(){
 if(!question||w.accepted)return;
 bar.hidden=false;
 const btn=document.createElement('button');
 btn.className='challenge124';
 const c199=allCases78[st.caseId];
 const duel=app.m.role==='prosecutionDesk'&&!app.m.trial115&&eligible199(c199,st.step);
 const meter=document.createElement('progress');meter.max=10;
 const pairButton=bar.querySelector('.open113');bar.replaceChildren(btn,meter);if(pairButton){pairButton.hidden=true;pairButton.style.setProperty("display","none","important");bar.append(pairButton)}
 w.end??=performance.now()+10000;
 const pause=()=>{w.pausedAt??=performance.now()};
 const resume=()=>{if(w.pausedAt!=null){w.end+=performance.now()-w.pausedAt;delete w.pausedAt}};
 btn.addEventListener('lawpause',pause);
 btn.addEventListener('lawresume',resume);
 if(document.getElementById('laws173')?.open)pause();
 const tick=()=>{
 if(w.pausedAt!=null)return;
 const left=Math.max(0,(w.end-performance.now())/1000);
 meter.value=left;meter.toggleAttribute('data-urgent',left<=3);btn.textContent=(duel?'言彈交鋒':ev?'異議！':'作答')+'　'+Math.ceil(left)+' 秒';
 if(left===0){
 clearInterval(timer124);
 st.results.push({arg:false,ev:false,earned:0,argument:null,evidence:null,authorities:[],missed:true});
 st.submitted=st.reviewed=true;st.panel=null;app.start();
 }
 };
 btn.onclick=()=>{if(performance.now()>=w.end)return tick();clearInterval(timer124);w.accepted=true;const pair=bar.querySelector('.open113');if(pair){bar.replaceChildren(pair);pair.hidden=false;pair.style.removeProperty("display");if(duel){
 pair.onclick=()=>debate199(root,c199,st.step,()=>pair.focus(),(a,b)=>{
  if(st!==app.m.prosecution77||st.submitted||w.step!==st.step)return;
  select77(st,'argument',a);select77(st,'evidence',b);
  if(submit77(st))app.start();
 },sfx);pair.click();
 }else pair.click();return}st.panel='argument';app.start()};
 if(pairButton&&w.pausedAt==null){btn.click();return}
 timer124=setInterval(tick,100);tick();
 }
 if(question&&!app.m.trial115&&eligible199(allCases78[st.caseId],st.step)&&!st.panel){open();return}
 if(fresh&&!reduced&&!st.panel){
 const started=performance.now();let i=0;line.textContent='';bar.hidden=true;
 const finish=()=>{clearInterval(timer124);line.onclick=null;line.textContent=full;bar.hidden=false;open()};
 line.onclick=finish;
 timer124=setInterval(()=>{i=Math.max(i+1,Math.floor((performance.now()-started)/27));line.textContent=full.slice(0,i);line.scrollTop=line.scrollHeight;if(i>=full.length)finish()},27);
 }else open();
}
import {openField122} from '../views/Execution223.js';
import {record113} from '../views/Record116.js?v=212';
import {freshLaw,playLaw} from '../views/Law97.js?v=210';
import {move94} from '../views/Civil94.js?v=189';
import {syncMusic,fieldMusic} from "../services/CoverMusic.js?v=167";
import {recordArt80} from '../views/RecordArt80.js?v=80';
import {selectedRecord80,changeRecord80,chooseRecord80,canPresent80,applyRecord80} from '../views/CourtRecord80.js?v=115';
import {allCases78,fresh77,select77,submit77,next77,advanceDialogue79,togglePanel79} from '../views/PenalCourt77.js?v=204';
import {intro,recall,fieldIntro} from '../views/Reel171.js';
let penal72=false, chosen76='shen';

import { getProgress, saveProgress } from '../views/Procedure.js?v=70';
import { defenseCase } from '../views/CriminalTrial.js?v=156';
import { markCleared } from '../services/Progress.js';
import { fileArtwork } from '../views/Artwork.js?v=56';
import { rulingScenes } from '../models/RulingEvents.js';
import { installCaseChronicle } from '../views/ChronicleView.js';
import { GameModel } from '../models/GameModel.js?v=70';
import { SCENES_MELON, SCENES_WATER, SCENE_CALC, SCENE_END, buildCase, hearingsGuide } from '../models/Cases.js';
import { showAside, GameView, settings, showBurst, showEvidenceCutIn, openGallery, playVictory } from '../views/GameView.js?v=210';
import { sfx } from '../services/Audio.js';
const asides = {
  press:['審判長「請直接回答剛才的問題。」','書記官「等一下，兩位別同時說話！」','陪席法官「剛才的時間，請再說一次。」','法警「請留在席位上發言。」'],
  object:['審判長「異議的理由？請指出卷證。」','書記官「請報一下附件編號。」','陪席法官「是哪一句和書證不符？」','法警「請保持安靜，讓代理人說完。」']
};
let previousLine;
function interject(kind){
  if(app.m.caseNo==='criminal')return;
  if(Math.random()>=0.4)return;
  const choices=asides[kind].filter(line=>line!==previousLine);
  previousLine=choices[Math.floor(Math.random()*choices.length)];
  showAside(previousLine);
}
const openCaseChronicle = installCaseChronicle();
function handleEffect(kind, value, detail) {
  if (this !== app.m) return;
  if (kind === 'change') app.start();
  if (kind === 'sound') sfx[value](detail);
  if (kind === 'burst') {
    this.courtCue = {
      text: value,
      cool: detail === 'burst-holdit'
    };
  }
}
class GameController {
  constructor(m, v) {
    this.m = m;
    this.v = v;
  }
  start(completed=false) {
    const m = this.m;
    if (m.cur?.type === 'end' || m.cur?.type === 'actual') {
      markCleared(m.role, m.cur.type === 'end' ? 7 : m.caseNo);
    }
    this.v.render(m);
    rewards(m,allCases78[m.prosecution77?.caseId]);
    if(m.bailiffAnim){
      const shot=this.v.r.querySelector('.escort-frames');
      if(shot&&!shot.children.length)for(const n of [1,2,3]){
        const layer=document.createElement('i');
        layer.style.setProperty('--y',n*100/3+'%');
        layer.style.setProperty('--at','calc(var(--escort-duration) * '+n/4+')');
        shot.append(layer)
      }
    }
    syncMusic(this.v.r,m);
    record113(this.v.r,m,()=>this.start());
    m.courtCue = null;
    this.bind();
    this.upgradeAvatarImages();gallery128(this.v.r,m);
    intro(m,allCases78[m.prosecution77?.caseId]);
    const reel=document.querySelector('#reel171[open],#memory168[open]');
    if(reel){
      const frame=this.v.r.querySelector('iframe[src*="court3d.html"]');
      reel.addEventListener('close',()=>{if(frame?.isConnected){frame.send98?.();cutaway(this.v.r,m,completed===true)}},{once:true});
    }else cutaway(this.v.r,m,completed===true);
    live124(this);
    follow208(this.v.r,m);
    defenseWheel(this.v.r,m,presentSelectedEvidence);
    if(m.caseNo!=='criminal'&&m.role!=='melon'&&m.rulingSide!=='melon'){
     const host=this.v.r;
     if(m.rulingFiles&&m.cur?.ruling?.files?.length){
      const r=m.cur.ruling;
      wheel205(host,{title:'裁判卷證',startAt:m.statementIdx,sequence:r.statements.map(([text])=>({text,speaker:'庭上陳述'})),isHit:(_,file,n)=>n===r.target&&file===r.evidence,items:r.files.map(([name,desc])=>({name,desc})),claim:r.statements[m.statementIdx][0],ask:'哪份卷證與這句話矛盾？',sound:sfx,classic:()=>{},backLabel:'檔案櫃',submit:(file,n)=>{m.statementIdx=n;presentRulingFile(file)}})
     }else if(m.bag&&!m.recordReadOnly&&m.cur?.type==='trial'&&m.recordTab!=='statutes'){
      const items=m.recordBag.map((id,k)=>({...m.evidence(id),k,id})).filter(x=>x.name&&(!x.reading||m.cur.ans?.includes(x.id)));
      wheel205(host,{title:'法庭卷證',sequence:m.cur.statements?.map(x=>({text:x.text,speaker:'證言'})),startAt:m.statementIdx,items,initial:items.findIndex(x=>x.k===m.selectedSlot),claim:m.cur.statements?.[m.statementIdx]?.text||m.cur.text||'請選擇證物',ask:'選擇與證言相符的卷證',sound:sfx,classic:()=>{},backLabel:'檔案櫃',submit:(j,n)=>{if(m.cur.statements?.length)m.statementIdx=n;m.selectedSlot=items[j].k;presentSelectedEvidence()}})
     }
    }
  }
  upgradeAvatarImages() {
    this.v.r.querySelectorAll('img[data-local]').forEach(img => {
      const fallback = img.src;
      img.addEventListener('error', () => {
        img.src = fallback;
      }, {
        once: true
      });
      img.src = img.dataset.local;
    });
  }
  bind() {
    const m = this.m;
    const nBtn = document.getElementById('btnNext');
    if (nBtn) nBtn.onclick = () => {
      m.next();
      saveProgress(m);
      this.start();
    };
    const oBtn = document.getElementById('btnObj');
    if (oBtn) oBtn.onclick = () => {
      sfx.objection(m.role);
      m.open(false);
      this.start();
  interject('object');
    };
    const rBtn = document.getElementById('btnRetry');
    if (rBtn) rBtn.onclick = () => {
      m.res = null;
      m.open(false);
      this.start();
    };
    const sBtn = document.getElementById('btnSubmitCalc');
    if (sBtn) sBtn.onclick = () => {
      m.submitCalc();
      this.start(!!m.res);
    };
    const rcBtn = document.getElementById('btnRetryCalc');
    if (rcBtn) rcBtn.onclick = () => {
      m.res = null;
      this.start();
    };
  }
  shake() {
    const panel=this.v.r.querySelector('.speech125,.c79-bubble,.brief97,.l94 .box');
    if(panel&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      panel.animate?.([{boxShadow:'inset 0 0 0 2px #f56779'},{boxShadow:'inset 0 0 0 2px transparent'}],{duration:340});
  }
}
const app = new GameController(new GameModel(handleEffect), new GameView(document.getElementById('app-frame')));
function startMode(role, scenes) {
  sfx.gavel();
  app.m = new GameModel(handleEffect);
  app.m.role = role;
  app.m.scenes = scenes;
}
const beginInspection = () => {
  startMode('inspect', []);
  app.start();
};
let storyTest=new URLSearchParams(location.search).get('story')?.match(/^(16[89]|17[01])$/);
const showRoleSelect = () => {
  if(storyTest){
    storyTest=false;
    const id=allCases78.findIndex(c=>c.id==='p-search'&&c.group==='p');
    if(id>=0){
      startMode('prosecutionDesk',[]);penal72=false;app.m.criminalSubject='procedure';app.m.prosecution77=fresh77(id);
      app.start();
      return;
    }
  }
  startMode('select', []);
  app.start();
};
const openReturn = () => {
  startMode('returnPicker', []);
  app.start();
};
function fullTrial(n, role) {
  if (n === 7) return selectRole(role);
  const {
    scenes,
    ...session
  } = buildCase(n, role);
  startMode(role, scenes);
  Object.assign(app.m, session);
  app.start();
}
const chooseHearing = side => {
  if (!['melon', 'water'].includes(side)) return;
  startMode('docket', []);
  app.m.rulingSide = side;
  app.start();
};
const sumUp = answer => {
  const m = app.m;
  if (m.cur?.type !== 'ruling_testimony' || !m.res?.ok || m.closedCase) return;
  if (answer === m.correctChoice) {
    m.closedCase = true;
    markCleared(m.rulingSide, m.rulingIndex, 'daan');
    m.rulingFeedback = '比對完成。' + hearingsGuide[m.rulingIndex][2];
    sfx.blip(840);
  } else {
    m.rulingFeedback = hearingsGuide[m.rulingIndex][4];
    sfx.blip(240);
  }
  app.start();
};
const selectRole = role => {
  if (role !== 'melon' && role !== 'water') return;
  const scenes = role === 'melon' ? SCENES_MELON : SCENES_WATER;
  startMode(role, [...scenes, SCENE_CALC, SCENE_END]);
  app.m.trustMelon = role === 'melon' ? 20 : 60;
  app.m.trustWater = 100 - app.m.trustMelon;
  app.start();
};
const selectRuling = (caseIndex, side = null) => {
  if (side) return fullTrial(caseIndex, side);
  const scenes = rulingScenes(caseIndex, side);
  if (!scenes.length) return;
  startMode('ruling', scenes);
  app.m.correctChoice = Math.random() < .5 ? 0 : 1;
  app.m.rulingIndex = caseIndex;
  app.m.rulingSide = side;
  app.m.trustMelon = app.m.trustWater = 50;
  app.start();
};
function activeRulingTestimony() {
  const m = app.m;
  return m.cur?.type === 'ruling_testimony' && !m.res && m.lives > 0 ? m : null;
}
const moveRuling = direction => {
  const m = activeRulingTestimony();
  if (!m || m.rulingFiles) return;
  m.navStatement(direction);
  m.rulingFeedback = '';
  app.start();
};
const pressRuling = () => {
  const m = activeRulingTestimony();
  if (!m) return;
  m.rulingFiles = false;
  m.pressedSet.add(m.statementIdx);
  m.rulingFeedback = '';
  sfx.holdIt(m.rulingSide);
  m.triggerBurst('追問！', 'burst-holdit');
  app.start();
  interject('press');
};
const toggleRulingFiles = () => {
  const m = activeRulingTestimony();
  if (!m) return;
  m.rulingFiles = !m.rulingFiles;
  app.start();
  if(m.rulingFiles)interject('object');
};
const presentRulingFile = file => {
  const m = activeRulingTestimony();
  if (!m?.rulingFiles || !m.cur.ruling.files[file]) return;
  const {
    ruling
  } = m.cur;
  const [title,, art] = ruling.files[file];
  showEvidenceCutIn(title, fileArtwork(art, 'cut-in-visual'), () => {
    if (m !== app.m) return;
    m.evaluateRuling(file);
    if (!m.res?.ok){if(m.rulingSide!=='melon'&&m.role!=='melon'&&m.lives>0)m.navStatement(1);else app.shake();}
    app.start(!!m.res);
  });
};
const retryRuling = () => {
  const m = app.m;
  if (m.cur?.type !== 'ruling_testimony' || m.lives > 0) return;
  m.lives = 5;
  m.trustMelon = 50;
  m.trustWater = 50;
  m.statementIdx = 0;
  m.pressedSet.clear();
  m.rulingFeedback = '';
  app.start();
};
const toggleMute = () => {
  sfx.toggleMute();
  app.start();
};
const openRecord = (readOnly = true) => {
  sfx.blip(580);
  app.m.open(readOnly);
  app.start();
};
const closeRecord = () => {
  sfx.blip(440);
  app.m.closeBag();
  app.start();
};
const switchRecordTab = tab => {
  sfx.blip(540);
  const m = app.m;
  m.switchRecordTab(tab);
  app.start();
};
const selectEvidenceSlot = idx => {
  const list = document.querySelector('.recordItems');
  const offset = list?.scrollTop || 0;
  sfx.blip(640);
  app.m.selectedSlot = idx;
  app.start();
  const next = document.querySelector('.recordItems');
  if (next) next.scrollTop = offset;
};
const playReaction = m => {
  const reaction = m.reaction;
  app.start();
  if (!reaction) return;
  app.v.r.scrollIntoView({block:'start'});
  if (m.effect === 'shake') app.shake();
  if (!reaction.reason) return;
  const finish = () => {
    if (app.m !== m || m.reaction !== reaction) return;
    m.advanceReaction();
    app.start();
  };
  const frame = app.v.r.querySelector('iframe');
  const timer = setTimeout(finish, frame ? 8500 : 3200);
  frame?.addEventListener('load', () => {
    clearTimeout(timer);
    setTimeout(finish, 3200);
  }, {once:true});
};
const presentSelectedEvidence = () => {
  const m = app.m;
  if (!m.bag || m.recordReadOnly || m.cur?.type !== 'trial') return;
  if (m.caseNo==='criminal' && app.v.r.querySelector('[data-record-search]')?.value?.trim())return;
  const id = m.recordBag[m.selectedSlot];
  const evidence = m.evidence(id);
  if (!evidence || (evidence.reading && !m.cur.ans?.includes(id))) return;
  if (evidence.danger) {
    m.pick(id);
    playReaction(m);
    return;
  }
  const isCouncilMeme = id === 'j_vegetable_bugs';
  const title = isCouncilMeme ? '南北菜蟲一起串聯' : evidence.name;
  showEvidenceCutIn(title, app.v.renderEvidenceVisual(evidence, 'cut-in-visual'), () => {
    if (m !== app.m) return;
    const result = m.pick(id);
    if (m.reaction) {
      playReaction(m);
      return;
    }
    if (result && !result.ok) {
      if(m.caseNo==='criminal')(m.miss??=[]).push(m.i);
      app.shake();
    }
    app.start(!!result||!!m.res);
    if(result?.ok&&m.caseNo==="criminal")recall(m.cur);
  }, isCouncilMeme);
};
const navStatement = dir => {
  app.m.navStatement(dir);
  app.start();
};
const jumpStatement = idx => {
  app.m.jumpStatement(idx);
  app.start();
};
const pressNow = () => {
  app.m.pressStatement();
  app.start();
  interject('press');
};
const advancePress = () => {
  const flash=app.m.caseNo==="criminal"&&app.m.pressPopup?.step===0&&app.m.statementIdx===app.m.cur.target;
  app.m.advancePressPopup();
  app.start();
  if(flash)recall(app.m.cur);
};
const objectFromPress = () => {
  app.m.pressPopup = null;
  sfx.objection(app.m.role);
  app.m.open(false);
  app.start();
  interject('object');
};
const closePopup = () => {
  app.m.closeCharPopup();
};
const updateInput = (type, val) => {
  app.m.setCalcInput(type, val);
  const btn = document.getElementById('btnSubmitCalc');
  if (btn) {
    const ok = app.m.calcInput.qty && app.m.calcInput.price && app.m.calcInput.cost;
    if (ok) btn.removeAttribute('disabled');else btn.setAttribute('disabled', 'true');
  }
};
document.addEventListener('keydown', e => {
  if(document.querySelector('#laws173[open],#memory168,#reel171,.film68[open]'))return;
  if(e.key==='Enter' && e.target.closest?.('.cd68 button,.cd68 summary,.cd68 a,.reel68'))return;
  if (app.m.reaction || app.m.bailiffAnim) return;
  if (document.getElementById('gallery31').open || document.getElementById('case-chronicle').open || document.getElementById('evidence-cut-in').open) return;
  if (app.m.role === 'select' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
    const cards = [...document.querySelectorAll('.modeCards button')];
    const index = cards.indexOf(document.activeElement);
    e.preventDefault();
    cards[index < 0 ? 0 : (index + (['ArrowLeft', 'ArrowUp'].includes(e.key) ? cards.length - 1 : 1)) % cards.length].focus();
    return;
  }
  if (e.target?.tagName==='INPUT' || e.target?.closest?.('form')) return;
  if (app.m.bag && app.m.recordTab !== 'statutes') {
    const len = app.m.recordBag.length;
    if (e.key === 'ArrowRight') {
      app.m.selectedSlot = (app.m.selectedSlot + 1) % len;
      sfx.blip(640);
      app.start();
    } else if (e.key === 'ArrowLeft') {
      app.m.selectedSlot = (app.m.selectedSlot - 1 + len) % len;
      sfx.blip(640);
      app.start();
    } else if (e.key === 'Enter' && !app.m.recordReadOnly) {
      presentSelectedEvidence();
    } else if (e.key === 'Escape') {
      closeRecord();
    }
    return;
  }
  if (app.m.cur?.type === 'ruling_testimony') {
    if (e.key === 'Escape' && app.m.rulingFiles) toggleRulingFiles();else if (e.key === 'ArrowRight') moveRuling(1);else if (e.key === 'ArrowLeft') moveRuling(-1);
    return;
  }
  if (app.m.cur && app.m.cur.type === 'trial' && !app.m.res && !app.m.pressPopup && !app.m.charPopup) {
    if (e.key === 'ArrowRight') {
      app.m.navStatement(1);
      app.start();
    } else if (e.key === 'ArrowLeft') {
      app.m.navStatement(-1);
      app.start();
    }
  }
});

// The investigation iframe uses this single bridge to return to the menu.
window.showRoleSelect = showRoleSelect;
const actions = {
  openField122(kind){openField122(kind);if(kind!=="dossier"){fieldMusic(document.querySelector("dialog.scene122[open]"));fieldIntro();}},
  openLaw97(subject){startMode('law97',[]);app.m.law=freshLaw(subject);app.start();},
  law97(op,n){if(app.m.role!=='law97')return;if(op==='object')sfx.objection();if(op==='press')sfx.holdIt();if(op==='proof')sfx.gavel();if(['unit','lesson','retry','subject'].includes(op))app.m.law.retry186=op==='retry';const s=app.m.law,was=s.answer;playLaw(s,op,n);app.start((op==='pick'||op==='proof')&&was===null&&s.answer!=null);},
  openHall116(){startMode('hall116',[]);app.m.category116=0;app.start();},
  openCivil94(subject=1){startMode('civil94',[]);app.m.civil={subject:subject===0?0:1,ch:null};app.start();},
  civil94(op,i){if(app.m.role!=='civil94')return;const s=app.m.civil,was=s.phase;move94(s,op,i);app.start(op==='send'&&was===2&&s.phase>2);},
  rainMove(choice){
    const m=app.m;
    if(!m.cur.rain||m.cur.type!=='story')return;
    m.cur.choice=choice;
    app.start();
  },
  retryDefense(){const m=app.m;m.gameover=false;m.lives=5;m.res=null;m.statementIdx=0;m.closeBag();app.start();},
  criminalMenu(subject){ if(app.m.role==="select")penal72=subject==="penal";startMode("criminalMenu",[]);app.m.criminalSubject=penal72?"penal":"procedure";app.m.prosecutor76=chosen76;app.start(); },
  criminalSubject(subject){penal72=subject==='penal';app.m.criminalSubject=penal72?'penal':'procedure';app.start();},
  prosecutionDesk(){if(app.m.role!=='criminalMenu'||app.m.criminalSubject!=='penal')return;penal72=true;startMode('prosecutionDesk',[]);app.m.prosecutor76=chosen76;app.m.prosecution77=fresh77();app.start();},
  prosecutionCase(id){if(!Number.isInteger(id)||!allCases78[id])return;const m=app.m,p=allCases78[id].group==='p';if(m.role==='criminalMenu'&&m.criminalSubject===(p?'procedure':'penal')){penal72=!p;startMode('prosecutionDesk',[]);}else if(m.role!=='prosecutionDesk')return;penal72=!p;app.m.criminalSubject=p?'procedure':'penal';app.m.prosecution77=fresh77(id);app.start();},
  courtDialogue79(){if(app.m.role==='prosecutionDesk'&&advanceDialogue79(app.m.prosecution77))app.start();},
  courtPanel79(panel){if(app.m.role==='prosecutionDesk'&&togglePanel79(app.m.prosecution77,panel))app.start();},
  courtRecordTab80(tab){const m=app.m,st=m.prosecution77,c=allCases78[st?.caseId];if(m.role==='prosecutionDesk'&&c&&changeRecord80(st,c,tab))app.start();},
  courtRecordSelect80(id){const m=app.m,st=m.prosecution77,c=allCases78[st?.caseId];if(m.role==='prosecutionDesk'&&c&&chooseRecord80(st,c,id))app.start();},
  courtPresent80(){const m=app.m,st=m.prosecution77,c=allCases78[st?.caseId];if(m.role!=='prosecutionDesk'||!c||!canPresent80(st,c))return;const card=selectedRecord80(st,c);const label={evidence:'出示證物',law:'援引法條',practice:'提出實務見解'}[card.kind];showEvidenceCutIn(card.name,recordArt80(card,'cut-in-visual'),()=>{if(app.m!==m||m.prosecution77!==st)return;if(applyRecord80(st,c,card))app.start();},false,label);},
  penalArgument77(id){if(app.m.role==='prosecutionDesk'&&app.m.prosecution77?.dialogue==='question'&&select77(app.m.prosecution77,'argument',id))app.start();},
  penalEvidence77(id){if(app.m.role==='prosecutionDesk'&&app.m.prosecution77?.dialogue==='question'&&select77(app.m.prosecution77,'evidence',id))app.start();},
  penalSubmit77(){if(app.m.role==='prosecutionDesk'&&app.m.prosecution77?.dialogue==='question'&&submit77(app.m.prosecution77))app.start(true);},
  courtReview78(){const st=app.m.prosecution77;if(app.m.role==='prosecutionDesk'&&st?.submitted&&!st.reviewed){if(st.dialogue==='reply')st.reviewed=true;else st.dialogue='reply';st.panel=null;app.start();}},
  penalNext77(){if(app.m.role==='prosecutionDesk'&&app.m.prosecution77?.reviewed&&next77(app.m.prosecution77))app.start();},
  criminal(track) {
    if(/^rain(?:Resume|Side|-[0-9]+)?$/.test(track)&&!/^rain-4[1-8]$/.test(track))return actions.criminalMenu('procedure');
    penal72=/^(pen-|adv-s$|rainCode$|rain-4[1-8]$)/.test(track)||(/^adv-\d+$/.test(track)&&Number(track.slice(4))<11);
    if(penal72){startMode('criminalMenu',[]);app.m.criminalSubject='penal';app.m.prosecutor76=chosen76;app.start();return;}
    const data=defenseCase(track==='resume'?'route':track);
    if(track==='resume'){
      const saved=getProgress();
      if(Number.isInteger(saved.i)&&data.scenes[saved.i]){
        data.i=saved.i;data.score=data.scenes.slice(0,saved.i).filter(s=>s.type==='trial').length*10;
        data.miss=Array.isArray(saved.miss)?saved.miss.filter(Number.isInteger):[];
      }
    }
    startMode('melon',data.scenes);
    Object.assign(app.m,data);
    app.m.switchRecordTab(app.m.cur.record.tabs[0]);
    app.start();
  },
  beginInspection,
  showRoleSelect,
  openReturn,
  chooseHearing,
  fullTrial,
  sumUp,
  selectRole,
  selectRuling,
  moveRuling,
  pressRuling,
  toggleRulingFiles,
  presentRulingFile,
  retryRuling,
  toggleMute,
  openRecord,
  closeRecord,
  openGallery,
  switchRecordTab,
  selectEvidenceSlot,
  advanceReaction() {
    if (!app.m.reaction || app.m.reaction.reason) return;
    app.m.advanceReaction();
    app.start();
    app.v.r.scrollIntoView({block:'start'});
  },
  presentSelectedEvidence,
  navStatement,
  jumpStatement,
  pressNow,
  advancePress,
  objectFromPress,
  closePopup,
  playVictory(win) {
    sfx.gavel();
    playVictory(win);
  },
  openCaseChronicle,
  closeGallery() {
    document.getElementById('gallery31').close();
  },
  caseList() {
    app.m.caseNo < 0 ? openReturn() : chooseHearing(app.m.role);
  },
  toggleCamera() {
    settings.steadyCourt = !settings.steadyCourt;
    app.start();
  },

  title() {
    location.reload();
  },
  ignore() {}
};
function parseArg(value) {
  if (value === 'true' || value === 'false') return value === 'true';
  return /^-?\d+$/.test(value) ? Number(value) : value;
}
document.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const {
    action,
    arg0,
    arg1
  } = control.dataset;
  if (Object.hasOwn(actions, action)) actions[action](...[arg0, arg1].filter(v => v !== undefined).map(parseArg));
});
document.addEventListener('input', ({
  target
}) => {
  if(target.hasAttribute('data-record-search')) {
    const m=app.m,query=target.value.trim().toLowerCase();
    const list=app.v.r.querySelector('.recordItems');
    let count=0;
    for(const b of list.querySelectorAll('button')){
      const x=m.deck[m.recordBag[Number(b.dataset.arg0)]];
      const match=[x.name,x.origin,x.desc].join(' ').toLowerCase().includes(query);
      b.hidden=!match;
      if(match)count++;
    }
    list.scrollTop=0;
    const submit=app.v.r.querySelector('.cd68 [data-action="presentSelectedEvidence"]');
    if(submit){
      submit.dataset.label??=submit.textContent;
      submit.disabled=!!query || submit.dataset.label.startsWith('延伸閱讀');
      submit.textContent=query?'請先點選搜尋結果':submit.dataset.label;
    }
    target.setAttribute('aria-description',count+' 筆');
    target.nextElementSibling.dataset.count=count;
    return;
  }
  if (target.dataset.input) updateInput(target.dataset.input, target.value);
});
app.start();
export { app, actions };



