/* 창의미래교육 공용 상단 메뉴 (회사 로고 + 교육포털 홈 가기)
 * 사용법: <script src="https://blluesky.github.io/changui-edu/portal-bar.js" defer></script>
 *  - 기본: 페이지 맨 위에 얇은 메뉴 바
 *  - data-mode="float": 게임·전체화면 페이지용 작은 떠 있는 버튼 (왼쪽 아래)
 */
(function () {
  if (window.top !== window.self) return;            // iframe 안에서는 표시 안 함
  if (document.getElementById('cmp-portal')) return;

  var me = document.currentScript || document.querySelector('script[src*="portal-bar.js"]');
  var base = me ? me.src.replace(/portal-bar\.js.*$/, '') : 'https://blluesky.github.io/changui-edu/';
  var mode = (me && me.getAttribute('data-mode')) || 'bar';
  var HOME = base;
  var LOGO = base + 'img/logo.png';
  var MENU = [
    ['누구나 코딩', '#coding'], ['누구나 미디어', '#media'], ['누구나 오피스', '#office'], ['예방 캠페인', '#campaigns'], ['강사 모집', '#work']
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
    '#cmp-portal nav a{padding:8px 11px;font-size:14px;font-weight:600;color:#3a4556;border-radius:8px;transition:background .15s,color .15s}',
    '#cmp-portal nav a:hover{background:#eef7fd;color:#0b3a5b}',
    '#cmp-portal .cmp-home{margin-left:8px;padding:9px 16px;border-radius:999px;color:#fff!important;font-weight:700;font-size:14px;background:linear-gradient(135deg,#0b3a5b,#0a8fd8);box-shadow:0 4px 12px rgba(10,111,168,.25);white-space:nowrap}',
    '#cmp-portal .cmp-home:hover{filter:brightness(1.08)}',
    '@media (max-width:860px){#cmp-portal nav a:not(.cmp-home){display:none}#cmp-portal .cmp-sub{display:none}#cmp-portal .cmp-in{height:50px}#cmp-portal .cmp-logo img{height:26px}}',
    /* 떠 있는 버튼 모드 */
    '#cmp-portal.cmp-float{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:10px;padding:7px 8px 7px 14px;border-radius:999px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 6px 22px rgba(11,58,91,.22);border:1px solid rgba(11,58,91,.10);opacity:.9;transition:opacity .2s,transform .2s}',
    '#cmp-portal.cmp-float:hover{opacity:1;transform:translateY(-2px)}',
    '#cmp-portal.cmp-float img{height:22px;width:auto;display:block}',
    '#cmp-portal.cmp-float .cmp-home{margin-left:0;padding:7px 13px;font-size:13px}',
    '@media print{#cmp-portal{display:none!important}}'
  ].join('\n');

  function build() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var el = document.createElement('div');
    el.id = 'cmp-portal';
    if (mode === 'float') {
      el.className = 'cmp-float';
      el.innerHTML = '<a href="' + HOME + '" title="창의미래교육 교육포털"><img src="' + LOGO + '" alt="창의미래교육"></a>' +
        '<a class="cmp-home" href="' + HOME + '">🏠 홈</a>';
      document.body.appendChild(el);
    } else {
      el.className = 'cmp-bar';
      var links = MENU.map(function (m) { return '<a href="' + HOME + m[1] + '">' + m[0] + '</a>'; }).join('');
      el.innerHTML = '<div class="cmp-in">' +
        '<a class="cmp-logo" href="' + HOME + '" title="창의미래교육 교육포털"><img src="' + LOGO + '" alt="창의미래교육"><span class="cmp-sub">EDU PORTAL</span></a>' +
        '<nav>' + links + '<a class="cmp-home" href="' + HOME + '">🏠 포털 홈</a></nav></div>';
      document.body.insertBefore(el, document.body.firstChild);
    }
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
