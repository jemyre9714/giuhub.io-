import { createInvestigation, sites, files, cast, points, cases, links, summaries, stories, exchanges, details, clamp } from '../models/InvestigationModel.js';
import { createInvestigationView } from '../views/InvestigationView.js';
const model = createInvestigation();
const {
  state,
  complete,
  done,
  cleared,
  pending,
  hit
} = model;
const view = createInvestigationView(model, {
  advance,
  walk,
  show
});
const {
  c,
  panel,
  menu,
  draw,
  renderPanel
} = view;
const $ = s => document.querySelector(s);
function leave() {
  if (parent !== window && parent.showRoleSelect) parent.showRoleSelect();else location.href = './index.html';
}
function enter(i) {
  move(i);
  if (state.visited.has(i) || cleared(i)) return;
  state.visited.add(i);
  let [title, text, go] = stories[i];
  show('opening', '大安溪　／　第 ' + (i + 1) + ' 幕', title, text, [[go, () => talk(i * 2)], ['自由探索', walk]]);
}
function inspect(i, detail = false) {
  if (state.found.has(i)) return read(i);
  state.inspectId = i;
  const [description, label, answer, collect] = details[i];
  show('inspect', '現場特寫　／　' + sites[state.site], points[state.site][i % 2], detail ? answer : description, [[collect, () => read(i)], [detail ? '再看一次' : label, () => inspect(i, !detail)], ['離開', walk]]);
}
function reply(i, line, pose, options) {
  state.who = i;
  state.reaction = pose;
  state.focusAt = state.T;
  show('talk', cast[i][1] + '　／　劇情演繹', cast[i][0], line, [...options, ['結束詢問', walk]]);
}
function aside(i) {
  const x = exchanges[i];
  reply(i, x[4], i % 2 ? 2 : 1, [['回到原來的問題', () => talk(i, done(i) ? 1 : state.asked.has(i * 2) ? 0 : -1)]]);
}
function counter(i) {
  const k = i ^ 1;
  const responses = ['你聽到的是追加那堆的經過。要核對目錄，看看我的簽名旁邊。', '他是十一點三十五分接受訊問。把那個時間寫在十一點的筆錄旁邊看看。', '保管單記的是接管。桌上這份契約才是後來標售的資料。', '她說的是得標人的契約。你手上的保管單比那早了一個多月。', '別把兩批砂石混為一談。漢臨請求返還剩餘土石，結果跟那三十萬不同。', '你聽到了吧？發函停運和漢臨後來接管，是兩件事。'];
  reply(k, responses[i], 2, [[done(k) ? '比對兩份卷證' : '接著問' + cast[k][0], done(k) ? () => compare() : () => talk(k)]]);
}
function objective() {
  let i = state.site * 2 + (done(state.site * 2) ? 1 : 0),
    j = i % 2;
  if (cleared(state.site)) {
    const k = pending();
    return [complete() ? '整理八份卷證' : '前往' + sites[k], complete() ? () => quiz(0) : () => enter(k), -1];
  }
  if (!state.asked.has(i * 2)) return ['詢問' + cast[i][0], () => talk(i), j];
  if (!state.found.has(i)) return ['調查' + points[state.site][j], () => seek(i), j + 2];
  return ['向' + cast[i][0] + '出示卷證', () => present(i), j];
}
function updateGoal() {
  const [label, fn, index] = objective();
  state.beacon = index;
  view.renderGoal(label, fn);
}
function seek(i) {
  walk();
  locate(i % 2 + 2);
  state.beacon = i % 2 + 2;
  $('#next').textContent = '查看' + points[state.site][i % 2];
  $('#mission').onclick = () => inspect(i);
}
function compare(retry = false) {
  const pairs = [['筆錄列兩堆，目錄卻有三堆。哪個解釋符合兩份文件？', '筆錄完成後，追加門口左側土石', '三堆從一開始就列在筆錄裡', '注意筆錄的製作時間，以及目錄上「兩」改「參」的痕跡。'], ['西瓜寮得標當天，可以直接清運嗎？', '可以，得標就代表已經點交', '還要等現場點交與作業計畫核定', '把 8 月 14 日得標、28 日點交和 30 日核定依序排列。'], ['剩下的土石為何先停運，後來又交給漢臨？', '河川局先通知停運，漢臨後來起訴', '法院先點交，河川局才通知停運', '比較民國 91 年 9 月的函文與 92 年 10 月的執行日期。']][state.site];
  const a = state.site * 2;
  show('file', '關鍵推理　／　' + files[a][0] + ' × ' + files[a + 1][0], pairs[0], retry ? pairs[3] : '根據剛才的詢問與卷證，選出合理的解釋。', [[pairs[1], state.site === 1 ? () => compare(true) : report], [pairs[2], state.site === 1 ? report : () => compare(true)], ['回現場核對', walk]]);
}
function report() {
  show('file', '調查筆記　／　' + sites[state.site], cases[state.site], summaries[state.site], [[objective()[0], objective()[1]], ['觀看事件重現', play], ['留在現場', walk]], 2 * state.site + 1);
}
function source() {
  show('list', '調查手冊　／　資料來源', '案卷與演出', '依臺中高分院 102 年重上更（一）字第 25 號第 12–15、18 頁及 107 年重上更三字第 17 號不爭執事項改寫。承辦人、清運領班與公司代表是為串連案情設計的職務角色。對話、表情及文件放置位置為遊戲演出，非逐字證詞。', [['返回手冊', book], ['繼續調查', walk]]);
}
function show(kind, tag, title, body, opts, doc = -1) {
  if (kind !== 'film') state.film = -1;
  state.mode = kind;
  state.keys = {};
  state.drag = null;
  renderPanel(kind, tag, title, body, opts, doc);
}
function walk() {
  updateGoal();
  state.mode = 'walk';
  view.renderWalk();
  state.who = -1;
  state.film = -1;
  state.reaction = false;
  state.drag = null;
  state.mx = state.my = -1;
  state.keys = {};
  state.scanEnd = 0;
}
function move(i) {
  state.site = i;
  state.pan = state.zoom = 0;
  walk();
  state.intro = state.T + 3;
}
function maps() {
  show('list', '移動　／　大安溪', '選擇調查地點', '', [...sites.map((s, i) => [(i === state.site ? '目前　' : '') + s + ([0, 1].every(j => state.asked.has(4 * i + 2 * j)) ? '　✓' : ''), () => enter(i)]), ['返回', walk]]);
  panel.className = 'wide map';
}
function read(i, fromBook = false) {
  const fresh = model.collect(i);
  const options = fromBook ? [['返回手冊', book]] : i < 6 && !done(i) ? [[state.asked.has(i * 2) ? '向' + cast[i][0] + '出示卷證' : '詢問' + cast[i][0], () => state.asked.has(i * 2) ? present(i) : talk(i)], ['繼續搜索', walk]] : [['繼續調查', walk]];
  show('file', fresh ? '取得卷證　／　已收進手冊' : '卷證回顧', files[i][0], (fresh && i < 6 ? links[i] + ' ' : '') + files[i][1], options, i);
}
function talk(i, q = -1) {
  if (state.who !== i) state.focusAt = state.T;
  state.who = i;
  state.reaction = q === 1;
  let [name, job, a, b, key, d, e] = cast[i];
  const bonus = model.question(i, q);
  let next = state.asked.has(i * 2 + 1) ? [d, () => talk(i, 1)] : state.found.has(key) ? ['出示卷證', () => present(i)] : ['前往' + points[state.site][i % 2], () => seek(i)];
  let opts = state.asked.has(i * 2) ? [next] : [];
  if (q !== 0) opts.unshift([a, () => talk(i, 0)]);
  if (q === 1) opts = cleared(state.site) ? [['比對兩份卷證', () => compare()]] : [[objective()[0], objective()[1]]];
  const x = exchanges[i];
  if (q === 1) opts.push(['請' + cast[i ^ 1][0] + '回應這點', () => counter(i)]);
  opts.push([x[3], () => aside(i)]);
  reply(i, q < 0 ? (state.found.has(i) ? '你手上那份「' + files[i][0] + '」，正好可以核對。' : '') + x[0] : q === 0 ? x[1] : x[2] + (i >= 4 ? '　〔取得 ' + files[bonus][0] + '〕' : ''), q < 0 ? 0 : q === 0 ? 2 : 1, opts);
}
function present(i, wrong = false) {
  state.who = i;
  if (wrong) return reply(i, exchanges[i][5], 1, [['重新選擇卷證', () => present(i)]]);
  show('list', '出示卷證　／　' + cast[i][0], cast[i][5], wrong ? '再看一次。' + files[i][2] : '從手冊挑一份能支持追問的資料。', [...[...state.found].map(n => [files[n][0], () => n === cast[i][4] ? talk(i, 1) : present(i, true)]), ['返回', () => talk(i, 0)]]);
}
function book() {
  show('list', '勘驗手冊　／　詢問 ' + state.asked.size + ' / 12', '卷證　' + state.found.size + ' / 8', complete() ? '已可整理全部卷證。' : '每處調查兩件物品，向兩位人物出示對應卷證。', [...[...state.found].map(i => [files[i][0], () => read(i, true)]), complete() ? ['開始推理', () => quiz(0)] : ['追蹤下一個目標', hint], ['案卷來源', source], ['返回', walk]]);
}
function hint() {
  for (let i = 0; i < 6; i++) if (!state.asked.has(i * 2 + 1)) {
    move(i >> 1);
    locate(i % 2 + (state.asked.has(i * 2) && !state.found.has(i) ? 2 : 0));
    return;
  }
  quiz(0);
}
function quiz(n, wrong = false) {
  if (n === 8) {
    show('list', '調查完成', '大安溪事件', '扣押、保管與點交的經過已核對。已清運和未清運的土石分屬兩件返還訴訟。', [['返回選單', leave], ['繼續調查', walk]]);
    return;
  }
  show('test', '比對卷證　' + (n + 1) + ' / 8', files[n][2], wrong ? '這份資料與問題不符，請再核對。' : '選擇支持答案的卷證。', [...[3, 5, 1, 6, 0, 4, 7, 2].map(i => [files[i][0], () => i === n ? quiz(n + 1) : quiz(n, true)]), ['返回手冊', book]]);
}
function play() {
  walk();
  state.film = state.T;
  state.step = -1;
}
function locate(j) {
  state.zoom = 0;
  state.pan = j < 2 ? 0 : (j === 2 ? -1 : 1) * .98;
  state.scanEnd = state.T + 5;
  state.intro = 0;
  state.mx = state.my = -1;
}
function scan() {
  state.scanEnd = state.T + 3;
  state.intro = 0;
}
function interact(j) {
  if (state.mode !== 'walk' || j < 0) return;
  if (j === 4) maps();else if (j < 2) talk(state.site * 2 + j);else inspect(state.site * 2 + j - 2);
}
$('#scan').onclick = scan;
$('#book').onclick = () => complete() ? quiz(0) : book();
$('#map').onclick = maps;
$('#exit').onclick = leave;
$('#more').onclick = () => menu.hidden = !menu.hidden;
$('#replay').onclick = play;
$('#center').onclick = () => move(state.site);
$('#help').onclick = () => show('list', '操作說明', '調查現場', '拖曳環視，方向鍵或 WASD 移動，點人物或物件調查。空白鍵掃描，Esc 返回。角色台詞、表情及物件位置為劇情示意，問答依臺中高分院 102 年重上更（一）字第 25 號第 12–15、18 頁及 107 年重上更三字第 17 號不爭執事項改寫。', [['返回', walk]]);
function pointer(e) {
  let r = c.getBoundingClientRect();
  state.mx = e.clientX - r.left;
  state.my = e.clientY - r.top;
}
c.onpointerdown = e => {
  if (!menu.hidden) {
    menu.hidden = true;
    return;
  }
  if (state.mode !== 'walk') return;
  pointer(e);
  state.drag = [state.mx, state.my, state.pan, state.zoom];
  c.setPointerCapture(e.pointerId);
};
c.onpointermove = e => {
  pointer(e);
  if (state.drag) {
    state.pan = clamp(state.drag[2] + (state.drag[0] - state.mx) * 2 / state.W, -1, 1);
    state.zoom = clamp(state.drag[3] + (state.drag[1] - state.my) / state.H);
  }
};
c.onpointerup = e => {
  pointer(e);
  if (state.drag && Math.hypot(state.mx - state.drag[0], state.my - state.drag[1]) < 8) {
    let j = hit(state.mx, state.my);
    if (state.marker && state.marker[2] && Math.hypot(state.mx - state.marker[0], state.my - state.marker[1]) < 21) locate(state.beacon);else if (j >= 0) interact(j);else scan();
  }
  state.drag = null;
};
c.onpointercancel = c.onpointerleave = () => {
  state.drag = null;
  state.mx = state.my = -1;
};
const key = e => ({
  ArrowLeft: 'a',
  ArrowRight: 'd',
  ArrowUp: 'w',
  ArrowDown: 's'
})[e.key] || e.key.toLowerCase();
window.onkeydown = e => {
  if (e.key === 'Escape') {
    walk();
    return;
  }
  if (state.mode !== 'walk' || !menu.hidden || e.target.tagName === 'BUTTON' && ['Enter', ' '].includes(e.key)) return;
  if (['a', 'w', 's', 'd'].includes(key(e))) {
    e.preventDefault();
    state.keys[key(e)] = 1;
  }
  if (e.key === ' ') {
    e.preventDefault();
    scan();
  }
  if (e.key === 'Enter') {
    if (state.hot >= 0) interact(state.hot);else $('#mission').click();
  }
};
window.onkeyup = e => state.keys[key(e)] = 0;
window.onblur = () => state.keys = {};
function advance(dt) {
  if (state.mode === 'walk') {
    state.pan = clamp(state.pan + dt * ((state.keys.d || 0) - (state.keys.a || 0)), -1, 1);
    state.zoom = clamp(state.zoom + dt * ((state.keys.w || 0) - (state.keys.s || 0)));
    if (state.zoom === 1 && state.keys.w) {
      enter((state.site + 1) % 3);
    }
  }
}
enter(0);
requestAnimationFrame(draw);
