import {screening} from "../assets/js/views/Hearings.js"
import assert from 'node:assert/strict'
import {GameModel} from '../assets/js/models/GameModel.js'
import {defenseCase} from '../assets/js/views/CriminalTrial.js'
import {criminalMenu,schoolHeader,teachingRecord,teachingHint,recap} from '../assets/js/views/Teaching.js'
import {library} from '../assets/js/views/General.js';
const menu=library((id,title,sub)=>'<button data-arg0="'+id+'">'+title+'</button>',[])
const keys=Array.from(menu.matchAll(/data-arg0="(pen-[^"]+)"/g),m=>m[1])
assert.equal(keys.length,77)
assert.equal(new Set(menu.match(/C0000001&flno=[\d-]+/g)).size,112)
let checked=0
for(const key of keys){
 const m=Object.assign(new GameModel(),defenseCase(key),{role:'melon'})
 let n=0
 while(m.cur.type==='trial'){
  let s=m.cur
  assert(!schoolHeader(m).includes("hearing-strip")&&screening(s).length===4)
  assert(!teachingHint(m).includes('undefined'))
  for(const tab of ['law','theory','practice','evidence']){
   assert(s.record.groups[tab].length)
   for(const id of s.record.groups[tab]){
    const e=m.deck[id]
    assert(e.group===tab&&e.name&&e.desc&&e.url.startsWith('https://'))
    for(let idx=0;idx<3;idx++){
     const t=Object.assign(new GameModel(),{scenes:[s],deck:m.deck,caseNo:'criminal',role:'melon'})
     t.jumpStatement(idx);t.open();t.switchRecordTab(tab);t.selectedSlot=t.recordBag.indexOf(id)
     const html=teachingRecord(t)
     assert(!html.includes('undefined')&&html.includes(e.name))
     const ok=t.pick(id)?.ok
     assert.equal(ok,s.ans.includes(id)?true:e.reading?undefined:false)
     if(ok)assert.equal(t.statementIdx,s.target)
     checked++
    }
   }
  }
  m.open();m.switchRecordTab(m.deck[s.ans[0]].group);m.pick(s.ans[0]);m.next();n++
 }
 assert(n>0&&m.score===n*10&&!recap(m).includes('undefined'))
 if(key==='pen-all')assert.equal(n,60)
 if(key==='pen-practice')assert.equal(n,55);if(key==='pen-theory')assert.equal(n,60)
}
console.log('Pass',keys.length,'routes',checked,'checks')
