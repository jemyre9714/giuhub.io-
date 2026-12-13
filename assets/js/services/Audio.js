// Original Web Audio cues. Silent until the player enables them.
class SoundFX {
  constructor() {
    this.ctx = null;
    this.output = null;
    this.muted = true;
    try {
      this.muted = window.localStorage.getItem('watermelon-court-sound') !== 'on';
    } catch {
      // Private browsing or a disabled storage API can still use the session toggle.
    }
  }
  init() {
    if (this.muted) return false;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    try {
      if (!this.ctx) {
        this.ctx = new Audio();
        this.output = this.ctx.createGain();
        this.output.gain.value = 1;
        this.output.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    } catch {
      return false;
    }
  }
  toggleMute() {
    this.muted = !this.muted;
    try {
      window.localStorage.setItem('watermelon-court-sound', this.muted ? 'off' : 'on');
    } catch {
      // The in-memory setting is sufficient for this session.
    }
    if (this.output) this.output.gain.setValueAtTime(this.muted ? 0 : 1, this.ctx.currentTime);
    if (!this.muted) this.blip(480);
  }
  note(type, frequency, duration, level, slideTo = frequency, delay = 0) {
    if (!this.init()) return;
    const time = this.ctx.currentTime + delay;
    const end = time + duration;
    const oscillator = this.ctx.createOscillator();
    const envelope = this.ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, time);
    oscillator.frequency.exponentialRampToValueAtTime(slideTo, end);
    envelope.gain.setValueAtTime(0.001, time);
    envelope.gain.linearRampToValueAtTime(level, time + 0.005);
    envelope.gain.exponentialRampToValueAtTime(0.001, end);
    oscillator.connect(envelope);
    envelope.connect(this.output);
    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
    };
    oscillator.start(time);
    oscillator.stop(end);
  }
  blip(frequency = 560) {
    this.note('sine', frequency, 0.05, 0.04);
  }
  gavel() {
    this.note('triangle', 178, 0.095, 0.15, 59);
    this.note('sine', 470, 0.028, 0.035, 210);
  }
  objection(role = 'melon') {
    const pitch = role === 'water' ? 260 : 330;
    this.note('triangle', 170, 0.10, 0.12, 66);
    this.note('triangle', pitch, 0.08, 0.085, pitch * 1.04, 0.027);
    this.note('triangle', pitch * 1.5, 0.12, 0.065, pitch * 1.4, 0.105);
  }
  holdIt(role = 'melon') {
    const pitch = role === 'water' ? 400 : 480;
    this.note('triangle', pitch, 0.071, 0.07, pitch * 1.18);
    this.note('sine', pitch * 1.24, 0.064, 0.045, pitch, 0.055);
  }
  penalty() {
    this.note('triangle', 165, 0.16, 0.085, 82);
    this.note('sine', 105, 0.10, 0.045, 64, 0.055);
  }
}
const sfx = new SoundFX();
// Short public soundboard clip: https://www.myinstants.com/en/instant/nan-bei-cai-chong-69487/
function playCouncilVoice(dialog) {
  const councilVoice = document.getElementById('council-voice');
  councilVoice.volume = 0.8;
  councilVoice.currentTime = 0;
  councilVoice.play().catch(() => {
    if (dialog.open && dialog.dataset.council === 'true') {
      dialog.querySelector('.cut-in-source').textContent = '原聲暫時無法播放。';
    }
  });
}
export { sfx, playCouncilVoice };
