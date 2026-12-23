import {recordArt80} from './RecordArt80.js?v=80';
import {sources} from '../models/PenalCases77.js?v=77';
import {procSources} from '../models/ProcedureCases78.js?v=78';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topics={
 law:{'1':'罪刑法定','2':'行為後法律變更','3':'領域效力','4':'行為地與結果地','10':'法定用語','12':'故意與過失之處罰','13':'故意','14':'過失','15':'不作為','16':'違法性錯誤','17':'加重結果','18':'年齡與責任','19':'責任能力','20':'責任能力特例','21':'依法令行為','22':'業務上正當行為','23':'正當防衛','24':'緊急避難','25':'未遂犯','26':'不能未遂','27':'中止未遂','28':'共同正犯','29':'教唆犯','30':'幫助犯','31':'身分與共犯','38':'沒收','38-1':'犯罪所得沒收','47':'累犯','55':'想像競合','57':'科刑審酌','59':'酌量減輕','62':'自首','168':'偽證','210':'偽造私文書','216':'行使偽造文書','221':'妨害性自主','271':'殺人','276':'過失致死','277':'傷害','278':'重傷','284':'過失傷害','288':'墮胎','289':'加工墮胎','294':'違背義務遺棄','304':'強制','306':'侵入住居','309':'公然侮辱','310':'誹謗','311':'善意言論','315-1':'妨害秘密','319-3':'未經同意散布性影像','320':'竊盜','323':'能量視為動產','335':'侵占','339':'詐欺','342':'背信','354':'毀損','359':'妨害電腦使用'},
 procedure:{'17':'法官自行迴避','18':'聲請迴避','33-1':'羈押審查卷證獲知','101':'羈押','101-2':'替代羈押','122':'搜索對象','128':'搜索票','130':'附帶搜索','131':'無票搜索','133':'扣押','158-4':'違法取證之證據能力','159':'傳聞法則','159-1':'審判外陳述例外','159-2':'警詢陳述例外','159-3':'傳聞例外','159-5':'同意法則','205-2':'採取檢體等處分','205-4':'採尿相關程序','245':'偵查不公開及辯護協助','245-1':'限制辯護權之救濟','265':'追加起訴','267':'起訴不可分','268':'不告不理','300':'變更起訴法條'}
};
export function cards80(c){
 const p=c.group==='p',refs=p?procSources:sources;
 return {
 evidence:c.evidence.map((e,i)=>({kind:'evidence',key:'e'+i,name:e.name,desc:e.desc,index:i})),
 law:c.law.map(n=>({kind:'law',key:'l'+n,name:(p?'刑訴法':'刑法')+' §'+n,desc:(topics[p?'procedure':'law'][n]||'本案相關法規')+'（爭點索引）。請由下方連結查閱完整現行條文。',url:'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode='+(p?'C0010001':'C0000001')+'&flno='+n})),
 practice:c.practice115||c.refs.filter(k=>refs[k]&&/憲判字|釋字|判例|判決|大法庭/.test(refs[k][0])).map(k=>({kind:'practice',key:'p'+k,name:refs[k][1],desc:refs[k][3],url:refs[k][2],category:refs[k][0]}))
 };
}
export function selectedRecord80(st,c){
 const list=cards80(c)[st.recordTab||'evidence']||[];
 return list[st.recordIndex||0]||null;
}
export function changeRecord80(st,c,tab){
 if(!st||!['evidence','law','practice'].includes(tab))return false;
 st.recordTab=tab;st.recordIndex=0;st.panel='record';return true;
}
export function chooseRecord80(st,c,index){
 if(!st||!Number.isInteger(index)||!cards80(c)[st.recordTab||'evidence']?.[index])return false;
 st.recordIndex=index;return true;
}
export function canPresent80(st,c){
 return !!(st&&c.questions[st.step]&&!st.submitted&&st.dialogue==='question'&&selectedRecord80(st,c));
}
export function applyRecord80(st,c,card){
 if(!canPresent80(st,c)||selectedRecord80(st,c)?.key!==card.key)return false;
 if(card.kind==='evidence')st.evidence=card.index;
 else {
  st.authorities??=[];
  if(!st.authorities.some(a=>a.key===card.key))st.authorities.push({key:card.key,name:card.name,kind:card.kind});
 }
 st.panel=null;return true;
}
const btn=(action,label,arg,cls='',active=false)=>'<button type="button" class="'+cls+'" data-action="'+action+'"'+(arg===undefined?'':' data-arg0="'+esc(arg)+'"')+' aria-pressed="'+active+'">'+esc(label)+'</button>';
export function renderRecord80(st,c){
 const tabs=cards80(c),tab=st.recordTab||'evidence',list=tabs[tab]||[],card=selectedRecord80(st,c);
 const h='<div class="record80-head"><b>COURT RECORD　選擇並提出證物</b>'+btn('courtPanel79','✕','close')+'</div><div class="record80-tabs">'+[['evidence','證物'],['law','法條'],['practice','實務見解']].map(([k,label])=>btn('courtRecordTab80',label+' '+tabs[k].length,k,'',k===tab)).join('')+'</div>';
 return '<aside class="record80" role="region" aria-label="法庭紀錄檔案櫃">'+h+(tab==='evidence'?'<details><summary>案情摘要</summary><p>'+esc(c.fact)+'</p></details>':'')+(card?'<div class="record80-preview">'+recordArt80(card)+'<div><small>'+esc(card.category||({evidence:'教學卷證',law:'現行法規',practice:'司法裁判'}[card.kind]))+'</small><b>'+esc(card.name)+'</b><p>'+esc(card.desc)+'</p>'+(card.url?'<a href="'+esc(card.url)+'" target="_blank" rel="noopener">查閱原文 ↗</a>':'')+'</div></div><div class="record80-grid">'+list.map((e,i)=>'<button type="button" data-action="courtRecordSelect80" data-arg0="'+i+'" aria-pressed="'+((st.recordIndex||0)===i)+'">'+recordArt80(e)+'<span>'+esc(e.name)+'</span></button>').join('')+'</div>':'<p class="record80-empty">本案尚無已收錄的'+(tab==='practice'?'實務裁判':'資料')+'，不提供虛構資料。</p>')+(canPresent80(st,c)?'<div class="record80-footer">'+btn('courtPresent80','⚡ 提出「'+card.name+'」',undefined,'primary79')+'</div>':'<div class="record80-footer record80-help">'+(st.dialogue==='question'?'請先選擇卷證':'請先完成對話，進入選擇理由與證物階段')+'</div>')+'</aside>';
}
export const recordCSS80=`<style>
.c79 .record80{position:absolute;bottom:calc(100% + 4px);left:8px;right:8px;z-index:8;border:2px solid #d6ad73;border-radius:10px;background:#111724;box-shadow:0 -5px 24px #000b;max-height:min(48dvh,390px);overflow:auto;overscroll-behavior:contain;padding:8px;color:#f1e5d2}
.record80-head,.record80-tabs,.record80-footer{display:flex;align-items:center;gap:5px}.record80-head{justify-content:space-between;color:#ebc58b}.record80-tabs{margin:5px 0}.record80-tabs button{flex:1}
.record80-preview{display:flex;gap:10px;align-items:center;padding:6px;border:1px solid #52566c;border-radius:6px;background:#171d2b}.record80-preview>svg{flex:0 0 90px;width:90px;height:auto}.record80-preview>div{min-width:0;flex:1}.record80-preview b{display:block;font-size:15px;color:#f8d9a0}.record80-preview small{color:#99c8ed}.record80-preview p{margin:2px 0;font-size:12px;line-height:1.45}.record80-preview a{color:#a9d9ff;font-size:12px}
.record80-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:5px;margin:7px 0}.record80-grid button{display:flex;flex-direction:column;align-items:center;padding:3px;min-width:0}.record80-grid svg{width:100%;max-width:90px;height:auto}.record80-grid span{font-size:11px;line-height:1.2;overflow-wrap:anywhere}.record80-grid button[aria-pressed=true]{outline:2px solid #efcb91}.record80-footer{position:sticky;bottom:-8px;background:#111724;padding:5px 0;justify-content:center}.record80-footer button{width:100%;margin:0}.record80-empty{padding:8px;color:#b4bbc7}.record-art80.cut-in-visual{display:block;width:min(100%,310px);height:auto;max-height:48dvh;margin:auto}
@media(max-height:550px) and (orientation:landscape){.c79 .record80{max-height:60dvh}.record80-preview>svg{flex-basis:63px;width:63px}.record80-grid{grid-template-columns:repeat(auto-fit,minmax(64px,1fr))}.record80-grid svg{max-width:62px}}
</style>`;
