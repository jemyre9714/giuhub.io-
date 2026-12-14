// Camera-facing paper standees. Rotate the card about its foot, not the image.
export function makeAvatar(T,id,gpu,art){
 const root=new T.Group();
 const height=[2.02,2.05,1.98,1.92,2.08,1.95,1.94][id];
 const front=art.paper(id),back=id===6?art.paper(7):front;
 const mat=new T.MeshBasicMaterial({map:front,alphaTest:.44,side:T.DoubleSide});
 mat.userData.portrait=true;
 const card=new T.Mesh(new T.PlaneGeometry(height*3/8,height),mat);
 card.position.y=height*.48;card.castShadow=true;
 const pivot=new T.Group();pivot.add(card);root.add(pivot);
 const shadow=new T.Mesh(new T.CircleGeometry(1,28),new T.MeshBasicMaterial({color:0x382d35,transparent:true,opacity:.52}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.042;shadow.scale.set(.337,.164,1);root.add(shadow);
 function pose(time,walk,active,speaking,mood,preview,orbit){
   const reverse=id===6&&(!preview||Math.cos(orbit)<0);
   mat.map=reverse?back:front;
   pivot.rotation.y=preview?Math.asin(Math.sin(orbit))*.9:0;
   pivot.rotation.z=active?.038*Math.sin(walk):speaking?(mood==='stern'?-.044:.012*Math.sin(time*4)):0;
   pivot.position.y=active?.051*Math.abs(Math.sin(walk)):0;
   pivot.scale.setScalar(speaking?1.018+.008*Math.sin(time*7):1);
   shadow.visible=!preview;
 }
 return {id,root,pose};
}
