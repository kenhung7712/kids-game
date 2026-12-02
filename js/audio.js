// ============ 音效（WebAudio 合成，不需要音檔）與語音朗讀 ============
const Sound = {
  ctx: null,
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { }
  },
  tone(f, d = 0.15, type = 'sine', v = 0.2, t0 = 0, f2) {
    const c = this.ctx; if (!c || (window.S && S.mute)) return;
    const t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05);
  },
  noise(d = 0.8, v = 0.15) {
    const c = this.ctx; if (!c || (window.S && S.mute)) return;
    const b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), a = b.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = v; s.buffer = b;
    s.connect(f).connect(g).connect(c.destination); s.start();
  },
  tap() { this.tone(660, .08, 'triangle', .15); },
  pop() { this.tone(500, .12, 'sine', .25, 0, 1200); },
  ding() { this.tone(880, .18, 'triangle', .2); this.tone(1320, .3, 'triangle', .18, .1); },
  wrong() { this.tone(320, .2, 'sine', .15, 0, 230); },
  stamp() { this.tone(120, .14, 'square', .1, 0, 70); this.tone(80, .18, 'sine', .35); },
  coin() { this.tone(988, .08, 'square', .08); this.tone(1319, .25, 'square', .08, .08); },
  fanfare() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, .28, 'triangle', .18, i * .12)); },
  magic() { [1047, 1319, 1568, 2093, 1568, 2093].forEach((f, i) => this.tone(f, .2, 'sine', .1, i * .07)); },
  flush() { this.noise(1.2, .25); },
};

const Voice = {
  zh: null, en: null,
  init() {
    if (!('speechSynthesis' in window)) return;
    const pickV = () => {
      const vs = speechSynthesis.getVoices();
      const f = re => vs.find(v => re.test(v.lang.replace('_', '-')));
      this.zh = f(/^zh-TW/i) || f(/^cmn.*TW/i) || f(/^zh-HK/i) || f(/^zh/i) || null;
      this.en = vs.find(v => /^en-US/i.test(v.lang) && /Samantha|Google US|Aria|Jenny|Zira|Ava/i.test(v.name)) || f(/^en-US/i) || f(/^en/i) || null;
    };
    pickV(); speechSynthesis.onvoiceschanged = pickV;
  },
  unlock() { try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { } },
  say(text, lang = 'zh', opt = {}) {
    return new Promise(res => {
      text = String(text || '');
      if (/fast/.test(location.search)) { setTimeout(res, 60); return; }
      if ((window.S && S.mute) || !('speechSynthesis' in window) || !text.trim()) { setTimeout(res, Math.min(1800, 300 + text.length * 120)); return; }
      if (opt.interrupt) speechSynthesis.cancel();
      const en = lang === 'en', u = new SpeechSynthesisUtterance(text);
      u.lang = en ? 'en-US' : 'zh-TW';
      const v = en ? this.en : this.zh; if (v) u.voice = v;
      u.rate = opt.rate || (en ? .82 : 1); u.pitch = 1.1;
      let done = false, tm;
      const fin = () => { if (done) return; done = true; clearTimeout(tm); res(); };
      u.onend = fin; u.onerror = fin;
      tm = setTimeout(fin, 1500 + text.length * (en ? 130 : 340));
      speechSynthesis.speak(u);
    });
  },
  stop() { if ('speechSynthesis' in window) speechSynthesis.cancel(); },
};
