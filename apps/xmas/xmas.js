/* 꿈틀 산타 마을 공용 도구: 눈 내리기, 소리, 축하 효과, 알림 */
(function () {
  const XM = window.XM = {};
  const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem('xm-' + k); localStorage.setItem('xm-' + k, v); } catch (e) { return null; } };
  XM.ls = LS;

  // 머리말: 로고 · 제목 · 산타 마을로 · 소리 켜기/끄기
  XM.head = function (title, sub, opts = {}) {
    const h = document.createElement('header'); h.className = 'xm-head xm-noprint';
    h.innerHTML = `<a class="cmp-brand" href="../../" title="창의미래교육 교육포털"><img src="../../img/logo.png" alt="창의미래교육"></a>
      <h1>${title}${sub ? ` <small>${sub}</small>` : ''}</h1><span class="sp"></span>
      ${opts.home ? '' : '<a class="xm-btn" href="index.html" title="산타 마을로">🏘️<span class="xm-t"> 산타 마을로</span></a>'}
      <button class="xm-btn" id="xm-snd" title="소리 켜기/끄기"></button>`;
    document.body.prepend(h);
    const b = h.querySelector('#xm-snd'), paint = () => b.innerHTML = XM.muted ? '🔇<span class="xm-t"> 소리 꺼짐</span>' : '🔔<span class="xm-t"> 소리 켜짐</span>';
    b.onclick = () => { XM.muted = !XM.muted; LS('mute', XM.muted ? '1' : '0'); paint(); if (!XM.muted) XM.bell(1047, 0.4); b.blur(); };
    paint();
  };

  // 눈 내리기
  XM.snow = function (n = 70) {
    const c = document.createElement('canvas'); c.id = 'xm-snow'; document.body.appendChild(c);
    const g = c.getContext('2d'); let W, H; const F = [];
    const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; rs(); addEventListener('resize', rs);
    for (let i = 0; i < n; i++) F.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 3, s: 0.3 + Math.random() * 0.9, p: Math.random() * 6 });
    (function loop(t) {
      g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.9)';
      for (const f of F) { f.y += f.s; f.x += Math.sin(t / 1400 + f.p) * 0.4; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; } g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill(); }
      requestAnimationFrame(loop);
    })(0);
  };

  // ───── 소리 ─────
  XM.muted = LS('mute') === '1';
  let AC = null, OUT = null;
  XM.ac = function () {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createDynamicsCompressor(); OUT.connect(AC.destination); } catch (e) { } }
    if (AC && AC.state === 'suspended') AC.resume(); return AC;
  };
  XM.out = () => (XM.ac(), OUT);
  addEventListener('pointerdown', () => XM.ac(), { once: true, capture: true });
  addEventListener('keydown', () => XM.ac(), { once: true, capture: true });
  // 종소리 (배음을 겹친 사인파)
  XM.bell = function (f, dur = 1.2, vol = 0.18, at = 0) {
    if (XM.muted || !XM.ac()) return; const t = AC.currentTime + at;
    [[1, 1], [2.76, 0.35], [5.4, 0.18], [0.5, 0.2]].forEach(([m, a]) => {
      const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f * m; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * a, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur / (m > 2 ? 2.5 : 1));
      o.connect(g).connect(OUT); o.start(t); o.stop(t + dur + 0.05);
    });
  };
  XM.tone = function (f, dur = 0.2, type = 'triangle', vol = 0.15, at = 0, f2) {
    if (XM.muted || !XM.ac()) return; const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(OUT); o.start(t); o.stop(t + dur + 0.05);
  };
  XM.noise = function (dur = 0.2, vol = 0.2, freq = 1500, at = 0, type = 'lowpass') {
    if (XM.muted || !XM.ac()) return; const t = AC.currentTime + at, n = Math.floor(AC.sampleRate * dur), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = type; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(OUT); s.start(t);
  };
  XM.sfx = {
    good: () => { XM.bell(1319, 0.5, 0.15); XM.bell(1568, 0.7, 0.13, 0.09); },
    bad: () => XM.tone(200, 0.25, 'sawtooth', 0.08, 0, 140),
    pop: () => XM.tone(600, 0.08, 'sine', 0.15, 0, 1200),
    click: () => XM.tone(900, 0.04, 'square', 0.04),
    jump: () => XM.tone(380, 0.18, 'triangle', 0.12, 0, 760),
    whoosh: () => XM.noise(0.3, 0.25, 2200, 0, 'bandpass'),
    thud: () => { XM.noise(0.18, 0.4, 400); XM.tone(120, 0.15, 'sine', 0.25, 0, 60); },
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => XM.bell(f, 0.9, 0.14, i * 0.11)),
    jingle: () => [659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659].forEach((f, i) => f && XM.bell(f, 0.6, 0.12, i * 0.16)),
  };

  // 축하 꽃가루
  XM.confetti = function (x = innerWidth / 2, y = innerHeight / 3, n = 90) {
    const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:60'; document.body.appendChild(c);
    const g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const col = ['#d62839', '#1f7a4d', '#f6c344', '#ffffff', '#3b82f6', '#ec4899'];
    const P = Array.from({ length: n }, () => ({ x, y, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 3, r: Math.random() * 6, w: 5 + Math.random() * 6, c: col[Math.random() * 6 | 0], s: Math.random() * 0.3 }));
    let f = 0; (function loop() {
      g.clearRect(0, 0, c.width, c.height);
      for (const p of P) { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.s; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); g.restore(); }
      if (++f < 160) requestAnimationFrame(loop); else c.remove();
    })();
  };

  let tt; XM.toast = function (msg, ms = 1600) {
    let t = document.querySelector('.xm-toast'); if (!t) { t = document.createElement('div'); t.className = 'xm-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), ms);
  };
  XM.best = function (key, v, lower) {
    const b = +LS('best-' + key) || 0;
    if (v !== undefined && (!b || (lower ? v < b : v > b))) { LS('best-' + key, v); return { best: v, isNew: true }; }
    return { best: b, isNew: false };
  };
  XM.download = function (canvas, name) { const a = document.createElement('a'); a.download = name; a.href = canvas.toDataURL('image/png'); a.click(); };
})();
