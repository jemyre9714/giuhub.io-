const cards = [
 ['上訴人','西瓜寮開發','提出書證，反駁求償爭點','selectRole','melon'],
 ['被上訴人','第三河川局','比對契約與前案判決','selectRole','water'],
 ['返還所有物','漢臨訴西瓜寮','選擇代理人，進入返還案','openReturn'],
 ['現場調查','勘驗模式','走訪大安溪，訪談與蒐證','beginInspection'],
 ['刑事訴訟','徐自強案','擔任辯護人，檢驗供述','criminal']
];
export function modeCards(){
 return `<section class="select60"><header><small>THE WEIGHT OF JUSTICE　／　MODE SELECT</small><h2>選擇模式</h2></header>
 <div class="modeCards">${cards.map(([side,name,task,act,arg],i)=>`<button data-action="${act}" ${arg?'data-arg0="'+arg+'"':''}>
 <span class="art60" style="--pos:${25*i}%"></span><span class="no60">0${i+1}</span>
 <span class="label60"><small>${side}</small><strong>${name}</strong><span>${task}</span></span></button>`).join('')}</div>
 <footer><button data-action="chooseHearing" data-arg0="melon">損害賠償案　／　歷審選案 →</button><button data-action="openGallery">庭內人物 →</button></footer></section>`;
}
const refs=`<details><summary>查閱法源與案件資料</summary>
 <a target="_blank" rel="noopener" href="https://cons.judicial.gov.tw/docdata.aspx?fid=100&id=310763">司法院釋字第 582 號</a>
 <a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=C0010001">刑事訴訟法 §§154、159-3、161、301</a>
 <a target="_blank" rel="noopener" href="https://jrf.org.tw/articles/21">高院更九審新聞稿（司改會轉載）</a>
 <a target="_blank" rel="noopener" href="https://www.cna.com.tw/news/firstnews/201610135007.aspx">中央社｜無罪確定</a></details>`;
