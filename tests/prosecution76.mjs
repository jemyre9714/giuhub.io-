import assert from 'node:assert/strict';
import {cast76,validProsecutor,prosecutor,briefs76,roster76,desk76} from '../assets/js/views/Prosecution76.js';
import {criminalMenu} from '../assets/js/views/Teaching.js';
assert.equal(cast76.length,8);
assert.equal(new Set(cast76.map(c=>c.id)).size,8);
for(const c of cast76.slice(0,4)){assert(validProsecutor(c.id));assert.match(c.court,/黑色法袍、紫色/);assert.equal(prosecutor(c.id),c);}
for(const c of cast76.slice(4))assert(!validProsecutor(c.id));
const proc=criminalMenu('procedure'),pen=criminalMenu('penal','hsu');
assert(!proc.includes('selectProsecutor')&&!proc.includes('prosecutionDesk'));
assert(pen.includes('prosecutionDesk')&&roster76('hsu').includes('data-arg0="hsu" aria-pressed="true"'));
for(const [caseId,b] of briefs76.entries()){
 for(let step=0;step<b.steps.length;step++){
  assert(b.steps[step][3][b.steps[step][4]]);
  const state={caseId,step,score:0,answer:null};
  assert(desk76({prosecutor76:'hsu',prosecution76:state}).includes('許若霜'));
  state.answer=b.steps[step][4];
  assert(desk76({prosecutor76:'hsu',prosecution76:state}).includes('分析正確'));
 }
 assert(desk76({prosecutor76:'hsu',prosecution76:{caseId,step:b.steps.length,score:b.steps.length,answer:null}}).includes('偵查研習完成'));
}
console.log('V76 cast and prosecution desk tests passed');
