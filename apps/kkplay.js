/* 꿈틀 교실 놀이 공용 도구: 명단, 모둠 점수판, 효과음, 전체 화면 */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* 알림 */
  let toastEl, toastT;
  function toast(m) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2000);
  }

  /* 효과음 (브라우저에서 직접 만들어요) */
  const SOUND_KEY = 'kkumteul-play-sound';
  let soundOn = load(SOUND_KEY, true), ctx = null, master = null;
  function ac() {
    if (!soundOn) return null;
    try {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  function tone(f, d, type, v, w, slide) {
    const a = ac(); if (!a) return;
    const t = a.currentTime + (w || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.2, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(master); o.start(t); o.stop(t + d + 0.03);
  }
  const snd = {
    tick() { tone(1200, 0.03, 'square', 0.06); },
    tock() { tone(700, 0.05, 'triangle', 0.12); },
    ok() { tone(784, 0.12, 'triangle', 0.25); tone(1175, 0.2, 'triangle', 0.22, 0.09); },
    bad() { tone(220, 0.22, 'sawtooth', 0.1, 0, 140); },
    pass() { tone(500, 0.12, 'sine', 0.15, 0, 300); },
    ding() { tone(1568, 0.5, 'sine', 0.22); tone(2093, 0.6, 'sine', 0.12, 0.02); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i > 3 ? 0.35 : 0.16, 'triangle', 0.22, i * 0.11)); },
    drum() { tone(140, 0.12, 'sine', 0.35, 0, 70); },
    alarm() { for (let i = 0; i < 6; i++) { tone(880, 0.16, 'square', 0.12, i * 0.32); tone(660, 0.16, 'square', 0.12, i * 0.32 + 0.16); } },
    beep() { tone(988, 0.12, 'square', 0.12); },
    star() { [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.18, 'sine', 0.14, i * 0.06)); }
  };
  function soundButton(btn) {
    const draw = () => btn.textContent = soundOn ? '🔊 소리' : '🔇 소리';
    draw(); btn.title = '소리 켜기/끄기';
    btn.addEventListener('click', () => { soundOn = !soundOn; save(SOUND_KEY, soundOn); draw(); btn.blur(); if (soundOn) snd.ok(); });
  }

  /* 전체 화면 */
  function fullButton(btn) {
    btn.title = '전체 화면 (F)';
    const draw = () => btn.textContent = document.fullscreenElement ? '🗗 작게' : '⛶ 전체 화면';
    draw();
    btn.addEventListener('click', () => { btn.blur(); if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); });
    document.addEventListener('fullscreenchange', draw);
  }

  /* 우리 반 명단 (모든 교실 놀이가 함께 써요) */
  const ROSTER_KEY = 'kkumteul-class-roster';
  const roster = {
    get() { return load(ROSTER_KEY, []).filter(Boolean); },
    set(list) { save(ROSTER_KEY, list.map(s => String(s).trim()).filter(Boolean)); },
    edit(onSave) {
      let m = document.getElementById('kkRoster');
      if (!m) {
        m = document.createElement('div'); m.className = 'modal'; m.id = 'kkRoster';
        m.innerHTML = '<div class="box"><h2>👩‍🎓 우리 반 명단</h2><p class="muted" style="margin:0 0 8px;font-size:14px">한 줄에 한 명씩 써 주세요. 뽑기·모둠 나누기·사다리에서 함께 써요. (이 컴퓨터에만 저장돼요)</p>' +
          '<textarea class="inp" id="kkRosterTa" rows="12" placeholder="김하늘&#10;이바다&#10;박솔잎"></textarea>' +
          '<div class="row" style="margin-top:8px"><span class="muted" id="kkRosterN"></span><span style="flex:1"></span><button class="btn" id="kkNum">🔢 번호로 채우기</button></div>' +
          '<div class="mbtns"><button class="btn" id="kkRosterX">취소</button><button class="btn pri" id="kkRosterOk">저장</button></div></div>';
        document.body.appendChild(m);
        const ta = m.querySelector('#kkRosterTa'), cnt = () => m.querySelector('#kkRosterN').textContent = ta.value.split('\n').filter(s => s.trim()).length + '명';
        ta.addEventListener('input', cnt);
        m.querySelector('#kkNum').onclick = () => { const n = parseInt(prompt('몇 번까지 만들까요?', '25'), 10); if (n > 0 && n <= 200) { ta.value = Array.from({ length: n }, (_, i) => (i + 1) + '번').join('\n'); cnt(); } };
        m.querySelector('#kkRosterX').onclick = () => m.classList.remove('open');
        m.addEventListener('mousedown', e => { if (e.target === m) m.classList.remove('open'); });
        m._cnt = cnt;
      }
      m.querySelector('#kkRosterTa').value = roster.get().join('\n'); m._cnt();
      m.querySelector('#kkRosterOk').onclick = () => { roster.set(m.querySelector('#kkRosterTa').value.split('\n')); m.classList.remove('open'); toast('명단을 저장했어요 (' + roster.get().length + '명)'); if (onSave) onSave(roster.get()); };
      m.classList.add('open'); setTimeout(() => m.querySelector('#kkRosterTa').focus(), 50);
    }
  };

  /* 모둠 점수판 */
  const TEAM_KEY = 'kkumteul-teams-v1';
  const TCOLORS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6', '#64748b'];
  const TNAMES = ['1모둠', '2모둠', '3모둠', '4모둠', '5모둠', '6모둠', '7모둠', '8모둠'];
  function scoreboard(el, opt) {
    opt = opt || {};
    const KEY = opt.key || TEAM_KEY + '-' + (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
    let st = load(KEY, null);
    if (!st || !st.teams) st = { teams: TNAMES.slice(0, 4).map((n, i) => ({ name: n, score: 0 })), active: 0 };
    const persist = () => save(KEY, st);
    el.innerHTML = '<div class="kk-scorebar"><b>🏆 모둠 점수</b><select class="inp" style="padding:4px 8px" title="모둠 수">' + [2, 3, 4, 5, 6, 7, 8].map(n => '<option value="' + n + '">' + n + '모둠</option>').join('') + '</select><button class="btn" style="height:34px;padding:0 12px;font-size:14px" data-reset>점수 0으로</button>' + (opt.turns ? '<button class="btn" style="height:34px;padding:0 12px;font-size:14px" data-next>➡️ 다음 모둠 차례</button>' : '') + '<span class="muted" style="font-size:12.5px">모둠 이름은 눌러서 바꿔요</span></div><div class="kk-score"></div>';
    const grid = el.querySelector('.kk-score'), sel = el.querySelector('select');
    function draw(bumpI) {
      sel.value = st.teams.length;
      const max = Math.max(...st.teams.map(t => t.score));
      grid.innerHTML = st.teams.map((t, i) => '<div class="kk-team' + (opt.turns && i === st.active ? ' active' : '') + (i === bumpI ? ' bump' : '') + '" style="--tc:' + TCOLORS[i] + '" data-i="' + i + '">' + (max > 0 && t.score === max ? '<span class="crown">👑</span>' : '') + '<div class="tn" contenteditable="true" spellcheck="false">' + esc(t.name) + '</div><div class="ts">' + t.score + '</div><div class="tb"><button data-d="-1" title="1점 빼기">−</button><button data-d="1" title="1점 더하기">＋</button></div></div>').join('');
    }
    sel.onchange = () => { const n = +sel.value; while (st.teams.length < n) st.teams.push({ name: TNAMES[st.teams.length], score: 0 }); st.teams.length = n; st.active = Math.min(st.active, n - 1); persist(); draw(); sel.blur(); };
    el.querySelector('[data-reset]').onclick = e => { e.currentTarget.blur(); if (!confirm('모든 모둠 점수를 0으로 할까요?')) return; st.teams.forEach(t => t.score = 0); st.active = 0; persist(); draw(); };
    const nb = el.querySelector('[data-next]'); if (nb) nb.onclick = e => { e.currentTarget.blur(); api.next(); };
    grid.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; b.blur(); const i = +b.closest('.kk-team').dataset.i; api.add(i, +b.dataset.d); });
    grid.addEventListener('keydown', e => { if (e.target.classList.contains('tn') && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } e.stopPropagation(); });
    grid.addEventListener('focusout', e => { if (!e.target.classList.contains('tn')) return; const i = +e.target.closest('.kk-team').dataset.i; st.teams[i].name = e.target.textContent.trim() || TNAMES[i]; persist(); draw(); });
    const api = {
      add(i, d) { if (i < 0 || i >= st.teams.length) return; st.teams[i].score = Math.max(0, st.teams[i].score + d); persist(); draw(i); if (d > 0) snd.ok(); },
      addActive(d) { api.add(st.active, d); },
      next() { st.active = (st.active + 1) % st.teams.length; persist(); draw(); toast(st.teams[st.active].name + ' 차례예요'); },
      active() { return st.active; }, teams() { return st.teams; }, redraw: draw
    };
    draw(); return api;
  }

  function download(name, blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }
  /* 입력 칸에 있을 때는 단축키를 쓰지 않아요 */
  const typing = () => { const a = document.activeElement; return a && (/input|textarea|select/i.test(a.tagName) || a.isContentEditable); };
  function modals() {
    document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('.modal').classList.remove('open')));
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('mousedown', e => { if (e.target === m) m.classList.remove('open'); }));
    addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open')); });
  }
  window.KK = { $, esc, shuffle, load, save, toast, snd, tone, soundButton, fullButton, roster, scoreboard, download, typing, modals };
})();
