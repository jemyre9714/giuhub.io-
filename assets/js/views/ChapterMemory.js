// Four sequential shots per chapter. Original vector scenes; no procedural footage reused.
const plots=[
['法例','港務辦公室','管理員張貼規約','當事人閱讀規約','法官核對行為時法律','公告','法典','日期','判決'],
['刑事責任','港區道路','司機查看貨物固定帶','車輛行進，貨物偏移','鑑定人比對警告與結果','貨車','固定帶','警告','鑑定'],
['未遂犯','商店庫房','行為人走近財物','伸手搜尋，尚未取得','店員制止，財物留在原處','貨架','財物','手部','制止'],
['正犯與共犯','兩處聯絡地點','兩人商議分工','一人聯絡，一人收款','辯方比對各自參與紀錄','手機','對話','帳戶','分工'],
['刑','法院宣判席','法官宣告主刑','書記官核對附隨制裁','確認刑期與折抵資料','判決','主刑','日期','折抵'],
['沒收','財產清點室','清點各人取得的款項','分開記錄已返還部分','法院核對實際支配範圍','款項','收據','帳冊','清單'],
['易刑','執行科','受刑人提出替代執行請求','承辦人核對法定刑及宣告刑','依個案檢查准許或排除事由','判決','申請','刑度','執行'],
['累犯','前案資料室','承辦人調出前案執行紀錄','比較前案執行與後罪日期','法庭分別討論成立及加重','前案','月曆','日期','理由'],
['數罪併罰','合議室','書記官並列數項宣告刑','法官比較行為及罪數','核對定執行刑的上下限','卷甲','卷乙','罪數','刑期'],
['刑之酌科及加減','量刑法庭','雙方提出損害及補救資料','法官核對法定加減事由','說明量刑與酌減的不同門檻','收據','損害','法條','理由'],
['緩刑','法院與社區','被告提出工作及賠償計畫','法院檢查緩刑資格與負擔','追蹤履行紀錄，不預設撤銷','工作','計畫','負擔','紀錄'],
['假釋','監所審查室','承辦人整理執行紀錄','核算期間並檢查審查資料','區別資格、核准及撤銷','月曆','刑期','審查','通知'],
['時效','檔案室','調出犯罪終了或裁判確定日期','比對法定期間及停止事由','核對適用規定與法律效果','舊卷','日期','期間','結果'],
['保安處分','醫療評估室','醫師整理行為時精神狀況','另行評估再犯與公共安全風險','法院審查處遇必要性','病歷','鑑定','風險','處遇']
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function actor(x,y,coat,step,faceRight=true){
 const d=step%2?6:-6;
 return '<g transform="translate('+x+' '+y+') scale('+(faceRight?1:-1)+' 1)"><path d="M-18 2 L-24 48 L'+(-13+d)+' 90 M18 2 L24 48 L'+(13-d)+' 90" stroke="#171c29" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-28 -60 Q0 -73 28 -60 L36 5 L-36 5 Z" fill="'+coat+'" stroke="#111827" stroke-width="3"/><path d="M-25 -51 L-42 -15 L-21 '+(-9+d)+' M25 -51 L42 -24 L60 '+(-28+d)+'" stroke="'+coat+'" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="0" cy="-86" r="24" fill="#d9af93"/><path d="M-24 -86 Q-28 -124 11 -113 Q36 -110 22 -83 L9 -101 L-8 -92Z" fill="#242936"/><path d="M4 -86h7 M6 -73h10" stroke="#513e42" stroke-width="3"/></g>';
}
function frame(group,beat,step,heading,prop){
 const hue=(group*29+205)%360, wall='hsl('+hue+' 24% 22%)',floor='hsl('+hue+' 18% 13%)';
 let scenery='';
 if(group===1)scenery='<path d="M0 215H640V330H0Z" fill="#333b48"/><path d="M0 280H640" stroke="#cfb876" stroke-width="4" stroke-dasharray="30 25"/><g transform="translate('+ (120+step*14+beat*20)+' 120)"><rect width="205" height="85" rx="8" fill="#75869d"/><path d="M205 22h45l35 55h-80" fill="#b3c4cc"/><circle cx="48" cy="89" r="22" fill="#12151c"/><circle cx="236" cy="89" r="22" fill="#12151c"/><rect x="25" y="7" width="158" height="62" fill="#947452"/></g>';
 else if(group===2)scenery='<g fill="#6c5361" stroke="#25212d" stroke-width="4"><rect x="390" y="48" width="202" height="225"/><path d="M390 120H592M390 191H592" /></g><rect x="440" y="139" width="62" height="42" fill="#d0aa66"/>';
 else if(group===10||group===11)scenery='<rect x="410" y="38" width="172" height="158" fill="#77969d"/><path d="M467 38V196M525 38V196" stroke="#33434e" stroke-width="8"/>';
 else if(group===13)scenery='<rect x="422" y="46" width="142" height="95" rx="6" fill="#a6c4c1"/><path d="M439 102h22l10 -22l16 43l12 -21h47" fill="none" stroke="#375b63" stroke-width="4"/>';
 else scenery='<rect x="391" y="46" width="197" height="136" fill="#354451"/><rect x="405" y="61" width="169" height="104" fill="#d1c4a4"/><path d="M423 83H548M423 106H548M423 128H519" stroke="#817b70" stroke-width="5"/>';
 const desk=group===1||group===2?'':'<path d="M300 219H602L622 248H287Z" fill="#70515a"/><path d="M302 248V326M598 248V326" stroke="#3c2b35" stroke-width="13"/><rect x="'+(400+step*7)+'" y="199" width="72" height="34" rx="3" fill="#f2e0b4" transform="rotate(-5 440 215)"/>';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="'+wall+'"/><path d="M0 245L640 218V360H0Z" fill="'+floor+'"/><path d="M0 0H640V12H0Z" fill="#d5af76"/><rect x="25" y="31" width="190" height="112" rx="4" fill="#101725" stroke="#938274" stroke-width="2"/><text x="40" y="62" font-size="18" fill="#e5c992">'+esc(heading)+'</text><text x="40" y="91" font-size="14" fill="#c4cbd6">'+esc(prop)+'</text><path d="M40 110h145" stroke="#c4a674" stroke-width="3"/>'+scenery+actor(245+beat*12+step*5,226,'#465a82',step)+actor(520-step*3,224,'#89545c',step,false)+desk+'<rect y="331" width="640" height="29" fill="#0d121c"/><text x="20" y="352" font-size="13" fill="#dbbf93">CASE RECONSTRUCTION　'+(beat+1)+' / 4</text></svg>';
 return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'") center/contain no-repeat';
}
export function chapterMemory(group,fact){
 const p=plots[group];if(!p)return null;
 // The chapter scenario is an independent illustrative example, not additional evidence in the selected case.
 return [0,1,2,3].map((b)=>({title:p[0]+'・'+['建立情境','事件進展','核對資料','回到本案'][b],line:b===3?'回到本案已知事實：'+fact:'章節示意變例｜'+p[1]+'：'+p[2+Math.min(b,2)],poses:[0,1,2,3,4,5].map(j=>frame(group,b,j,p[0],p[5+b]))}));
}
