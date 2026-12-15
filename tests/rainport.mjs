import {screening} from "../assets/js/views/Hearings.js"
import {GameModel} from '../assets/js/models/GameModel.js'
import {defenseCase} from '../assets/js/views/CriminalTrial.js'
import {rainStory,saveRain} from '../assets/js/views/Rainport.js'
import {criminalMenu,teachingRecord,schoolHeader,recap} from '../assets/js/views/Teaching.js'
import assert from 'node:assert/strict'
let saved,checks=0
globalThis.localStorage={getItem:()=>saved,setItem:(k,v)=>{saved=v}}
const procedureMenu=criminalMenu(), penalMenu=criminalMenu('penal');
assert(!/data-arg0="(?:pen-|rainCode|rain-4[1-8])/.test(procedureMenu));
assert(!/data-arg0="(?:route|force|evidence|rainSide)"/.test(penalMenu));
const menu=procedureMenu+penalMenu
const seen=new Set()
for(const [key,count] of [['rain',29],['rainSide',12],['rainCode',8],...Array.from({length:49},(_,i)=>['rain-'+i,1])]){
 if(key==='rainCode'||/^rain-4[1-8]$/.test(key))assert(!menu.includes('data-arg0="'+key+'"'));else assert(procedureMenu.includes('data-arg0="'+key+'"'))
 const m=Object.assign(new GameModel(),defenseCase(key),{role:'melon'})
 assert.equal(m.scenes.length,count*2+1)
 while(m.cur.type!=='criminalJudgment'){
  const intro=m.cur
  assert(!rainStory(m).includes("night-hearing")&&screening(m.scenes[m.i+1]).length===(intro.rain.night?8:3))
  seen.add(intro.rain.actor)
  assert(rainStory(m).includes('rainMove'))
  intro.choice='retry';assert(rainStory(m).includes('請再評估'))
  intro.choice='ok';assert(rainStory(m).includes('btnNext'))
  m.open(true);assert(teachingRecord(m).includes(intro.record.label));m.closeBag()
  m.next();saveRain(m)
  if(key==='rain')assert.equal(defenseCase('rainResume').i,m.i)
  const s=m.cur
  assert(!schoolHeader(m).includes("事件動畫"))
  assert.equal(s.record.tabs.length,4)
  for(const tab of s.record.tabs){
   assert(s.record.groups[tab].length>0)
   for(const id of s.record.groups[tab]){
    const ev=m.deck[id]
    assert(ev.group===tab&&ev.desc&&ev.url,id)
    for(let i=0;i<3;i++){
     const t=Object.assign(new GameModel(),{scenes:[s],deck:m.deck,caseNo:'criminal',role:'melon'})
     t.jumpStatement(i);t.open();t.switchRecordTab(tab);t.selectedSlot=t.recordBag.indexOf(id)
     assert(teachingRecord(t).includes(ev.name))
     const ok=t.pick(id)?.ok
     if(s.ans.includes(id)){assert(ok,id);assert.equal(t.statementIdx,s.target);checks++}
     else assert.equal(ok,ev.reading?undefined:false)
    }
   }
  }
  m.open();m.switchRecordTab(m.deck[s.ans[0]].group);assert(m.pick(s.ans[0]).ok)
  m.next()
 }
 assert.equal(m.score,count*10)
 assert(!recap(m).includes('undefined'))
}
assert.equal(seen.size,16)
console.log('Rainport passed',checks,'valid submissions across grouped and single routes')

