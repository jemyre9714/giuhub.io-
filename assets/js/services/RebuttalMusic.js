// Original procedural score: FaultLine / Final Rebuttal.
// No third-party melodies or audio samples. Web Audio only.
const themes = {
  cover: { bpm: 94, bass: [38,45,41,43,38,45,36,43], lead: [69,72,74,77,76,74,72,69,67,69,72,74,72,69,67,64], chords: [[50,53,57],[53,57,60],[48,52,55],[50,55,59]] },
  court: { bpm: 118, bass: [38,38,43,41,36,36,41,43], lead: [69,72,74,72,69,67,65,67,69,74,77,74,72,69,67,65], chords: [[50,53,57],[55,59,62],[48,52,55],[53,57,60]] },
  faultline: { bpm: 146, bass: [38,38,41,36,43,43,41,36], lead: [74,77,81,79,74,72,77,76,74,77,82,81,79,77,74,72], chords: [[50,53,57],[48,53,57],[50,55,59],[48,52,55]] },
  verdict: { bpm: 166, bass: [38,41,43,45,38,41,36,38], lead: [81,84,86,89,88,86,84,81,82,86,89,93,91,89,86,84], chords: [[50,53,57],[53,57,60],[55,59,62],[57,60,64]] }
};
const freq = n => 440 * Math.pow(2, (n - 69) / 12);
export class RebuttalMusic {
  constructor(theme='faultline') { this.theme=theme; this.ctx=null; this.timer=null; this.step=0; this.master=null; this.paused=true; this.volume=.25; }
  get currentTime() { return this.step; }
  set currentTime(v) { if(v===0) this.step=0; }
  get ended() { return false; }
  set onplay(fn) { this._onplay=fn; }
  set onpause(fn) { this._onpause=fn; }
  addEventListener() {}
  tone(note, at, dur, gain, wave='triangle') {
    const c=this.ctx, osc=c.createOscillator(), env=c.createGain();
    osc.type=wave; osc.frequency.setValueAtTime(freq(note),at);
    env.gain.setValueAtTime(.0001,at);
    env.gain.exponentialRampToValueAtTime(Math.max(.0002,gain),at+.012);
    env.gain.exponentialRampToValueAtTime(.0001,at+dur);
    osc.connect(env); env.connect(this.master);
    osc.start(at); osc.stop(at+dur+.015);
    osc.onended=()=>{osc.disconnect();env.disconnect();};
  }
  tick() {
    if(this.paused||!this.ctx) return;
    const t=themes[this.theme], beat=60/t.bpm, now=this.ctx.currentTime+.025, i=this.step++;
    const s=i%16, bar=Math.floor(i/16)%4;
    this.tone(t.bass[Math.floor(i/4)%8],now,beat*.42,.12,'sawtooth');
    if(s%2===0) this.tone(t.lead[s],now,beat*.37,.095);
    if(s%4===0) for(const n of t.chords[bar]) this.tone(n,now,beat*.9,.025,'sine');
    if(s%4===2) this.tone(t.lead[(s+5)%16]-12,now,beat*.18,.035,'square');
  }
  play() {
    if(!this.paused) return Promise.resolve();
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC) return Promise.reject(new Error('Web Audio unavailable'));
    if(!this.ctx) { this.ctx=new AC(); this.master=this.ctx.createGain(); this.master.gain.value=this.volume; this.master.connect(this.ctx.destination); }
    this.paused=false;
    const start=()=>{if(this.paused)return;this.tick();this.timer=setInterval(()=>this.tick(),60000/themes[this.theme].bpm/2);this._onplay?.();};
    return this.ctx.resume().then(start).catch(e=>{this.paused=true;throw e;});
  }
  pause() { if(this.paused)return;this.paused=true;clearInterval(this.timer);this.timer=null;this.ctx?.suspend().catch(()=>{});this._onpause?.(); }
}
