import {GameModel} from '../assets/js/models/GameModel.js'
import {defenseCase,modeCards} from '../assets/js/views/CriminalTrial.js'
import {teachingHint,teachingRecord,schoolHeader,criminalMenu} from '../assets/js/views/Teaching.js'
import assert from 'node:assert/strict'
assert.match(modeCards(),/data-action="criminalMenu"[^]*?刑事訴訟法/)
const menu=criminalMenu()
assert.equal((menu.match(/data-action="criminal"/g)||[]).length,20)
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
 assert(teachingHint(m).includes(s.statements[s.target].pressQ))
 assert(teachingHint(m).includes("教學提示"))
 assert(!teachingHint(m).includes("undefined"))
 m.open(true);assert(teachingRecord(m).includes(teachingHint(m,true)));m.closeBag()
 for(const id of s.ans){
 assert(pack.groups[m.deck[id].group].includes(id),id)
 m.jumpStatement((s.target+1)%3);m.open();m.switchRecordTab(m.deck[id].group);m.pick(id);assert(!m.res.ok)
 m.res=null;m.jumpStatement(s.target);m.pressStatement();m.open(true);assert(!teachingRecord(m).includes('presentSelectedEvidence'));m.closeBag();m.open();m.switchRecordTab(m.deck[id].group);m.selectedSlot=m.recordBag.indexOf(id);assert(teachingRecord(m).includes(m.deck[id].name));m.pick(id);assert(m.res.ok);if(id!==s.ans.at(-1)){m.score-=10;m.res=null}
 }n++
 }m.next()
 }
 assert.equal(m.score,n*10);console.log(key,n,m.score)
}
