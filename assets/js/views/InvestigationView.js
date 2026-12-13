import { sites, cast, films, points, coords, cases, clamp } from '../models/InvestigationModel.js';
export function createInvestigationView(model, {
  advance,
  walk,
  show
}) {
  const {
    state,
    hit,
    cleared,
    complete
  } = model;
  const $ = s => document.querySelector(s);
  const c = $('canvas'),
    g = c.getContext('2d'),
    pi = Math.PI,
    {
      sin,
      cos,
      min,
      max
    } = Math;
  const art = ['field-cast', 'field-team', 'field-emotes', 'river-story', 'field-dialogue'].map(name => {
    let img = new Image();
    img.src = 'assets/' + name + '.webp';
    return img;
  });
  function figure(id, x, y, h, close = false) {
    const pose = close && state.reaction && art[2].naturalWidth;
    const img = art[pose ? state.reaction === 2 && art[4].naturalWidth ? 4 : 2 : id < 2 ? 0 : 1],
      cols = pose ? 3 : id < 2 ? 2 : 4;
    if (!img.naturalWidth) return;
    const w = img.naturalWidth / cols,
      k = img.naturalHeight / (pose ? 2 : 1);
    let col = pose ? id % 3 : id < 2 ? 1 - id : id - 2,
      row = pose ? Math.floor(id / 3) : 0;
    let width = h * w / k;
    g.save();
    g.translate(x, y);
    if (!pose && id < 2) g.scale(-1, 1);
    g.drawImage(img, col * w + 1, row * k + 1, w - 2, k - (pose ? 6 : 2), -width / 2, 0, width, h);
    g.restore();
  }
  const panel = $('#panel'),
    actions = $('#actions'),
    tip = $('#tip'),
    menu = $('#menu');
  function renderPanel(kind, tag, title, body, opts, doc = -1) {
    panel.setAttribute('data-view', kind);
    $('#mission').hidden = true;
    menu.hidden = tip.hidden = true;
    panel.hidden = false;
    $('footer').hidden = true;
    panel.className = ['list', 'test'].includes(kind) ? 'wide' : '';
    $('#tag').textContent = tag;
    $('h2').textContent = title;
    $('p').textContent = body;
    $('#stamp').hidden = doc < 0;
    if (doc >= 0) {
      let n = [7, 0, 6, 5, 7, 6, 2, 2][doc];
      $('#stamp').style.backgroundPosition = n % 3 * 50 + '% ' + Math.floor(n / 3) * 50 + '%';
    }
    actions.replaceChildren();
    for (let [name, fn] of opts) {
      let b = document.createElement('button');
      b.textContent = name;
      b.disabled = !fn;
      b.onclick = fn;
      actions.append(b);
    }
    panel.scrollTop = 0;
  }
  function ring(x, y, r, done = false) {
    g.save();
    g.translate(x, y);
    g.strokeStyle = done ? '#9fffe9' : '#ffe391';
    g.lineWidth = 2;
    g.shadowColor = '#1b0b13';
    g.shadowBlur = 5;
    g.beginPath();
    g.arc(0, 0, r, 0, pi * 2);
    g.stroke();
    for (let i = 0; i < 4; i++) {
      g.rotate(pi / 2);
      g.beginPath();
      g.moveTo(r - 4, 0);
      g.lineTo(r + 5, 0);
      g.stroke();
    }
    g.restore();
  }
  function person(id, x, y, h) {
    g.fillStyle = '#130d1f88';
    g.beginPath();
    g.ellipse(x, y - h * .02, h * .19, h * .029, 0, 0, pi * 2);
    g.fill();
    figure(id, x, y - h, h);
  }
  function shot(t) {
    let k = Math.floor(t),
      s = t - k,
      seq = films[state.site];
    if (k >= seq.length) {
      walk();
      return;
    }
    if (state.step !== k) {
      state.step = k;
      show('film', '事件重現　／　' + (k + 1) + ' · ' + seq.length, seq[k][0], seq[k][1], [['結束重現', walk]]);
    }
    const h = min(state.H * .56, state.W * .68),
      y = state.H * .72;
    g.fillStyle = '#160f2140';
    g.fillRect(0, 0, state.W, state.H);
    if (state.site !== 2) {
      if (state.site === 1) person(3, state.W * .25, y, h);
      person(state.site === 1 ? 4 : 2, state.W * .75, y, h);
      let x = state.W * (state.site === 0 ? .24 : .35) + state.W * (.35 * clamp(t - 1.48)),
        w = min(state.W * .28, h * .55);
      g.save();
      g.translate(x, state.H * .4 - 18 * sin(pi * clamp(t - 1.48)));
      g.rotate(-.055);
      g.fillStyle = '#ffe6b6';
      g.fillRect(-w * .5, -w * .57, w, w * 1.14);
      g.fillStyle = '#47222a';
      g.textAlign = 'center';
      g.font = 'bold ' + w * .12 + 'px serif';
      g.fillText(state.site ? '標售契約' : '扣押物品目錄', 0, -w * .22);
      g.fillStyle = '#af302a';
      g.font = 'bold ' + w * .155 + 'px serif';
      g.fillText(state.site ? ['公告', '決標', '簽約'][k] : ['兩堆', '參堆', '具領'][k], 0, w * .19);
      g.restore();
    } else {
      person(k >= 3 ? 5 : 4, state.W * .7, y, h);
      if (k === 1 || k === 4) {
        let x = state.W * (.15 + .95 * s);
        g.save();
        g.translate(x, state.H * .53);
        g.scale(.7, .7);
        g.fillStyle = '#f8ce76';
        g.fillRect(-65, -3, 130, 6);
        g.beginPath();
        g.moveTo(60, -20);
        g.lineTo(95, 0);
        g.lineTo(60, 20);
        g.fill();
        g.restore();
      }
      if (k === 2) {
        g.fillStyle = '#a72333';
        g.fillRect(state.W * .1, state.H * .4, state.W * .33, 52);
        g.fillStyle = 'white';
        g.font = 'bold 20px serif';
        g.textAlign = 'center';
        g.fillText('暫停清運', state.W * .265, state.H * .4 + 33);
      }
    }
  }
  let prev = 0;
  function draw(ms) {
    if (ms - prev < 30) {
      requestAnimationFrame(draw);
      return;
    }
    let dt = min(.05, (ms - prev) / 1000);
    prev = ms;
    state.T = ms / 1000;
    state.W = c.clientWidth;
    state.H = c.clientHeight;
    let ratio = min(1.6, devicePixelRatio || 1);
    if (c.width !== Math.round(state.W * ratio) || c.height !== Math.round(state.H * ratio)) {
      c.width = Math.round(state.W * ratio);
      c.height = Math.round(state.H * ratio);
    }
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    advance(dt);
    let t = state.film < 0 ? -1 : (state.T - state.film) / 4,
      close = state.mode === 'talk',
      ease = close ? clamp((state.T - state.focusAt) * 3) : 0;
    let scene = art[3],
      bw = max(state.W * 1.04, state.H * 1.87) / (1 - state.zoom * .12 - ease * .09 - (t >= 0 ? .05 + .03 * sin(t) : 0)),
      bh = max(state.H, bw * .5);
    let offset = -(bw - state.W) * .5 * state.pan,
      bx = (state.W - bw) * .5 + offset,
      by = (state.H - bh) * .5;
    if (state.mode === 'inspect') {
      const [u, v] = coords[state.site][state.inspectId % 2],
        scale = 1.8;
      bw = max(state.W, state.H * 2) * scale;
      bh = bw / 2;
      bx = clamp(state.W / 2 - u * bw, state.W - bw, 0);
      by = clamp((state.H - panel.offsetHeight) * .5 - v * bh, state.H - bh, 0);
    }
    g.fillStyle = '#211829';
    g.fillRect(0, 0, state.W, state.H);
    if (scene.naturalWidth) g.drawImage(scene, 0, state.site * 512 + 3, 1024, 505, bx, by, bw, bh);
    if (state.site === 2) {
      const x = bx + .925 * bw,
        y = by + .31 * bh;
      g.save();
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = .3 + .65 * max(0, sin(5 * state.T));
      for (let i = 1; i <= 7; i++) {
        g.fillStyle = '#ff850f28';
        g.beginPath();
        g.arc(x, y, i * bh * .01, 0, 2 * pi);
        g.fill();
      }
      g.restore();
    } else if (state.site === 1) {
      g.fillStyle = '#ffe2a66b';
      for (let i = 0; i < 32; i++) {
        g.beginPath();
        g.arc(bx + bw * (.22 + .56 * ((i * .618 + state.T * .009) % 1)), by + bh * (.45 + .34 * sin(i + state.T * .22)), 1 + i % 3 * .33, 0, pi * 2);
        g.fill();
      }
    }
    let shadow = g.createLinearGradient(0, 0, 0, state.H);
    shadow.addColorStop(0, '#08061744');
    shadow.addColorStop(.45, '#0000');
    shadow.addColorStop(1, '#0c091b88');
    g.fillStyle = shadow;
    g.fillRect(0, 0, state.W, state.H);
    if (state.mode === 'inspect') {
      const [u, v] = coords[state.site][state.inspectId % 2];
      ring(bx + u * bw, by + v * bh, 24 + 2 * sin(state.T * 3));
    } else if (t >= 0) shot(t);else if (close) {
      g.fillStyle = 'rgba(18,9,23,' + ease * .55 + ')';
      g.fillRect(0, 0, state.W, state.H);
      let avail = max(state.H * .42, state.H - panel.offsetHeight),
        h = state.reaction ? min(avail * .95, state.W * .94) : min(avail * 2.18, state.W * 2);
      let side = state.who % 2 ? 1 : -1;
      figure(state.who, state.W * .5 + side * min(state.W * .12, 90) * (1 - ease), state.reaction ? avail - h + 1 : avail * .085, h, true);
    } else {
      state.targets = [];
      for (let j = 0; j < 2; j++) {
        let side = j ? 1 : -1;
        let depth = (j ? 6.24 : 6) - state.zoom * 1.2,
          scale = 6 / depth;
        let x = state.W * .5 + (side * min(state.W * .185, state.H * .34) + offset * 1.16 - state.pan * state.W * .11) * scale;
        let h = min(state.H * .61, state.W * .84) * scale,
          y = state.H * (.5 + .33 * scale);
        if (state.W <= 700 && state.H > 475) {
          y = min(y, state.H - 115);
          h = min(h, y - 96);
        }
        person(state.site * 2 + j, x, y, h);
        state.targets.push([x, y - h * .53, max(23, h * .18), h * .52]);
      }
      for (let [u, v] of coords[state.site]) state.targets.push([bx + u * bw, by + v * bh, max(34, bw * .068), max(33, state.H * .125)]);
      state.targets.push([bx + bw * .5, state.H * .56, 34, 38]);
      if (state.mode === 'walk' && menu.hidden) {
        if (state.beacon >= 0) {
          let [tx, ty,, radius] = state.targets[state.beacon],
            off = tx < 15 || tx > state.W - 15;
          let markY = state.beacon < 2 ? max(78, ty - radius - 15) : ty;
          g.save();
          g.translate(clamp(tx, 19, state.W - 19), markY + 3 * sin(state.T * 3));
          g.rotate(off ? tx < 15 ? pi / 2 : -pi / 2 : 0);
          g.shadowColor = '#180e17';
          g.shadowBlur = 5;
          g.fillStyle = '#291523';
          g.strokeStyle = '#ffda86';
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(0, -12);
          g.lineTo(10, 0);
          g.lineTo(0, 13);
          g.lineTo(-10, 0);
          g.closePath();
          g.fill();
          g.stroke();
          g.fillStyle = '#ffe89d';
          g.beginPath();
          g.moveTo(-5, -2);
          g.lineTo(5, -2);
          g.lineTo(0, 5);
          g.fill();
          g.restore();
          state.marker = [clamp(tx, 19, state.W - 19), markY, off];
        } else state.marker = null;
        let x = state.mx < 0 ? state.W / 2 : state.mx,
          y = state.my < 0 ? state.H * .47 : state.my;
        state.hot = hit(x, y);
        if (state.scanEnd > state.T) state.targets.forEach(([a, b], j) => {
          if (a < 10 || a > state.W - 10) {
            if (j < 2 || j === 4) return;
            g.fillStyle = '#ffe4a1';
            g.textAlign = 'center';
            g.font = 'bold 28px serif';
            g.fillText(a < 10 ? '◀' : '▶', a < 10 ? 20 : state.W - 20, b);
            return;
          }
          ring(a, b, 12 + 2 * sin(state.T * 6), j < 2 ? state.asked.has(state.site * 4 + j * 2 + 1) : j < 4 && state.found.has(state.site * 2 + j - 2));
        });
        ring(x, y, state.hot < 0 ? 9 : 17);
        let message = state.hot < 0 ? '' : state.hot === 4 ? '移動至其他地點' : state.hot < 2 ? '詢問　' + cast[state.site * 2 + state.hot][0] : '調查　' + points[state.site][state.hot - 2];
        tip.hidden = !message;
        if (tip.textContent !== message) tip.textContent = message;
      } else tip.hidden = true;
    }
    requestAnimationFrame(draw);
  }
  function renderGoal(label, fn) {
    $('#goal').textContent = cleared(state.site) ? '本區調查完成' : cases[state.site];
    $('#next').textContent = label;
    $('#mission').onclick = fn;
    $('#mission').hidden = false;
  }
  function renderWalk() {
    panel.hidden = menu.hidden = tip.hidden = true;
    $('footer').hidden = false;
    $('#chapter').textContent = '勘驗　/　0' + (state.site + 1) + '　　' + [0, 1].filter(j => state.asked.has(state.site * 4 + j * 2 + 1)).length + ' / 2 人已追問';
    $('b').textContent = sites[state.site];
    $('#book').textContent = complete() ? '卷證推理' : '手冊　' + state.found.size + '/8';
  }
  return {
    c,
    panel,
    menu,
    draw,
    renderPanel,
    renderGoal,
    renderWalk
  };
}
