(()=>{
let opening
function open(){
 if(!opening)opening=new Promise((ok,fail)=>{
  const req=indexedDB.open('moon-court',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('vault')
  req.onsuccess=()=>ok(req.result)
  req.onerror=()=>fail(req.error)
 })
 return opening
}
const day=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10)
function initial(){
 let cards=[]
 try{for(const k of ['moonUnlocked','moon24'])cards.push(...JSON.parse(localStorage[k]||'[]'))}catch{}
 return {balance:100,cards:[...new Set(cards.filter(i=>Number.isInteger(i)&&i>=0&&i<32))],date:day(),tiers:{},pity:0,draws:0,history:[]}
}
async function change(fn){
 const db=await open()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('vault','readwrite'),table=tx.objectStore('vault'),read=table.get('player')
  let result,error
  read.onsuccess=()=>{
   try{
    const w=read.result||initial()
    if(w.date!==day()){w.date=day();w.tiers={};w.field=[]}
    result={wallet:w,value:fn(w)}
    table.put(w,'player')
   }catch(e){error=e;tx.abort()}
  }
  tx.oncomplete=()=>resolve(result)
  tx.onabort=()=>reject(error||tx.error)
 })
}
const amounts=[30,50,70],levels=[30,60,90]
const award=(key,score,max,point)=>change(w=>{
 if(key==='查封'){
  w.field??=[]
  if(!w.field.includes(point))w.field.push(point)
  score=w.field.length
 }
 if(!(max>0&&score>0&&score<=max))return 0
 const tier=levels.filter(x=>100*score>=x*max).length,old=w.tiers[key]||0
 if(tier<=old)return 0
 const bonus=amounts.slice(old,tier).reduce((a,b)=>a+b,0)
 w.balance+=bonus;w.tiers[key]=tier
 return bonus
})
const draw=(total,qty=1)=>change(w=>{
 const cost=qty===10?900:100
 if(![1,10].includes(qty)||w.balance<cost)throw Error('funds')
 w.balance-=cost
 const out=[]
 for(let j=0;j<qty;j++){
  const all=Array.from({length:total},(_,i)=>i),missing=all.filter(i=>!w.cards.includes(i))
  const guarantee=w.pity>=9&&missing.length>0
  const deck=guarantee?missing:all
  const id=deck[Math.floor(Math.random()*deck.length)],repeat=w.cards.includes(id)
  if(repeat){w.balance+=20;w.pity=missing.length?w.pity+1:0}
  else{w.cards.push(id);w.pity=0}
  const item={id,repeat,guarantee,no:++w.draws}
  out.push(item);w.history.unshift(item)
 }
 w.history.length=Math.min(50,w.history.length)
 return out
})
window.MoonWallet={award,draw,load:()=>change(()=>null)}
})()
