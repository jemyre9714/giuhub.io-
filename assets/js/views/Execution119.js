export function executionBanner(select){
 const tag=select?'button':'div';
 return `<${tag} class="exec119" ${select?'data-action="openLaw97" data-arg0="4"':''}>
 <span class="staff119">${['岑知衡｜司法事務官','夏拓｜執達員','林硯｜書記官','秦霜｜法官'].map((name,i)=>`<span style="background-position:${100*i/3}% top;background-color:${['#dd307d','#f2cc16','#118dc6','#8466bc'][i]}" aria-label="${name}"></span>`).join('')}</span>
 <span class="title119"><em>09</em> 強制執行法 <small>民事執行處 ${select?'▶':''}</small></span></${tag}>`+
 (select?'':'<p>司法事務官 岑知衡　／　執達員 夏拓　／　書記官 林硯　／　法官 秦霜</p><p>模擬研討中，由夏拓代讀爭議主張。請替岑知衡選出理由與卷證，一併提出。</p>');
}
