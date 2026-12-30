import {allCases78} from './PenalCourt77.js?v=125';
import {caseProsecutor81,castName81,castIndex81} from './Cast81.js?v=83';
import {sprite91} from './Prosecutor91.js?v=94';
const roles={
 melon:['西瓜寮代理人','counsel56',2,1,0,1],
 water:['第三河川局代理人','counsel56',2,1,1,1],
 hanlin:['漢臨代理人','gallery56',3,2,4,1],
 defence:['辯護人','defense61',2,2,0,1],
 chief:['審判長','tribunal56',3,2,2,1],
 left:['陪席法官','tribunal56',3,2,3,1],
 right:['陪席法官','tribunal56',3,2,4,1],
 officer:['邵正興','cast55',1,1,0,368/908],
};
['江以澄','林昭禾','周定遠','唐映秋'].forEach((name,i)=>roles['c'+i]=[name,'agents94',4,2,i,.75]);
['岑知衡','夏拓','林硯','秦霜'].forEach((name,i)=>roles['e'+i]=[name,'execution123',2,2,i,1]);
['shen','hsu','ku','yeh'].forEach(id=>roles[id]=[castName81(id),'prosecutors82',4,2,4+castIndex81(id),411/775]);
[['葉澄夏','褚明謙'],['江凜','顧霜凌'],['陸宸之','方墨言']].forEach((pair,i)=>{
 const edges=[[5,436,870],[1,434,826],[0,414,830]][i];
 pair.forEach((name,j)=>{
 const x=edges[j]+2,w=edges[j+1]-x-2;
 roles['r'+i+j]=[name,'robe'+i,1254/w,1254/735,x/(1254-w),w/735];
 });
});
const mainCast={
 0:['melon'],1:['water'],2:['hanlin'],3:['defence','yeh'],
 4:['c0','c1'],5:['officer'],6:['r00','r01'],7:['r10','r11'],8:['r20','r21'],
 9:['e0','e1','e2','e3'],10:['shen','hsu','ku','yeh'],11:['c2','c3'],15:['chief','left','right']
};
export function castFor(m,item,tile,n){
 if(m.role==='select')return mainCast[tile];
 if(m.role==='returnPicker')return [item.dataset.arg1==='melon'?'hanlin':'melon'];
 if(m.role==='docket')return [m.rulingSide==='water'?'water':'melon'];
 if(m.role==='civil94')return ['c'+(Number(item.dataset.arg1)%4)];
 if(m.role==='law97'){if(m.law.subject===4)return ['e'+(n%4)];return [mainCast[[10,6,7,8,9][m.law.subject]][0]];}
 if(m.role==='criminalMenu'){
   const c=item.dataset.action==='prosecutionCase'&&allCases78[Number(item.dataset.arg0)];
   return [c?caseProsecutor81(c)||'defence':m.criminalSubject==='penal'?'shen':'defence'];
 }
 if(m.role==='hall116')return [mainCast[[3,10,4,11,6,7,8,9][n]]?.[0]||'chief'];
 return ['chief'];
}
let officer;
export function actor(id,x,height,pose){
 const [label,file,cols,rows,cell,aspect]=roles[id];
 const el=document.createElement('div');
 el.setAttribute('aria-label',label);el.setAttribute('role','img');
 const robe=file.startsWith('robe'), source=robe?'var(--'+file+')':'url(assets/'+file+'.webp)';
 const px=robe?cell:cell%cols/(cols-1),py=robe?0:Math.floor(cell/cols)/Math.max(1,rows-1);
 Object.assign(el.style,{position:'absolute',left:x+'%',top:'3%',height:height+'%',aspectRatio:String(aspect),transform:'translateX(-50%)',filter:'drop-shadow(-.34cqw .1cqw #fff6df) drop-shadow(.65cqw .55cqw #090910)',background:file==='cast55'?'none':source+' '+px*100+'% '+py*100+'% / '+cols*100+'% '+rows*100+'% no-repeat'});
 if(file==='cast55'){
   officer??=import('./InvestigationView.js?v=145').then(v=>v.officerPortrait());
   officer.then(url=>el.style.background='url('+url+') center top / contain no-repeat').catch(()=>el.style.background='url(assets/inspection147.webp) center/cover');
 }
 if(file==='prosecutors82'){
   sprite91(id,pose).then(canvas=>{
     if(!canvas||!el.isConnected)return;
     const copy=document.createElement('canvas');copy.width=canvas.width;copy.height=canvas.height;
     copy.getContext('2d').drawImage(canvas,0,0);copy.style.cssText='width:100%;height:100%;display:block';
     el.style.aspectRatio=String(copy.width/copy.height);el.style.background='none';el.append(copy);
   });
 }
 return el;
}
export function poster(art,m,item,tile,n,name,theme,used=new Set()){
 const main=m.role==='select',cast=castFor(m,item,tile,n).filter(id=>{
   if(used.has(id))return false;
   used.add(id);return true;
 });
 if(!cast.length)cast.push(...castFor(m,item,tile,n));
 const k=main?({0:0,1:1,2:2,3:4,4:5,5:3,6:8,7:7,8:9,9:10,10:7,11:6,15:11})[tile]:tile;
 const w=424,h=main?318:636;
 const pos=(v,size)=>100*(106*(v+.5)-50)/(size-100);
 art.className='print164';
 const color=['#ffad53','#64dbff','#ff9a82','#79e7bf','#eebc78','#ffd1a4','#97a3ff','#fe6a75','#67cef7','#dba8ff','#f58a64','#ffe095'][k%12];
 art.style.setProperty('--accent',color);
 if(art.closest('[data-slot="0"]'))art.closest('.deck149')?.style.setProperty('--foil',color);
 function layer(cls){const el=document.createElement('div');el.className=cls+'212';art.append(el);return el}
 for(const el of [layer('wash'),layer('venue')]){
  el.style.backgroundImage='url(assets/'+(main?'atlas212':'objects164')+'.webp)';
  el.style.backgroundPosition=pos(k%4,w)+'% '+pos(Math.floor(k/4),h)+'%';
  el.style.backgroundSize=w+'% '+h+'%';
 }
 layer('shade');layer('edge');
 const stars=layer('stars');
 const layout=cast.length===1?[[30,120]]:cast.length===2?[[21,117],[46,94]]:cast.length===3?[[30,110],[11,85],[52,85]]:[[24,109],[45,99],[7,80],[61,80]];
 cast.map((id,i)=>{
   const [x,h]=layout[i],file=roles[id][1];
   return actor(id,x,h*(file.startsWith('robe')?1.43:file==='execution123'?1.07:1),i===0&&main?'argument':'neutral');
 }).reverse().forEach(el=>stars.append(el));
 layer('frame');layer('serial').textContent=(main?'MODE':'FILE')+'  /  '+String(n+1).padStart(2,'0');
 const footer=document.createElement('div');footer.className='ink164';
 const heading=document.createElement('strong');heading.textContent=name;
 heading.style.fontSize=Math.min(main?8:6.3,82/Math.max(1,name.length)* (name.length>16?1.75:1))+'cqw';
 heading.style.setProperty('--phone',Math.min(10,85/Math.max(1,name.length)*(name.length>9?1.88:1))+'cqw');
 const line=document.createElement('small');line.textContent=[...cast.map(id=>roles[id][0]),theme].join('  ／  ');
 footer.append(heading,line);art.append(footer);
}
