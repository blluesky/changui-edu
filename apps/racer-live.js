// 🏁 꿈틀 레이서 라이브 경주 - 공개 실시간 중계 서버(MQTT)로 친구들과 동시에 달리기
// 선생님 화면이 방을 만들고 출발을 승인해요. 모든 기기의 시간은 선생님 화면 시계에 맞춰요.
(() => {
  'use strict';
  const q = new URLSearchParams(location.search);
  const BROKER = q.get('broker') || 'wss://broker.hivemq.com:8884/mqtt' /* 기록이 남으려면 retain이 되는 서버여야 해요 (emqx 공개 서버는 안 돼요) */;
  const COUNT_MS = 4000;
  const L = {
    room: '', topic: '', client: null, connected: false, myId: '',
    game: { n: 0, st: 'lobby', start: 0, stage: 0, by: '' },
    off: 0, clk: [], clkSrc: '', synced: false,
    peers: new Map(), onGame: null, onConnect: null,
  };
  L.cleanRoom = s => String(s || '').replace(/[^\w가-힣-]/g, '').slice(0, 16);
  L.now = () => Date.now() + L.off;
  const num = (v, d = 0) => (typeof v === 'number' && isFinite(v) ? v : d);
  L.connect = (room, id, cb) => {
    if (typeof mqtt === 'undefined') { cb && cb(new Error('no mqtt')); return; }
    L.room = L.cleanRoom(room); L.topic = 'kkracer-live-v1/' + L.room; L.myId = id;
    const c = mqtt.connect(BROKER, { clientId: 'kr_' + Math.random().toString(16).slice(2, 10), clean: true, keepalive: 30, reconnectPeriod: 2000, connectTimeout: 8000 });
    L.client = c; let first = true;
    c.on('connect', () => {
      L.connected = true;
      c.subscribe([L.topic + '/s/+', L.topic + '/game', L.topic + '/clock'], { qos: 0 });
      if (first) { first = false; setTimeout(() => cb && cb(null), 700); }
    });
    c.on('close', () => { L.connected = false; }); c.on('offline', () => { L.connected = false; });
    c.on('error', () => {});
    c.on('message', (topic, payload) => {
      let m; try { m = JSON.parse(payload.toString()); } catch (e) { return; }
      if (topic.endsWith('/game')) onGame(m); else if (topic.endsWith('/clock')) onClock(m); else onState(m);
    });
  };
  L.disconnect = () => { try { L.client && L.client.end(true); } catch (e) {} L.client = null; L.connected = false; L.peers.clear(); L.game = { n: 0, st: 'lobby', start: 0, stage: 0, by: '' }; };
  L.pub = (sub, obj, opts) => { if (L.client && L.connected) L.client.publish(L.topic + sub, JSON.stringify(obj), opts || { qos: 0 }); };
  // 시계 맞추기 (가장 덜 늦게 온 값 기준)
  function onClock(m) {
    if (!m || typeof m.id !== 'string' || !(Number(m.t) > 0) || m.id === L.myId) return;
    const src = L.game.by || L.clkSrc || m.id; if (m.id !== src) return;
    if (L.clkSrc !== src) { L.clkSrc = src; L.clk = []; }
    const now = Date.now(); L.clk.push([now, Number(m.t) - now]);
    while (L.clk.length > 25 || (L.clk.length > 3 && now - L.clk[0][0] > 30000)) L.clk.shift();
    L.off = Math.max(...L.clk.map(c => c[1])); L.synced = true;
  }
  function onGame(m) {
    if (!m || !(Number(m.n) >= 0)) return;
    if (m.st === 'run' && Date.now() - Number(m.start) > 20 * 60000) m = Object.assign({}, m, { st: 'lobby' }); // 지난 시간에 끝내지 않은 경주
    const by = typeof m.by === 'string' ? m.by : '';
    if (by && by !== L.game.by) { L.clk = []; L.clkSrc = by; if (by === L.myId) { L.off = 0; L.synced = true; } }
    L.game = { n: Number(m.n), st: m.st === 'run' ? 'run' : 'lobby', start: Number(m.start) || 0, stage: Math.max(0, Math.min(5, Number(m.stage) | 0)), by };
    if (L.onGame) L.onGame(L.game);
  }
  // 선생님 화면
  L.teacherStart = stage => { const g = { n: L.game.n + 1, st: 'run', start: Date.now() + COUNT_MS, stage, by: L.myId }; L.off = 0; L.synced = true; L.clk = []; L.clkSrc = L.myId; onGame(g); L.pub('/game', g, { qos: 1, retain: true }); L.clock(); };
  L.teacherLobby = stage => { const g = { n: L.game.n, st: 'lobby', start: L.game.start, stage: stage == null ? L.game.stage : stage, by: L.myId }; onGame(g); L.pub('/game', g, { qos: 1, retain: true }); };
  // 순위 초기화: 경주 번호를 하나 올려서 지난 결과가 모든 화면에서 빠져요
  L.resetRace = stage => { const g = { n: L.game.n + 1, st: 'lobby', start: 0, stage, by: L.myId }; onGame(g); L.pub('/game', g, { qos: 1, retain: true }); };
  L.clock = () => L.pub('/clock', { id: L.myId, t: Math.round(L.now()) });
  // 친구들 상태 (위치는 끊김 없이 앞으로 굴리며 부드럽게 따라가기)
  function onState(m) {
    if (!m || typeof m.id !== 'string' || m.id === L.myId) return;
    let p = L.peers.get(m.id);
    if (!p) { if (L.peers.size >= 60) return; p = { id: m.id }; L.peers.set(m.id, p); }
    p.name = String(m.n || '?').slice(0, 8); p.col = num(m.c) | 0; p.md = m.md === 'gen' ? 'gen' : 'mb';
    p.r = num(m.r); p.s = num(m.s); p.st = ['play', 'fin', 'lobby'].includes(m.st) ? m.st : 'lobby';
    p.v = num(m.v); p.x = num(m.x); p.cn = num(m.cn); p.cr = num(m.cr); p.ft = num(m.ft); p.fz = num(m.fz, 1); p.last = Date.now();
    const age = p.st === 'play' && L.synced && m.t ? Math.max(0, Math.min(800, L.now() - num(m.t))) : 0;
    p.rz = num(m.z) + p.v * age / 1000;
    if (p.gz == null || Math.abs(p.rz - p.gz) > 3000 || p.st !== 'play') p.gz = p.rz;
    if (p.gx == null) p.gx = p.x;
  }
  L.tick = dt => {
    const k = 1 - Math.exp(-dt / 0.15);
    for (const p of L.peers.values()) {
      if (p.st === 'play') { p.rz += p.v * dt; p.gz += p.v * dt; }
      p.gz += (p.rz - p.gz) * k; p.gx += (p.x - p.gx) * k;
    }
  };
  L.list = () => { const now = Date.now(); for (const [id, p] of L.peers) if (now - p.last > 6000) L.peers.delete(id); return [...L.peers.values()]; };
  // 순위: 골인한 사람(빠른 순) → 달리는 사람(멀리 간 순)
  L.rank = (race, me) => {
    const all = L.list().filter(p => p.r === race && p.st !== 'lobby').map(p => ({ id: p.id, name: p.name, col: p.col, md: p.md, ft: p.ft, pct: Math.min(1, p.gz / Math.max(1, p.fz)), v: p.v, cn: p.cn, cr: p.cr }));
    if (me) all.push(me);
    return all.sort((a, b) => (a.ft && b.ft) ? a.ft - b.ft : a.ft ? -1 : b.ft ? 1 : b.pct - a.pct);
  };
  window.LIVE = L;
})();
