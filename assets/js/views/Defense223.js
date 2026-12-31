import {wheel205} from './Wheel223.js'
const opened=new WeakMap()
export function defenseWheel(host,m,present){
 if(m.caseNo!=='criminal'||!m.bag||m.recordReadOnly||m.cur?.type!=='trial'){
  opened.delete(m);return
 }
 const scene=m.cur
 const items=[],seen=new Set()
 for(const tab of scene.record.tabs){
  for(const id of scene.record.groups[tab]||[]){
   const ev=m.evidence(id)
   if(!ev?.name||seen.has(id)||(ev.reading&&!scene.ans?.includes(id)))continue
   seen.add(id);items.push({...ev,id,tab})
  }
 }
 if(!items.some(v=>scene.ans?.includes(v.id))||!scene.statements?.[scene.target])return
 const launch=()=>{
  if(!m.bag||m.cur!==scene||m.recordReadOnly)return
  const search=host.querySelector('[data-record-search]')
  if(search)search.value=''
  wheel205(host,{title:'刑訴辯護',items,ask:'選擇卷證或法律依據，對準有矛盾的那一句。',context:scene.text,
    initial:Math.max(0,items.findIndex(x=>x.id===m.recordBag[m.selectedSlot])),
    sequence:scene.statements.map((x,i)=>({text:x.text,speaker:x.speaker||'庭上陳述',target:i===scene.target})),startAt:m.statementIdx,
    isHit:(_,i)=>scene.ans.includes(items[i].id),backLabel:'翻閱卷宗',classic:()=>button.focus(),
    submit:(i,n)=>{
     if(!m.bag||m.cur!==scene||m.recordReadOnly)return
     const v=items[i];m.switchRecordTab(v.tab);m.selectedSlot=m.recordBag.indexOf(v.id)
     m.statementIdx=n;if(m.selectedSlot>=0)present()
    }})
 }
 const button=document.createElement('button');button.textContent='言彈交鋒';button.onclick=launch;button.type='button'
 const submit=host.querySelector('[data-action="presentSelectedEvidence"]')
 if(submit)submit.before(button)
 if(opened.get(m)!==scene){opened.set(m,scene);launch()}
}
