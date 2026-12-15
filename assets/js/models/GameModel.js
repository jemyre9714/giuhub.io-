import { ALL_EVIDENCE, recordIds, galleryRoles, outtakes } from './Evidence.js?v=39';
export const ESCORT_DURATION = 2600;
export class GameModel {
  constructor(emit = () => {}) {
    this.emit = emit;
    this.i = 0;
    this.score = 0;
    this.lives = 5;
    this.bag = false;
    this.recordReadOnly = false;
    this.switchRecordTab('evidence');
    this.res = null;
    this.role = null;
    this.scenes = [];
    this.charPopup = null;
    this.pressPopup = null;
    this.gameover = false;
    this.bailiffAnim = false;
    this.statementIdx = 0;
    this.rulingFiles = false;
    this.rulingSide = null;
    this.rulingIndex = null;
    this.rulingFeedback = '';
    this.pressedSet = new Set();
    this.calcInput = {
      qty: '',
      price: '',
      cost: ''
    };
    this.bailiffShock = false;
    this.isDanger = false;
    this.effect = null;
    this.deskItem = null;
    this.trustMelon = 50;
    this.trustWater = 50;
    this.trustChange = null;
    this.trustChangeColor = null;
  }
  get cur() {
    return this.scenes[this.i];
  }
  open(readOnly = false) {
    if (this.reaction || this.bailiffAnim || this.gameover) return;
    this.bag = true;
    this.recordReadOnly = readOnly;
    this.switchRecordTab(this.caseNo==='criminal'?({cases:'practice',theory:'theory'}[this.track]||this.cur.record.tabs[0]):'evidence');
    this.charPopup = null;
    this.pressPopup = null;
    this.effect = null;
    this.trustChange = null;
  }
  closeBag() {
    this.bag = false;
    this.recordReadOnly = false;
  }
  navStatement(dir) {
    const s = this.cur;
    const statements = s?.statements ?? s?.ruling?.statements;
    if (!statements) return;
    const len = statements.length;
    this.statementIdx = (this.statementIdx + dir + len) % len;
    this.emit('sound', 'blip', 620);
  }
  jumpStatement(idx) {
    const s = this.cur;
    if (!s || !s.statements) return;
    this.statementIdx = Math.max(0, Math.min(s.statements.length - 1, idx));
    this.emit('sound', 'blip', 620);
  }
  pressStatement() {
    const s = this.cur;
    if (!s || !s.statements) return;
    const st = s.statements[this.statementIdx];
    const key = `${this.i}_${this.statementIdx}`;
    const isFirstPress = !this.pressedSet.has(key);
    if (isFirstPress) {
      this.pressedSet.add(key);
      if (this.role === 'melon') {
        this.trustMelon = Math.min(95, this.trustMelon + 3);
        this.trustWater = Math.max(5, this.trustWater - 3);
        this.trustChange = '詰問突破 +3%';
        this.trustChangeColor = 'var(--green)';
      } else if (this.role === 'water') {
        this.trustWater = Math.min(95, this.trustWater + 3);
        this.trustMelon = Math.max(5, this.trustMelon - 3);
        this.trustChange = '詰問突破 +3%';
        this.trustChangeColor = 'var(--red)';
      }
    }
    this.emit('sound', 'holdIt', this.role);
    this.triggerBurst('待った！', 'burst-holdit');
    this.pressPopup = {
      step: 0,
      statementIdx: this.statementIdx,
      mySpeaker: this.caseNames?.[this.role] || (this.role === 'melon' ? '上訴人西瓜寮訴訟代理人' : '被上訴人水利局訴訟代理人'),
      myAvatar: this.role === 'melon' ? 'melon_point' : 'water_point',
      myColor: this.role === 'melon' ? 'var(--green)' : 'var(--red)',
      pressQ: st.pressQ,
      oppSpeaker: s.speaker,
      oppAvatar: this.role === 'melon' ? 'water' : 'melon',
      oppColor: this.role === 'melon' ? 'var(--red)' : 'var(--green)',
      pressA: st.pressA,
      contradictionHint: st.contradictionHint
    };
  }
  advancePressPopup() {
    if (!this.pressPopup) return;
    if (this.pressPopup.step === 0) {
      this.pressPopup.step = 1;
      this.emit('sound', 'blip', 480);
    } else {
      this.pressPopup = null;
    }
  }
  triggerBurst(text, cls) {
    this.emit('burst', text, cls);
  }
  switchRecordTab(tab) {
    const pack=this.caseNo==='criminal' ? this.cur.record : null;
    this.recordTab=pack && !pack.tabs.includes(tab) ? pack.tabs[0] : tab;
    this.selectedSlot=0;
    this.recordBag=pack ? pack.groups[this.recordTab] : recordIds(this.deck);
  }
  evidence(id) {
    if (!this.deck || ALL_EVIDENCE[id]?.joke) return ALL_EVIDENCE[id];
    return this.deck[id];
  }
  shiftRulingTrust(points) {
    const direction = this.rulingSide === 'melon' ? 1 : -1;
    this.trustMelon = Math.max(0, Math.min(100, this.trustMelon + points * direction));
    this.trustWater = 100 - this.trustMelon;
  }
  evaluateRuling(file) {
    const {
      ruling
    } = this.cur;
    this.rulingFiles = false;
    if (this.statementIdx === ruling.target && file === ruling.evidence) {
      this.res = {
        ok: true,
        type: 'strong'
      };
      this.shiftRulingTrust(25);
      this.rulingFeedback = `異議成立！${ruling.impact}`;
      this.emit('sound', 'objection', this.rulingSide);
      this.triggerBurst('異議！', 'burst-objection');
    } else {
      this.lives--;
      this.shiftRulingTrust(-10);
      this.rulingFeedback = this.lives ? (this.statementIdx === ruling.target ? '這句有矛盾，請換一份卷證。' : '這句並非矛盾所在。') + ruling.statements[this.statementIdx][1] : '舉證機會用盡。重新詰問即可再挑戰本關。';
      this.emit('sound', 'penalty');
    }
  }
  pick(id) {
    if(this.reaction || this.bailiffAnim || this.gameover || this.recordReadOnly || !this.bag) return;
    const s = this.cur;
    const ev = this.evidence(id);
    if (!ev || (ev.reading && !s.ans?.includes(id)) || !this.recordBag.includes(id)) return;
    this.closeBag();
    if (ev.joke) return this.presentNovelty(ev);
    this.trustChange = null;
    const defense = this.caseNo==='criminal';
    // In teaching mode, browsing a different sentence must not invalidate a correct citation.
    if (s.ans?.includes(id)) {
      if (defense) this.statementIdx = s.target;
      this.score += 10;
      this.res = {
        ok: true,
        fb: defense ? `「${ev.name}」反駁第 ${s.target+1} 句「${s.statements[s.target].text}」。${s.fbOk}` : s.fbOk,
        line: s.success,
        type: 'strong'
      };
      this.emit('sound', 'objection', this.role);
      this.triggerBurst('異議あり！', 'burst-objection');
      if (this.role === 'melon') {
        this.trustMelon = Math.min(95, this.trustMelon + 20);
        this.trustWater = Math.max(5, this.trustWater - 20);
        this.trustChange = '心證逆轉 +20%';
        this.trustChangeColor = 'var(--green)';
        this.charPopup = {
          speaker: this.caseNames?.melon || '上訴人西瓜寮訴訟代理人',
          text: s.success,
          avatarKey: 'melon_point',
          color: 'var(--green)'
        };
      } else if (this.role === 'water') {
        this.trustWater = Math.min(95, this.trustWater + 20);
        this.trustMelon = Math.max(5, this.trustMelon - 20);
        this.trustChange = '心證逆轉 +20%';
        this.trustChangeColor = 'var(--red)';
        this.charPopup = {
          speaker: this.caseNames?.water || '被上訴人水利局訴訟代理人',
          text: s.success,
          avatarKey: 'water_point',
          color: 'var(--red)'
        };
      }
    } else {
      this.lives--;
      this.emit('sound', 'penalty');
      this.res = {
        ok: false,
        retry: true,
        fb: defense ? `你選了「${ev.name}」。${s.fbNg} 建議先查看「${this.deck[s.ans[0]].name}」，再對照第 ${s.target+1} 句。` : s.fbNg,
        type: 'weak'
      };
      if (this.role === 'melon') {
        this.trustMelon = Math.max(0, this.trustMelon - 10);
        this.trustWater = Math.min(100, this.trustWater + 10);
        this.trustChange = '舉證失誤 -10%';
        this.trustChangeColor = 'var(--red)';
      } else if (this.role === 'water') {
        this.trustWater = Math.max(0, this.trustWater - 10);
        this.trustMelon = Math.min(100, this.trustMelon + 10);
        this.trustChange = '舉證失誤 -10%';
        this.trustChangeColor = 'var(--red)';
      }
      if(this.lives<=0 && this.caseNo==='criminal'){this.gameover=true;return this.res}
      if (this.lives <= 0) return this.dismiss('合議庭耐性已耗盡');
    }
    return this.res;
  }