const docs=[
 ['郵局提款影像','原審重訴緝字卷 139 頁翻拍照片、卷外錄影帶','84 年 9 月 1 日 10:47:47 至 10:48:48，畫面顯示徐自強在桃園郵局第五支局提款。'],
 ['手機勘驗筆錄','更九卷二 173 頁、卷三 45 頁背面至 46 頁及鑑定證言','扣案手機曾顯示徐的呼叫器號碼，畫面未提供最後撥號日期及時間。'],
 ['黃春棋拒證紀錄','更九審判決及新聞稿理由一','黃以被告身分作不利指述，歷次審判無正當理由拒證。法院認先前指述欠缺特別可信情況。'],
 ['下車時間比對','更九審判決，搜尋「下車目的」','陳憶隆的版本包括剛上車、行車一兩分鐘後及途中約一半，離開原因也有差異。'],
 ['詰問權解釋','釋字第 582 號解釋文及理由書','共同被告在他人的案件中具有證人性質。合併審判不消滅詰問保障，單純對質不能代替詰問。'],
 ['更四審證述','更四卷 77 頁背面至 78 頁','張喜妹提到委託領款，卓嘉慧提到同行。兩人證述可供核對提款經過。'],
 ['陳憶隆供述評價','更九審判決及新聞稿理由一','法院區分警詢、偵訊和向法院所作的供述。後者可作證據，但有重要瑕疵，缺乏補強。']
];
const cases=[
 ['共同被告的身分',['兩人曾經同案受審。','只要安排被告對質，就不必給辯方詰問機會。','本庭要審查指述。'],1,4,'對質是否等於依人證程序接受詰問？','合併審判不能剝奪徐對不利證人的詰問權。'],
 ['警詢能否採用',['黃春棋既已拒證，警詢指述便可直接採用。','他曾指述徐涉案。','指述形成的情況仍在卷內。'],0,2,'除了拒證，原陳述有何可信保障？','刑訴法第159條之3第4款仍要求特別可信情況與必要性。本案未通過可信性審查。'],
 ['上午的行蹤',['請看案發日上午的時間線。','爭點是徐是否同行至汐止山區。','10:47 至 10:49，沒有客觀影像能定位徐。'],2,0,'我要的是精確到秒的影像，不是事後回憶。','桃園的提款影像與該時段在汐止的推論衝突，但不能單憑這段影像推定全天行蹤。'],
 ['同行者',['郵局影像只有短短一段。','除了畫面，也沒有人證可核對提款經過。','提款不代表其他時段的行蹤。'],1,5,'有沒有委託領款人或同行者出庭說明？','更四審有兩名證人分別說明委託與同行。'],
 ['半途離開',['陳對徐何時下車的描述始終一致。','檢方援引陳的法院供述。','辯方可爭執可信程度。'],0,3,'是剛上車、開了一會兒，還是半途？','幾個時間點不能混為一談，重要情節不一致會削弱證明力。'],
 ['最後一通電話',['扣案手機曾接受勘驗。','畫面出現徐的呼叫器號碼。','畫面上的時間戳證明撥號就在案發時。'],2,1,'號碼旁邊真的有日期和時間嗎？','無法確定撥號時間，不能據此把聯絡直接連結到本案。'],
 ['最後辯論',['乙即陳憶隆，曾以證人身分作證。','他的法院供述有證據能力，就足以單獨認定徐有罪。','請辯方陳述最後意見。'],1,6,'能進入審判資料，和足以說服法院，是同一件事嗎？','法院仍須評價瑕疵及補強。檢方未排除合理懷疑，辯方請求無罪。']
];
export function newTrial(){return {r:-1,i:0,hp:5,score:0,file:-1,mode:'',flat:false}}
export function playTrial(t,k,v){
 if(k==='reset'){Object.assign(t,newTrial());return}
 if(k==='flat'){t.flat=!t.flat;return}
 if(k==='next'&&(t.r<0||t.mode==='win')){t.r++;t.i=0;t.mode='';t.file=-1;return}
 const q=cases[t.r];if(!q||!t.hp||t.mode==='win')return
 if(k==='nav')t.i=(t.i+v+3)%3
 if(k==='file')t.file=v
 if(k==='submit'){
 if(t.file<0||t.mode!=='file')return
 if(t.i===q[2]&&t.file===q[3]){t.score+=10;t.mode='win'}else{t.hp--;t.mode=t.i===q[2]?'wrong':'line'}
 return}
 t.mode=k==='nav'?'':k
}
function b(k,x,v=''){return `<button data-action="trialMove" data-arg0="${k}" data-arg1="${v}">${x}</button>`}
export function trialView(t){
 const q=cases[t.r],win=t.mode==='win',d=docs[t.file];
 let body='';
 if(!q||!t.hp)body=`<div class="brief60"><div class="art60" style="--pos:100%"></div><article><h2>${t.r<0?'辯護人登庭':!t.hp?'辯護演練中止':'無罪確定'}</h2><p>${t.r<0?'1995 年擄人勒贖案。你為徐自強辯護，逐句追問檢方，再對有矛盾的一句提出異議、選卷出示。每次誤提扣一次機會。':!t.hp?'機會用盡。請重新核對陳述和卷證。':'2015 年高院更九審改判無罪，2016 年最高法院駁回上訴。遊戲分數不影響史實。'}</p>${t.r<0?b('next','進入法庭'):b('reset','重新演練')}</article></div>`;
 else body=`<nav>${b('flat',t.flat?'切換 3D':'切換 2D')}<b>第 ${t.r+1}／7 庭　${q[0]}　｜　機會 ${t.hp}　辯護分 ${t.score}</b></nav>
 ${t.flat?'<div class="duel61" style="background-position:center '+(win?'bottom':'top')+'"></div>':`<iframe title="刑事法庭" style="width:100%;height:clamp(220px,35vh,360px)" src="./court3d.html?v=61&criminal=1&view=${win?2:3}&mood=${win?'01':''}"></iframe>`}
 <div class="response60"><b>檢察官　／　模擬論告　${t.i+1}／3</b><p>「${q[1][t.i]}」</p>
 ${win?'<b>異議成立　＋10</b>'+q[5]+b('next',t.r===6?'查看裁判':'繼續辯護'):`<nav>${b('nav','◀ 上一句',-1)}${b('nav','下一句 ▶',1)}${b('press','追問')}${b('record','法庭紀錄')}${b('record','異議！')}</nav>
 ${t.mode==='press'?'<aside>辯護人　'+(t.i===q[2]?q[4]:'這一句本身未見矛盾，請繼續核對其他陳述。')+'</aside>':''}
 ${t.mode==='wrong'?'審判長：此卷證未直接反駁該句。'+q[4]:t.mode==='line'?'審判長：請重新選擇有矛盾的陳述。':''}
 ${['record','file'].includes(t.mode)?'<nav>'+docs.map((a,i)=>b('file',a[0],i)).join('')+'</nav>'+(t.mode==='file'?'<aside><b>'+d[0]+'</b>　'+d[2]+'<br>出處／'+d[1]+'</aside>'+b('submit','對這句出示卷證'):'請選卷查看摘要')+b('close','收起卷宗'):''}`}</div>`;
 return `<section class="trial60" tabindex="-1"><header>刑事辯護　／　徐自強案<button data-action="showRoleSelect">返回模式</button></header>${body}<small>高院 102 年度上重更（九）字第 5 號｜卷證為裁判摘要，人物、論告及攻防順序為教學改編。</small><p><a target="_blank" rel="noopener" href="https://lawplayer.com/valuable-judgment/646b8d98c3e2a9cc78b4d0d9">查閱判決全文 ↗</a></p>${refs}</section>`
}