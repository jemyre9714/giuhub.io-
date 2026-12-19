// Before the Rain Clears — original 32-bar piano score, TimGM6mb grand via FluidSynth.
// Previous track samples and court music:
// Piano: Alexander Holm, Salamander Grand Piano V3, https://archive.org/details/SalamanderGrandPianoV3
// Clarinet and bass: nbrosowsky / Makefully Studios, https://github.com/Makefully-Studios/tonejs-instruments
// Samples pitched and mixed under CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
function loop(file, volume) {
  const audio = new Audio();
  audio.preload = 'none';
  audio.src = new URL('../../music/' + file, import.meta.url);
  audio.loop = true;
  audio.volume = volume;
  return audio;
}
const cover = loop('Before_the_Rain_Clears.mp3', .55);
const court = loop('Between_the_Lines.mp3', .38);
let active, button;
// Cover pause applies only to this page visit. Court keeps its saved preference.
const preferences = new Map([['cover-music', true]]);
function pref() { return active === cover ? 'cover-music' : 'court-music'; }
function enabled() {
  if (!preferences.has(pref())) {
    let on = true;
    try { on = localStorage.getItem(pref()) !== 'off'; } catch {}
    preferences.set(pref(), on);
  }
  return preferences.get(pref());
}
function label() {
  if (!button || !active) return;
  const playing = !active.paused;
  const name = playing ? '暫停音樂' : '播放音樂';
  button.textContent = active === cover ? '♫ ' + name : playing ? '♫ Ⅱ' : '♫ ▶';
  button.setAttribute('aria-label', name);
  button.setAttribute('aria-pressed', String(playing));
}
function resume() {
  if (active && enabled() && !document.hidden && active.paused)
    active.play().catch(label);
}
function stop() { active?.pause(); label(); }
for (const audio of [cover,court]) audio.onplay = audio.onpause = label;
export function syncMusic(root,m) {
  const civil = ['water','melon','ruling'].includes(m.role) && m.cur &&
    !['end','actual'].includes(m.cur.type) && !m.gameover && !m.bailiffAnim;
  const next = root.querySelector('.casePoster, .select60') ? cover :
    (m.role === 'prosecutionDesk' || (m.role==='civil94' && m.civil.ch!=null && m.civil.q<4) || civil) ? court : null;
  if (next !== active) {
    stop();
    if (active?.currentTime) active.currentTime = 0;
    active = next;
  }
  button = null;
  if (!active) return;
  const title = root.querySelector('.cps2-bar [data-action="title"]');
  button = root.querySelector('#'+pref());
  if (!button && title) {
    if (active === cover && !root.querySelector('.select60')) button = title;
    else {
      button = title.cloneNode(false);
      title.before(button);
      const mute = root.querySelector('.cps2-bar [data-action="toggleMute"]');
      if (mute) {
        mute.setAttribute('aria-label',mute.textContent);
        mute.textContent = mute.textContent.split(' ')[0];
      }
    }
    button.removeAttribute('data-action');
    button.id = pref();
    button.title = active === cover ? '雨歇之前' : '言詞之間';
    button.onclick = () => {
      const on = active.paused;
      preferences.set(pref(),on);
      if (active === court) {
        try { localStorage.setItem(pref(),on?'on':'off'); } catch {}
      }
      on ? resume() : stop();
    };
  }
  label();
  resume();
}
// Retry a blocked autoplay within a trusted gesture, including game controls.
function retryPlayback(event) {
  if (event.target?.closest?.('#cover-music, #court-music')) return;
  resume();
}
for (const type of ['click', 'touchend', 'pointerup', 'keydown']) {
  document.addEventListener(type, retryPlayback, {capture:true, passive:true});
}
for (const audio of [cover, court]) {
  audio.addEventListener('ended', () => {
    if (active !== audio || !enabled()) return;
    audio.currentTime = 0;
    resume();
  });
}
document.addEventListener('visibilitychange', () => document.hidden ? stop() : resume());
window.addEventListener('pagehide', stop);
window.addEventListener('pageshow', resume);
