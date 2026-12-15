// V76: new cast only. No changes to existing portraits or court roles.
export const cast76=[
 {id:'shen',name:'沈律衡',role:'檢察官',age:29,look:'深黑紫短髮、冷靜',skill:'犯罪三階層・客觀歸責',office:'深灰西裝、白襯衫、深紫領帶',court:'黑色法袍、紫色領袖及對襟鑲邊',line:'犯罪成立與否，不是靠直覺決定的。',color:'#a63e50'},
 {id:'hsu',name:'許若霜',role:'檢察官',age:31,look:'淡紫長髮、俐落',skill:'故意過失・證據分析',office:'深紫或黑色商務套裝、白襯衫',court:'黑色法袍、紫色領袖及對襟鑲邊',line:'再完美的謊言，也會留下無法解釋的細節。',color:'#8056a1'},
 {id:'ku',name:'顧承岳',role:'檢察官',age:38,look:'金色短髮、沉著',skill:'共犯・罪數競合・刑罰',office:'炭灰西裝、白襯衫、素色領帶',court:'黑色法袍、紫色領袖及對襟鑲邊',line:'學說與實務，都必須說明理由。',color:'#53688b'},
 {id:'yeh',name:'葉知夏',role:'檢察官',age:27,look:'黑色短髮、俐落',skill:'事件重建・不作為・未遂',office:'黑色西裝外套、白襯衫、長褲',court:'黑色法袍、紫色領袖及對襟鑲邊',line:'先去現場確認事實！',color:'#ac4763'},
 {id:'lu',name:'陸景深',role:'刑事警察',age:35,look:'褐髮、沉著',skill:'訪查・合法蒐證・現場紀錄',office:'素色便衣、警察識別證；依任務使用防護裝備',court:'正式便服，依法定身分出庭',line:'現場的紀錄必須能夠重查。',color:'#777849'},
 {id:'bai',name:'白清璃',role:'刑事鑑識人員',age:30,look:'銀藍髮、眼鏡',skill:'指紋・DNA・痕跡鑑識',office:'實驗袍、手套；現場依需要使用防護服',court:'正式服裝，依法定身分說明鑑定',line:'數據不能取代對方法的檢驗。',color:'#507b8a'},
 {id:'cheng',name:'程宇墨',role:'數位鑑識人員',age:25,look:'粉橘短髮、耳機',skill:'電磁紀錄・影音時間軸',office:'工作便服、識別證、電腦及鑑識設備',court:'正式服裝，依法定身分說明鑑定',line:'先確認原始資料與完整性。',color:'#a48242'},
 {id:'su',name:'蘇靜蘭',role:'精神科鑑定醫師',age:36,look:'深紫長髮、沉穩',skill:'辨識能力・控制能力評估',office:'醫師白袍或正式服裝',court:'正式服裝，依法定身分說明鑑定',line:'理解行為，並不等於認同行為。',color:'#725485'}
];
export const validProsecutor=id=>cast76.slice(0,4).some(c=>c.id===id);
export const prosecutor=id=>cast76.slice(0,4).find(c=>c.id===id)||cast76[0];
const dressLaw='https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0020091';
function profile(c,i,selected){
 return '<article class="cast76-card" style="--accent:'+c.color+'"><div class="cast76-label"><small>'+String(i+1).padStart(2,'0')+' / '+c.role+'</small><strong>'+c.name+'</strong></div><div class="cast76-body"><div class="cast76-portrait" data-hd-prosecutor="'+(i<4)+'" style="--x:'+(i%4*100/3)+'%;--y:'+(i<4?0:100)+'%" role="img" aria-label="'+c.name+'角色立繪"><span>'+c.name.slice(0,1)+'</span></div><div><b>'+c.skill+'</b><small>'+c.age+' 歲・'+c.look+'</small><p>「'+c.line+'」</p></div></div><details><summary>服裝及職務</summary><p>日常／執勤：'+c.office+'</p><p>出庭：'+c.court+'</p></details>'+(i<4?'<button type="button" data-action="selectProsecutor" data-arg0="'+c.id+'" aria-pressed="'+(selected===c.id)+'">'+(selected===c.id?'已選擇':'選擇檢察官')+'</button>':'')+'</article>';
}
export function roster76(id){
 const selected=prosecutor(id).id;
 return '<section class="cast76"><style>.cast76{margin:16px 0;border:1px solid #62506f;padding:12px;background:#14121b}.cast76 h3{color:#e3d2f5;font-size:21px}.cast76-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px,100%),1fr));gap:8px}.cast76-card{background:#22222d;border-left:4px solid var(--accent);padding:10px}.cast76-label{display:flex;flex-direction:column}.cast76-label strong{font-size:19px;color:#fff2de}.cast76-body{display:flex;gap:10px;align-items:center;margin:8px 0}.cast76-portrait{width:84px;aspect-ratio:3/4;flex-shrink:0;display:grid;place-items:center;background:linear-gradient(135deg,var(--accent),#171523);font-size:38px;font-weight:bold;color:white}.cast76-portrait.has-art{background-image:url(assets/cast76.webp);background-size:400% 200%;background-position:var(--x) var(--y)}.cast76-portrait[data-hd-prosecutor=true].has-art{background-image:url(assets/prosecutors82.webp?v=82);background-size:400% auto;background-position:var(--x) 0%}.cast76-portrait.has-art span{visibility:hidden}.cast76-card p{font-size:13px;margin:5px 0}.cast76-card button[aria-pressed=true]{border-color:#e0a8f6;background:#653b80}.cast76 a{color:#b9d9ff}</style><small>刑法專屬・PROSECUTION TEAM</small><h3>檢察官選擇與偵查團隊</h3><p>選擇角色進入檢察官分析工作台。人物專長影響提示，不改變法律判斷標準。</p><div class="cast76-grid">'+cast76.slice(0,4).map((c,i)=>profile(c,i,selected)).join('')+'</div><details><summary>偵查與鑑定協力人員・4 位</summary><div class="cast76-grid">'+cast76.slice(4).map((c,i)=>profile(c,i+4,selected)).join('')+'</div></details><p><a href="'+dressLaw+'" target="_blank" rel="noopener">臺灣法袍服制規則（第3、4條）</a></p><button data-action="prosecutionDesk">進入檢察官工作台 ›</button></section>';
}
// Separate investigation mini-cases. Options include exculpatory conclusions, not a conviction-rate score.
export const briefs76=[
 {title:'取錯行李',fact:'甲在車站誤拿外觀相同的行李，確信是自己的，察覺後立即歸還。監視畫面與行李標籤支持誤認。',steps:[
 ['調查方向','陸景深','先核對標籤、監視器、甲的認識及歸還時點。',['只確認甲有取走行李','確認甲當時是否認識為他人動產','以事後歸還直接推定犯意'],1,'先確認行為時認識，事後行為僅供推論。'],
 ['構成要件','沈律衡','是否具有竊盜故意？',['甲既然拿錯，就必然是竊盜','甲若確實誤認所有權，可能欠缺構成要件故意','一律以過失竊盜處理'],1,'刑法第12、13及320條：普通竊盜無處罰過失規定。'],
 ['偵查結論','許若霜','假設已查明甲確實誤認，無其他犯罪嫌疑。',['僅憑失物被取走即起訴','依證據不足等相應不起訴事由處理','為求定罪忽略有利事證'],1,'不得以客觀取物代替犯罪故意；程序處分仍須依法確認。']]},
 {title:'固定帶的警告',fact:'司機曾接獲固定帶磨損警告，仍繼續駕車。貨物滑落造成行人受傷；司機辯稱確信不會滑落。',steps:[
 ['調查方向','白清璃','需要何種資料？',['警告、保養紀錄、事故原因及可避免性','只看傷者照片','只看司機年齡'],0,'鑑識資料須連結注意義務、結果與因果關係。'],
 ['主觀要件','許若霜','預見結果可能發生與容認結果不同。',['有預見必定成立故意','有預見必定不罰','查是否容認，或確信不發生'],2,'刑法第13、14條：間接故意與有認識過失應區分。'],
 ['偵查結論','葉知夏','若查明確信不發生但違反注意義務，且傷害可歸責。',['逕行以故意傷害論罪','依第284條檢查過失傷害及告訴條件','忽略結果與義務違反的關聯'],1,'有罪與否仍由法院判斷，起訴須檢查程序條件。']]},
 {title:'夜前的計畫',fact:'甲飲酒前的錄音表明殺意，為實現原先計畫故意飲酒至失控。假設後續行為造成死亡且有充分因果資料。',steps:[
 ['調查方向','蘇靜蘭','比較飲酒前後精神狀態，確認相關醫學資料。',['只看飲酒後步態','只查酒測值','調查飲酒前故意、失控原因、行為時能力與因果'],2,'醫學鑑定供法院判斷，不能用醉態代替責任能力。'],
 ['罪責','顧承岳','若確實故意自招並實現先前殺人計畫。',['刑法第19條第3項可能排除前二項減免','飲酒後必然無罪','喝酒即一律成立殺人'],0,'原因自由行為須具體檢查自招原因及先前罪過，學說仍有實行時點爭議。'],
 ['偵查結論','沈律衡','假設證據足認有故意殺人嫌疑。',['只引用精神鑑定就起訴','依第271條及第19條完整說明，仍查有利事證','因喝酒而不查死亡因果'],1,'檢察官應說明構成要件、違法性及罪責，不以角色專長替代證明。']]},
];
export function desk76(m){
 const actor=prosecutor(m.prosecutor76), state=m.prosecution76||{caseId:0,step:0,score:0,answer:null}, brief=briefs76[state.caseId], q=brief.steps[state.step];
 let h='<section class="r69" style="padding:18px;background:#15121e;color:#fff0dc"><button class="arcade-secondary" data-action="criminalMenu">‹ 返回刑法</button><h2>檢察官分析工作台</h2><p>'+actor.name+' 檢察官　／　'+actor.skill+'</p><div class="grid69">'+briefs76.map((b,i)=>'<button data-action="prosecutionCase" data-arg0="'+i+'">'+b.title+'</button>').join('')+'</div><h3>'+brief.title+'</h3><p>'+brief.fact+'</p>';
 if(!q)return h+'<h3>偵查研習完成 '+state.score+'/'+brief.steps.length+' 分</h3><button data-action="prosecutionCase" data-arg0="'+state.caseId+'">重新分析</button></section>';
 h+='<p>'+q[0]+'　'+(state.step+1)+' / '+brief.steps.length+'　・　'+q[1]+'</p><p>'+q[2]+'</p><div style="display:grid;gap:8px">'+q[3].map((v,i)=>'<button class="arcade-secondary" data-action="prosecutionAnswer" data-arg0="'+i+'" '+(state.answer!==null?'disabled':'')+'>'+v+'</button>').join('')+'</div>';
 if(state.answer!==null)h+='<p role="status"><b>'+(state.answer===q[4]?'分析正確':'請重新檢視')+'</b>　'+q[5]+'</p><button data-action="prosecutionNext">下一階段 ›</button>';
 return h+'</section>';
}

export function loadCastArt(root){if(!root.querySelector('.cast76'))return;for(const [hd,src] of [[true,'assets/prosecutors82.webp?v=82'],[false,'assets/cast76.webp']]){const img=new Image();img.onload=()=>root.querySelectorAll('.cast76-portrait[data-hd-prosecutor="'+hd+'"]').forEach(el=>el.classList.add('has-art'));img.src=src;}}
