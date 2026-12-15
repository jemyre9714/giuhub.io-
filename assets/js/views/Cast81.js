// V81: deterministic chapter assignment, not a character selection screen.
import {cast76} from './Prosecution76.js?v=82';
const prosecutors=cast76.slice(0,4);
export const castIndex81=id=>prosecutors.findIndex(c=>c.id===id);
export const castName81=id=>prosecutors.find(c=>c.id===id)?.name||'檢察官';
const assign=i=>prosecutors[((i%4)+4)%4].id;
export function caseProsecutor81(c){
 if(!c)return null;
 const offset={g:0,s:1,x:2,p:3}[c.group];
 return Number.isInteger(offset)&&Number.isInteger(c.chapter)?assign(c.chapter-1+offset):null;
}
export function legacyProsecutor81(m){
 if(m?.caseNo!=='criminal')return null;
 const track=String(m.track||'');
 // Keep the original narrative and its established cast intact.
 if(['rain','rainResume','rainSide'].includes(track))return null;
 const chapter=track.match(/^rain-(\d+)$/)||track.match(/^unit(\d+)$/);
 if(chapter)return assign(Number(chapter[1])+3);
 const phase=String(m.cur?.phase||(m.cur?.type==='story'?m.cur?.title:'')||m.cur?.record?.label||track);
 if(!phase)return null;
 let hash=0;for(const ch of phase)hash=(hash*31+ch.charCodeAt(0))>>>0;
 return assign(hash);
}
export function speaker81(speaker,id){
 if(!id||!speaker)return speaker;
 return speaker==='檢察官'||speaker==='協力檢察官'?castName81(id)+' 檢察官':speaker;
}
export function portrait81(id,cls='',pose='neutral'){
 const i=castIndex81(id);if(i<0)return '';
 return '<span role="img" aria-label="'+castName81(id)+'" class="cast81-portrait '+cls+'" style="display:block;width:100%;aspect-ratio:3/4;background-image:url(assets/prosecutor_poses83.webp?v=83),url(assets/prosecutors82.webp?v=82);background-size:400% 200%,400% auto;background-position:'+(i*100/3)+'% '+(pose==='argument'?'100%':'0%')+','+(i*100/3)+'% 0%"></span>';
}
const coverCSS=`<style>
.subject-cover81{position:relative;isolation:isolate;overflow:hidden;aspect-ratio:16/9;min-height:180px;border:1px solid #bf9f7a;border-radius:7px;margin:0 0 12px;background:radial-gradient(ellipse at 49% 26%,#e6bd7b 0%,#775565 34%,#242137 64%,#111827 100%);color:#fff}
.subject-cover81.procedure{background:radial-gradient(ellipse at 43% 30%,#e3bf88 0%,#5d6f8d 37%,#263648 64%,#111727 100%)}
.cover81-rays{position:absolute;inset:0;background:repeating-conic-gradient(from 14deg at 48% 38%,transparent 0 15deg,#fff1c40e 15deg 18deg,transparent 18deg 27deg);mix-blend-mode:screen;pointer-events:none}
.cover81-arch{position:absolute;inset:5% 16% -20%;border:2px solid #fbe5a246;border-radius:50% 50% 0 0;box-shadow:0 0 0 12px #f5d5a011,0 0 0 28px #f5d5a00b}
.cover81-character{position:absolute;background-repeat:no-repeat;pointer-events:none;filter:drop-shadow(0 4px 9px #100b18a6)}
.cover81-hero{width:62%;aspect-ratio:1;left:18%;top:-7%;background-image:url(assets/defense61.webp);background-size:200% 200%;z-index:3}
.cover81-other{width:43%;aspect-ratio:1;top:12%;background-image:url(assets/defense61.webp);background-size:200% 200%;z-index:2;opacity:.94}
.cover81-judge{width:43%;aspect-ratio:1;top:-12%;background-image:url(assets/tribunal56.webp);background-size:300% 200%;background-position:100% 0%;right:1%;opacity:.63;-webkit-mask-image:radial-gradient(ellipse at center,#000 30%,transparent 74%);mask-image:radial-gradient(ellipse at center,#000 30%,transparent 74%);z-index:1}
.cover81-guest{position:absolute;width:12%;aspect-ratio:3/4;border:1px solid #f5d5a6aa;border-radius:3px;background-image:url(assets/prosecutors82.webp?v=82);background-size:400% auto;box-shadow:0 3px 9px #0b1020a0;z-index:4;transform:rotate(var(--tilt));opacity:.96}
.cover81-shade{position:absolute;inset:0;z-index:5;background:linear-gradient(0deg,#0b1021 0%,#101326e8 9%,#0e112655 38%,transparent 65%),linear-gradient(90deg,#10112244,transparent 30%,transparent 70%,#10112244);pointer-events:none}
.cover81-logo{position:absolute;z-index:6;bottom:6%;left:5%;right:5%;text-align:center;text-shadow:0 3px 0 #080c19,0 0 16px #080c19}
.cover81-logo small{display:block;color:#ffe7b9;font-size:clamp(8px,1.5vw,13px);font-weight:900;letter-spacing:.14em}
.cover81-logo strong{display:block;color:#fff8e9;font-weight:1000;font-size:clamp(28px,7vw,72px);line-height:1.06;letter-spacing:.075em;-webkit-text-stroke:1px #cead80;filter:drop-shadow(2px 3px #0d1120);transform:skew(-6deg)}
.cover81-logo b{display:block;color:#f6d5a1;letter-spacing:.11em;font-size:clamp(10px,2.2vw,18px);margin-top:5px}
.cover81-logo .cover81-rule{height:1px;background:linear-gradient(90deg,transparent,#f5cf8c,transparent);margin:4px 15%}
.cover81-badge{display:inline-block;font-size:10px;font-weight:700;color:#e7cfa7;margin:3px 0 0}
@media(max-width:400px){.subject-cover81{min-height:155px}.cover81-logo{bottom:5%}.cover81-guest{width:14%}}
</style>`;
export function ensembleCover81(procedure){
 const hero=procedure?'0% 100%':'100% 0%',other=procedure?'100% 0%':'0% 0%',title=procedure?'刑事訴訟法':'刑法',sub=procedure?'程序與自由的辯證':'罪與責的論證';
 const order=procedure?[0,1,2,3]:[3,2,1,0];
 const positions=[[3,19,-8],[9,47,5],[85,24,7],[79,50,-5]];
 return coverCSS+'<div class="subject-cover80 subject-cover81 '+(procedure?'procedure':'penal')+'" role="img" aria-label="西瓜寮裁判所 '+title+' 群像封面"><div class="cover81-rays"></div><div class="cover81-arch"></div><div class="cover81-character cover81-judge"></div><div class="cover81-character cover81-other" style="background-position:'+other+';'+(procedure?'right:1%':'left:1%')+'"></div><div class="cover81-character cover81-hero" style="background-position:'+hero+'"></div>'+order.map((i,j)=>'<div class="cover81-guest" title="'+prosecutors[i].name+'" style="left:'+positions[j][0]+'%;top:'+positions[j][1]+'%;--tilt:'+positions[j][2]+'deg;background-position:'+(i*100/3)+'% 0%"></div>').join('')+'<div class="cover81-shade"></div><div class="cover81-logo"><small>西瓜寮裁判所　THE WEIGHT OF JUSTICE</small><strong>'+title+'</strong><div class="cover81-rule"></div><b>— '+sub+' —</b></div></div>';
}
