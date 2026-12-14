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
const notes=[
 ['審判筆錄','甲曾以共同被告身分指述徐參與，未具結。辯方尚未獲得詰問機會。'],
 ['拒證紀錄','甲在歷次審判中無正當理由拒絕作證。法院未發現足以特別擔保原陳述可信的情況。'],
 ['作證紀錄','乙曾於更八審以證人身分作證。法院區分乙向法院所為的供述與先前警詢、偵訊的說法。'],
 ['供述比對','乙向法院所述的重要內容前後不一，部分違背常情。這份比對只涉及乙本人的不同說法。'],
 ['其他證據','除乙的片面指述外，沒有足以補強徐參與犯罪的證據。其餘舉證也未能證明徐是共犯。']
];
const rounds=[
 ['聲請詰問','審判長','共同被告甲已經說過徐也參與。辯方希望本庭怎麼調查？','請選擇程序聲請',['請兩名被告當面對質就好','聲請依人證程序調查甲，保障詰問機會','只要甲也承認自己參與，就直接採用'],1,
 '甲對徐的案件是什麼身分？對質和詰問的功能相同嗎？','釋字第 582 號','甲在徐的案件中本質上是證人。合併審理不會消滅詰問權，單靠被告間對質也不能取代依法調查人證。'],
 ['爭執證據能力','書記官','甲今天又拒絕作證。檢方主張，既然他不說，就直接讀他先前的警詢指述。','出示最能檢驗例外要件的卷證',[0,1,2],1,
 '除了無正當理由拒證，還要檢查先前說法形成時的可信保障。','刑訴法第 159 條之 3 第 4 款','本案甲雖無正當理由拒證，但先前警詢指述欠缺可信的特別情況。拒證本身不夠，還須有特別可信性及必要性。'],
 ['區分供述','審判長','甲的爭點處理完了。乙也曾是同案被告，辯方如何看待他不同階段的說法？','選擇辯護策略',['一律排除乙的全部陳述','乙到過法院，之前的筆錄就都能用','分別審查警詢、偵訊和法院供述'],2,
 '請打開作證紀錄。乙在哪一個階段以證人身分接受調查？','更九審的個案判斷','高院未採乙先前的警詢、偵訊供述作為證據，但承認他向法院所為供述有證據能力。接下來還要評價可信程度。'],
 ['反詰問','審判長','乙向法院的陳述可以作為證據。你要先追問哪一點？','選擇反詰問的切入點',['請乙說明歷次陳述中重要細節的差異','要求乙解釋甲為何拒證','只確認乙曾經到過法院'],0,
 '要測試乙自己的記憶與說法，哪個問題能直接對照卷內資料？','證明力','本案乙的重要說法有出入。能進入證據評價，不代表內容當然可信。法庭也要檢查有無其他證據支持。'],
 ['提出卷證','書記官','檢方強調乙不只指述過一次。你要用哪份資料檢驗有沒有獨立佐證？','請選出最直接的卷證',[3,2,4],2,
 '把同一人的說法重複記載，會多出一個獨立來源嗎？','補強證據','同一來源的反覆陳述不會自動成為獨立補強。本案其他舉證仍不足以連結徐與犯罪。'],
 ['最後辯論','審判長','證據調查結束。辯護人，請提出你的結論。','提出最後答辯',['被告須先證明自己不在場','檢方未排除合理懷疑，請判無罪','只要乙有證據能力，就應定罪'],1,
 '犯罪事實應由哪一方舉證？','無罪推定與舉證責任','應由檢察官證明犯罪。就本案而言，剩餘證據仍有合理懷疑，應諭知無罪。']
];
export function newTrial(){return {step:-1,miss:[],feedback:'',done:false,file:-1}}
export function playTrial(t,kind,value){
 if(kind==='reset'){Object.assign(t,newTrial());return}
 if(kind==='file'){t.file=t.file===value?-1:value;return}
 if(kind==='next'&&(t.done||t.step===-1)){t.step++;t.file=-1;t.feedback='';t.done=false;return}
 const q=rounds[t.step];
 if(!q||t.done||kind!=='answer'||!Number.isInteger(value)||value<0||value>2)return;
 if(value===q[5]){t.done=true;t.feedback='';return}
 if(!t.miss.includes(t.step))t.miss.push(t.step);
 t.feedback=q[6];if(typeof q[4][value]==='number')t.file=q[4][value];
}
function btn(k,text,i=''){return `<button data-action="trialMove" data-arg0="${k}" data-arg1="${i}">${text}</button>`}
const refs=`<details><summary>查閱法源與案件資料</summary>
 <a target="_blank" rel="noopener" href="https://cons.judicial.gov.tw/docdata.aspx?fid=100&id=310763">司法院釋字第 582 號</a>
 <a target="_blank" rel="noopener" href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=C0010001">刑事訴訟法 §§154、159-3、161、301</a>
 <a target="_blank" rel="noopener" href="https://jrf.org.tw/articles/21">高院更九審新聞稿（司改會轉載）</a>
 <a target="_blank" rel="noopener" href="https://www.cna.com.tw/news/firstnews/201610135007.aspx">中央社｜無罪確定</a></details>`;
