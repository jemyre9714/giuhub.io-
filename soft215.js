// Perspective-correct triangle rasterizer for machines that disable WebGL.
// The scene, camera, geometry, UVs, hit tests and game state are shared.
export function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:false}),cache=new Map()
 let W,H,frame,depth,rgba
 function setSize(w,h){
  const k=Math.min(1,Math.sqrt(590000/(w*h)))
  W=canvas.width=Math.round(w*k);H=canvas.height=Math.round(h*k)
  frame=ctx.createImageData(W,H);rgba=new Uint32Array(frame.data.buffer);depth=new Float32Array(W*H)
 }
 function texture(map){
  if(!map)return null
  if(!cache.has(map)){
   const img=map.image,b=img.getContext('2d').getImageData(0,0,img.width,img.height)
   cache.set(map,{w:img.width,h:img.height,data:new Uint32Array(b.data.buffer)})
  }
  return cache.get(map)
 }
 function tri(a,b,c,col,tex,f){
  const iz=1/a[2],jz=1/b[2],kz=1/c[2]
  const x=W*.5+f*a[0]*iz,y=H*.5-f*a[1]*iz
  const bx=W*.5+f*b[0]*jz,by=H*.5-f*b[1]*jz,cx=W*.5+f*c[0]*kz,cy=H*.5-f*c[1]*kz
  const det=(bx-x)*(cy-y)-(by-y)*(cx-x)
  if(det>=-.00001)return
  const left=Math.max(0,Math.ceil(Math.min(x,bx,cx))),right=Math.min(W-1,Math.floor(Math.max(x,bx,cx)))
  const top=Math.max(0,Math.ceil(Math.min(y,by,cy))),bottom=Math.min(H-1,Math.floor(Math.max(y,by,cy)))
  if(left>right||top>bottom)return
  const ux=(cy-y)/det,uy=(x-cx)/det,vx=(y-by)/det,vy=(bx-x)/det
  const au=a[3]*iz,av=a[4]*iz,bu=b[3]*jz-au,bv=b[4]*jz-av,cu=c[3]*kz-au,cv=c[4]*kz-av
  for(let row=top;row<=bottom;row++){
   let u=(left-x)*ux+(row-y)*uy,v=(left-x)*vx+(row-y)*vy
   for(let i=row*W+left,last=row*W+right;i<=last;i++,u+=ux,v+=vx){
    if(u<-.000001||v<-.000001||u+v>1.000001)continue
    const d=iz+(jz-iz)*u+(kz-iz)*v
    if(d<=depth[i])continue
    let color=col
    if(tex){
     const tx=Math.min(tex.w-1,Math.max(0,((au+bu*u+cu*v)*tex.w/d)|0))
     const ty=Math.min(tex.h-1,Math.max(0,((av+bv*u+cv*v)*tex.h/d)|0))
     color=tex.data[tx+ty*tex.w]
     if((color>>>24)<102)continue
    }
    rgba[i]=color|0xff000000;depth[i]=d
   }
  }
 }
 function render(scene,cam){
  depth.fill(0);rgba.fill(0xff271527);scene.updateMatrixWorld();cam.updateMatrixWorld()
  const f=cam.projectionMatrix.elements[5]*H/2
  scene.traverseVisible(o=>{
   if(!o.isMesh)return
   let g=o.geometry,idx=g.index.array,pos=g.attributes.position.array,uv=g.attributes.uv.array
   const m=o.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld).elements,vs=[]
   let far=0
   for(let i=0,j=0;i<pos.length;i+=3,j+=2){
    const x=pos[i],y=pos[i+1],z=pos[i+2],d=-(m[2]*x+m[6]*y+m[10]*z+m[14])
    vs.push([m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],d,uv[j],1-uv[j+1]])
    far=Math.max(far,d)
   }
   if(far<cam.near)return
   const tex=texture(o.material.map),col=o.material.color.getHex()
   const normals=g.attributes.normal.array,world=o.matrixWorld.elements
   for(let i=0;i<idx.length;i+=3){
    const a=vs[idx[i]],b=vs[idx[i+1]],c=vs[idx[i+2]],near=cam.near
    if(a[2]<near&&b[2]<near&&c[2]<near)continue
    const j=idx[i]*3,nx=normals[j],ny=normals[j+1],nz=normals[j+2]
    const light=.82+.24*ny-.13*(nx*world[0]/o.scale.x+nz*world[8]/o.scale.z)
    const color=Math.min(255,(col>>16)*light)|Math.min(255,((col>>8)&255)*light)<<8|Math.min(255,(col&255)*light)<<16
    if(Math.min(a[2],b[2],c[2])>=near){tri(a,b,c,color,tex,f);continue}
    // Clip the face at the camera plane before projecting it.
    const poly=[]
    let last=c
    for(const v of [a,b,c]){
     if((v[2]>=near)!==(last[2]>=near)){
      const t=(near-last[2])/(v[2]-last[2]);poly.push(last.map((k,l)=>k+(v[l]-k)*t))
     }
     if(v[2]>=near)poly.push(v)
     last=v
    }
    for(let j=2;j<poly.length;j++)tri(poly[0],poly[j-1],poly[j],color,tex,f)
   }
  })
  ctx.putImageData(frame,0,0)
 }
 return {render,setSize,setPixelRatio(){}}
}
