export function executionBanner(select){
 const tag=select?'button':'div';
 return `<${tag} class="exec119" ${select?'data-action="openLaw97" data-arg0="4"':''}>
 <span class="staff119"></span><span class="title119"><em>09</em> 強制執行法 <small>民事執行處 ${select?'▶':''}</small></span></${tag}>`+
 (select?'':'<button class="field122" data-action="openField122"><b>查封現場　›</b><br>3D 調查　／　5 處現場・15 件任務</button><p>司法事務官 岑知衡　／　執達員 夏拓　／　書記官 林硯　／　法官 秦霜</p><p>模擬研討中，由夏拓代讀爭議主張。請替岑知衡選出理由與卷證，一併提出。</p>');
}
export function openField122(){
 const d=document.createElement('dialog');
 d.className='scene122';
 d.innerHTML='<iframe src="assets/field/index.html" title="查封現場"></iframe><button class="scene122-close" type="button" aria-label="關閉查封現場，返回強制執行法章節">✕ 返回章節</button>';
 const close=e=>{if(e.origin===location.origin&&e.source===d.firstChild.contentWindow&&e.data==='closeField122')d.close()};
 window.addEventListener('message',close);
 d.lastElementChild.onclick=()=>d.close();
 d.onclose=()=>{window.removeEventListener('message',close);d.remove()};
 document.body.append(d);d.showModal()
}
