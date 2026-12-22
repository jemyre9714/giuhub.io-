import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rooms,routes,follow} from '../assets/field/cases.js';
import {practice} from '../assets/field/practice.js';
test('查封現場的物件、卷證和救濟完整',()=>{
 assert.equal(rooms.length,5);
 for(const [,,,items] of rooms){
  assert.equal(items.length,3);
  assert.equal(new Set(items.map(q=>q[2])).size,3);
  for(const q of items){
   assert.equal(q.length,8);assert.notEqual(q[3],q[4]);
   assert.ok(routes[q[5]]);assert.equal(follow[q[5]].length,3)
  }
 }
});
test('查封實務來源與題目配對',()=>{
 for(let i=0;i<5;i++)assert.equal(practice.filter(r=>r[1]===i).length,5);
 for(const r of practice){
  assert.equal(r[0],7);assert.match(r[7],/^https:/);
  assert.ok(practice.filter(o=>o[6]!==r[6]&&o[2]!==r[2]&&o[5]!==r[5]).length>=2)
 }
});
