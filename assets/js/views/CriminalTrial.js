import {robes} from './PublicCast105.js';
robes.forEach((url,i)=>document.documentElement.style.setProperty('--robe'+i,'url("'+url+'")'));
import { teaching } from './Teaching.js?v=83';
const cards = [
 ['上訴人','西瓜寮開發','提出書證，反駁求償爭點','selectRole','melon'],
 ['被上訴人','第三河川局','比對契約與前案判決','selectRole','water'],
 ['返還所有物','漢臨訴西瓜寮','選擇代理人，進入返還案','openReturn'],
 ['現場調查','勘驗模式','走訪大安溪，訪談與蒐證','beginInspection'],
 ['司法官・律師','刑事訴訟法・刑法','選擇科目　›','criminalMenu']
];
export function modeCards(){
 return `<section class="select60"><header><small>THE WEIGHT OF JUSTICE　／　MODE SELECT</small><h2>選擇模式</h2></header>
 <div class="modeCards">${cards.map(([side,name,task,act,arg],i)=>`<button data-action="${act}" ${arg?'data-arg0="'+arg+'"':''}>
 <span class="art60" style="--pos:${25*i}%"></span><span class="no60">0${i+1}</span>
 <span class="label60"><small>${side}</small><strong>${name}</strong><span>${task}</span></span></button>`).join('')}<button data-action="openCivil94"><span class="art60 civilArt94"></span><span class="no60">06</span><span class="label60"><small>訴訟代理人</small><strong>民事教學</strong><span>民事訴訟法・民法</span></span></button><button data-action="openLaw97" data-arg0="1"><span class="art60 art98 "><span class="crest98"><i></i><i></i><i></i></span></span><span class="no60">07</span><span class="label60"><small>公法研習</small><strong>行政法</strong><span>行政法・警察法規</span></span></button><button data-action="openLaw97" data-arg0="3"><span class="art60 art98 ice98"><span class="crest98"><i></i><i></i><i></i></span></span><span class="no60">08</span><span class="label60"><small>違憲審查</small><strong>憲法</strong><span>基本權・憲法法庭</span></span></button></div>
 </section>`;
}

export function defenseCase(track){
 return teaching({deck:{},statutes:[],scenes:[],caseNo:'criminal',caseNames:{melon:'辯護人',water:'檢察官'},trustMelon:25,trustWater:75},track);
}



