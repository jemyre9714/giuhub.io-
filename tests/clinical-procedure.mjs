import {GameModel} from '../assets/js/models/GameModel.js'
import {defenseCase} from '../assets/js/views/CriminalTrial.js'
import {teachingRecord,schoolHeader} from '../assets/js/views/Teaching.js'
import assert from 'node:assert/strict'
for(const key of ['route','force','evidence',...Array.from({length:10},(_,i)=>'unit'+i),'cases','theory','general','proof','first','appeal','special']){
 const m=Object.assign(new GameModel(),defenseCase(key),{role:'melon'})
 let n=0
 while(m.cur.type!=='criminalJudgment'){
 assert(schoolHeader(m).includes('刑訴選章'))
 if(m.cur.type==='trial'){
 const s=m.cur
 for(const id of s.ans){
 m.jumpStatement((s.target+1)%3);m.open();m.switchRecordTab(m.deck[id].group);m.pick(id);assert(!m.res.ok)
 m.res=null;m.jumpStatement(s.target);m.pressStatement();m.open(true);assert(!teachingRecord(m).includes('presentSelectedEvidence'));m.closeBag();m.open();m.switchRecordTab(m.deck[id].group);m.selectedSlot=m.recordBag.indexOf(id);assert(teachingRecord(m).includes(m.deck[id].name));m.pick(id);assert(m.res.ok);if(id!==s.ans.at(-1)){m.score-=10;m.res=null}
 }n++
 }m.next()
 }
 assert.equal(m.score,n*10);console.log(key,n,m.score)
}
