/* 꿈틀 마이크로비트 — 화면 속 마이크로비트(시뮬레이터) */
(function () {
  'use strict';
  const FONT = {
    '0': ['.##.', '#..#', '#..#', '#..#', '.##.'], '1': ['.#.', '##.', '.#.', '.#.', '###'], '2': ['###.', '...#', '.##.', '#...', '####'], '3': ['####', '...#', '..#.', '#..#', '.##.'],
    '4': ['..##', '.#.#', '#..#', '####', '...#'], '5': ['####', '#...', '###.', '...#', '###.'], '6': ['.##.', '#...', '###.', '#..#', '.##.'], '7': ['####', '...#', '..#.', '.#..', '.#..'],
    '8': ['.##.', '#..#', '.##.', '#..#', '.##.'], '9': ['.##.', '#..#', '.###', '...#', '.##.'],
    A: ['.##.', '#..#', '####', '#..#', '#..#'], B: ['###.', '#..#', '###.', '#..#', '###.'], C: ['.###', '#...', '#...', '#...', '.###'], D: ['###.', '#..#', '#..#', '#..#', '###.'],
    E: ['####', '#...', '###.', '#...', '####'], F: ['####', '#...', '###.', '#...', '#...'], G: ['.###', '#...', '#.##', '#..#', '.##.'], H: ['#..#', '#..#', '####', '#..#', '#..#'],
    I: ['###', '.#.', '.#.', '.#.', '###'], J: ['####', '..#.', '..#.', '#.#.', '.#..'], K: ['#..#', '#.#.', '##..', '#.#.', '#..#'], L: ['#...', '#...', '#...', '#...', '####'],
    M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'], O: ['.##.', '#..#', '#..#', '#..#', '.##.'], P: ['###.', '#..#', '###.', '#...', '#...'],
    Q: ['.##.', '#..#', '#..#', '.##.', '...#'], R: ['###.', '#..#', '###.', '#.#.', '#..#'], S: ['.###', '#...', '.##.', '...#', '###.'], T: ['#####', '..#..', '..#..', '..#..', '..#..'],
    U: ['#..#', '#..#', '#..#', '#..#', '.##.'], V: ['#...#', '#...#', '.#.#.', '.#.#.', '..#..'], W: ['#...#', '#...#', '#.#.#', '##.##', '#...#'], X: ['#..#', '#..#', '.##.', '#..#', '#..#'],
    Y: ['#...#', '.#.#.', '..#..', '..#..', '..#..'], Z: ['####', '..#.', '.#..', '#...', '####'],
    ' ': ['..', '..', '..', '..', '..'], '!': ['#', '#', '#', '.', '#'], '?': ['.##.', '#..#', '..#.', '....', '..#.'], '.': ['.', '.', '.', '.', '#'], ',': ['..', '..', '..', '.#', '#.'],
    ':': ['.', '#', '.', '#', '.'], '-': ['...', '...', '###', '...', '...'], '+': ['...', '.#.', '###', '.#.', '...'], '=': ['...', '###', '...', '###', '...'],
    '(': ['.#', '#.', '#.', '#.', '.#'], ')': ['#.', '.#', '.#', '.#', '#.'], '/': ['...#', '..#.', '.#..', '#...', '....'], '*': ['...', '#.#', '.#.', '#.#', '...'],
    "'": ['#', '#', '.', '.', '.'], '"': ['#.#', '#.#', '...', '...', '...'], '%': ['#..#', '..#.', '.#..', '#..#', '....'], '_': ['....', '....', '....', '....', '####'],
    '#': ['.#.#.', '#####', '.#.#.', '#####', '.#.#.'], '<': ['..#', '.#.', '#..', '.#.', '..#'], '>': ['#..', '.#.', '..#', '.#.', '#..'], '°': ['.#.', '#.#', '.#.', '...', '...']
  };
  const glyph = ch => FONT[ch] || FONT[ch.toUpperCase()] || FONT['?'];
  const STOP = { stop: true };

  /* ───────── 보드 그림 ───────── */
  function boardSvg() {
    let leds = '';
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
      const cx = 172 + x * 39, cy = 118 + y * 39;
      leds += '<g data-led="' + (y * 5 + x) + '"><circle class="glow" cx="' + cx + '" cy="' + cy + '" r="15" fill="url(#glow)" opacity="0"/><rect class="led" x="' + (cx - 5) + '" y="' + (cy - 10) + '" width="10" height="20" rx="3" fill="#2a2a2a" stroke="#555" stroke-width="1.2"/></g>';
    }
    const pads = [['0', 60], ['1', 150], ['2', 250], ['3V', 350], ['GND', 440]];
    return '<svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" class="mbsvg" role="img" aria-label="화면 속 마이크로비트">' +
      '<defs><radialGradient id="glow"><stop offset="0" stop-color="#ff5a4f" stop-opacity=".9"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient></defs>' +
      '<rect x="10" y="10" width="480" height="380" rx="34" fill="#1c1c1c"/>' +
      '<path d="M44 10 H190 L60 120 L10 120 V44 Q10 10 44 10Z" fill="#1f8fe0"/><path d="M190 10 H232 L120 104 L80 104Z" fill="#1f8fe0"/>' +
      '<rect x="222" y="40" width="56" height="30" rx="15" fill="none" stroke="#1f8fe0" stroke-width="5"/><circle cx="238" cy="55" r="4.5" fill="#1f8fe0"/><circle cx="262" cy="55" r="4.5" fill="#1f8fe0"/>' +
      '<text x="250" y="96" text-anchor="middle" fill="#666" font-size="12" font-family="sans-serif">micro:bit</text>' + leds +
      '<g class="btn" data-btn="A" tabindex="0" role="button" aria-label="버튼 A"><rect x="38" y="178" width="66" height="66" rx="8" fill="#c9c9c9"/><circle cx="71" cy="211" r="21" fill="#222"/><path d="M40 268 L80 268 L40 296Z" fill="#1f8fe0"/><text x="55" y="290" fill="#fff" font-size="18" font-weight="700" font-family="sans-serif">A</text></g>' +
      '<g class="btn" data-btn="B" tabindex="0" role="button" aria-label="버튼 B"><rect x="396" y="178" width="66" height="66" rx="8" fill="#c9c9c9"/><circle cx="429" cy="211" r="21" fill="#222"/><path d="M460 150 L420 150 L460 122Z" fill="#1f8fe0"/><text x="436" y="146" fill="#fff" font-size="18" font-weight="700" font-family="sans-serif">B</text></g>' +
      '<rect x="10" y="316" width="480" height="74" rx="0" fill="#e5b80b"/><rect x="10" y="356" width="480" height="34" rx="0" fill="#e5b80b"/>' +
      pads.map(([n, x]) => '<g><ellipse cx="' + x + '" cy="338" rx="' + (n.length > 1 ? 30 : 22) + '" ry="20" fill="#cfa50a" stroke="#a88505" stroke-width="2"/><ellipse cx="' + x + '" cy="338" rx="' + (n.length > 1 ? 18 : 12) + '" ry="12" fill="#fff"/><text x="' + x + '" y="380" text-anchor="middle" font-size="17" font-weight="800" fill="#1c1c1c" font-family="sans-serif">' + n + '</text></g>').join('') +
      '</svg>';
  }

  /* ───────── 시뮬레이터 ───────── */
  function MBSim(el, hooks) {
    el.innerHTML = boardSvg();
    const leds = [...el.querySelectorAll('[data-led]')].map(g => ({ r: g.querySelector('.led'), g: g.querySelector('.glow') }));
    const S = { px: new Array(25).fill(0), btn: { A: false, B: false }, ax: 0, ay: 0, temp: 21, light: 128, gen: 0, H: null, t0: 0, received: '', busy: {}, ac: null, muted: false, running: false };
    function draw() { S.px.forEach((v, i) => { const on = v > 0; leds[i].r.setAttribute('fill', on ? '#ff3b2f' : '#2a2a2a'); leds[i].r.setAttribute('stroke', on ? '#ff8a80' : '#555'); leds[i].g.setAttribute('opacity', on ? (0.35 + v / 15).toFixed(2) : 0); }); }
    function setGrid(str) { str.split(':').forEach((row, y) => [...row].forEach((c, x) => { S.px[y * 5 + x] = +c; })); draw(); }
    const alive = g => { if (g !== S.gen) throw STOP; };
    const wait = (ms, g) => new Promise((res, rej) => { const t = setTimeout(() => (g === S.gen ? res() : rej(STOP)), Math.max(0, ms)); S.timers.push(t); });
    S.timers = [];
    function tone(freq, ms) {
      if (S.muted || !freq) return;
      try { if (!S.ac) S.ac = new (window.AudioContext || window.webkitAudioContext)(); if (S.ac.state === 'suspended') S.ac.resume();
        const o = S.ac.createOscillator(), gn = S.ac.createGain(), t = S.ac.currentTime; o.type = 'square'; o.frequency.value = freq;
        gn.gain.setValueAtTime(0.06, t); gn.gain.setValueAtTime(0.06, t + ms / 1000 * 0.9); gn.gain.linearRampToValueAtTime(0, t + ms / 1000);
        o.connect(gn).connect(S.ac.destination); o.start(t); o.stop(t + ms / 1000 + 0.02); S.osc = o; } catch (e) {}
    }
    const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
    function api(g) {
      const mb = {
        received: '',
        async tick() { alive(g); await new Promise(r => setTimeout(r, 0)); alive(g); },
        async pause(ms) { alive(g); await wait(Number(ms) || 0, g); },
        async showLeds(str) { alive(g); setGrid(str); },
        clear() { alive(g); S.px.fill(0); draw(); },
        plot(x, y, v) { alive(g); x = Math.max(0, Math.min(4, Math.floor(+x || 0))); y = Math.max(0, Math.min(4, Math.floor(+y || 0))); S.px[y * 5 + x] = v; draw(); },
        toggle(x, y) { x = Math.max(0, Math.min(4, Math.floor(+x || 0))); y = Math.max(0, Math.min(4, Math.floor(+y || 0))); mb.plot(x, y, S.px[y * 5 + x] ? 0 : 9); },
        point(x, y) { x = Math.max(0, Math.min(4, Math.floor(+x || 0))); y = Math.max(0, Math.min(4, Math.floor(+y || 0))); return S.px[y * 5 + x] > 0; },
        async showNumber(n) {
          alive(g); n = Number(n);
          if (Number.isInteger(n) && n >= 0 && n <= 9) { showChar(String(n)); return; }
          await mb.scroll(Number.isInteger(n) ? String(n) : String(+n.toPrecision(12)));
        },
        async scroll(text) {
          alive(g); text = String(text);
          if (/[^\x20-\x7e°]/.test(text) && hooks.warn) hooks.warn('한글 같은 글자는 진짜 마이크로비트에서 ?로 나와요. 영어와 숫자를 써 주세요.');
          const cols = [];
          for (const ch of text) { const gl = glyph(ch); const w = gl[0].length; for (let c = 0; c < w; c++) cols.push(gl.map(r => r[c] === '#' ? 9 : 0)); cols.push([0, 0, 0, 0, 0]); }
          const all = [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]].concat(cols).concat([[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]);
          for (let k = 0; k + 5 <= all.length; k++) { for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) S.px[y * 5 + x] = all[k + x][y]; draw(); await wait(150, g); }
        },
        isPressed(b) { return b === 'AB' ? S.btn.A && S.btn.B : !!S.btn[b]; },
        accel(a) { return a === 'x' ? S.ax : a === 'y' ? S.ay : -Math.round(Math.sqrt(Math.max(0, 1024 * 1024 - S.ax * S.ax - S.ay * S.ay))); },
        temperature() { return S.temp; }, light() { return S.light; }, runningTime() { return Math.round(performance.now() - S.t0); },
        async tone(freq, ms) { alive(g); tone(+freq, +ms); await wait(+ms, g); },
        async melody(list) {
          let oct = 4, dur = 4;
          for (const n of list) {
            alive(g); const m = String(n).toLowerCase().match(/^([a-gr])([#b]?)(\d)?(?::(\d+))?$/); if (!m) continue;
            if (m[3]) oct = +m[3]; if (m[4]) dur = +m[4];
            const ms = dur * 125;
            if (m[1] === 'r') { await wait(ms, g); continue; }
            const semi = NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0), midi = 12 * (oct + 1) + semi;
            tone(440 * Math.pow(2, (midi - 69) / 12), ms); await wait(ms, g);
          }
        },
        radioGroup(n) { S.group = n; },
        radioSend(v) { if (hooks.print) hooks.print('📡 무선으로 보냄: ' + v + '  (화면 속에서는 다른 마이크로비트가 없어요)', 'radio'); },
        num(v) { const f = parseFloat(v); return isNaN(f) ? 0 : f; },
        print(v) { if (hooks.print) hooks.print(String(v)); },
        game(k, v) { alive(g); if (hooks.game) hooks.game(k, v); }
      };
      Object.defineProperty(mb, 'received', { get: () => S.received });
      return mb;
    }
    function showChar(ch) { const gl = glyph(ch), w = gl[0].length, off = Math.floor((5 - w) / 2); S.px.fill(0); gl.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') S.px[y * 5 + x + off] = 9; })); draw(); }
    const handleErr = e => { if (e === STOP) return; console.error(e); if (hooks.error) hooks.error(e.message || String(e)); };
    function fire(fn, key) {
      if (!S.running || !fn || S.busy[key]) return;
      const g = S.gen; S.busy[key] = true;
      fn().catch(handleErr).finally(() => { if (g === S.gen) S.busy[key] = false; });
    }
    const self = {
      run(code) {
        self.stop(); S.px.fill(0); draw();
        let H; const g = ++S.gen, mb = api(g);
        try { H = new Function('mb', '"use strict";\n' + code)(mb); } catch (e) { handleErr(e); return; }
        S.H = H; S.t0 = performance.now(); S.running = true; S.busy = {}; S.received = '';
        (async () => {
          try {
            if (H.start) await H.start();
            while (g === S.gen && H.forever) { await H.forever(); await wait(16, g); }
          } catch (e) { handleErr(e); }
        })();
      },
      stop() { S.gen++; S.running = false; S.timers.forEach(clearTimeout); S.timers = []; S.busy = {}; try { if (S.osc) S.osc.stop(); } catch (e) {} },
      reset() { self.stop(); S.px.fill(0); draw(); },
      press(b, down) {
        S.btn[b] = down; el.querySelector('[data-btn="' + b + '"]') && el.querySelector('[data-btn="' + b + '"] circle').setAttribute('fill', down ? '#555' : '#222');
        if (!down || !S.H) return;
        if (S.btn.A && S.btn.B && S.H.buttons.AB) fire(S.H.buttons.AB, 'AB');
        else if (S.H.buttons[b]) fire(S.H.buttons[b], b);
      },
      gesture(name) { if (S.H && S.H.gestures[name]) fire(S.H.gestures[name], 'g_' + name); },
      tilt(x, y) {
        const px = S.ax, py = S.ay; S.ax = x; S.ay = y;
        if (x > 500 && px <= 500) self.gesture('right'); if (x < -500 && px >= -500) self.gesture('left');
        if (y > 500 && py <= 500) self.gesture('down'); if (y < -500 && py >= -500) self.gesture('up');
      },
      setTemp(t) { S.temp = t; }, setLight(l) { S.light = l; }, mute(m) { S.muted = m; },
      radio(v) { S.received = String(v); if (S.H && S.H.radio) fire(S.H.radio, 'radio'); else if (hooks.print) hooks.print('📡 받았지만 "무선으로 받으면" 블록이 없어요', 'radio'); },
      gameEvent(name) { if (S.H && S.H.game && S.H.game[name]) fire(S.H.game[name], 'ge_' + name); },
      isRunning: () => S.running, grid: () => S.px.slice()
    };
    /* 버튼: 마우스·터치·키보드 */
    el.querySelectorAll('[data-btn]').forEach(bt => {
      const b = bt.dataset.btn;
      bt.addEventListener('pointerdown', e => { e.preventDefault(); try { bt.setPointerCapture(e.pointerId); } catch (x) {} self.press(b, true); });
      bt.addEventListener('pointerup', () => self.press(b, false)); bt.addEventListener('pointercancel', () => self.press(b, false));
      bt.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!S.btn[b]) self.press(b, true); } });
      bt.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') self.press(b, false); });
    });
    draw();
    return self;
  }
  window.MBSim = MBSim;
})();
