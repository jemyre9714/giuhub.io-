// Decode each shared atlas once. Keep a copy of the pixels for software rendering.
export async function loadArt(T){
 const images=await Promise.all(['portraits49','surfaces49'].map(async name=>{
   const image=new Image();image.src=new URL('../../'+name+'.webp',import.meta.url);await image.decode();return image;
 }));
 function crop(img,x,y,w,h,cutout){
   const canvas=document.createElement('canvas');canvas.width=canvas.height=448;
   const ctx=canvas.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(img,x,y,w,h,0,0,448,448);
   const pixels=ctx.getImageData(0,0,448,448);
   if(cutout){
     const p=pixels.data;
     for(let j=0;j<p.length;j+=4){
       const spill=p[j+1]-Math.max(p[j],p[j+2]);
       if(spill>36)p[j+3]=0;
       else if(spill>8)p[j+1]-=spill;
     }
     ctx.putImageData(pixels,0,0);
   }
   return canvas;
 }
 const portraits=Array.from({length:8},(_,i)=>crop(images[0],i%4*443.5,Math.floor(i/4)*443.5,443.5,443.5,true));
 const tiles=Array.from({length:4},(_,i)=>crop(images[1],i%2*512+5,Math.floor(i/2)*512+5,502,502,false));
 function texture(canvas,n=1){
   const map=new T.CanvasTexture(canvas);
   map.colorSpace=T.SRGBColorSpace;
   map.wrapS=map.wrapT=T.RepeatWrapping;
   map.repeat.set(n,n);
   map.userData.rgba=canvas.getContext('2d').getImageData(0,0,448,448).data;
   return map;
 }
 const cache=new Map();
 function surface(color,w,d){
   const tile=({[0x897862]:0,[0xb69977]:0,[0x776657]:1,[0x998571]:1,[0x706256]:1,[0x346477]:2,[0x345665]:2,[0x834936]:3,[0x945d42]:3})[color];
   if(tile===undefined)return;
   const n=Math.max(1,Math.round(Math.max(w,d)/(tile===0?4:5)));
   const key=tile+'-'+n;
   if(!cache.has(key))cache.set(key,texture(tiles[tile],n));
   return cache.get(key);
 }
 return {portraits,texture,surface};
}

// Head shell with variable jaw width, recessed eyes, cheeks and a raised nose bridge.
export function sculptFace(T,head,id,art,gpu){
 const src=art.portraits[id],canvas=document.createElement('canvas');
 canvas.width=canvas.height=448;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(src,0,0);
 const map=art.texture(canvas);
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
 const segments=gpu?52:32;
 const geo=new T.PlaneGeometry(1,1,segments,segments);
 const pos=geo.attributes.position;
 const eyeline=[242,227,224,248,235,248,265][id]/448;
 const mouthY=[352,345,342,350,349,357,367][id];
 const chin=[419,416,414,411,429,427,429][id]/448;
 const bump=(x,y,a,b)=>Math.exp(-(x*x/a/a+y*y/b/b));
 for(let i=0;i<pos.count;i++){
   const u=geo.attributes.uv.getX(i)-.5,v=1-geo.attributes.uv.getY(i);
   const jaw=Math.max(0,(v-.63)/.37);
   const sx=u*1.06,sy=v-.49;
   const skull=Math.sqrt(Math.max(.012,1-(sx*sx*4.55+sy*sy*3.5)));
   const nasal=.027*bump(u,v-eyeline-.13,.046,.081);
   const cheek=.01*bump(Math.abs(u)-.157,v-eyeline-.09,.081,.069);
   const socket=.009*bump(Math.abs(u)-.131,v-eyeline,.075,.048);
   const z=.232*skull+nasal+cheek-socket+.046*jaw-.012;
   pos.setXYZ(i,u*.535,(chin-v)*.51-.205,z);
 }
 geo.computeVertexNormals();
 const mat=new T.MeshBasicMaterial({map,alphaTest:.52});
 mat.userData.portrait=true;
 const face=new T.Mesh(geo,mat);head.add(face);
 let previous='';
 return (time,talking,expression)=>{
   const phase=(time+id*.69)%3.74;
   const blink=phase>.055&&phase<.19&&id!==1;
   const opening=talking?Math.round(Math.abs(Math.sin(10*time))*3):0;
   const mood=expression==='happy'?1:expression==='stern'?-1:0;
   const key=[blink,opening,mood].join();
   if(previous===key)return;previous=key;
   ctx.clearRect(0,0,448,448);ctx.drawImage(src,0,0);
   if(blink){
     if(id===6){
       ctx.drawImage(art.portraits[7],106,235,240,70,106,235,240,70);
     }else if(id!==2){
       for(const x of [168,286]){
         const y=eyeline*448;
         ctx.save();ctx.beginPath();ctx.ellipse(x,y,43,19,0,0,Math.PI*2);ctx.clip();
         ctx.drawImage(src,x-44,y+21,88,7,x-44,y-21,88,42);
         ctx.strokeStyle='#311c25';ctx.lineWidth=4;
         ctx.beginPath();ctx.moveTo(x-34,y);ctx.quadraticCurveTo(x,y+13,x+34,y);ctx.stroke();ctx.restore();
       }
     }
   }
   if(opening){
     const x=[231,227,229,233,230,228,231][id];
     ctx.fillStyle='#682e36';ctx.beginPath();ctx.ellipse(x,mouthY,20+opening,opening*2.6,0,0,Math.PI*2);ctx.fill();
     ctx.fillStyle='#e88080';ctx.beginPath();ctx.ellipse(x,mouthY+opening*1.3,13,opening,0,0,Math.PI*2);ctx.fill();
   }
   if(mood){
     for(const x of [150,303]){
       const y=eyeline*448+42;
       const blush=ctx.createRadialGradient(x,y,0,x,y,40);
       blush.addColorStop(0,mood>0?'#ed456155':'#92412b33');blush.addColorStop(1,'#ff747400');
       ctx.fillStyle=blush;ctx.fillRect(x-40,y-40,80,80);
     }
   }
   map.userData.rgba=ctx.getImageData(0,0,448,448).data;
   map.needsUpdate=true;
 };
}
