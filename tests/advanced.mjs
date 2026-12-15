import assert from 'node:assert/strict';
import {defenseCase} from '../assets/js/views/CriminalTrial.js';
import {criminalMenu} from '../assets/js/views/Teaching.js';
import {screening} from '../assets/js/views/Hearings.js';
import {GameModel} from '../assets/js/models/GameModel.js';
import {advancedMenu} from '../assets/js/views/Advanced.js';
const btn=(id,title)=>'<button data-arg0="'+id+'">'+title+'</button>';
const keys=[...(advancedMenu(btn,true)+advancedMenu(btn,false)).matchAll(/data-arg0="(adv-[^"]+)"/g)].map(m=>m[1]);
assert.equal(keys.length,21);
for(const key of keys){
 const m=Object.assign(new GameModel(),defenseCase(key),{role:'melon'});
 let count=0;
 while(m.cur.type==='trial'){
  const s=m.cur;assert.equal(screening(s).length,3);
  for(const tab of s.record.tabs)for(const id of s.record.groups[tab]){
   const card=m.deck[id];assert.equal(card.group,tab);assert(card.url.startsWith('https://'));
   const clone=Object.assign(new GameModel(),{scenes:[s],deck:m.deck,caseNo:'criminal',role:'melon'});
   clone.open();clone.switchRecordTab(tab);clone.selectedSlot=clone.recordBag.indexOf(id);
   assert.equal(clone.pick(id)?.ok,s.ans.includes(id)?true:card.reading?undefined:false);
  }
  m.open();m.switchRecordTab('law');m.pick(s.ans[0]);m.next();count++;
 }
 assert.equal(m.score,count*10);assert(count>0);
 if(key==='adv-s')assert.equal(count,11);
 if(key==='adv-p')assert.equal(count,8);
}
console.log('V73 advanced routes passed');
