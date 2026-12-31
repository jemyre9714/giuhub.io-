import {wheel205} from './Wheel223.js'
const groups=[
 ['證據',[
 ['逐字核對','100-1 100-2','警詢筆錄與全程錄音不一致時，先劃出不符部分。其他部分的證據能力另行判斷。','筆錄記著「我有收錢」。','整份筆錄都有簽名，當然能用這一句。','警詢原音','「我沒有收錢。」','簽名無法消除否認被記成承認的落差。依第 100 條之 1 第 2 項排除不符部分。'],
 ['夜詢例外','100-3 158-2','違法夜詢取得的不利陳述原則排除。例外須同時證明非惡意違規及陳述具任意性。','當晚日沒後，員警查完身分又問了案情。','他答了姓名，就是明示同意夜詢。','詢問時間軸','22:12 明確拒絕續問，且無其他法定例外。','查驗身分不等於同意回答案情。被告已釋明違規爭點，檢方應就例外提出證明。',1],
 ['供述補強','156','不能單憑被告或共犯的自白判決有罪。要追問第二份資料的來源。','卷內確實有兩份指認。','兩份文件就有兩個獨立來源。','筆錄來源表','第二份只是第一份共犯自白的逐字轉錄。','同一供述重複記錄不會變成外部補強，應另查客觀交易或通聯資料。',2]
 ]],
 ['強制處分',[
 ['附帶搜索','130','合法拘捕後的附帶搜索有範圍限制。要以拘捕當時的控制狀況、距離及隔間判斷。','我們在玄關拘提甲。','他當時伸手就能拿到樓上的刀。','密錄器畫面','甲被控制在一樓，二樓鐵門反鎖。','合法拘提本身不足以搜索整棟房屋。上鎖和實際距離足以反駁可立即觸及的說法。',3],
 ['同意範圍','131-1','受搜索人須自願同意，執行人員應出示證件並記錄同意意旨。逐一核對同意的對象與範圍。','屋主在場，也確實同意查找。','她連手機裡的對話都答應讓我們翻。','同意筆錄','只准查看桌面上的紙本，明確排除手機。','不能把紙本的同意擴張到電磁紀錄。無其他依據時應停止查閱。'],
 ['違法扣押的救濟','416','受處分人對檢察官所為扣押不服，可依第 416 條向所屬法院聲請撤銷或變更。區分救濟與證據排除。','今天已把扣押物送進庫房。','扣押已執行完，法院就只能以無實益駁回。','檢察官扣押處分書','受處分人今天即就檢察官本人所為的扣押提出聲請。','法院不得只因執行終結就以無實益駁回。扣押經撤銷，審判法院得另宣告扣得之物不得作證。']
 ]],
 ['違法執行',[
 ['執行方法爭議','12 18','當事人或利害關係人對執行方法、程序有異議，可於程序終結前向執行法院提出。聲明異議本身不停止執行。','書記官今天收到了異議狀。','狀紙送達那一刻，拍賣就自動停了。','執行進度表','僅收受第 12 條異議狀，無其他停止事由。','應及時聲明異議。若裁判時程序已終結，可能已無從更正。停止執行須另有依據。',4],
 ['清償後仍遭執行','14 18','執行名義成立後發生消滅或妨礙請求的事由，債務人得在執行終結前向執行法院對債權人提起異議之訴。','這是確定判決的執行。','對方只在爭執拍賣公告格式。','清償收據','判決確定後已全額清償，持收據主張債權消滅。','這是實體請求權消滅的爭議。走債務人異議之訴，起訴本身不當然停止執行。'],
 ['他人機器被查封','15','第三人對標的有足以排除執行的權利，可在程序終結前向執行法院對債權人提第三人異議之訴。','機器一直放在債務人的工廠。','出租公司只嫌查封方法不當，沒主張自己的權利。','租約與購機發票','出租公司主張機器歸其所有，序號吻合，僅出租給工廠。','所有權若足以排除執行，可依第 15 條起訴。債務人也否認權利時，得併列為被告。']
 ]]
]
const judgments=[null,['最高法院 111 年度台上字第 3027 號','TPSM,111,台上,3027,20240229,1'],['最高法院 114 年度台上字第 6199 號','TPSM,114,台上,6199,20260903,1'],['最高法院 111 年度台上字第 5303 號','TPSM,111,台上,5303,20221229,1'],['臺灣高等法院 115 年度抗字第 634 號','TPHV,115,抗,634,20260529,1']]
export function practice223(start){
 const box=document.createElement('dialog');box.className='case223';box.onclose=()=>box.remove()
 document.body.append(box);box.showModal()
 let group=start,i=0,misses=new Set()
 function button(name,fn){let b=document.createElement('button');b.textContent=name;b.onclick=fn;box.append(b)}
 function draw(feedback){
  const [name,rows]=groups[group],law=group===2?'強制執行法':'刑事訴訟法'
  const [topic,ids,rule,fact,claim,item,detail,reason,ref]=rows[i]
  box.innerHTML='<small>言彈演練　／　'+name+'　'+(i+1)+' / 3</small><h2>'+topic+'</h2><p>'+fact+'</p><article>'+law+' '+ids.split(' ').map(n=>'<a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+(group===2?'B0010004':'C0010001')+'&flno='+n+'">§ '+n+' ↗</a>').join(' ')+'<p>'+rule+'</p></article>'
  if(feedback!==undefined){
   const j=judgments[ref]
   box.innerHTML+='<p><b>'+(feedback?'反駁成立':'再核對卷證')+'</b>　'+item+'　／　'+detail+'</p><p>'+reason+'</p>'+(j?'<p><a target="_blank" rel="noopener" href="https://judgment.judicial.gov.tw/FJUD/printData.aspx?id='+j[1]+'">'+j[0]+' ↗</a></p>':'')
   if(!feedback)misses.add(i)
  }
  if(feedback)button(i===2?'查看成績':'下一爭點',()=>{
   if(++i<3)return draw()
   box.innerHTML='<h2>'+name+'　／　首次命中 '+(3-misses.size)+' / 3</h2><p>'+(misses.size?'重練重點　'+[...misses].map(n=>rows[n][0]).join('、'):'三項爭點均已完成')+'</p>'
   tabs()
  })
  else button(feedback===false?'重新反駁':'開始反駁',()=>{
   const items=rows.map((row,n)=>({name:row[5],desc:row[6],n}))
   for(let n=items.length-1;n>0;n--){const k=Math.floor(Math.random()*(n+1));[items[k],items[n]]=[items[n],items[k]]}
   const lines=[{text:fact,speaker:'卷內事實',target:false},{text:'請指出這個推論的問題。',speaker:'審判長',target:false}]
   lines.splice([1,2,0][i],0,{text:claim,speaker:'爭議主張',target:true})
   wheel205(box,{title:topic,context:rule,ask:'選擇卷證，對準爭議主張發射。',sequence:lines,items,isHit:(_,n)=>items[n].n===i,classic:()=>draw(),submit:n=>draw(items[n].n===i)})
  })
  tabs();box.scrollTop=0
 }
 function tabs(){
  box.append(document.createElement('hr'))
  groups.forEach(([name],n)=>button(name,()=>{group=n;i=0;misses.clear();draw()}))
  button('返回章節',()=>box.close())
 }
 draw()
}
