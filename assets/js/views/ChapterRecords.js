// Group nearby issues together so the record stays useful without revealing the answer.
const topics = [
 ['偵查與保全','l24 l20','l0 l4 l19 l20 l23 l24 s163 s245 jcounsel a7'],
 ['偵查辯護','l4 s245 s245-1 a7','l4 l10 s245 s245-1 p762 jcounsel a7'],
 ['盤查與拘捕','f1 f2 s88-1','f1 f2 l8 s88 s88-1 s93 s93-1 s130 jstop jtime'],
 ['扣押與附帶搜索','s130 s133-1 jscope','f3 l13 s130 s131 s131-1 s133-1 jscope jentry a6 a4'],
 ['數位搜索與排除','l13 f4 s158-4 f5 a4 a5','f4 f5 l13 s130 s131-1 s133-1 s158-4 weight jphone jscope a4 a5 a6'],
 ['搜索範圍與監督','s131 joffice a6','l13 s130 s131 s131-1 s133-1 s158-4 jentry joffice jscope a4 a6'],
 ['拘捕後的期間','s93 s93-1','s88-1 s93 s93-1 l10 s100-3 l11 jtime jnight'],
 ['夜詢與權利告知','f6 s158-2','f6 s93-1 l10 s100-1 s100-3 s156 s158-2 s158-4 jnight jtime huang'],
 ['羈押與替代處分','p737 l11 f7 a0','f7 s93 l9 l11 s101-2 l32 jbail p737 p762 a0'],
 ['身體採證','s205-2 s205-4','l18 s205-2 s205-4 s206 s158-4 jurine jexpert'],
 ['偵查終結與救濟','s252 s256 s258-1','l23 l25 l27 s252 s256 s258-1 s269'],
 ['起訴範圍','s268 s303 s269 a1','l25 s265 s268 s269 s300 s302 s303 a1'],
 ['準備程序與開庭','p762 s273 s286 s300','l4 l10 s268 s273 s284-1 s286 s300 p762 p737 jcounsel a1 a7'],
 ['自白與補強','s156 l16 huang','l15 weight l16 s156 s158-2 burden jtime jnight huang a5'],
 ['筆錄與影音勘驗','s100-1 s165-1','f8 f9 l5 s100-1 s165-1 l19 l20 s288-1 jmap jnight'],
 ['書面傳聞與同意','s159-4 s159-5','f8 f9 s159 s159-1 s159-2 s159-4 s159-5 l19 jmap jwitness a2 a3'],
 ['傳聞與拒證','s159-2 s158-3 l17 hearsay a3','f10 s158-3 s159 s159-1 s159-2 hearsay s159-5 l17 jwitness cr4 a2 a3 lin hsu'],
 ['詰問與被告身分','s166-1 cr4 lin hsu a2','s158-3 s159 s166-1 s167-2 l17 l26 s288-1 cr4 jwitness lin hsu a2 a3'],
 ['調查與證明力','s288-1','l15 weight burden s163 s165-1 s288 s288-1 jmap jwitness a2'],
 ['鑑定程序','s206','l18 s158-3 s205-2 s206 s166-1 s288-1 jexpert jurine'],
 ['辯論與最後陳述','s288 debate l22','l15 burden s288 s288-1 debate l22 s379'],
 ['判決與舉證','acquit','f4 f5 l15 weight s158-4 burden s299 acquit s302 s303 jphone a5'],
 ['普通救濟','l29 l30 p752 l31','l28 l29 l30 s376 l31 s379 l32 p752 jappeal p14'],
 ['非常救濟與迴避','l33 p14','l3 l31 s379 l33 l34 p14 jappeal'],
 ['沒收與執行','jmoney s484','l32 l37 l39 s457 s484 jmoney'],
 ['法例、管轄與迴避','l0 l1 l2 l3','l0 l1 l2 l3 l4 p14 jcounsel'],
 ['文書、送達與期間','l5 l6 l7','l5 l6 l7 s100-1 l29 jmap'],
 ['人身強制處分','l8 l9 l12','l8 s88 s88-1 l9 l11 s101-2 l12 jstop jbail p737 a0'],
 ['偵查訊問','l10','l4 l5 l10 s100-1 s100-3 s158-2 s245 jnight jcounsel a7'],
 ['搜索與科技偵查','l14','l13 l14 s130 s131 s131-1 s158-4 jentry jphone a4 a6'],
 ['證明與裁判','l15 l21','l15 weight burden l21 s299 acquit s302 s303 jphone a5'],
 ['鑑定與勘驗','l18 l19','l18 s206 l19 l20 s165-1 s163 jexpert jmap'],
 ['起訴與自訴','l23 l25 l27','l23 l24 l25 l27 s252 s258-1 s265 s268 a1'],
 ['共同被告','l26','l26 l17 s158-3 s159-1 s166-1 s167-2 cr4 jwitness lin hsu a2'],
 ['上訴與抗告','l28 l32','l28 l29 l30 l31 l32 s376 p752 jappeal jbail'],
 ['再審與非常上訴','l34','l3 l31 s379 l33 l34 p14 jappeal'],
 ['特別程序','l35 l36 l37 l38 l40','l35 l36 l37 l38 l40 s284-1 jmoney'],
 ['刑事執行','l39','l39 s457 s484 l32 l37 jmoney']
];
const topicById=new Map();
for(const [label,keys,ids] of topics){
 const pack={label,ids:ids.split(' ')};
 for(const key of keys.split(' '))topicById.set(key,pack);
}
export function organizeRecords(data){
 const {deck,scenes,track}=data;
 let current;
 for(let i=scenes.length-1;i>=0;i--){
   const s=scenes[i];
   if(s.type==='trial'){
     const topic=topicById.get(s.ans[0]);
     const ids=new Set([...(topic?.ids||[]),...s.ans]);
     if(track==='theory'){
       const related={a0:'a7 a6',a1:'lin hsu',huang:'a2 a3',a7:'a0 a4',a6:'a5'};
       for(const id of (related[s.ans[0]]||'').split(' ').filter(Boolean))ids.add(id);
     }
     const groups={};
     for(const id of ids){
       const card=deck[id];
       if(!card||(!s.phase&&card.group==='evidence'))continue;
       (groups[card.group]??=[]).push(id);
     }
     const tabs=['law','evidence','practice','theory'].filter(t=>groups[t]);
     for(const t of tabs)groups[t].sort((x,y)=>deck[x].name.localeCompare(deck[y].name,'zh-Hant',{numeric:true}));
     current={label:topic?.label||s.title,groups,tabs};
   }
   if(current)s.record=current;
 }
 scenes.at(-1).record=scenes.at(-2).record;
 data.tabs=scenes[0].record.tabs;
 return data;
}
