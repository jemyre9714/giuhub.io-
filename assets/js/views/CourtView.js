export async function createCourtView(model) {
  const {
    mood,
    returns,
    guest,
    presets,
    initial,
    goal
  } = model;
  let atlas = document.createElement('canvas');
  atlas.width = 1500;
  atlas.height = 2500;
  let brush = atlas.getContext('2d');
  let art = new Image();
  art.src = 'assets/tribunal.webp';
  await art.decode();
  brush.drawImage(art, 0, 0, 1500, 1000);
  if (mood) {
    const react = new Image();
    react.src = 'assets/reactions.webp';
    try {
      await react.decode();
      for (let i = 0; i < 6; i++) if (mood.includes(String(i))) {
        let x = i % 3,
          y = Math.floor(i / 3);
        brush.clearRect(x * 500, y * 500, 500, 500);
        brush.drawImage(react, x * 400, y * 400, 400, 400, x * 500, y * 500, 500, 500);
      }
    } catch (e) {
      console.warn(e);
    }
  }
  if (returns) {
    const han = new Image();
    han.src = 'assets/' + (mood.includes('0') ? 'field-emotes' : 'field-dialogue') + '.webp';
    await han.decode();
    brush.drawImage(art, 512, 0, 512, 512, 0, 1000, 500, 500);
    brush.clearRect(0, 0, 1000, 500);
    brush.drawImage(han, 801, 401, 398, 392, 0, 0, 500, 500);
    const melon = new Image();
    melon.src = 'assets/' + (mood.includes('1') ? 'reactions' : 'tribunal') + '.webp';
    await melon.decode();
    brush.save();
    brush.translate(1000, 0);
    brush.scale(-1, 1);
    brush.drawImage(melon, 0, 0, melon.naturalWidth / 3, melon.naturalHeight / 2, 0, 0, 500, 500);
    brush.restore();
  }
  const gallery = new Image();
  gallery.src = 'assets/gallery.webp';
  try {
    await gallery.decode();
    brush.drawImage(gallery, 0, 1500, 1500, 1000);
  } catch {}
  let pixels = brush.getImageData(0, 0, 1500, 2500).data;
  const c = document.querySelector('canvas'),
    g = c.getContext('webgl', {
      antialias: true,
      alpha: true
    });
  const P = g && g.createProgram(),
    v = [],
    sin = Math.sin,
    cos = Math.cos;
  function shader(type, body) {
    let s = g.createShader(type);
    g.shaderSource(s, body);
    g.compileShader(s);
    if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s));
    g.attachShader(P, s);
  }
  if (g) {
    shader(g.VERTEX_SHADER, `attribute vec3 p,col; uniform vec3 center;uniform vec4 cam;varying vec3 rgb;
void main(){vec3 a=p-center;float u=cam.x,t=cam.y;float d=a.z*cos(u)+a.x*sin(u);
gl_Position=vec4((a.x*cos(u)-a.z*sin(u))*cam.z,(a.y*cos(t)-d*sin(t))*cam.w,-(a.y*sin(t)+d*cos(t))*.04,1.);
rgb=col;}`);
    shader(g.FRAGMENT_SHADER, 'precision highp float;uniform sampler2D sheet;varying vec3 rgb;void main(){if(rgb.x<0.){vec4 tex=texture2D(sheet,vec2(-rgb.x-1.,rgb.y));if(tex.a<0.48)discard;gl_FragColor=vec4(tex.rgb*rgb.z,1.);}else gl_FragColor=vec4(rgb,1.);}');
    g.linkProgram(P);
    g.useProgram(P);
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, atlas);
    for (let f of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, f, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.enable(g.DEPTH_TEST);
  }
  let ox = 0,
    oz = 0,
    r = 0;
  function point(x, y, z) {
    return [ox + x * cos(r) + z * sin(r), y, oz + z * cos(r) - x * sin(r)];
  }
  function face(q, h, k) {
    let n = parseInt(h, 16);
    for (let i of [0, 1, 2, 0, 2, 3]) v.push(...q[i], (n >> 16) * k / 255, (n >> 8 & 255) * k / 255, (n & 255) * k / 255);
  }
  function B(x, y, z, w, h, l, color, angle = 0) {
    let q = [];
    for (let i = 0; i < 8; i++) {
      let a = (i & 1 ? .5 : -.5) * w,
        b = (i & 4 ? .5 : -.5) * l;
      q.push(point(x + a * cos(angle) + b * sin(angle), y + (i & 2 ? .5 : -.5) * h, z + b * cos(angle) - a * sin(angle)));
    }
    ;
    ['0132', '4576', '0264', '1375', '0154', '2376'].forEach((s, i) => face([...s].map(j => q[j]), color, [.55, .89, .75, .61, .44, 1.12][i]));
  }
  const gold = 'e9a455',
    oak = '8d422e',
    dark = '411d26',
    red = 'aa2437',
    ink = '20192a',
    paper = 'ffe2b0',
    skin = 'e8a175';
  function post(x, z, h) {
    B(x, h / 2, z, .44, h, .44, oak);
    for (let y of [.16, .45, h - .5, h - .18]) B(x, y, z, .59, .17, .59, y < .2 || y > h - .3 ? dark : gold);
    B(x, h / 2, z + .225, .09, h - .95, .03, dark);
  }
  B(0, -.32, 0, 14.4, .57, 11.4, dark);
  B(0, -.21, 0, 14.48, .055, 11.48, gold);
  for (let i = 0; i < 28; i++) B(i * .5 - 6.75, 0, 0, .493, .06, 11, ['773c36', '844138', '733635', '804038'][i % 4]);
  B(0, .05, 1.4, 3.6, .04, 8.2, '922136');
  for (let s of [-1, 1]) for (let x of [1.52, 1.68]) B(x * s, .077, 1.4, .04, .01, 8.2, gold);
  B(0, 3, -5.55, 14, .6 * 10, .25, dark);
  for (let i = -6; i <= 6; i++) {
    B(i, 3, -5.39, .96, 5.8, .1, '633035');
    B(i, 3, -5.32, .81, 5.55, .06, '51222b');
  }
  for (let y of [.3, 2.1, 5.75, 6]) B(0, y, -5.3, 14.3, .18, .38, oak);
  for (let x of [-6.7, -4.3, -2.2, 2.2, 4.3, 6.7]) post(x, -5.07, 6);
  for (let s of [-1, 1]) {
    for (let x of [3.25, 5.5]) {
      B(s * x, 3.89, -5.2, 1.47, 3.04, .19, gold);
      B(s * x, 3.89, -5.08, 1.31, 2.9, .1, 'ffb361');
      for (let j of [-.35, 0, .35]) B(s * x + j, 3.89, -5, .06, 2.9, .08, dark);
      for (let y of [2.95, 4.6, 5]) B(s * x, y, -5, 1.35, .07, .08, dark);
    }
    B(6.9 * s, .78, 0, .23, 1.5, 11, dark);
    B(6.9 * s, 1.55, 0, .34, .1, 11, gold);
    for (let z of [-4, -2, 0, 2, 4]) post(6.88 * s, z, 1.65);
    for (let i = 0; i < 7; i++) B(s * (1.12 + i * .136), 4, -5.01, .15, 3.7, .18, i % 2 ? red : '73162b');
  }
  B(0, 4.26, -5.13, 2.35, 3, .2, '281829');
  function rod(x, y, X, Y, z, w, col) {
    let a = Math.atan2(Y - y, X - x),
      dx = sin(a) * w / 2,
      dy = cos(a) * w / 2;
    face([[x - dx, y + dy, z], [X - dx, Y + dy, z], [X + dx, Y - dy, z], [x + dx, y - dy, z]], col, 1);
  }
  for (let i = 0; i < 48; i++) {
    let a = i * Math.PI / 24,
      b = a + Math.PI / 24;
    rod(cos(a), 4.35 + sin(a), cos(b), 4.35 + sin(b), -4.85, .035, gold);
  }
  rod(0, 3.78, 0, 5, -4.8, .09, gold);
  rod(-.74, 4.62, .74, 4.62, -4.8, .07, gold);
  for (let s of [-1, 1]) {
    let x = .54 * s;
    for (let j of [-1, 1]) rod(x, 4.62, x + j * .27, 4.11, -4.8, .027, gold);
    B(x, 4.08, -4.8, .58, .08, .09, gold);
    B(x, 4, -4.8, .39, .09, .08, gold);
  }
  B(0, 3.76, -4.8, .7, .09, .1, gold);
  const cast = [];
  function person(x, y, z, id) {
    let anchor = point(x, y, z);
    cast.push([anchor, id]);
    if (id === 5 || id === 9) desk(x, .81, z + .48, 1.55);
  }
  function sprites(a, focus) {
    for (let [[x, y, z], id] of cast) {
      if (focus && focus[5] < 4 && presets.slice(2, 6).concat(presets.slice(8)).some(p => p[2] === goal[2] && p[4] === goal[4]) && Math.hypot(x - goal[2], z - goal[4]) > 2) continue;
      const size = [1.55, 1.55, 1.66, 1.39, 1.39, 1.47, 1.45][id] ?? 1.34,
        base = id >= 10 ? 1.07 : id === 9 ? 1.89 : id === 6 ? 1.06 : id < 2 ? 1.04 : id === 5 ? 1.89 : 1.91;
      for (let j of [0, 1, 2, 0, 2, 3]) {
        let u = +(j === 1 || j === 2),
          h = +(j >= 2),
          offset = (u - .5) * size;
        v.push(x + offset * cos(a), base + h * size, z - offset * sin(a), -1 - (id % 3 + .006 + .988 * u) / 3, (Math.floor(id / 3) + .976 - h * .974) / 5, 1.04);
      }
    }
  }
  function desk(x, y, z, w) {
    B(x, y + .57, z, w, 1.14, .88, dark);
    B(x, y + 1.16, z, w + .18, .14, 1.1, oak);
    for (let h of [.14, 1.06]) B(x, y + h, z, w + .06, .045, .98, gold);
    let n = Math.round(w / 1.7);
    for (let i = 0; i < n; i++) {
      let u = x + w * ((i + .5) / n - .5);
      B(u, y + .59, z + .45, w / n - .12, .76, .08, oak);
      B(u, y + .59, z + .5, w / n - .24, .64, .045, '54212a');
      B(u, y + .59, z + .54, .19, .19, .05, gold);
    }
    B(x, y + 1.25, z, .75, .04, .53, paper, .13);
    B(x + .65, y + 1.39, z, .035, .32, .035, ink);
    B(x + .65, y + 1.56, z, .08, .09, .22, ink);
  }
  B(0, .37, -3.68, 12, .73, 3.42, dark);
  B(0, .75, -3.68, 12, .11, 3.42, oak);
  for (let i = 0; i < 3; i++) B(0, .13 + i * .12, -1.2 - i * .31, 4.4, .22 + i * .24, .34, oak);
  desk(0, .81, -2.56, 8.6);
  for (let i of [-1, 0, 1]) {
    let x = i * 2.8;
    B(x, 2.04, -4.15, 1.36, i ? 2.17 : 2.7, .25, oak);
    B(x, 2.04, -4, 1.16, i ? 1.97 : 2.5, .14, '841f35');
    person(x, i ? .94 : 1.13, -3.52, i === 0 ? 2 : i < 0 ? 3 : 4);
  }
  person(5.17, .81, -2.52, 5);
  for (let s of [-1, 1]) {
    ox = s * 3.46;
    oz = .88;
    r = -s * 1.18;
    desk(0, .04, 0, 3.38);
    person(0, .04, -.83, s < 0 ? 0 : 1);
    for (let i = 0; i < 4; i++) B(-1, 1.31 + i * .105, 0, .65, .1, .59, i % 2 ? paper : 'ab3730', .08 * i);
    ox = oz = r = 0;
    for (let z of [3.86, 5]) {
      B(s * 4, .49, z, 4.47, .21, .71, oak);
      B(s * 4, .97, z + .28, 4.5, .75, .15, dark);
      B(s * 4, 1.36, z + .28, 4.54, .09, .19, oak);
      for (let x of [2, 6]) B(s * x, .25, z, .19, .5, .54, dark);
    }
    for (let i = 0; i <= 14; i++) B(s * (1.7 + .34 * i), .58, 3, .085, 1.11, .09, oak);
    B(s * 4.08, 1.16, 3, 5, .14, .21, gold);
    for (let x of [1.68, 6.48]) post(s * x, 3, 1.4);
  }
  if (returns) {
    ox = 3.65;
    oz = -1.68;
    r = 1.18;
    desk(0, .04, 0, 1.7);
    person(0, .04, -.68, 6);
    ox = oz = r = 0;
  }
  person(-5.17, .81, -2.52, 9);
  person(-3.45, .04, -1.88, 10);
  desk(-3.45, .04, -1.36, 1.58);
  if (guest === 11 || guest === 12) {
    desk(0, .04, -.22, 1.85);
    person(0, .04, -.76, guest);
  }
  const fixed = v.length;
  sprites(0);
  if (g) {
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW);
    for (let [i, name] of ['p', 'col'].entries()) {
      let a = g.getAttribLocation(P, name);
      g.enableVertexAttribArray(a);
      g.vertexAttribPointer(a, 3, g.FLOAT, false, 24, i * 12);
    }
  }
  function cpu(a, b, x, y, z, k) {
    let W = c.width,
      H = c.height,
      ctx = c.getContext('2d'),
      im = ctx.createImageData(W, H),
      depth = new Float32Array(W * H).fill(-100);
    function vertex(i) {
      let X = v[i] - x,
        Y = v[i + 1] - y,
        Z = v[i + 2] - z,
        D = X * sin(a) + Z * cos(a);
      return [W / 2 + k * (X * cos(a) - Z * sin(a)), H / 2 - k * (Y * cos(b) - D * sin(b)), Y * sin(b) + D * cos(b)];
    }
    for (let i = 0; i < v.length; i += 18) {
      let [u, t, d] = vertex(i),
        [m, n, e] = vertex(i + 6),
        [p, q, h] = vertex(i + 12),
        A = m - u,
        B = n - t,
        C = p - u,
        D = q - t,
        L = A * D - B * C;
      if (Math.abs(L) < .001) continue;
      let end = Math.min(W, Math.ceil(Math.max(u, m, p))),
        bottom = Math.min(H, Math.ceil(Math.max(t, n, q)));
      for (let j = Math.max(0, Math.floor(Math.min(t, n, q))); j < bottom; j++) for (let l = Math.max(0, Math.floor(Math.min(u, m, p))); l < end; l++) {
        let U = l + .5 - u,
          T = j + .5 - t,
          S = (U * D - T * C) / L,
          R = (A * T - B * U) / L;
        if (S < 0 || R < 0 || S + R > 1) continue;
        let idx = j * W + l,
          F = d + (e - d) * S + (h - d) * R;
        if (F <= depth[idx]) continue;
        if (v[i + 3] < 0) {
          let mix = n => v[i + n] * (1 - S - R) + v[i + n + 6] * S + v[i + n + 12] * R;
          let o = 4 * (Math.floor((-mix(3) - 1) * 1500) + 1500 * Math.floor(mix(4) * 2500));
          if (pixels[o + 3] < 122) continue;
          for (let j = 0; j < 3; j++) im.data[4 * idx + j] = pixels[o + j] * mix(5);
        } else for (let channel = 0; channel < 3; channel++) im.data[4 * idx + channel] = 255 * v[i + 3 + channel];
        depth[idx] = F;
        im.data[4 * idx + 3] = 255;
      }
    }
    ctx.putImageData(im, 0, 0);
  }
  function resize() {
    let d = Math.min(devicePixelRatio, g ? 2 : 1.25);
    c.width = innerWidth * d;
    c.height = innerHeight * d;
    c.style.width = innerWidth + 'px';
    c.style.height = innerHeight + 'px';
    if (g) g.viewport(0, 0, c.width, c.height);
  }
  let now = [...goal];
  if ((initial >= 2 && initial <= 5 || initial === 7) && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) now[5] *= 1.12;
  let framing = initial === 6 ? .49 : .91,
    previous;
  function draw() {
    let key = goal.join() + c.width + "," + c.height;
    let ratio = goal[3] === presets[6][3] ? .49 : .91;
    framing += (ratio - framing) * .14;
    if (previous === key) {
      requestAnimationFrame(draw);
      return;
    }
    if (Math.abs(framing - ratio) < .001 && now.every((n, i) => Math.abs(n - goal[i]) < .001)) {
      previous = key;
      now = [...goal];
    }
    now = now.map((n, i) => n + (goal[i] - n) * .14);
    let [a, b, x, y, z, w] = now,
      k = Math.min(c.width / w, c.height / (w * framing));
    v.length = fixed;
    sprites(a, now);
    if (!g) cpu(a, b, x, y, z, k);else {
      g.bufferSubData(g.ARRAY_BUFFER, fixed * 4, new Float32Array(v.slice(fixed)));
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.uniform3f(g.getUniformLocation(P, 'center'), x, y, z);
      g.uniform4f(g.getUniformLocation(P, 'cam'), a, b, 2 * k / c.width, 2 * k / c.height);
      g.drawArrays(g.TRIANGLES, 0, v.length / 6);
    }
    requestAnimationFrame(draw);
  }
  function highlight(i) {
    document.querySelectorAll('nav button').forEach((b, j) => b.classList.toggle('on', i === j));
  }
  function mountControls(onSelect) {
    const labels = ['全景', '合議庭', ...(returns ? ['漢臨企業', '西瓜寮'] : ['西瓜寮', '第三河川局']), '審判長', '法警', '開庭', '主持', ...(returns ? ['參加人'] : []), '書記官', '通譯', '鑑定人', '證人', '＋', '－'];
    for (const [index, label] of labels.entries()) {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = () => onSelect(index);
      document.querySelector('nav').append(button);
    }
  }
  return {
    canvas: c,
    resize,
    draw,
    highlight,
    mountControls
  };
}