  dismiss(reason) {
    this.res = {ok:false, rev:'GameOver', reason};
    this.charPopup = this.pressPopup = null;
    this.bailiffAnim = true;
    setTimeout(() => {
      this.bailiffAnim = false;
      this.gameover = true;
      this.emit('change');
    }, ESCORT_DURATION);
    return this.res;
  }

  beginReaction(ev, reason = '') {
    const replies = {
      j_67:'六、七？書記官，先別翻卷。他又在比手勢了。',
      j_melon:'傳西瓜寮到庭，誰把西瓜切好了？',
      j_tea:'代理人，請回答甜度跟本案有什麼關係。',
      j_truck:'車子先停在桌上。你要證明的是哪一趟清運？',
      j_sand:'先別倒！上回書記官清鍵盤清了一下午。',
      j_duck:'請證人回答……代理人，別再捏那隻鴨子了。',
      j_stamp:'印章先放下。本庭還沒宣判！',
      j_noodle:'聲請休庭三分鐘？你是不是已經加熱水了？',
      j_calc:'算式呢？只讓我看結果，難道要我問計算機？',
      j_rain:'本庭問的是當天的天候，你現在撐傘做什麼？'
    };
    const [speaker, text] = (typeof ev.joke === 'string' ? ev.joke : '審判長：'+replies[ev.id]).split(/：(.*)/s);
    const actor = ev.danger ? 5 : ev.id === 'j_earbuds' ? 3 : 2;
    const lines = [{speaker, text, actor}];
    if (!reason) {
      const pairs = outtakes[ev.id];
      for (const i of [0,2]) {
        const k = pairs[i];
        lines.push({speaker:galleryRoles[k][0], text:pairs[i+1], actor:9+k});
      }
    }
    this.reaction = {id:ev.id, lines, index:0, reason};
    this.bailiffShock = actor === 5;
    this.effect = ev.effect || 'shake';
    if (reason) return this.res = {ok:false, rev:'GameOver', reason};
    return {entertainment:true};
  }
  advanceReaction() {
    const r = this.reaction;
    if (!r) return;
    this.effect = null;
    this.bailiffShock = false;
    if (++r.index < r.lines.length) return;
    this.reaction = null;
    if (r.reason) this.dismiss(r.reason);
  }

