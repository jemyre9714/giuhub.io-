// Sunlit Pages — piano samples adapted from Salamander Grand Piano V3,
// Alexander Holm (CC BY 3.0), https://archive.org/details/SalamanderGrandPianoV3
// https://creativecommons.org/licenses/by/3.0/
const theme = new Audio(new URL('../../music/Sunlit_Pages.mp3', import.meta.url));
theme.loop = true;
theme.volume = 0.55;
let enabled = true;
try { enabled = localStorage.getItem('cover-music') !== 'off'; } catch {}
let button;
function label() {
  if (!button) return;
  button.textContent = theme.paused ? '♫ 播放音樂' : '♫ 暫停音樂';
  button.setAttribute('aria-pressed', String(!theme.paused));
}
function resume() {
  if (button?.isConnected && enabled && !document.hidden && theme.paused)
    theme.play().catch(label);
}
function stop() { theme.pause(); label(); }
theme.onplay = theme.onpause = label;
export function syncCover(root) {
  button = null;
  if (!root.querySelector('.casePoster')) {
    stop();
    if (theme.currentTime) theme.currentTime = 0;
    return;
  }
  button = root.querySelector('.cps2-bar [data-action="title"]');
  if (!button) return;
  button.removeAttribute('data-action');
  button.id = 'cover-music';
  button.title = '紙頁間的晴天';
  button.onclick = () => {
    enabled = theme.paused;
    try { localStorage.setItem('cover-music', enabled ? 'on' : 'off'); } catch {}
    enabled ? resume() : stop();
  };
  label();
  resume();
}
document.addEventListener('click', e => {
  if (!e.target.closest('button,a,input')) resume();
});
document.addEventListener('visibilitychange', () => document.hidden ? stop() : resume());
window.addEventListener('pagehide', stop);
window.addEventListener('pageshow', resume);
