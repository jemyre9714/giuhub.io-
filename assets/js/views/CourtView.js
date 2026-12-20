import {robes} from './PublicCast107.js';
import {validPose,sprite91} from './Prosecutor91.js?v=94';
import {castIndex81,castName81} from './Cast81.js?v=82';
export async function createCourtView(model) {
  const {
    seats,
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
  const load = async name => {
    const img = new Image();
    img.src = name==='agents'&&model.opts.has('public98')?robes[Number(model.opts.get('public98'))-1]:'assets/' + name + (name === 'agents' ? '94.webp' : name === 'defense' ? '61.webp' : name === 'staff60' ? '.webp' : name === 'staff' ? '57.webp' : '56.webp');
    await img.decode();
    return img;
  };
  const [court, counsel, gallery, reactions, staff, visitors] = await Promise.all([
    load('tribunal'), load('counsel'), load('gallery'), mood ? load('reactions') : null, load('staff'), load('staff60')
  ]);
  const civil=model.opts.has('civil');
  const agent=Number(model.opts.get('civil'))&3;
  const row100=Number(model.opts.get('public98'))-1;
  const team=row100>=0?[['葉澄夏','褚明謙'],['江凜','顧霜凌'],['陸宸之','方墨言']][row100]:['江以澄','林昭禾','周定遠','唐映秋'];
  const agents=civil?await load('agents'):null;
  function drawAgents(view){
    for(let seat=0;seat<2;seat++){
      const actor=(agent+seat)%4, speaking=view===seat+2;
      const bounds=[0,384,768,1152,1536];
      const x=bounds[actor],w=bounds[actor+1]-x;
      brush.clearRect(seat*500,0,500,500);
      if(row100>=0){
        const size=speaking?500:456;
        const edges=[[5,436,870],[1,434,826],[0,414,830]][row100];
        const sw=edges[seat+1]-edges[seat]-4, sh=735, dw=size*sw/sh;
        brush.drawImage(agents,edges[seat]+2,0,sw,sh,seat*500+(500-dw)/2,500-size,dw,size);
      }else brush.drawImage(agents,x,speaking?512:0,w,512,seat*500+(500-w)/2,0,w,500);
    }
  }
  const criminal=model.opts.has('criminal');
  const pair=criminal?await load('defense'):null;
  const prosecutorId=criminal?model.opts.get('prosecutor'):null;
  const prosecutorIndex=castIndex81(prosecutorId);
  let rotatingSheet=null;
  if(prosecutorIndex>=0){try{const img=new Image();img.src='assets/prosecutors82.webp?v=82';await img.decode();rotatingSheet=img;}catch(e){console.warn('Prosecutor art unavailable',e);}}
  let poseSheet=null;
  if(prosecutorIndex>=0){try{const img=new Image();img.src='assets/prosecutor_poses83.webp?v=83';await img.decode();if(img.naturalWidth===1536&&img.naturalHeight===1024)poseSheet=img;}catch(e){console.warn('Prosecutor pose art unavailable',e);}}
  let prosecutorPose=validPose(model.opts.get('pose'))?model.opts.get('pose'):model.opts.get('pose')==='argument'||(!model.opts.has('pose')&&Number(model.opts.get('view'))===3)?'argument':'neutral';
  // Top row: full-color gallery portraits. Bottom row: independently masked transparent court sprites.
  // Use the source pixels, not the old 60x80 thumbnails or a polygon clip.
  let portrait=prosecutorIndex>=0?await sprite91(prosecutorId,prosecutorPose):null;
  function placeProsecutor(){
    if(portrait){
      brush.clearRect(500,0,500,500);
      const width=500*portrait.width/portrait.height;
      brush.drawImage(portrait,750-width/2,0,width,500);
      return;
    }
    brush.clearRect(500,0,500,500);
    if(poseSheet){const w=poseSheet.naturalWidth/4,h=poseSheet.naturalHeight/2,drawWidth=w*500/h;
      brush.save();brush.imageSmoothingEnabled=true;brush.imageSmoothingQuality='high';
      brush.drawImage(poseSheet,prosecutorIndex*w,prosecutorPose==='argument'?h:0,w,h,500+(500-drawWidth)/2,0,drawWidth,500);brush.restore();return;}
    const w=rotatingSheet.naturalWidth/4,h=rotatingSheet.naturalHeight/2;
    const sourceHeight=Math.round(h*.84),drawWidth=w*500/sourceHeight;
    brush.save();brush.translate(500,0);
    brush.imageSmoothingEnabled=true;brush.imageSmoothingQuality='high';
    brush.drawImage(rotatingSheet,prosecutorIndex*w,h,w,sourceHeight,(500-drawWidth)/2,0,drawWidth,500);
    brush.restore();
  }
  const pointSeat = model.opts.get('point');
  function place(id, sheet, cell, flip = false) {
    const cols = sheet === counsel || sheet === visitors || sheet === pair ? 2 : 3;
    const w = sheet.naturalWidth / cols, h = sheet.naturalHeight / (sheet === counsel ? 1 : 2);
    brush.save();
    brush.translate((id % 3 + Number(flip)) * 500, Math.floor(id / 3) * 500);
    if (flip) brush.scale(-1, 1);
    brush.drawImage(sheet, cell % cols * w, Math.floor(cell / cols) * h, w, h, 0, 0, 500, 500);
    brush.restore();
  }
  // 座位與人物分開處理，返還案的西瓜寮改坐被告席。
  for (let id = 0; id < 6; id++) {
    const react = mood.includes(String(id));
    const points = pointSeat === String(id);
    if(civil && id<2)continue;
    if(criminal && id===1 && (rotatingSheet||poseSheet)) placeProsecutor();
    else if(criminal && id<2) place(id,pair,id+(react?2:0));
    else if (returns && id === 0) {
      place(id, gallery, react || points ? 5 : 4);
    } else if (id < 2) {
      place(id, react ? reactions : points ? court : counsel, returns ? 0 : id, returns);
    } else {
      if(id===5) place(id, staff, react ? 5 : 4);
      else place(id, react ? reactions : court, id);
    }
  }
  if (returns) place(6, counsel, 1);
  for (let i = 0; i < 4; i++) place(9 + i, visitors, i);
  if(civil)drawAgents(initial);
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
    shader(g.VERTEX_SHADER, `attribute vec3 p,col; uniform vec3 center;uniform vec4 cam;varying vec3 rgb; varying vec3 world;
void main(){vec3 a=p-center;float u=cam.x,t=cam.y;float d=a.z*cos(u)+a.x*sin(u);
gl_Position=vec4((a.x*cos(u)-a.z*sin(u))*cam.z,(a.y*cos(t)-d*sin(t))*cam.w,-(a.y*sin(t)+d*cos(t))*.04,1.);
world=p;rgb=col;}`);
    shader(g.FRAGMENT_SHADER, `precision highp float;
uniform sampler2D sheet;
varying vec3 rgb;
varying vec3 world;
void main(){
 if(rgb.x<0.){
   vec4 tex=texture2D(sheet,vec2(-rgb.x-1.,rgb.y));
   if(tex.a<0.48)discard;
   gl_FragColor=vec4(tex.rgb*rgb.z,1.);return;
 }
 vec3 p=world;
 vec3 c=rgb;
 float edge=abs(p.x);
 float band=sin(p.z*2.51+1.42);
 float sunlight=0.5+0.5*band;
 float ambient=0.89+0.13*smoothstep(0.,4.4,p.y);
 float grain=p.y*88.+p.z*24.+sin(p.x*2.8+p.z)*1.75;
 if(p.y<0.04)grain=p.x*106.+sin(p.z*2.+p.x*5.)*2.;
 float timber=sin(grain)*.029+sin(grain*2.36)*.014;
 c*=ambient+timber;
 if(p.y>.04&&p.y<.09&&edge<1.8){
   float motif=abs(abs(fract(p.z*1.7)-.5)+abs(edge-1.32)*1.7-.31);
   c=mix(c,vec3(.82,.53,.26),.72*(1.-smoothstep(.016,.035,motif)));
 }
 if(p.y<.11){
   float shaft=smoothstep(.35,.85,sin(2.51*p.z+edge*.72));
   c+=vec3(.21,.132,.062)*shaft*smoothstep(2.,9.,edge);
   vec2 delta=max(abs(vec2(edge-5.18,p.z-1.35))-vec2(.56,1.25),0.);
   vec2 court=max(abs(vec2(edge-1.96,p.z+.11))-vec2(1.32,.54),0.);
   c*=.48+.52*smoothstep(0.,.78,min(length(delta),length(court)));
 }
 if((p.z < -4.87 || edge>10.)&&p.y>1.8){
   c+=vec3(.105,.071,.034)*smoothstep(2.,5.,p.y)*(.7+.3*sunlight);
   if(rgb.r>.56&&rgb.g>.31&&rgb.b<.39)
     c+=vec3(.18,.18,.13)*smoothstep(2.25,5.5,p.y);
 }
 if(rgb.g>.48&&rgb.r>rgb.g*1.2)c+=vec3(.095,.073,.043)*(.5+.5*sin(3.*p.x+4.*p.y));
 gl_FragColor=vec4(c,1.);
}`);
    g.linkProgram(P);
    if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P));
    g.useProgram(P);
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, atlas);
    for (let f of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, f, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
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
  B(0, -.32, 3.5, 21.4, .57, 18.4, dark);
  B(0, -.21, 3.5, 21.48, .055, 18.48, gold);
  for (let i = 0; i < 42; i++) B(i * .5 - 10.25, 0, 3.5, .493, .06, 18, ['773c36', '844138', '733635', '804038'][i % 4]);
  B(0, .05, 5.35, 3.6, .04, 14.3, '922136');
  for (let s of [-1, 1]) for (let x of [1.52, 1.68]) B(x * s, .077, 5.35, .04, .01, 14.3, gold);
  B(0, 3, -5.55, 21, .6 * 10, .25, dark);
  for (let i = -10; i <= 10; i++) {
    B(i, 3, -5.39, .96, 5.8, .1, '633035');
    B(i, 3, -5.32, .81, 5.55, .06, '51222b');
  }
  for (let y of [.3, 2.1, 5.75, 6]) B(0, y, -5.3, 21.3, .18, .38, oak);
  for (let x of [-10.34,-8.7,-6.7, -4.3, -2.2, 2.2, 4.3, 6.7,8.7,10.34]) post(x, -5.07, 6);
  for (let s of [-1, 1]) {
    for (let x of [3.25, 5.5,7.68,9.55]) {
      B(s * x, 3.89, -5.2, 1.47, 3.04, .19, gold);
      B(s * x, 3.89, -5.08, 1.31, 2.9, .1, 'ffb361');
      for (let j of [-.35, 0, .35]) B(s * x + j, 3.89, -5, .06, 2.9, .08, dark);
      for (let y of [2.95, 4.6, 5]) B(s * x, y, -5, 1.35, .07, .08, dark);
    }
    // 側牆與窗櫺延伸至兩造席後方，保留側面特寫的背景。
    B(10.5*s,2.98,-.55,.16,5.96,10,dark);
    for(const z of [-4,-1.5,1,3.5]){
      B(10.38*s,3.65,z,.12,3.35,1.96,oak);
      B(10.3*s,3.65,z,.06,3.12,1.75,'cf8143');
      for(const dz of [-.46,0,.46]) B(10.23*s,3.65,z+dz,.08,3.15,.065,dark);
      for(const y of [2.75,4.55]) B(10.23*s,y,z,.08,.09,1.8,dark);
    }
    B(10.4 * s, .78, 3.5, .23, 1.5, 18, dark);
    B(10.4 * s, 1.55, 3.5, .34, .1, 18, gold);
    for (let z of [-4, -2, 0, 2, 4,6,8,10,12]) post(10.38 * s, z, 1.65);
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
  // Deep coffered cornice, brass fillets and recessed window sills.
  for(const [y,w,h,color] of [[6.1,.4,.18,gold],[6.43,.32,.55,dark],[6.78,.56,.17,oak],[6.92,.64,.065,gold],[7.08,.68,.21,dark]]){
    B(0,y,-5.31,21.25,h,w,color);
    for(const s of [-1,1]) B(10.48*s,y,-.55,w,h,10,color);
  }
  for(let i=-20;i<=20;i++) B(i*.5,6.45,-5.11,.25,.23,.14,'915335');
  for(const s of [-1,1]){
    for(const x of [3.25,5.5,7.68,9.55]){
      B(s*x,2.29,-5.01,1.68,.11,.38,'44202a');
      B(s*x,2.36,-5.01,1.58,.035,.34,gold);
      rod(s*x-.72,5.45,s*x,5.74,-4.94,.045,gold);
      rod(s*x,5.74,s*x+.72,5.45,-4.94,.045,gold);
    }
    for(const z of [-4,-1.5,1,3.5]){
      B(10.24*s,2.02,z,.39,.12,2.15,oak);
      B(10.23*s,2.1,z,.4,.035,2.13,gold);
      for(const h of [2.23,5.12])B(10.21*s,h,z,.08,.045,1.85,gold);
    }
    for(const z of [-2.75,-.25,2.25]){
      post(10.26*s,z,6);
      B(10*s,3.9,z,.25,.88,.32,'ffda90');
      for(const y of [3.44,4.36])B(10*s,y,z,.34,.085,.39,gold);
    }
    for(const x of [1.03,2.09])B(s*x,4.08,-4.86,.035,3.51,.06,gold);
    for(const z of [7.35,9.1,10.85]){
      B(s*5,.635,z,5.72,.105,.55,'5e2030');
      B(s*5,1.04,z+.19,5.74,.45,.07,'712039');
    }
  }
  for(let i=0;i<32;i++){
    const a=i*Math.PI/16;
    const end=i%4===0?1.14:1.075;
    rod(cos(a)*1.035,4.35+sin(a)*1.035,cos(a)*end,4.35+sin(a)*end,-4.84,.025,gold);
  }
  const cast = [0,1,2,3,4,5,9,10];
  if (returns) cast.push(6);
  if (guest === 11 || guest === 12) cast.push(guest);
  function sprites(a, focus) {
    const focused = focus && focus[5]<4 ? cast.find(id=>seats[id][0]===goal[2] && seats[id][1]===goal[4]) : undefined;
    for (const id of cast) {
      if (focused !== undefined && focused !== id) continue;
      const [x,z,base,size]=seats[id];
      for (let j of [0, 1, 2, 0, 2, 3]) {
        let u = +(j === 1 || j === 2),
          h = +(j >= 2),
          offset = (u - .5) * size;
        v.push(x + offset * cos(a), base + h * size, z - offset * sin(a), -1 - (id % 3 + .006 + .988 * (id<2 || id===6 ? 1-u : u)) / 3, (Math.floor(id / 3) + .976 - h * .974) / 5, 1.04);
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
    B(x,y+1.236,z,w+.12,.018,1.04,'51252a');
    B(x,y+1.188,z+.555,w+.16,.027,.015,gold);
    B(x,y+1.25,z,.97,.012,.64,'193436');
    B(x+.65,y+1.264,z,.22,.05,.21,ink);
    B(x+.65,y+1.296,z,.17,.014,.16,gold);
    B(x-.09,y+1.288,z+.06,.33,.018,.024,'55252a',-.3);
    for(let j=0;j<4;j++) B(x,y+1.274,z-.165+j*.045,.49-j*.028,.006,.008,'95684b',.13);
    B(x, y + 1.25, z, .75, .04, .53, paper, .13);
    B(x + .65, y + 1.39, z, .035, .32, .035, ink);
    B(x + .65, y + 1.56, z, .08, .09, .22, ink);
  }
  // 法官席獨立高台，書記官、通譯與兩造均在平地。
  B(0,.22,-3.68,10,.44,3.42,dark);
  B(0,.46,-3.68,10,.08,3.42,oak);
  B(0,.13,-1.83,1.85,.25,.3,oak);
  desk(0,.5,-2.56,8.6);
  for (const id of [2,3,4]) {
    const [x,z]=seats[id];
    B(x,1.73,z-.63,1.36,id===2?2.7:2.17,.25,oak);
    B(x,1.73,z-.48,1.16,id===2?2.5:1.97,.14,'841f35');
  }
  function station(id,angle,width) {
    [ox,oz]=seats[id];
    r=angle;
    desk(0,.04,.83,width);
    B(0,1.16,-.39,1.13,1.28,.14,dark);
    B(0,1.2,-.3,1,.98,.08,'741f32');
    if(id===9 || id===10){
      B(-.47,1.52,.94,.74,.47,.08,ink);
      B(-.47,1.36,.94,.06,.26,.06,dark);
    } else if(id<2) {
      for(let i=0;i<4;i++) B(-.91,1.32+i*.09,.83,.56,.085,.59,i%2?paper:'ab3730',.04*i);
    }
    ox=oz=r=0;
  }
  for(const id of [9,10]) station(id,0,2.58);
  for(const id of [0,1]) station(id,id===0?-Math.PI/2:Math.PI/2,2.46);
  if(returns) station(6,Math.PI/2,1.84);
  if(guest===11 || guest===12) station(guest,0,1.65);
  // 法警站在側邊欄杆內，不設辦公桌。
  for (const s of [-1,1]) {
    for(let i=0;i<23;i++) B(s*(1.95+.36*i),.58,5.95,.085,1.11,.09,oak);
    B(s*5.95,1.16,5.95,8.36,.14,.21,gold);
    B(s*5.95,.28,5.95,8.36,.14,.16,oak);
    for(const x of [1.8,10.12]) post(s*x,5.95,1.4);
    for(const z of [7.35,9.1,10.85]){
      B(s*5,.49,z,5.95,.21,.71,oak);
      B(s*5,.97,z+.28,6,.75,.15,dark);
      B(s*5,1.36,z+.28,6.04,.09,.19,oak);
      for(const x of [2.3,5,7.7]) B(s*x,.25,z,.19,.5,.54,dark);
    }
  }
  for(const x of [-2.8,2.8]){
    B(x,1.76,-2.55,.8,.06,.59,'203132');
    B(x,1.8,-2.55,.64,.035,.48,paper,.06);
    B(x+.58,1.91,-2.55,.036,.34,.036,ink);
    B(x+.58,2.085,-2.55,.08,.08,.19,ink);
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
    let d = Math.min(devicePixelRatio, g ? (criminal ? 3 : 2) : 1.25);
    c.width = innerWidth * d;
    c.height = innerHeight * d;
    c.style.width = innerWidth + 'px';
    c.style.height = innerHeight + 'px';
    if (g) g.viewport(0, 0, c.width, c.height);
  }
  let now = [...goal];
  if ((initial >= 2 && initial <= 5 || initial === 7) && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) now[5] *= 1.12;
  let framing = initial === 6 ? .49 : initial===0?.78:initial===1?.63:.91,
    previous;
  function draw() {
    let key = goal.join() + c.width + "," + c.height;
    let ratio = goal[3] === presets[6][3] ? .49 : goal[3]===presets[0][3]?.78:goal[3]===presets[1][3]?.63:.91;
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
  // Update only the prosecutor's atlas cell; keep the courtroom and camera alive.
  async function setProsecutorPose(pose){
    if(prosecutorIndex<0||!validPose(pose)||pose===prosecutorPose)return false;
    prosecutorPose=pose;
    const next=await sprite91(prosecutorId,pose);
    if(prosecutorPose!==pose||!next)return false;
    portrait=next;placeProsecutor();
    const cell=brush.getImageData(500,0,500,500);
    for(let y=0;y<500;y++)pixels.set(cell.data.subarray(y*2000,(y+1)*2000),(y*1500+500)*4);
    if(g)g.texSubImage2D(g.TEXTURE_2D,0,500,0,g.RGBA,g.UNSIGNED_BYTE,cell);
    previous=undefined;return true;
  }
  function speakCivil(view){
    if(!civil)return;
    drawAgents(view);
    const both=brush.getImageData(0,0,1000,500);
    for(let y=0;y<500;y++)pixels.set(both.data.subarray(y*4000,(y+1)*4000),y*6000);
    if(g)g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,both);
    previous=undefined;
  }
  function highlight(i) {
    document.querySelectorAll('nav button').forEach((b, j) => b.classList.toggle('on', i === j));
  }
  function mountControls(onSelect) {
    const labels = ['全景', '合議庭', ...(civil?[team[agent]+' 律師',team[(agent+1)%4]+' 律師']:criminal ? ['辯護人',(rotatingSheet||poseSheet)?castName81(prosecutorId)+' 檢察官':'檢察官'] : returns ? ['漢臨企業', '西瓜寮'] : ['西瓜寮', '第三河川局']), '審判長', '法警', '開庭', '主持', ...(returns ? ['參加人'] : []), '書記官', '通譯', '鑑定人', '證人', '＋', '－'];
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
    mountControls,
    speakCivil,setProsecutorPose
  };
}