  presentNovelty(ev) {
    this.emit('sound','penalty');
    if (ev.danger) return this.beginReaction(ev,'出示法警的手槍，審判長命令立即退庭');
    const cost = ev.fatal ? 35 : 15;
    const mine = this.role === 'water' ? 'trustWater' : 'trustMelon';
    const other = mine === 'trustWater' ? 'trustMelon' : 'trustWater';
    this.lives--;
    this[mine] = Math.max(0,this[mine]-cost);
    this[other] = Math.min(100,this[other]+cost);
    this.trustChange = '心證受損 −'+cost+'%';
    this.trustChangeColor = 'var(--red)';
    if(this.lives<=0 || !this[mine])return this.beginReaction(ev,this.lives<=0?'合議庭耐性已耗盡':'我方心證已歸零');
    return this.beginReaction(ev);
  }

  closeCharPopup() {
    this.charPopup = null;
    if (!this.res || this.res.rev !== 'GameOver') {
      this.emit('change');
    }
  }
  setCalcInput(type, val) {
    this.calcInput[type] = val;
  }
  submitCalc() {
    const ans = this.cur.answer;
    const userQty = parseFloat(this.calcInput.qty.replace(/,/g, ''));
    const userPrice = parseFloat(this.calcInput.price.replace(/,/g, ''));
    const userCost = parseFloat(this.calcInput.cost.replace(/,/g, ''));
    const isCorrect = userQty === ans.qty && userPrice === ans.price && userCost === ans.cost;
    this.emit('sound', 'gavel');
    if (isCorrect) {
      this.score += 10;
      this.res = {
        ok: true
      };
    } else {
      this.res = {
        ok: false
      };
    }
  }
  next() {
    if (this.i < this.scenes.length - 1) {
      this.i++;
      this.lives = 5;
      this.bag = false;
      this.res = null;
      this.charPopup = null;
      this.pressPopup = null;
      this.effect = null;
      this.deskItem = null;
      this.bailiffAnim = false;
      this.gameover = false;
      this.bailiffShock = false;
      this.isDanger = false;
      this.statementIdx = 0;
      this.calcInput = {
        qty: '',
        price: '',
        cost: ''
      };
      this.trustChange = null;
      this.emit('sound', 'blip', 600);
    }
  }
}

