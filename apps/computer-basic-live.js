// 🖥️ 꿈틀 컴퓨터 첫걸음 · 학생 화면과 선생님 화면이 함께 쓰는 부분
// 공개 실시간 중계 서버(MQTT)를 쓰므로, 이름과 점수는 선생님만 풀 수 있게 잠가서(공개 열쇠 암호화) 보내요.
// 여기 있는 PUB은 '잠그는' 열쇠라 공개돼도 괜찮아요. '푸는' 열쇠는 선생님 전용 주소(#k=…)에만 있어요.
// 결과는 서버에 남겨 두는(retain) 메시지라 선생님이 나중에 화면을 열어도 볼 수 있어요.
(() => {
  'use strict';
  const BROKER = new URLSearchParams(location.search).get('broker') || 'wss://broker.hivemq.com:8884/mqtt' /* 결과를 남겨 두려면 retain이 되는 서버여야 해요 (emqx 공개 서버는 안 돼요) */;
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = u => btoa(String.fromCharCode(...u)), un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const PUB = { kty: 'EC', crv: 'P-256', x: 'M96kXSTftBlJ4ivmGv6ZLAW1Q8RHqwGQC6ZeMQoDZdw', y: 'glVJQ5Kcek_6YvS6k8YSn5CA62sFW-kPISZnj9IcHG4' }, TOPIC = 'kkcom-v2/d73c872b42273a4b30320ea8', EC = { name: 'ECDH', namedCurve: 'P-256' };
  const C = { topic: TOPIC, client: null, connected: false }; let pub = null, priv = null;
  C.STEPS = [['mouse', '🖱️', '마우스'], ['key', '⌨️', '키보드'], ['hs', '🧩', '하드웨어·소프트웨어'], ['power', '🔌', '켜기·끄기'], ['desk', '🗂️', '바탕화면'], ['safe', '🤝', '약속']];
  C.QUIZ = ['본체 찾기', '키보드 찾기', '아이콘 여는 방법', '오른쪽 버튼이 하는 일', '휠 찾기', '글자 지우는 키', '띄어 쓰는 키', '하드웨어 고르기', '소프트웨어 고르기', '바르게 끄는 방법', '휴지통', '이름 붙이기'];

  const aes = async (prv, pb) => crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', await crypto.subtle.deriveBits({ name: 'ECDH', public: pb }, prv, 256)), 'AES-GCM', false, ['encrypt', 'decrypt']);
  async function seal(obj) {
    pub = pub || await crypto.subtle.importKey('jwk', PUB, EC, true, []);
    const e = await crypto.subtle.generateKey(EC, true, ['deriveBits']), iv = crypto.getRandomValues(new Uint8Array(12)), k = await aes(e.privateKey, pub);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(JSON.stringify(obj))));
    return [new Uint8Array(await crypto.subtle.exportKey('raw', e.publicKey)), iv, ct].map(b64).join('.');
  }
  async function open(s) {
    const [e, iv, ct] = s.split('.').map(un64), k = await aes(priv, await crypto.subtle.importKey('raw', e, EC, false, []));
    return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, k, ct)));
  }

  // 선생님 열쇠가 맞으면 true
  C.unlock = async d => { try { priv = await crypto.subtle.importKey('jwk', { ...PUB, d }, EC, false, ['deriveBits']); const t = await seal({ ok: 1 }); return (await open(t)).ok === 1; } catch (e) { priv = null; return false; } };

  // h: { teacher, onStudent(id, data), onConn(bool) }
  C.connect = async h => {
    C.disconnect();
    if (typeof mqtt === 'undefined' || !window.crypto || !crypto.subtle) throw new Error('no-live');
    const T = C.topic, c = C.client = mqtt.connect(BROKER, { clientId: 'kc_' + Math.random().toString(16).slice(2, 12), clean: true, keepalive: 30, reconnectPeriod: 2500, connectTimeout: 8000 });
    c.on('connect', () => { C.connected = true; if (h.teacher) c.subscribe(T + '/st/+', { qos: 1 }, () => c.publish(T + '/hello', '1')); else c.subscribe(T + '/hello'); h.onConn && h.onConn(true); });
    c.on('close', () => { if (C.client !== c) return; C.connected = false; h.onConn && h.onConn(false); });
    c.on('error', () => {});
    c.on('message', async (topic, payload) => {
      if (C.client !== c) return;
      const raw = payload.toString(), sub = topic.slice(T.length);
      if (sub === '/hello') { h.onHello && h.onHello(); return; }
      const id = sub.slice(4);
      if (!raw || raw.length > 6000 || !/^[0-9a-f]{16}$/.test(id)) return;
      try { h.onStudent && h.onStudent(id, clean(await open(raw))); } catch (e) { /* 다른 열쇠로 만든 내용은 무시 */ }
    });
  };
  C.disconnect = () => { const c = C.client; C.client = null; C.connected = false; try { c && c.end(true); } catch (e) {} };
  // 서버가 '받았어요'라고 답해야 성공으로 봐요
  const publish = (sub, body) => new Promise((ok, no) => {
    const c = C.client; if (!c || !C.connected) return no(new Error('offline'));
    const t = setTimeout(() => no(new Error('timeout')), 8000);
    c.publish(C.topic + sub, body, { qos: 1, retain: true }, e => { clearTimeout(t); e ? no(e) : ok(); });
  });
  C.saveStudent = async (id, data) => publish('/st/' + id, await seal(data));
  C.removeStudent = id => publish('/st/' + id, '');

  // 밖에서 온 값은 모양을 맞춰서만 써요
  const int = (v, a, b) => Math.max(a, Math.min(b, Math.round(Number(v) || 0)));
  function clean(d) {
    const o = { n: String(d.n || '?').slice(0, 10), t: int(d.t, 0, 9e15), p: {}, q: null };
    C.STEPS.forEach(([k]) => { o.p[k] = int(d.p && d.p[k], 0, 100); });
    if (d.q && Array.isArray(d.q.a)) {
      const a = C.QUIZ.map((_, i) => d.q.a[i] === 1 ? 1 : d.q.a[i] === 0 ? 0 : null);
      o.q = { a, w: C.QUIZ.map((_, i) => String((d.q.w && d.q.w[i]) || '').slice(0, 40)), score: a.filter(x => x === 1).length, done: !!d.q.done, first: d.q.first == null ? null : int(d.q.first, 0, C.QUIZ.length), tries: int(d.q.tries, 1, 99), sec: int(d.q.sec, 0, 99999) };
    }
    return o;
  }
  window.KCOM = C;
})();
