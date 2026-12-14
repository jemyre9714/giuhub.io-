import test from 'node:test';
import assert from 'node:assert/strict';
import {GameModel} from '../assets/js/models/GameModel.js';
import {SCENES_MELON,SCENES_WATER,SCENE_CALC,buildCase} from '../assets/js/models/Cases.js';
import {funIds,outtakes} from '../assets/js/models/Evidence.js';
import {createInvestigation} from '../assets/js/models/InvestigationModel.js';
import {createCourtModel} from '../assets/js/models/CourtModel.js';

for (const role of ['melon','water']) {
  for (let n=-3; n<8; n++) {
    test(role+' / '+(n===-3?'主線':'案件 '+n),()=>{
      const model=new GameModel();
      model.role=role;
      if(n===-3 || n===7) model.scenes=role==='melon'?SCENES_MELON:SCENES_WATER;
      else Object.assign(model,buildCase(n,role));
      if(n===-2 || n===-1){
        assert.match(model.caseNames.melon,/原告.*漢臨/);
        assert.match(model.caseNames.water,/被告.*西瓜寮/);
        assert(model.scenes.some(scene=>scene.speaker?.includes('參加人')));
      }
      const trials=model.scenes.filter(scene=>scene.type==='trial');
      assert(trials.length>0);
      model.i=model.scenes.indexOf(trials[0]);
      model.open();
      const ids=model.recordBag;
      assert.equal(ids.length,new Set(ids).size);
      assert.deepEqual(ids.slice(-24),funIds);
      assert(funIds.includes('j_67'));
      for(const id of funIds){
        const m=Object.assign(new GameModel(),model,{trustMelon:50,trustWater:50});
        m.open();
        if(id==='j_gun'){
          assert.equal(m.pick(id).rev,'GameOver');
          assert(m.bailiffShock);
          assert.equal(m.reaction.lines[0].actor,5);
          assert.match(m.reaction.lines[0].speaker,/驚恐/);
          m.advanceReaction();
          assert(m.bailiffAnim);
          continue;
        }
        assert.equal(outtakes[id].length,4);
        assert(m.pick(id).entertainment);
        assert.equal(m.reaction.lines[0].actor,id==='j_earbuds'?3:2);
        assert(!m.reaction.lines[0].text.includes('undefined'));
        for(const i of [0,2]){
          m.advanceReaction();
          assert.equal(m.reaction.lines[m.reaction.index].actor,9+outtakes[id][i]);
        }
        m.advanceReaction();
        assert(!m.reaction);
        assert.equal(m.lives,4);
        assert.equal(m[role==='water'?'trustWater':'trustMelon'],id==='j_wig'?15:35);
        assert.equal(m.pick(id),undefined);
      }
      for(const trial of trials){
        model.i=model.scenes.indexOf(trial);
        model.open();
        const id=trial.ans[0];
        assert(model.recordBag.includes(id));
        assert(!model.evidence(id).joke);
        assert.equal(model.pick(id).ok,true);
      }
    });
  }
}

test('現場調查必須訪談、蒐證、比對正確才能結案',()=>{
  const game=createInvestigation(),s=game.state;
  game.move(1,0,[[1,8,1,1]]);
  assert.equal(s.x,0);
  for(const [stage,answer] of [0,2,1].entries()){
    assert.equal(s.site,stage);
    assert(!game.conclude(answer));
    for(const id of [stage*2,stage*2+1]){
      assert.equal(game.objective().id,id);
      assert(!game.verify(id,id));
      s.talk.add(id);
      assert(!game.objective().person);
      s.found.add(id);
      assert(game.objective().person);
      assert(!game.verify(id,id+1));
      assert(game.verify(id,id));
    }
    assert(!game.conclude((answer+1)%3));
    assert(game.conclude(answer));
  }
  assert(s.finished);
  assert.equal(s.found.size,8);
});
test('主持與審判長鏡位一致，拖曳不改寫預設值',()=>{
  for(const front of [0,1]){
    const camera=createCourtModel('?front='+front+'&view=7','');
    const initial=[...camera.goal];
    camera.zoom(0.5);
    camera.rotate(52,28);
    camera.select(4);
    assert.deepEqual(camera.goal,initial);
    assert.equal(camera.guestView,8+front);
  }
});
test('核算答案',()=>{
  const model=new GameModel();
  model.scenes=[SCENE_CALC];
  for(const [key,value] of Object.entries(SCENE_CALC.answer))model.setCalcInput(key,String(value));
  model.submitCalc();
  assert(model.res.ok);
});