export function trialView(t){
 const q=rounds[t.step],end=t.step===rounds.length;
 const stage=(body)=>`<section class="trial60" tabindex="-1"><header><b>刑事訴訟　／　徐自強案</b><button data-action="showRoleSelect">返回模式</button></header>
 ${body}<small>程序教學改編｜甲、乙為代稱，對話及卷證摘要非逐字紀錄。角色為虛構形象。</small>${refs}</section>`;
 if(!q)return stage(`<div class="brief60"><div class="art60" style="--pos:100%"></div><article><small>${end?'CASE CLOSED':'DEFENSE　／　辯護人視角'}</small>
 <h2>${end?'無罪確定':'那份指述，能用嗎？'}</h2>
 ${end?`<p>首次答對 ${rounds.length-t.miss.length} ／ ${rounds.length}　｜　${t.miss.length?'建議複習：'+t.miss.map(i=>rounds[i][0]).join('、'):'全程一次通過'}</p><p>臺灣高等法院 102 年度上重更（九）字第 5 號於 2015 年 9 月 1 日改判無罪。2016 年 10 月 13 日，最高法院駁回上訴，無罪確定。</p><p>釋字第 582 號處理詰問權。判決結果則取決於法院重新審查全部證據。</p>${btn('reset','再玩一次')}`:`<p>1995 年，一起擄人勒贖命案中，徐自強遭同案被告指控。你擔任辯護人，必須檢驗兩份關鍵指述。</p><p>六回合，從聲請詰問到最後辯論。點卷宗查資料，答錯可依提示重試。遊戲將歷次審理濃縮為一庭。</p>${btn('next','進入法庭　→')}`}
 </article></div>`);
 const [name,who,line,task,choices,,,rule,why]=q;
 return stage(`<div class="bench60"><div class="${who==='書記官'?'clerk60':'art60'}" style="--pos:100%"></div><article><small>0${t.step+1} / 06　${name}</small><h2>${who}</h2><p>${line}</p></article></div>
 <nav aria-label="查閱卷宗">${notes.slice(0,[1,2,3,4,5,5][t.step]).map(([n],i)=>btn('file',n,i)).join('')}</nav>
 ${t.file>=0?'<aside><b>'+notes[t.file][0]+'</b>　'+notes[t.file][1]+'</aside>':''}
 <div class="response60" aria-live="polite">${t.done?`<b>辯護要點　／　${rule}</b><p>${why}</p>${btn('next',t.step===5?'查看真實判決':'下一回合 →')}`:`<b>${task}</b>${t.feedback?'<p>再想一想　'+t.feedback+'</p>':''}${choices.map((x,i)=>btn('answer','ABC'[i]+'　'+(typeof x==='number'?notes[x][0]:x),i)).join('')}`}</div>`);
}
