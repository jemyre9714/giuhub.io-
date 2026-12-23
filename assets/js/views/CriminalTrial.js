import {robes} from './PublicCast107.js';
robes.forEach((url,i)=>document.documentElement.style.setProperty('--robe'+i,'url("'+url+'")'));
import { teaching } from './Teaching.js?v=156';
const cards = [
 ['上訴人','西瓜寮開發','提出書證，反駁求償爭點','selectRole','melon'],
 ['被上訴人','第三河川局','比對契約與前案判決','selectRole','water'],
 ['返還所有物','漢臨訴西瓜寮','選擇代理人，進入返還案','openReturn'],
 ['現場調查','勘驗模式','走訪大安溪，訪談與蒐證','beginInspection'],
 ['辯護人','刑事訴訟法','偵查與審判程序','criminalMenu','procedure'],
 ['檢察官','刑法','犯罪成立與刑事責任','criminalMenu','penal'],
 ['民事實體法','民法','權利與責任','openCivil94','1'],
 ['民事程序法','民事訴訟法','起訴與證明','openCivil94','0']
];
export function modeCards(){
 return `<section class="select60"><header><small>THE WEIGHT OF JUSTICE　／　MODE SELECT</small><h2>選擇模式</h2></header>
 <div class="modeCards">${cards.map(([side,name,task,act,arg],i)=>`<button data-action="${act}" ${arg?'data-arg0="'+arg+'"':''}>
 <span class="art60 ${['','','return155','','','penal155','civilArt94','proc155'][i]}" style="--pos:${25*i}%"></span><span class="no60">0${i+1}</span>
 <span class="label60"><small>${side}</small><strong>${name}</strong><span>${task}</span></span></button>`).join('')}<button data-action="openLaw97" data-arg0="1"><span class="art60 art98 "><span class="crest98"><i></i><i></i><i></i></span></span><span class="no60">09</span><span class="label60"><small>公法研習</small><strong>行政法</strong><span>行政法・警察法規</span></span></button><button data-action="openLaw97" data-arg0="3"><span class="art60 art98 ice98"><span class="crest98"><i></i><i></i><i></i></span></span><span class="no60">10</span><span class="label60"><small>違憲審查</small><strong>憲法</strong><span>基本權・憲法法庭</span></span></button></div>
 </section>`;
}

export function defenseCase(track){
 return teaching({deck:{},statutes:[],scenes:[],caseNo:'criminal',caseNames:{melon:'辯護人',water:'檢察官'},trustMelon:25,trustWater:75},track);
}



