import './wallet186.js'
const wallet=window.MoonWallet
function toast(msg,host=document.body){
 document.getElementById('drop186')?.remove()
 const el=document.createElement('div')
 el.id='drop186';el.setAttribute('role','status')
 el.style.cssText='pointer-events:none;position:fixed;z-index:2147483646;left:50%;transform:translateX(-50%);top:8%;display:flex;align-items:center;gap:6px;background:#171529f7;border:1px solid #af98da;border-radius:24px;padding:4px 15px;color:#f6e9ff;font:600 14px system-ui;white-space:nowrap'
 el.innerHTML='<img width="34" height="34" alt="" src="./assets/moon184/gem.webp">'
 el.append(msg);host.append(el);setTimeout(()=>el.remove(),2600)
}
const seen=new WeakMap()
function pay(key,score,max,host){
 if(!(max>0&&score>0))return
 wallet.award(key,score,max).then(({wallet:w,value:v})=>{
  if(v)toast(Math.floor(100*score/max)+'%　月晶 +'+v+'　共 '+w.balance,host)
 }).catch(()=>toast('無法寫入本機獎勵',host))
}
export function rewards(m,c){
 const p=m.prosecution77,l=m.law,s=m.civil,t=m.trial115
 const once=(state,key,n,max)=>{
  if(!n||!max)return
  const sig=key+'/'+n+'/'+max+'/'+new Date(Date.now()+28800000).toISOString().slice(0,10)
  if(seen.get(state)===sig)return
  seen.set(state,sig);pay(key,n,max)
 }
 const trial=t?'實務/'+t.a+'/'+t.title:null
 if(m.role==='prosecutionDesk'&&p&&c&&p.results.length)once(p,trial||'刑事/'+p.caseId,p.score,c.questions.length*10)
 else if(m.role==='civil94'&&s?.ch!=null&&s.log?.length)once(s,trial||'民事/'+[s.subject,s.ch,s.mode??-1],s.score,s.items.length*10)
 else if(m.role==='law97'&&l?.unit!=null&&l.log.length&&!l.retry186)once(l,trial||'法規/'+[l.subject,l.unit,l.lesson,l.k],l.log.filter(x=>x===0).length,l.deck.length)
 else if(m.role==='ruling'&&m.closedCase)once(m,'裁判/'+m.rulingIndex,1,1)
 else if(['melon','water'].includes(m.role)&&m.score>0){
  const max=m.scenes.filter(x=>x.type==='trial'||x.type==='calc').length*10
  once(m,'訴訟/'+[m.role,m.caseNo??7,m.track],m.score,max)
 }
 else if(m.role==='inspect'){
  const frame=document.querySelector('iframe[src*="investigate.html"]')
  frame?.addEventListener('load',()=>{
   const el=frame.contentDocument?.querySelector('article small')
   if(el)new MutationObserver(()=>{
    const idx=['漢臨砂石場','第三河川局','清運便道'].findIndex(x=>el.textContent==='核對完成　／　'+x)
    if(idx>=0)pay('勘驗',idx+1,3)
   }).observe(el,{childList:true})
  },{once:true})
 }
}
window.addEventListener('message',e=>{
 const host=document.querySelector('dialog.scene122[open]'),k=e.data?.passed186
 if(!host||e.origin!==location.origin||e.source!==host.querySelector('iframe')?.contentWindow||!Number.isInteger(k)||k<0||k>=15)return
 wallet.award('查封',0,15,k).then(({wallet:w,value:v})=>{
  if(v)toast('查封 '+w.field.length+'/15　月晶 +'+v+'　共 '+w.balance,host)
 }).catch(()=>toast('無法寫入本機獎勵',host))
})