test('娛樂證物重複出示，心證或耐性歸零都會退庭',()=>{
  for(const [trust,lives] of [[20,5],[90,2]]){
    const m=Object.assign(new GameModel(),{role:'melon',trustMelon:trust,lives});
    m.open();assert(m.pick('j_67').entertainment);
    while(m.reaction)m.advanceReaction();
    m.open();assert.equal(m.pick('j_67').rev,'GameOver');
    assert(m.reaction.reason);
    m.advanceReaction();
    assert(m.bailiffAnim);
  }
});

import {GameView,settings} from '../assets/js/views/GameView.js';
test('娛樂證物逐句跟拍，退庭前顯示法警驚慌特寫',()=>{
  const view=new GameView({});
  const original=settings.useCourt3D;
  try {
    for(const three of [true,false])for(const id of funIds){
      const m=Object.assign(new GameModel(),{role:'melon',trustMelon:50});
      settings.useCourt3D=three;
      m.open();
      m.pick(id);
      while(m.reaction){
        const {actor,text}=m.reaction.lines[m.reaction.index];
        view.render(m);
        const html=view.r.innerHTML;
        assert(html.includes(text));
        assert.equal(html.includes('data-action="advanceReaction"'),id!=='j_gun');
        if(three){
          const camera=createCourtModel(html.match(/court3d\.html(.*?)"/)[1],'');
          if(actor===5){
            assert(camera.mood.includes('5'));
            assert.equal(camera.goal[2],camera.seats[5][0]);
          } else if(actor>=9) assert.equal(camera.guest,actor);
          else assert.equal(camera.goal[2],actor===3?-2.8:0);
        } else assert(html.includes(actor>=9?'gallery.webp':'reactions.webp'));
        m.advanceReaction();
      }
    }
  } finally {settings.useCourt3D=original}
});

test('法警帶離動畫按案件和代理人選擇人物',()=>{
  for(const [caseNo,role,actor] of [[-2,'melon','hanlin'],[-1,'melon','hanlin'],[-2,'water','melon'],[-1,'water','melon'],[7,'melon','melon'],[7,'water','water']]){
    const m=Object.assign(new GameModel(),{caseNo,role,bailiffAnim:true,res:{reason:'退庭'},scenes:SCENES_MELON});
    const view=new GameView({});
    view.render(m);
    assert(view.r.innerHTML.includes('escort-'+actor+'.webp'));
  }
});

test('民事庭兩造相向、合議庭居中，法庭人物與鏡位對齊',()=>{
  for(const front of [0,1]){
    const {seats,presets,guestView}=createCourtModel('?front='+front,'');
    assert(seats[0][0]>0 && seats[1][0]<0 && seats[6][0]<0);
    assert(seats[3][0]<seats[2][0] && seats[2][0]<seats[4][0]);
    assert(seats[9][1]>seats[2][1] && seats[9][0]<0 && seats[10][0]>0);
    assert(seats[5][1]>seats[0][1]);
    const actors=[0,1,2,5,9,10,11,12,...(front?[6]:[])];
    const cameras=[2,3,4,5,guestView,guestView+1,guestView+2,guestView+3,8];
    actors.forEach((actor,i)=>{
      const p=presets[cameras[i]];
      assert.deepEqual([p[2],p[4]],seats[actor].slice(0,2));
    });
  }
});
