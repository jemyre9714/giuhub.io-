import test from 'node:test';
import assert from 'node:assert/strict';
import {freshLaw,playLaw,drawLaw,reason114} from '../assets/js/views/Law97.js';
test('09 enforcement: five chapters, five tasks per case with paired proof',()=>{
 const s=freshLaw(4),cases=new Set();
 const ids=[...drawLaw(s).matchAll(/data-arg0="unit" data-arg1="(\d+)"/g)].map(m=>+m[1]);
 assert.equal(ids.length,5);
 playLaw(s,'kind',5);
 for(const id of ids){
  playLaw(s,'unit',id);
  assert.equal(s.deck.length,50);
  for(const t of s.deck){
   cases.add(t.q[2]);
   assert.match(reason114(t),/B0010004&flno=/);
   assert.equal(new Set(t.proof).size,3);
   assert.ok(t.answers.length>=2);
   playLaw(s,'pick',0);
   if(t.k===4){
    assert.equal(s.answer,null);
    playLaw(s,'proof',t.proof.indexOf(t.q[5]));
   }
   playLaw(s,'next');
  }
  assert.match(drawLaw(s),/50 \/ 50/);
 }
 assert.equal(cases.size,50);
 playLaw(s,'kind',4);
 playLaw(s,'unit',ids[0]);
 playLaw(s,'pick',0);
 playLaw(s,'proof',s.deck[0].proof.findIndex(x=>x!==s.deck[0].q[5]));
 assert.equal(s.log[0],1);
});
