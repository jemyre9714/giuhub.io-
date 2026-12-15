import {screening} from "../assets/js/views/Hearings.js"
import {GameModel} from '../assets/js/models/GameModel.js'
import {defenseCase,modeCards} from '../assets/js/views/CriminalTrial.js'
import {teachingHint,teachingRecord,schoolHeader,criminalMenu} from '../assets/js/views/Teaching.js'
import assert from 'node:assert/strict'
assert.match(modeCards(),/data-action="criminalMenu"[^]*?刑事訴訟法/)
const menu=criminalMenu()
assert.equal((menu.match(/data-action="criminal"/g)||[]).length,18)
assert(!menu.includes('徐自強'))
for(const key of ['route','force','evidence',...Array.from({length:10},(_,i)=>'unit'+i),'cases','theory','general','proof','first','appeal','special']){
 const m=Object.assign(new GameModel(),defenseCase(key),{role:'melon'})
 let n=0
 while(m.cur.type!=='criminalJudgment'){
 const pack=m.cur.record
 assert(pack.label&&pack.tabs.length)
 m.open(true)
 for(const tab of pack.tabs){
   m.switchRecordTab(tab)
   assert(m.recordBag.length>0 && m.recordBag.length<=8)
   assert(m.recordBag.every(id=>m.deck[id].group===tab))
   assert(teachingRecord(m).includes(pack.label))
 }
 m.closeBag()
 assert(schoolHeader(m).includes('返回子模式'))
 if(m.cur.type==='trial'){
 const s=m.cur
 for(const t of ['law','practice','theory']){
  assert(pack.groups[t]?.length, s.title+t)
  for(const id of pack.groups[t])assert(/^https?:/.test(m.deck[id].url),id)
 }
 const film=schoolHeader(m)
 assert(!film.includes("事件動畫"))
 assert(!film.includes("hearing-strip")&&screening(s).length===3)
 assert(!film.includes('undefined'))
 assert(!film.includes('</small></p>'))
 assert(teachingHint(m).includes(s.statements[s.target].pressQ))
 assert(teachingHint(m).includes("教學提示"))
 assert(!teachingHint(m).includes("undefined"))
 m.open(true);assert(teachingRecord(m).includes(teachingHint(m,true)));m.closeBag()
 for(const id of Object.values(pack.groups).flat().filter(id=>m.deck[id].reading&&!s.ans.includes(id))){
   m.open();m.switchRecordTab(m.deck[id].group);m.selectedSlot=m.recordBag.indexOf(id)
   assert(teachingRecord(m).includes('延伸閱讀 · 請另選作答資料'))
   const before=m.lives;assert.equal(m.pick(id),undefined);assert.equal(before,m.lives);m.closeBag()
 }
 const wrong=Object.values(pack.groups).flat().find(id=>!s.ans.includes(id)&&!m.deck[id].reading)
 if(wrong){
   const before=m.lives
   m.open();m.switchRecordTab(m.deck[wrong].group)
   assert.equal(m.pick(wrong).ok,false);assert.equal(m.lives,before-1)
   assert(m.res.fb.includes(m.deck[s.ans[0]].name))
   m.lives=before;m.res=null
 }
 for(const id of s.ans){
 assert(pack.groups[m.deck[id].group].includes(id),id)
 for(let idx=0;idx<s.statements.length;idx++){
   const trial=Object.assign(new GameModel(),{caseNo:'criminal',role:'melon',scenes:[s],deck:m.deck})
   trial.jumpStatement(idx);trial.open();trial.switchRecordTab(m.deck[id].group)
   assert(teachingRecord(trial).includes(s.statements[s.target].text))
   assert(trial.pick(id).ok);assert.equal(trial.statementIdx,s.target);assert.equal(trial.lives,5)
   trial.pick(id);assert.equal(trial.score,10)
 }
 m.res=null;m.jumpStatement(s.target);m.pressStatement();m.open(true);assert(!teachingRecord(m).includes('presentSelectedEvidence'));m.closeBag();m.open();m.switchRecordTab(m.deck[id].group);m.selectedSlot=m.recordBag.indexOf(id);assert(teachingRecord(m).includes(m.deck[id].name));m.pick(id);assert(m.res.ok);if(id!==s.ans.at(-1)){m.score-=10;m.res=null}
 }n++
 }m.next()
 }
 assert.equal(m.score,n*10);console.log(key,n,m.score)
}



