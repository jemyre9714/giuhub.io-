import test from 'node:test';
import assert from 'node:assert/strict';
import {cases77,allCases78,fresh77,select77,submit77,next77,penalMenu77,courtroom77,courtTurn78,advanceDialogue79,togglePanel79} from '../assets/js/views/PenalCourt77.js';
import {cards80,changeRecord80,chooseRecord80,selectedRecord80,canPresent80,applyRecord80} from '../assets/js/views/CourtRecord80.js';
import {caseProsecutor81,castName81,legacyProsecutor81} from '../assets/js/views/Cast81.js';
import {recordArt80} from '../assets/js/views/RecordArt80.js';
import {sources} from '../assets/js/models/PenalCases77.js';
import {criminalMenu} from '../assets/js/views/Teaching.js';
test('V77 isolates new substantive mode from procedural routes',()=>{
 const proc=criminalMenu('procedure'),pen=criminalMenu('penal','hsu');
 assert(!proc.includes('penalSubmit77')&&!proc.includes('selectProsecutor'));
 assert(proc.includes('subject-cover80 procedure')&&!proc.includes('林鈺雄課程與實務研習'));
 assert(pen.includes('subject-cover80 penal')&&pen.includes('data-action="prosecutionCase"'));
 assert(!/data-arg0="(?:pen-|rainCode|rain-4[1-8]|route|force|evidence|adv-)/.test(pen));
 assert.equal((pen.match(/data-action="prosecutionCase"/g)||[]).length,cases77.length);
 assert(!pen.includes('尚無可玩案例'));
 assert(!penalMenu77().includes('selectProsecutor'));
});
test('every published chapter has playable material and distinct ID',()=>{
 assert.equal(cases77.length,33);
 assert.equal(new Set(cases77.map(c=>c.id)).size,cases77.length);
 for(const [g,ns] of [['g',[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,18]],['s',[1,2,3,4,5,6,7,8,9]]]){
  for(const n of ns)assert(cases77.some(c=>c.group===g&&c.chapter===n));
 }
 for(const c of cases77){
  assert(c.law.length&&c.questions.length===2&&c.evidence.length>=2);
  for(const ref of c.refs)assert(sources[ref]?.[2].startsWith('https://'));
  for(const q of c.questions)assert(q.options[q.correct]&&c.evidence[q.evidence]&&q.reason);
 }
});
test('all hearings require argument AND evidence; repeated submission cannot inflate scores',()=>{
 for(const [i,c] of allCases78.entries()){
  const st=fresh77(i),m={prosecution77:st,prosecutor76:'hsu'};
  for(const q of c.questions){
   assert.equal(submit77(st),false);
   assert.equal(next77(st),false);
   assert.equal(select77(st,'argument',-1),false);
   assert.equal(select77(st,'evidence',999),false);
   assert(select77(st,'argument',q.correct));
   assert.equal(submit77(st),false);
   assert(select77(st,'evidence',q.evidence));
   assert(submit77(st));
   assert.equal(submit77(st),false);
   assert(!select77(st,'argument',q.correct));
   assert.equal(courtTurn78(m).view,c.group==='p'?2:3);
   st.reviewed=true;assert.equal(courtTurn78(m).view,7);
   assert(courtroom77(m).includes('論證 10 / 10'));
   assert(next77(st));
  }
  assert.equal(st.score,c.questions.length*10);
  assert(courtroom77(m).includes('法庭評議・法律結論'));
  const wrong=fresh77(i),q=c.questions[0];
  select77(wrong,'argument',(q.correct+1)%q.options.length);
  select77(wrong,'evidence',(q.evidence+1)%c.evidence.length);
  assert(submit77(wrong));assert.equal(wrong.score,0);
 }
});

test('V79 compact dialogue keeps all questions in the speaker bubble and choices in optional drawers',()=>{
 for(const [id,c] of allCases78.entries()){
  const st=fresh77(id),m={prosecution77:st};
  assert.equal(courtTurn78(m).text,c.fact);
  assert(!togglePanel79(st,'argument'));
  assert(advanceDialogue79(st));
  for(const q of c.questions){
   assert(advanceDialogue79(st));
   assert.equal(courtTurn78(m).speaker,'審判長');
   assert.equal(courtTurn78(m).text,q.ask);
   const resting=courtroom77(m);
   assert(!resting.includes('data-action="penalArgument77"'));
   assert(!resting.includes('data-action="penalEvidence77"'));
   assert(togglePanel79(st,'argument'));
   assert(courtroom77(m).includes('data-action="penalArgument77"'));
   assert(select77(st,'argument',q.correct));
   assert.equal(st.panel,null);
   assert(togglePanel79(st,'evidence'));
   assert(courtroom77(m).includes('data-action="courtRecordSelect80"'));
   assert(chooseRecord80(st,c,q.evidence));
   assert(canPresent80(st,c));
   assert(applyRecord80(st,c,selectedRecord80(st,c)));
   assert.equal(st.panel,null);
   assert(submit77(st));st.reviewed=true;assert(next77(st));
  }
  assert(togglePanel79(st,'recap'));
  assert(courtroom77(m).includes('庭後複習'));
  assert(togglePanel79(st,'close'));
  assert.equal(st.panel,null);
 }
});

test('V80 visual legal cards can be presented without changing evidence grading',()=>{
 for(const [id,c] of allCases78.entries()){
  const st=fresh77(id),m={prosecution77:st};
  const cards=cards80(c);for(const card of Object.values(cards).flat())assert(recordArt80(card).includes('<svg'));
  assert(advanceDialogue79(st)&&advanceDialogue79(st));
  const q=c.questions[0];assert(select77(st,'argument',q.correct));
  assert(changeRecord80(st,c,'evidence')&&chooseRecord80(st,c,q.evidence)&&applyRecord80(st,c,selectedRecord80(st,c)));
  assert(changeRecord80(st,c,'law')&&applyRecord80(st,c,selectedRecord80(st,c)));
  if(cards.practice.length)assert(changeRecord80(st,c,'practice')&&applyRecord80(st,c,selectedRecord80(st,c)));
  assert(submit77(st));assert.equal(st.score,10);assert(courtTurn78(m).text.includes('援引：'));
  st.reviewed=true;assert(next77(st));assert.equal(st.authorities.length,0);
 }
});

test('V81 prosecutors rotate by subject and chapter; original cast remains in civil and narrative cases',()=>{
 const used=new Set(),chapters=new Map();
 for(const [i,c] of allCases78.entries()){
  const id=caseProsecutor81(c),key=c.group+':'+c.chapter;used.add(id);
  if(chapters.has(key))assert.equal(chapters.get(key),id);else chapters.set(key,id);
  const st=fresh77(i),m={prosecution77:st};
  assert.equal(courtTurn78(m).prosecutor,id);assert(courtroom77(m).includes(castName81(id)));
  assert(advanceDialogue79(st)&&advanceDialogue79(st));
  const q=c.questions[0];assert(select77(st,'argument',q.correct)&&select77(st,'evidence',q.evidence)&&submit77(st));
  if(c.group!=='p')assert(courtTurn78(m).speaker.includes(castName81(id)));
 }
 assert.equal(used.size,4);
 assert.equal(legacyProsecutor81({caseNo:1,track:'route'}),null);
 assert.equal(legacyProsecutor81({caseNo:'criminal',track:'rain'}),null);
 assert(penalMenu77().includes('subject-cover81 penal'));
});

test('V83 each speaking turn sets prosecutor pose independently from camera loading',()=>{
 for(const [id,c] of allCases78.entries()){
 const st=fresh77(id),m={prosecution77:st};
 const check=()=>{const t=courtTurn78(m);assert.equal(t.pose,t.view===3?'argument':'neutral');};
 check();assert(advanceDialogue79(st));for(const q of c.questions){check();assert(advanceDialogue79(st));check();assert(select77(st,'argument',q.correct)&&select77(st,'evidence',q.evidence)&&submit77(st));check();st.reviewed=true;check();assert(next77(st));}check();assert.equal(st.score,c.questions.length*10);
 }
});
