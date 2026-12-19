// Original 24-bar solo, samples via https://github.com/Tonejs/audio/tree/master/salamander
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
const cover = loop('Rain_Clear110.mp3', .68);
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
const preview = new URLSearchParams(location.search).get('music') === 'rain';
let player;
function showPreview(show) {
  if (!show) { player?.remove(); player=null; return; }
  if (player?.isConnected) return;
  player=document.createElement('aside');
  player.style.cssText='max-width:1040px;margin:10px auto;padding:12px;display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;background:#101827;border-radius:12px;color:#f6e4b9;font:15px/1.8 system-ui';
  player.innerHTML=`<iframe title="Away from the rain 原曲試聽" style="border:0;width:min(100%,384px);height:auto;aspect-ratio:16/9;min-height:200px" src="https://www.youtube-nocookie.com/embed/iCcIghc73eY?playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <div><strong>Away from the rain  ·  Chamber Chu</strong><br>點影片播放，再按 PRESS START。<br><a style="color:#8ee4ff" target="_blank" rel="noopener" href="https://youtu.be/iCcIghc73eY">在 YouTube 開啟 ↗</a>　<a style="color:white" href="./?v=111">回鋼琴版</a></div>`;
  document.getElementById('app-frame').after(player);
}
export function syncMusic(root,m) {
  if (preview) {
    const menu = !!root.querySelector('.casePoster, .select60');
    showPreview(menu);
    if(menu) {
      stop(); active=null; button=null;
      if(root.querySelector('.casePoster')) root.querySelector('.cps2-bar [data-action="title"]')?.remove();
      return;
    }
  }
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
    button.title = active === cover ? '雨歇之前・清音版' : '言詞之間';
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
