// Flat elevations in metres. Every horizontal line stays level with the room.
export function elevation(width,height,kind,trim,seed=0){
 const c=document.createElement('canvas')
 c.width=Math.min(1536,Math.round(width*112));c.height=Math.min(840,Math.round(height*112))
 const a=c.getContext('2d'),W=c.width,H=c.height
 let state=seed*139+631
 const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
 function rect(x,y,w,h,col){a.fillStyle=col;a.fillRect(x,y,w,h)}
 function grad(y,h,top,end){const g=a.createLinearGradient(0,y,0,y+h);g.addColorStop(0,top);g.addColorStop(1,end);return g}
 const wood=kind==='wood',night=kind==='night',file=kind==='file',factory=kind==='mill',dark=kind==='dark'
 const base=wood?'#58312c':night?'#21384e':file?'#27333d':factory?'#45535d':dark?'#30233e':'#cfccbb'
 const bays=Math.max(2,Math.round(width/(file?1.6:factory?3:2.65))),span=W/bays
 const top=.17*H,bottom=H*(wood?.76:.79),h=bottom-top
 rect(0,0,W,H,base)
 for(let j=0;j<bays;j++){
  const X=span*j,w=span*.84,x=X+.08*span
  rect(X,0,span-2,H,grad(0,H,'#09051c55','#110f1c00'))
  rect(X,0,4,H,'#12122166');rect(X+4,0,2,H,'#ffffff44')
  rect(x-5,top-5,w+10,h+10,'#161a29')
  if(file){
   rect(x,top,w,h,'#111827')
   for(let k=0;k<6;k++){
    const y=top+k*h/6
    for(let i=0;i<10;i++){
     const tall=(.67+rand()*.26)*h/6,Y=y+h/6-tall
     rect(x+i*w/10,Y,w/10-2,tall,['#866455','#62788a',trim,'#927d6d'][Math.floor(rand()*4)])
     rect(x+i*w/10+2,Y+6,w/10-6,tall*.23,'#e3d8be')
    }
    rect(x,y+h/6-4,w,5,'#141524')
   }
  }else if(wood||dark){
   rect(x,top,w,h,base);rect(x+6,top+6,w-12,h-12,wood?'#b08148':'#755977')
   rect(x+9,top+9,w-18,h-18,grad(top,h,wood?'#754335':'#312440',base))
   for(let i=0;i<180;i++)rect(x+10+rand()*(w-20),top+10,rand()*2,h-20,'#0e081013')
   if(j%2===0){
    const y=top+h*.57
    rect(x+w*.43,y-42,w*.14,90,'#181725');rect(x+w*.46,y-39,w*.08,69,'#ffe4ac')
    rect(x+w*.41,y+30,w*.18,5,'#d1914d')
   }
  }else{
   rect(x,top,w,h,grad(top,h,night?'#132342':factory?'#4b6276':'#7396a6',night?'#988490':factory?'#9cafaf':'#ffefd6'))
   for(let i=0;i<8;i++){
    const t=(.08+rand()*.32)*h,l=x+w*i/8
    rect(l,bottom-t,w/8,t,night?'#23314b':'#40576566')
    for(let k=0;k<t-8;k+=13)if(rand()>.48)rect(l+3,bottom-t+k+3,w/8-8,5,night?'#f6c477':'#edf4db77')
   }
   for(let i=1;i<4;i++)rect(x,top+h*i/4,w,5,'#222c3d')
   for(let i=1;i<3;i++)rect(x+w*i/3,top,6,h,'#263444')
   if(kind==='office')for(let i=0;i<9;i++)rect(x,top+i*9,w,5,'#efe4c8b0')
   rect(x-8,bottom,w+16,9,trim);rect(x-8,bottom+9,w+16,8,'#11132499')
  }
 }
 rect(0,H*.845,W,H*.155,trim);rect(0,H*.84,W,5,'#dec694');rect(0,H*.96,W,H*.04,'#121425')
 rect(0,0,W,H*.09,grad(0,H*.09,'#050417ac','#07071c00'))
 rect(0,H*.86,W,H*.14,grad(H*.86,H*.14,'#0f0c1600','#07081f88'))
 return c
}
export const lens=aspect=>Math.max(48,Math.min(67,2*Math.atan(1.08/aspect)*180/Math.PI))
