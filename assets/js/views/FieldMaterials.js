// Decode each shared atlas once. Keep a copy of the pixels for software rendering.
export async function loadArt(T){
 const images=await Promise.all(['cast51','surfaces49','field51'].map(async name=>{
   const image=new Image();image.src=new URL('../../'+name+'.webp',import.meta.url);await image.decode();return image;
 }));
 function crop(img,x,y,w,h){
   const canvas=document.createElement('canvas');canvas.width=448;canvas.height=448;
   canvas.getContext('2d',{willReadFrequently:true}).drawImage(img,x,y,w,h,0,0,448,448);
   return canvas;
 }
 const cards=new Map();
 function paper(id){
   if(cards.has(id))return cards.get(id);
   const c=document.createElement('canvas');c.width=384;c.height=1024;
   const ctx=c.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(images[id<4?0:2],id%4*384,0,384,1024,0,0,384,1024);
   const img=ctx.getImageData(0,0,384,1024),p=img.data;
   for(let i=0;i<p.length;i+=4){
     const spill=p[i+1]-Math.max(p[i],p[i+2]);
     if(spill>35)p[i+3]=0;
     else if(spill>0)p[i+1]-=spill;
   }
   ctx.putImageData(img,0,0);
   const mask=document.createElement('canvas');mask.width=c.width;mask.height=c.height;
   const mc=mask.getContext('2d');mc.drawImage(c,0,0);
   mc.globalCompositeOperation='source-in';mc.fillStyle='#fff4da';mc.fillRect(0,0,384,1024);
   ctx.globalCompositeOperation='destination-over';
   for(let i=0;i<16;i++)ctx.drawImage(mask,4*Math.cos(i*Math.PI/8),4*Math.sin(i*Math.PI/8));
   const map=texture(c);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;cards.set(id,map);
   return map;
 }
 const tiles=Array.from({length:4},(_,i)=>crop(images[1],i%2*512+5,Math.floor(i/2)*512+5,502,502));
 function texture(canvas,n=1){
   const map=new T.CanvasTexture(canvas);
   map.colorSpace=T.SRGBColorSpace;
   map.wrapS=map.wrapT=T.RepeatWrapping;
   map.repeat.set(n,n);
   map.userData.rgba=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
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
 return {paper,surface};
}

