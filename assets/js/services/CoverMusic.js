import { RebuttalMusic } from './RebuttalMusic.js';
const cover = new RebuttalMusic('cover');
const rebuttal = new RebuttalMusic('faultline');
const finale = new RebuttalMusic('verdict');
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
for (const audio of [cover,rebuttal,finale]) audio.onplay = audio.onpause = label;
export function syncMusic(root,m) {
  const civil = ['water','melon','ruling'].includes(m.role) && m.cur &&
    !['end','actual'].includes(m.cur.type) && !m.gameover && !m.bailiffAnim;
  const inCourt = m.role === 'prosecutionDesk' || (m.role === 'civil94' && m.civil?.ch != null && m.civil.q < 4) || civil || (['water','melon','ruling'].includes(m.role) && m.cur);
  const selectingMode = ['select','returnPicker','criminalMenu','hall116','docket'].includes(m.role);
  const isCover = !!root.querySelector('.casePoster');
  const isGameplay = !!m.role && !selectingMode && !isCover && (inCourt || ['inspect','law97','civil94'].includes(m.role));
  const next = isCover ? cover : selectingMode ? null :
    isGameplay ? ((m.gameover || m.cur?.type === 'end') ? finale : rebuttal) : null;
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
    if (active === cover) button = title;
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
    button.title = active === cover ? '紙頁間的晴天' : active === rebuttal ? 'FaultLine：遊戲背景音樂' : active === finale ? 'Final Rebuttal：終局論破' : '言詞之間';
    button.onclick = () => {
      const on = active.paused;
      preferences.set(pref(),on);
      if (active !== cover) {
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
document.addEventListener('visibilitychange', () => document.hidden ? stop() : resume());
window.addEventListener('pagehide', stop);
window.addEventListener('pageshow', resume);
