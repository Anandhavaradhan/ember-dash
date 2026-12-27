// All sound is synthesised here: a small generative tune and the effects.
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const SCALE = [0, 2, 4, 7, 9]; // major pentatonic: any two notes sit well together
const ROOTS = [50, 47, 43, 45]; // one bar each

export class Audio {
  constructor() { this.muted = false; this.level = 0; this.step = 0; this.pitch = 0; this.pitchAt = 0; }
  start() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = (this.ctx = new AC());
    this.out = c.createGain();
    this.out.gain.value = this.muted ? 0 : 0.8;
    const comp = c.createDynamicsCompressor();
    this.out.connect(comp).connect(c.destination);
    this.music = c.createGain();
    this.music.gain.value = 0.5;
    this.filter = c.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 1400;
    this.music.connect(this.filter).connect(this.out);
    const delay = c.createDelay(1), fb = c.createGain(), wet = c.createGain();
    delay.delayTime.value = 0.33; fb.gain.value = 0.36; wet.gain.value = 0.28;
    this.send = c.createGain();
    this.send.connect(delay).connect(fb).connect(delay);
    delay.connect(wet).connect(this.out);
    const n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = n;
    this.nextTime = c.currentTime + 0.1;
    this.motif = this.compose();
    this.timer = setInterval(() => this.schedule(), 60);
  }
  mute(on) { this.muted = on; if (this.ctx) this.out.gain.setTargetAtTime(on ? 0 : 0.8, this.ctx.currentTime, 0.03); }
  // 0 = title, 1 = running, 2 = fast, 3 = comet
  mood(level) {
    if (!this.ctx || level === this.level) return;
    this.level = level;
    this.filter.frequency.setTargetAtTime([1400, 4200, 7500, 14000][level], this.ctx.currentTime, 0.4);
  }
  duck(on) { if (this.ctx) this.music.gain.setTargetAtTime(on ? 0.16 : 0.5, this.ctx.currentTime, 0.12); }

  tone(f, t, len, { type = 'sine', gain = 0.2, to, attack = 0.004, dest = this.music, send = 0 } = {}) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    o.connect(g).connect(dest);
    if (send) { const s = c.createGain(); s.gain.value = send; g.connect(s).connect(this.send); }
    o.start(t); o.stop(t + len + 0.02);
  }
  noise(t, len, { gain = 0.2, from = 4000, to = 800, type = 'bandpass', q = 0.8, dest = this.music } = {}) {
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noiseBuf; s.loop = true;
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    s.connect(f).connect(g).connect(dest);
    s.start(t, Math.random() * 0.5); s.stop(t + len + 0.02);
  }

  // A fresh two-bar phrase: a random walk over the scale, with rests.
  compose() {
    let d = 5 + Math.floor(Math.random() * 3);
    return Array.from({ length: 32 }, (_, i) => {
      d = Math.max(2, Math.min(12, d + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
      return Math.random() < (i % 4 === 0 ? 0.9 : i % 2 ? 0.34 : 0.6) ? d : null;
    });
  }
  schedule() {
    const c = this.ctx;
    if (c.state !== 'running') return;
    if (this.nextTime < c.currentTime - 0.3) this.nextTime = c.currentTime + 0.05; // back from a hidden tab
    while (this.nextTime < c.currentTime + 0.18) {
      this.play(this.step, this.nextTime);
      this.nextTime += 60 / (this.level ? 116 + this.level * 6 : 92) / 4;
      if (++this.step % 128 === 0) this.motif = this.compose();
    }
  }
  play(step, t) {
    const i = step % 16, bar = Math.floor(step / 16) % 4, root = ROOTS[bar], L = this.level;
    const note = (d) => mtof(root + 12 + 12 * Math.floor(d / 5) + SCALE[d % 5]);
    const d = this.motif[step % 32];
    if (d !== null) { // thumb-piano
      const f = note(d);
      this.tone(f, t, 0.55, { gain: 0.15, send: 0.5 });
      this.tone(f * 3.01, t, 0.12, { gain: 0.045, type: 'triangle' });
    }
    if (i === 0) for (const k of [12, 19, 26]) this.tone(mtof(root + k), t, 2.2, { gain: 0.035, type: 'triangle', attack: 0.5, send: 0.3 });
    if (!L) return;
    if ([0, 3, 6, 10, 12].includes(i)) this.tone(mtof(root - 12 + (i === 10 ? 7 : 0)), t, 0.24, { gain: 0.26, type: 'triangle' });
    if (i % 8 === 0 || (L > 1 && i === 10)) this.tone(130, t, 0.2, { to: 42, gain: 0.5 });
    if (i % 8 === 4) this.noise(t, 0.13, { gain: 0.16, from: 2400, to: 1100 });
    if (i % 2 === 0 || L > 1) this.noise(t, 0.035, { gain: i % 4 === 2 ? 0.075 : 0.035, from: 9000, to: 7000, type: 'highpass' });
    if (L > 1 && i % 4 === 2) this.tone(note(7 + (step % 5)), t, 0.16, { gain: 0.05, type: 'square', send: 0.4 });
  }

  fx(name, arg) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, dest = this.out;
    const seq = (notes, gap, len, o) => notes.forEach((n, i) => this.tone(mtof(n), t + i * gap, len, { dest, ...o }));
    switch (name) {
      case 'spark': // picks climb the scale while you keep collecting
        this.pitch = t - this.pitchAt < 0.6 ? Math.min(this.pitch + 1, 14) : 0;
        this.pitchAt = t;
        this.tone(mtof(74 + 12 * Math.floor(this.pitch / 5) + SCALE[this.pitch % 5]), t, 0.2, { gain: 0.11, dest, send: 0.25 });
        break;
      case 'jump': this.tone(260, t, 0.2, { to: 640, gain: 0.13, type: 'triangle', dest }); break;
      case 'roll': this.noise(t, 0.3, { gain: 0.2, from: 900, to: 260, dest }); break;
      case 'lane': this.noise(t, 0.12, { gain: 0.1, from: 1500, to: 3200, dest }); break;
      case 'land': this.tone(120, t, 0.1, { to: 60, gain: 0.2, dest }); break;
      case 'bloom': this.tone(220, t, 0.45, { to: 1180, gain: 0.16, type: 'triangle', dest, send: 0.4 }); break;
      case 'hurt': this.tone(210, t, 0.42, { to: 52, gain: 0.3, type: 'sawtooth', dest }); this.noise(t, 0.3, { gain: 0.35, from: 1800, to: 160, dest }); break;
      case 'smash': this.noise(t, 0.35, { gain: 0.4, from: 3200, to: 200, dest }); this.tone(150, t, 0.25, { to: 48, gain: 0.4, dest }); break;
      case 'comet': this.noise(t, 0.9, { gain: 0.3, from: 400, to: 7000, dest }); seq([62, 69, 74, 81], 0.05, 0.4, { gain: 0.12, type: 'triangle', send: 0.5 }); break;
      case 'charged': seq([74, 78, 81], 0.07, 0.35, { gain: 0.12, send: 0.5 }); break;
      case 'power': seq([69, 74, 81], 0.06, 0.3, { gain: 0.13, type: 'triangle', send: 0.4 }); break;
      case 'good': seq([74, 81], 0.08, 0.35, { gain: 0.14, send: 0.4 }); break;
      case 'tick': this.tone(mtof(arg ? 81 : 69), t, 0.14, { gain: 0.14, dest }); break;
      case 'over': seq([69, 66, 62, 57], 0.17, 0.6, { gain: 0.15, type: 'triangle', send: 0.6 }); break;
      case 'best': seq([74, 78, 81, 86, 90], 0.09, 0.5, { gain: 0.13, type: 'triangle', send: 0.5 }); break;
      case 'no': this.tone(150, t, 0.12, { gain: 0.1, type: 'triangle', dest }); break;
    }
  }
}
