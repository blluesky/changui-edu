// ⌨️ 꿈틀 타자연습 · 우리 반 순위 + 실시간 타자 대결
// 공개 실시간 중계 서버(MQTT)를 써요. 같은 '반 코드'를 넣은 친구들끼리만 순위와 대결이 이어져요.
// 챕터 기록은 서버에 남겨 두는(retain) 메시지라 나중에 들어와도 순위를 볼 수 있어요.
(() => {
  'use strict';
  const q = new URLSearchParams(location.search);
  const BROKER = q.get('broker') || 'wss://broker.hivemq.com:8884/mqtt' /* 기록이 남으려면 retain이 되는 서버여야 해요 (emqx 공개 서버는 안 돼요) */;
  const COUNT_MS = 4000;
  const num = (v, d = 0) => (typeof v === 'number' && isFinite(v) ? v : d);
  const T = {
    room: '', topic: '', client: null, connected: false, myId: '',
    game: { n: 0, st: 'lobby', start: 0, lang: 'ko', ch: 0, by: '' },
    off: 0, clk: [], clkSrc: '', synced: false,
    peers: new Map(), recs: new Map(),
    onGame: null, onRec: null, onConn: null,
  };
  T.cleanRoom = s => String(s || '').trim().replace(/[^\w가-힣-]/g, '').slice(0, 16);
  T.now = () => Date.now() + T.off;
  T.connect = (room, id, cb) => {
    T.disconnect();
    if (typeof mqtt === 'undefined') { cb && cb(new Error('no mqtt')); return; }
    T.room = T.cleanRoom(room); T.topic = 'kktazza-v1/' + T.room; T.myId = id;
    const c = mqtt.connect(BROKER, { clientId: 'kt_' + Math.random().toString(16).slice(2, 10), clean: true, keepalive: 30, reconnectPeriod: 2000, connectTimeout: 8000 });
    T.client = c; let first = true;
    c.on('connect', () => {
      T.connected = true; T.onConn && T.onConn(true);
      T.recs.clear(); T.onRec && T.onRec(''); // 끊긴 사이 초기화된 기록이 남지 않게 새로 받아요
      c.subscribe([T.topic + '/s/+', T.topic + '/game', T.topic + '/clock', T.topic + '/rec/#'], { qos: 0 });
      if (first) { first = false; setTimeout(() => cb && cb(null), 800); }
    });
    c.on('close', () => { T.connected = false; T.onConn && T.onConn(false); });
    c.on('offline', () => { T.connected = false; });
    c.on('error', () => {});
    c.on('message', (topic, payload) => {
      const raw = payload.toString(), sub = topic.slice(T.topic.length);
      if (sub.startsWith('/rec/')) { onRec(sub, raw); return; }
      let m; try { m = JSON.parse(raw); } catch (e) { return; }
      if (sub === '/game') onGame(m); else if (sub === '/clock') onClock(m); else if (sub.startsWith('/s/')) onState(m);
    });
  };
  T.disconnect = () => { try { T.client && T.client.end(true); } catch (e) {} T.client = null; T.connected = false; T.peers.clear(); T.recs.clear(); T.game = { n: 0, st: 'lobby', start: 0, lang: 'ko', ch: 0, by: '' }; };
  T.pub = (sub, obj, opts) => { if (T.client && T.connected) T.client.publish(T.topic + sub, typeof obj === 'string' ? obj : JSON.stringify(obj), opts || { qos: 0 }); };

  /* ── 챕터별 우리 반 기록 ── */
  const recKey = (lang, ch) => lang + '/' + ch;
  function onRec(sub, raw) {
    const p = sub.split('/'); // ['', 'rec', lang, ch, id]
    if (p.length !== 5) return;
    const key = recKey(p[2], p[3]), id = p[4];
    if (!T.recs.has(key)) T.recs.set(key, new Map());
    const box = T.recs.get(key);
    if (!raw) { box.delete(id); T.onRec && T.onRec(key); return; }
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || !(num(m.cpm) > 0)) return;
    box.set(id, { id, name: String(m.n || '?').slice(0, 8), cpm: Math.round(num(m.cpm)), acc: Math.round(num(m.acc)), sec: num(m.sec), t: num(m.t) });
    T.onRec && T.onRec(key);
  }
  T.saveRec = (lang, ch, rec) => {
    const key = recKey(lang, ch);
    if (!T.recs.has(key)) T.recs.set(key, new Map());
    T.recs.get(key).set(T.myId, { id: T.myId, name: rec.n, cpm: rec.cpm, acc: rec.acc, sec: rec.sec, t: Date.now() });
    if (T.client) T.client.publish(T.topic + '/rec/' + lang + '/' + ch + '/' + T.myId, JSON.stringify({ n: rec.n, cpm: rec.cpm, acc: rec.acc, sec: rec.sec, t: Date.now() }), { qos: 1, retain: true }); // 잠깐 끊겨도 다시 이어지면 보내요
  };
  // 점수 = 타수 × 정확도(%) — 오타 없이 정확할수록 점수가 높아요
  T.score = r => Math.round((r.cpm || 0) * (r.acc == null ? 100 : r.acc) / 100);
  // 순위: 점수 높은 순 → 정확도 높은 순 → 먼저 세운 기록
  T.recList = (lang, ch) => [...(T.recs.get(recKey(lang, ch)) || new Map()).values()].sort((a, b) => T.score(b) - T.score(a) || b.acc - a.acc || a.t - b.t);
  T.myRec = (lang, ch) => (T.recs.get(recKey(lang, ch)) || new Map()).get(T.myId) || null;
  // 초기화: 서버가 받았다고 답한 기록만 화면에서도 지워요 → 모두 지워지면 true
  T.clearRecs = async (lang, ch) => {
    if (!T.client || !T.connected) return false;
    const jobs = [];
    for (const [key, box] of T.recs) {
      if (lang != null && key !== recKey(lang, ch)) continue;
      for (const id of [...box.keys()]) jobs.push(new Promise(ok => {
        const to = setTimeout(() => ok(false), 8000);
        T.client.publish(T.topic + '/rec/' + key + '/' + id, '', { qos: 1, retain: true }, e => { clearTimeout(to); if (!e) { box.delete(id); T.onRec && T.onRec(key); } ok(!e); });
      }));
    }
    return (await Promise.all(jobs)).every(Boolean);
  };

  /* ── 모두 같은 시계 (선생님 화면 기준) ── */
  function onClock(m) {
    if (!m || typeof m.id !== 'string' || !(Number(m.t) > 0) || m.id === T.myId) return;
    const src = T.game.by || T.clkSrc || m.id; if (m.id !== src) return;
    if (T.clkSrc !== src) { T.clkSrc = src; T.clk = []; }
    const now = Date.now(); T.clk.push([now, Number(m.t) - now]);
    while (T.clk.length > 25 || (T.clk.length > 3 && now - T.clk[0][0] > 30000)) T.clk.shift();
    T.off = Math.max(...T.clk.map(c => c[1])); T.synced = true;
  }
  function onGame(m) {
    if (!m || !(Number(m.n) >= 0)) return;
    if (m.st === 'run' && Date.now() - Number(m.start) > 20 * 60000) m = Object.assign({}, m, { st: 'lobby' }); // 지난 시간에 끝내지 않은 대결
    const by = typeof m.by === 'string' ? m.by : '';
    if (by && by !== T.game.by) { T.clk = []; T.clkSrc = by; if (by === T.myId) { T.off = 0; T.synced = true; } }
    T.game = { n: Number(m.n), st: m.st === 'run' ? 'run' : 'lobby', start: Number(m.start) || 0, lang: m.lang === 'en' ? 'en' : 'ko', ch: Math.max(0, Number(m.ch) | 0), by };
    T.onGame && T.onGame(T.game);
  }
  T.teacherStart = (lang, ch) => { const g = { n: T.game.n + 1, st: 'run', start: Date.now() + COUNT_MS, lang, ch, by: T.myId }; T.off = 0; T.synced = true; T.clk = []; T.clkSrc = T.myId; onGame(g); T.pub('/game', g, { qos: 1, retain: true }); T.clock(); };
  T.teacherLobby = (lang, ch) => { const g = { n: T.game.n, st: 'lobby', start: T.game.start, lang: lang || T.game.lang, ch: ch == null ? T.game.ch : ch, by: T.myId }; onGame(g); T.pub('/game', g, { qos: 1, retain: true }); };
  // 대결 순위 초기화: 대결 번호를 하나 올려서 지난 결과가 모든 화면에서 빠져요
  T.resetRace = (lang, ch) => { const g = { n: T.game.n + 1, st: 'lobby', start: 0, lang, ch, by: T.myId }; onGame(g); T.pub('/game', g, { qos: 1, retain: true }); };
  T.clock = () => T.pub('/clock', { id: T.myId, t: Math.round(T.now()) });

  /* ── 실시간 대결 친구 상태 ── */
  function onState(m) {
    if (!m || typeof m.id !== 'string' || m.id === T.myId) return;
    let p = T.peers.get(m.id);
    if (!p) { if (T.peers.size >= 60) return; p = { id: m.id }; T.peers.set(m.id, p); }
    p.name = String(m.n || '?').slice(0, 8); p.r = num(m.r); p.st = ['play', 'fin', 'lobby'].includes(m.st) ? m.st : 'lobby';
    p.pct = Math.max(0, Math.min(1, num(m.p))); p.cpm = Math.round(num(m.cpm)); p.acc = Math.round(num(m.acc, 100)); p.ft = num(m.ft); p.last = Date.now();
  }
  T.list = () => { const now = Date.now(); for (const [id, p] of T.peers) if (now - p.last > 7000) T.peers.delete(id); return [...T.peers.values()]; };
  // 대결 순위: 끝낸 사람(점수 = 타수 × 정확도 높은 순, 같으면 빨리 끝낸 순) → 치는 중(많이 친 순)
  T.rank = (race, me) => {
    const all = T.list().filter(p => p.r === race && p.st !== 'lobby').map(p => ({ id: p.id, name: p.name, pct: p.pct, cpm: p.cpm, acc: p.acc, ft: p.ft }));
    if (me) all.push(me);
    return all.sort((a, b) => (a.ft && b.ft) ? (T.score(b) - T.score(a) || a.ft - b.ft) : a.ft ? -1 : b.ft ? 1 : b.pct - a.pct || T.score(b) - T.score(a));
  };
  window.TLIVE = T;
})();
