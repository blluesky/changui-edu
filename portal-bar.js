/* 창의미래교육 공용 상단 메뉴 (회사 로고 + 교육포털 홈 가기)
 * 사용법: <script src="https://blluesky.github.io/changui-edu/portal-bar.js" defer></script>
 *  - 기본: 페이지 맨 위에 얇은 메뉴 바
 *  - data-mode="float": 게임·전체화면 페이지용 작은 떠 있는 버튼 (왼쪽 아래)
 *  - data-mode="none": 메뉴 없이 '위로' 버튼만
 *  - 모든 모드: 아래로 내리면 오른쪽 아래에 '▲ 위로' 버튼
 */
(function () {
  if (window.top !== window.self) return;            // iframe 안에서는 표시 안 함
  if (document.getElementById('cmp-portal') || document.getElementById('cmp-top')) return;

  var me = document.currentScript || document.querySelector('script[src*="portal-bar.js"]');
  var base = me ? me.src.replace(/portal-bar\.js.*$/, '') : 'https://blluesky.github.io/changui-edu/';
  var mode = (me && me.getAttribute('data-mode')) || 'bar';
  var HOME = base;
  var LOGO = base + 'img/logo.png';
  // 예방 캠페인 메뉴 숨김: ['예방 캠페인', '#campaigns'] 를 다시 넣으면 보여요
  var MENU = [
    ['<span class="cmp-xk">크</span>리스마스', 'apps/xmas/'], ['누구나 인공지능', '#ai'], ['누구나 코딩', '#coding'], ['누구나 미디어', '#media'], ['누구나 오피스', '#office'], ['데이터분석', 'apps/smart-bus.html'], ['자료실', 'apps/library.html'], ['강사 모집(마감)', '#work'], ['✉️ 수업 문의', '#inquiry']
  ];

  var css = [
    '#cmp-portal,#cmp-portal *{box-sizing:border-box;margin:0;padding:0;font-family:"Pretendard","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;line-height:1.2;letter-spacing:-.01em}',
    '#cmp-portal a{text-decoration:none}',
    /* 바 모드 */
    '#cmp-portal.cmp-bar{position:relative;z-index:2147483000;background:#fff;border-bottom:1px solid rgba(11,58,91,.10);box-shadow:0 2px 10px rgba(11,58,91,.05)}',
    '#cmp-portal.cmp-bar::before{content:"";display:block;height:3px;background:linear-gradient(90deg,#0b3a5b,#0a6fa8 35%,#0a8fd8 65%,#7fd0ff)}',
    '#cmp-portal .cmp-in{max-width:1200px;margin:0 auto;padding:0 20px;height:56px;display:flex;align-items:center;justify-content:space-between;gap:16px}',
    '#cmp-portal .cmp-logo{display:flex;align-items:center;gap:12px}',
    '#cmp-portal .cmp-logo img{height:32px;width:auto;display:block}',
    '#cmp-portal .cmp-sub{padding-left:12px;border-left:1px solid rgba(11,58,91,.18);font-size:10px;font-weight:800;letter-spacing:.2em;color:#0a6fa8}',
    '#cmp-portal nav{display:flex;align-items:center;gap:2px}',
    '#cmp-portal nav a{padding:8px 11px;font-size:14px;font-weight:600;color:#3a4556;border-radius:8px;transition:background .15s,color .15s;white-space:nowrap}',
    '#cmp-portal .cmp-menu{display:none;border:1px solid rgba(11,58,91,.15);background:#fff;color:#0b3a5b;border-radius:999px;padding:8px 14px;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap}',
    '#cmp-portal .cmp-drop{display:none}',
    '#cmp-portal a[href$="apps/xmas/"]{color:#d62839!important;font-weight:900!important}',
    '#cmp-portal .cmp-xk{position:relative;display:inline-block}',
    '#cmp-portal .cmp-xk::before{content:"🎄";position:absolute;left:50%;top:-13px;transform:translateX(-50%);font-size:12px;line-height:1}',
    '@media (max-width:1100px) and (min-width:861px){#cmp-portal nav a{padding:8px 7px;font-size:13.5px}#cmp-portal .cmp-sub{display:none}}',
    '#cmp-portal nav a:hover{background:#eef7fd;color:#0b3a5b}',
    '#cmp-portal .cmp-home{margin-left:8px;padding:9px 16px;border-radius:999px;color:#fff!important;font-weight:700;font-size:14px;background:linear-gradient(135deg,#0b3a5b,#0a8fd8);box-shadow:0 4px 12px rgba(10,111,168,.25);white-space:nowrap}',
    '#cmp-portal .cmp-home:hover{filter:brightness(1.08)}',
    '@media (max-width:860px){#cmp-portal nav a:not(.cmp-home){display:none}#cmp-portal .cmp-sub{display:none}#cmp-portal .cmp-in{height:50px}#cmp-portal .cmp-logo img{height:26px}#cmp-portal .cmp-menu{display:block}#cmp-portal .cmp-home{margin-left:6px;padding:8px 13px}',
    '#cmp-portal .cmp-drop.open{display:grid;grid-template-columns:1fr 1fr;gap:6px;position:absolute;left:12px;right:12px;top:calc(100% + 6px);background:#fff;border-radius:16px;padding:10px;box-shadow:0 14px 34px rgba(11,58,91,.18);border:1px solid rgba(11,58,91,.08)}',
    '#cmp-portal .cmp-drop a{padding:12px 14px;border-radius:12px;background:#f3f8fc;color:#0b3a5b;font-weight:700;font-size:15px}',
    '#cmp-portal .cmp-drop a:hover{background:#e3f1fb}}',
    /* 떠 있는 버튼 모드 */
    '#cmp-portal.cmp-float{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:10px;padding:7px 8px 7px 14px;border-radius:999px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 6px 22px rgba(11,58,91,.22);border:1px solid rgba(11,58,91,.10);opacity:.9;transition:opacity .2s,transform .2s}',
    '#cmp-portal.cmp-float:hover{opacity:1;transform:translateY(-2px)}',
    '#cmp-portal.cmp-float img{height:22px;width:auto;display:block}',
    '#cmp-portal.cmp-float .cmp-home{margin-left:0;padding:7px 13px;font-size:13px}',
    /* 위로 가기 버튼 */
    '#cmp-top{position:fixed;right:18px;bottom:18px;z-index:2147483000;width:52px;height:52px;border:0;border-radius:50%;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:#fff;font:800 11px/1 "Pretendard","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;background:linear-gradient(135deg,#0b3a5b,#0a8fd8);box-shadow:0 6px 20px rgba(11,58,91,.3);opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .25s,transform .25s,visibility .25s,filter .15s}',
    '#cmp-top .cmp-arr{font-size:17px;line-height:1}',
    '#cmp-top.show{opacity:.92;visibility:visible;transform:none}',
    '#cmp-top:hover{opacity:1;filter:brightness(1.1);transform:translateY(-2px)}',
    '#cmp-top:focus-visible{outline:3px solid #7fd0ff;outline-offset:3px}',
    '@media (max-width:600px){#cmp-top{right:12px;bottom:12px;width:46px;height:46px}}',
    '@media print{#cmp-portal,#cmp-top{display:none!important}}'
  ].join('\n');

  function build() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    if (!document.querySelector('link[rel~="icon"]')) {      // 탭에 회사 로고 아이콘
      var ic = document.createElement('link'); ic.rel = 'icon'; ic.type = 'image/png'; ic.href = base + 'img/favicon.png';
      document.head.appendChild(ic);
    }
    var top = document.createElement('button');
    top.id = 'cmp-top';
    top.type = 'button';
    top.title = '맨 위로 가기';
    top.setAttribute('aria-label', '맨 위로 가기');
    top.innerHTML = '<span class="cmp-arr">▲</span>위로';
    top.addEventListener('click', function () {
      var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    });
    document.body.appendChild(top);
    var tick = false;
    function check() { tick = false; top.classList.toggle('show', (window.scrollY || document.documentElement.scrollTop) > 300); }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(check); } }, { passive: true });
    check();
    if (mode === 'none') return;

    var el = document.createElement('div');
    el.id = 'cmp-portal';
    if (mode === 'float') {
      el.className = 'cmp-float';
      el.innerHTML = '<a href="' + HOME + '" title="창의미래교육 교육포털"><img src="' + LOGO + '" alt="창의미래교육"></a>' +
        '<a class="cmp-home" href="' + HOME + '">🏠 홈</a>';
      document.body.appendChild(el);
    } else {
      el.className = 'cmp-bar';
      var hideClosed = true; try { hideClosed = localStorage.getItem('portal-hide-closed') !== '0'; } catch (e) { }
      var links = MENU.filter(function (m) { return !(hideClosed && /마감/.test(m[0])); }).map(function (m) { return '<a href="' + HOME + m[1] + '">' + m[0] + '</a>'; }).join('');
      el.innerHTML = '<div class="cmp-in">' +
        '<a class="cmp-logo" href="' + HOME + '" title="창의미래교육 교육포털"><img src="' + LOGO + '" alt="창의미래교육"><span class="cmp-sub">EDU PORTAL</span></a>' +
        '<nav>' + links + '<button type="button" class="cmp-menu" aria-expanded="false">☰ 메뉴</button><a class="cmp-home" href="' + HOME + '">🏠 포털 홈</a></nav></div>' +
        '<div class="cmp-drop">' + links + '</div>';
      document.body.insertBefore(el, document.body.firstChild);
      var mb = el.querySelector('.cmp-menu'), dr = el.querySelector('.cmp-drop');
      mb.addEventListener('click', function (e) { e.stopPropagation(); var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? '✕ 닫기' : '☰ 메뉴'; });
      document.addEventListener('click', function (e) { if (!el.contains(e.target) && dr.classList.contains('open')) { dr.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.textContent = '☰ 메뉴'; } });
    }
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
