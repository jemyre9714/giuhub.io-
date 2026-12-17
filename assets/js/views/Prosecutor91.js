import {castIndex81,castName81} from './Cast81.js?v=83';
const poses=['neutral','argument','read','think','notes','close','shock','counter'];
const sheets=['prosecutor_poses83','dossier91','notes91','reaction91'];
export const validPose=p=>poses.includes(p);
export function action91(st,c,turn,id) {
 const q=c.questions[st.step];
 if (!q) return st.panel==='recap'?'read':'close';
 if (['basis','method','record'].includes(st.panel)) return 'read';
 if (st.panel==='argument') return 'think';
 if (st.reviewed) {
   const result=st.results.at(-1);
   if (!result) return 'neutral';
   const upheld=c.group==='p'&&!c.lesson ? !result.arg : result.arg;
   if (!upheld) return 'shock';
   if (!c.lesson&&!result.ev) return 'think';
   return c.lesson?'close':'counter';
 }
 if (st.submitted) {
   if (turn.view===2) return /異議|違法|排除|不得|不能|無效|撤銷/.test(turn.text)?'think':'notes';
   if (!c.lesson && /異議|反駁|矛盾|顯然|不能採|並非/.test(turn.text)) return 'counter';
   if (st.authorities?.length || /援引|依據第|依刑|依照|釋字/.test(turn.text)) return 'read';
   return /不應|不能|不得|不成立|排除|違反|駁回|應認|顯然/.test(turn.text)?'argument':'close';
 }
 if (st.dialogue==='opening') return 'notes';
 if (st.dialogue==='question') return st.argument!==null?'notes':/如何|何者|是否|能否|？|應否/.test(turn.text)?'think':'neutral';
 if (turn.view===2) return 'think';
 if (turn.view!==3) return 'neutral';
 if (/必定|可一起判|無須|當然|一律/.test(turn.text)) return 'argument';
 if (/依據|條文|筆錄|卷內|法條/.test(turn.text)) return 'read';
 return /必然|當然|一律|不必|就可|一定|足以|直接|均可/.test(turn.text)?'argument':'neutral';
}
const cache=new Map();
export function sprite91(id,pose){
 const col=castIndex81(id),n=poses.indexOf(pose);
 if(col<0||n<0)return Promise.resolve(null);
 const key=id+':'+pose;
 if(!cache.has(key))cache.set(key,loadCell(col,n).catch(()=>{cache.delete(key);return null}));
 return cache.get(key);
}
async function loadCell(col,n){
 const img=new Image();
 img.src=new URL('../../'+sheets[n>>1]+'.webp',import.meta.url);
 await img.decode();
 const canvas=document.createElement('canvas'),w=canvas.width=384,h=canvas.height=512;
 const ctx=canvas.getContext('2d');
 const x=col*w,y=(n%2)*h;
 ctx.drawImage(img,x,y,w,h,0,0,w,h);
 if(n<2)return canvas;
 // Key only the light backdrop connected to the atlas edges. Keep white gloves and jabots.
 const frame=ctx.getImageData(0,0,w,h),a=frame.data;
 const queue=new Int32Array(w*h);
 let tail=0;
 function edge(i){
   const k=i*4;
   if(a[k+3]&&a[k]>219&&a[k+1]>213&&a[k+2]>202){a[k+3]=0;queue[tail++]=i;}
 }
 if(n>=6){
   for(let i=0;i<w;i++){edge(i);edge(w*(h-1)+i)}
   for(let j=0;j<h;j++){edge(j*w);edge(j*w+w-1)}
   for(let j=0;j<tail;j++){
     const i=queue[j];edge(i-w);edge(i+w);if(i%w)edge(i-1);if(i%w!==w-1)edge(i+1);
   }
 }
 // Keep the main silhouette, excluding fragments from neighbouring atlas cells.
 const group=new Int32Array(w*h);
 let best=0,size=0;
 for(let start=0;start<w*h;start++){
   if(group[start]||a[4*start+3]<80)continue;
   tail=0;
   const add=i=>{if(!group[i]&&a[4*i+3]>=80){group[i]=start+1;queue[tail++]=i}};
   add(start);
   for(let j=0;j<tail;j++){
     const i=queue[j];add(i-w);add(i+w);if(i%w)add(i-1);if(i%w!==w-1)add(i+1);
   }
   if(tail>size){size=tail;best=start+1}
 }
 for(let i=0;i<group.length;i++)if(group[i]!==best)a[i*4+3]=0;
 ctx.putImageData(frame,0,0);
 return canvas;
}
export function reaction91(turn){
 if(!turn.prosecutor||turn.view===3)return '';
 const label=castName81(turn.prosecutor)+' 檢察官';
 return '<aside style="float:right;margin-left:9px;text-align:center;color:#edd7ff;font-size:11px"><court-face data-id="'+turn.prosecutor+'" data-pose="'+turn.pose+'" style="display:block;width:clamp(54px,10dvh,88px);aspect-ratio:3/4"></court-face>'+label+'</aside>';
}
if(typeof customElements!=='undefined'&&!customElements.get('court-face')){
 customElements.define('court-face',class extends HTMLElement{
  async connectedCallback(){
    const img=await sprite91(this.dataset.id,this.dataset.pose);
    if(!this.isConnected||!img)return;
    const c=document.createElement('canvas');c.width=384;c.height=512;c.style.width='100%';
    c.getContext('2d').drawImage(img,0,0);this.replaceChildren(c);
  }
 });
}