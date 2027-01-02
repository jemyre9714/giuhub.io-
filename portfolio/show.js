const $=s=>document.querySelector(s)
const menu=$('#menu'),toggle=$('#toggle')
function openMenu(on){menu.classList.toggle('open',on);toggle.setAttribute('aria-expanded',String(on));toggle.textContent=on?'關閉　×':'選單　☰'}
toggle.onclick=()=>openMenu(!menu.classList.contains('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a'))openMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)})
const panels=[$('#plot').innerHTML,$('#second').innerHTML]
const pictures=[[['zero','唐禾與紅色皮箱'],['rail','凌晨一點的石橋站與唐禾']],[['harbor','夏拓與確定判決主文'],['office','岑知衡與兩份債權']]]
let story=0,frame=0
function render(){const [file,label]=pictures[story][frame];$('#scene').src=file+'.jpg';$('#scene').alt=label;$('#cap').textContent='0'+(frame+1)+' / 02　'+label}
const tabs=document.querySelectorAll('[data-story]')
tabs.forEach((btn,i)=>btn.onclick=()=>{tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));story=i;frame=0;$('#plot').innerHTML=panels[story];render()})
$('#next').onclick=$('#prev').onclick=()=>{frame=1-frame;render()}
$('.shot').onclick=()=>{const img=$('dialog img');img.src=$('#scene').src;img.alt=$('#scene').alt;$('dialog').showModal()}
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()}
function scrub(){let n=Number($('#scrub').value),t=n/100,x=112+260*t-6*t*t,y=199-608*t+584*t*t
$('#ball').setAttribute('transform','translate('+x+' '+y+')')
$('#frame').textContent='第 '+n+' 格　／　'+(x>209&&x<272?'球被遮擋，遮擋區內的位置為推估值。':'此格可觀察球的位置。')}
$('#scrub').oninput=scrub;scrub()
const links=[...menu.querySelectorAll('a')]
function active(){const a=links.filter(l=>$(l.hash).getBoundingClientRect().top<innerHeight*.38).pop();links.forEach(l=>l.classList.toggle('on',l===a))}
addEventListener('scroll',active,{passive:true});active()
