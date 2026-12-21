// 🖥️ 꿈틀 컴퓨터 첫걸음 · 직접 그린 그림(SVG)과 키보드 배열
(() => {
  'use strict';
  const L = '#28465c', svg = (body, vb = '0 0 120 100') => `<svg viewBox="${vb}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const s = `stroke="${L}" stroke-width="2.6"`;
  // 소프트웨어는 모두 '화면 속 창' 모양으로 그려요
  const win = (c, body) => svg(`<rect x="10" y="10" width="100" height="80" rx="8" fill="#fff" ${s}/><path d="M10 27V18a8 8 0 0 1 8-8h84a8 8 0 0 1 8 8v9z" fill="${c}" ${s}/><circle cx="82" cy="18.5" r="2.6" fill="#fff"/><circle cx="91" cy="18.5" r="2.6" fill="#fff"/><circle cx="100" cy="18.5" r="2.6" fill="#fff"/>${body}`);
  const keyRow = (y, n, w) => Array.from({ length: n }, (_, i) => `<rect x="${14 + i * w}" y="${y}" width="${w - 2.4}" height="7.4" rx="1.6" fill="#fff" stroke="#8fa6b7" stroke-width="1"/>`).join('');
  const ART = {
    monitor: svg(`<path d="M50 76h20l3 12H47z" fill="#b8c9d6" ${s}/><path d="M38 90h44" ${s} stroke-width="4"/><rect x="12" y="10" width="96" height="66" rx="7" fill="#3a4f60" ${s}/><rect x="19" y="17" width="82" height="50" rx="3" fill="#7fd0f5"/><path d="M19 58q18-20 34-7t48-11v24a3 3 0 0 1-3 3H22a3 3 0 0 1-3-3z" fill="#69c07a"/><circle cx="84" cy="29" r="6" fill="#ffd54f"/>`),
    tower: svg(`<rect x="34" y="6" width="52" height="86" rx="6" fill="#4a6072" ${s}/><rect x="41" y="14" width="38" height="9" rx="2" fill="#dfe9f0" ${s} stroke-width="1.6"/><circle cx="60" cy="38" r="7.5" fill="#eaf7ff" ${s} stroke-width="1.8"/><path d="M60 33.500v4M57 35.800a4 4 0 1 0 6 0" fill="none" stroke="#0a8fd8" stroke-width="1.8"/><rect x="47" y="54" width="10" height="4" rx="1" fill="#17293a"/><rect x="62" y="54" width="10" height="4" rx="1" fill="#17293a"/><path d="M44 70h32M44 76h32M44 82h32" stroke="#2f4251" stroke-width="2.400"/>`),
    keyboard: svg(`<rect x="6" y="26" width="108" height="50" rx="7" fill="#c6d6e1" ${s}/>${keyRow(32, 10, 9.3)}${keyRow(42, 10, 9.3)}${keyRow(52, 10, 9.3)}<rect x="14" y="62" width="18" height="7.4" rx="1.600" fill="#fff" stroke="#8fa6b7"/><rect x="35" y="62" width="46" height="7.4" rx="1.600" fill="#fff" stroke="#8fa6b7"/><rect x="84" y="62" width="21" height="7.4" rx="1.600" fill="#fff" stroke="#8fa6b7"/>`),
    mouse: svg(`<path d="M60 22C60 8 78 14 86 5" fill="none" ${s}/><rect x="37" y="20" width="46" height="72" rx="23" fill="#f5f9fc" ${s}/><path d="M37 50h46M60 20v30" ${s} stroke-width="1.800"/><rect x="56" y="29" width="8" height="15" rx="4" fill="#0a8fd8" ${s} stroke-width="1.800"/>`),
    speaker: svg([18, 66].map(x => `<rect x="${x}" y="14" width="36" height="74" rx="7" fill="#4a6072" ${s}/><circle cx="${x + 18}" cy="32" r="8" fill="#c6d6e1" ${s} stroke-width="1.800"/><circle cx="${x + 18}" cy="63" r="14" fill="#c6d6e1" ${s} stroke-width="1.800"/><circle cx="${x + 18}" cy="63" r="5" fill="#28465c"/>`).join('')),
    printer: svg(`<rect x="34" y="8" width="52" height="30" fill="#fff" ${s}/><rect x="14" y="34" width="92" height="38" rx="7" fill="#7f97a8" ${s}/><circle cx="94" cy="45" r="3" fill="#6ee787"/><path d="M28 58h64" ${s}/><path d="M32 58h56v32H32z" fill="#fff" ${s}/><path d="M42 69h36M42 78h24" stroke="#0a8fd8" stroke-width="3"/>`),
    headphone: svg(`<path d="M24 60V50a36 36 0 0 1 72 0v10" fill="none" ${s} stroke-width="7"/><path d="M24 60V50a36 36 0 0 1 72 0v10" fill="none" stroke="#7fb3d5" stroke-width="2.500"/><rect x="15" y="54" width="19" height="34" rx="9" fill="#0a8fd8" ${s}/><rect x="86" y="54" width="19" height="34" rx="9" fill="#0a8fd8" ${s}/>`),
    usb: svg(`<g transform="rotate(-25 60 50)"><rect x="24" y="35" width="54" height="30" rx="7" fill="#ff9f43" ${s}/><rect x="78" y="39" width="22" height="22" fill="#dfe9f0" ${s}/><rect x="84" y="44" width="5" height="4" fill="${L}"/><rect x="84" y="52" width="5" height="4" fill="${L}"/><circle cx="35" cy="50" r="4" fill="#fff" ${s} stroke-width="1.800"/></g>`),
    doc: win('#3b82c4', '<path d="M24 40h50M24 50h70M24 60h64M24 70h44" stroke="#6d8597" stroke-width="4"/>'),
    paint: win('#e2598b', '<path d="M22 76c10-30 22 6 32-14s14-22 24-10" fill="none" stroke="#22a35a" stroke-width="6"/><path d="M76 56l18-20 7 6-18 20z" fill="#ffc24b" stroke="#28465c" stroke-width="2"/><path d="M76 56l7 6-10 5z" fill="#e2598b" stroke="#28465c" stroke-width="2"/>'),
    web: win('#0a8fd8', '<circle cx="60" cy="58" r="23" fill="#d9f0ff" stroke="#0a6fa8" stroke-width="3"/><path d="M37 58h46M60 35v46M60 35c-15 14-15 32 0 46M60 35c15 14 15 32 0 46" fill="none" stroke="#0a6fa8" stroke-width="2.600"/>'),
    game: win('#7c5cc4', '<path d="M18 78h84" stroke="#22a35a" stroke-width="6"/><rect x="30" y="58" width="16" height="17" rx="4" fill="#ff9f43" stroke="#28465c" stroke-width="2"/><circle cx="35" cy="64" r="1.600"/><circle cx="42" cy="64" r="1.600"/><path d="M80 75V52h15v23" fill="#69c07a" stroke="#28465c" stroke-width="2"/><circle cx="58" cy="42" r="5" fill="#ffd54f" stroke="#28465c" stroke-width="2"/><circle cx="72" cy="42" r="5" fill="#ffd54f" stroke="#28465c" stroke-width="2"/>'),
    calc: win('#1f9d8b', `<rect x="36" y="33" width="48" height="12" rx="2" fill="#dff5f0" stroke="#28465c" stroke-width="2"/><path d="M72 39h7" stroke="#28465c" stroke-width="2.500"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${36 + c * 12.4}" y="${50 + r * 11.5}" width="10.500" height="9" rx="2" fill="${c === 3 ? '#ff9f43' : '#c6d6e1'}"/>`).join('')).join('')}`),
    video: win('#d9482b', '<rect x="22" y="34" width="76" height="40" rx="4" fill="#17293a"/><path d="M53 43v22l19-11z" fill="#fff"/><path d="M22 81h76" stroke="#c6d6e1" stroke-width="4"/><path d="M22 81h30" stroke="#d9482b" stroke-width="4"/>'),
    os: svg(`<rect x="8" y="12" width="104" height="76" rx="8" fill="#9fdcf7" ${s}/><path d="M8 74h104v6a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z" fill="#28465c"/><circle cx="20" cy="81" r="4" fill="#7fd0ff"/>${[[20, 22, '#ffc24b'], [20, 46, '#e2598b'], [42, 22, '#69c07a']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="15" height="15" rx="3" fill="${c}" stroke="${L}" stroke-width="1.800"/>`).join('')}<rect x="62" y="28" width="40" height="34" rx="4" fill="#fff" stroke="${L}" stroke-width="2"/><path d="M62 36h40" stroke="${L}" stroke-width="2"/>`),
    folder: svg(`<path d="M12 28a6 6 0 0 1 6-6h26l9 11h49a6 6 0 0 1 6 6v43a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="#f7b32b" ${s}/><path d="M12 44h96v38a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="#ffd05e" ${s}/>`),
    trash: svg(`<path d="M32 32h56l-6 56a6 6 0 0 1-6 5H44a6 6 0 0 1-6-5z" fill="#d5e3ec" ${s}/><path d="M24 30h72M48 30V18h24v12" fill="none" ${s} stroke-width="4"/><path d="M50 44l3 36M70 44l-3 36" ${s}/>`),
    puppy: svg(`<rect x="18" y="8" width="84" height="84" rx="6" fill="#fff" ${s}/><rect x="25" y="15" width="70" height="60" fill="#bfe8fb"/><path d="M38 34q-14 6-8 30l13-8zM82 34q14 6 8 30l-13-8z" fill="#8a5a34"/><ellipse cx="60" cy="48" rx="22" ry="23" fill="#e3aa6d"/><circle cx="52" cy="44" r="3.200"/><circle cx="68" cy="44" r="3.200"/><ellipse cx="60" cy="54" rx="5" ry="3.600"/><path d="M60 58q-6 7-10 2M60 58q6 7 10 2" fill="none" stroke="#17293a" stroke-width="2"/><path d="M34 84h52" stroke="#9db3c2" stroke-width="4"/>`),
    paper: svg(`<path d="M28 12l12-4 10 6 14-5 12 5 14-3 4 20-5 14 6 16-4 26-16 4-12-4-14 5-14-6-10 2-2-22 6-16-6-16z" fill="#e9dcc0" ${s}/><path d="M42 34l30-3M42 48l34 4M44 64l24-4" stroke="#a08d66" stroke-width="3"/>`)
  };

  // 크게 보는 마우스: 부분마다 data-p
  const BIG_MOUSE = `<svg viewBox="0 0 300 400" role="img" aria-label="마우스 그림"><path d="M150 72C150 20 214 52 236 6" fill="none" stroke="#28465c" stroke-width="9" stroke-linecap="round"/>
    <g stroke="#28465c" stroke-width="4" stroke-linejoin="round">
    <path data-p="body" class="part" d="M50 196h200v84a100 100 0 0 1-200 0z" fill="#e4eef5"/>
    <path data-p="left" class="part" d="M146 70v122H50v-22A100 100 0 0 1 146 70z" fill="#fff"/>
    <path data-p="right" class="part" d="M154 70v122h96v-22A100 100 0 0 0 154 70z" fill="#fff"/>
    <g data-p="wheel" class="part"><rect x="133" y="98" width="34" height="68" rx="17" fill="#0a8fd8"/><path d="M140 118h20M138 132h24M140 146h20" stroke="#d7f1ff" stroke-width="3.500"/></g></g></svg>`;

  // 책상 위 컴퓨터: 부분마다 data-p. 화면 안쪽(#scr 자리)은 HTML을 겹쳐서 보여 줘요
  const DESK = `<svg viewBox="0 0 900 520" role="img" aria-label="책상 위의 컴퓨터 그림" stroke-linejoin="round" stroke-linecap="round">
    <rect width="900" height="520" fill="#e2f1fa"/><path d="M0 392h900v128H0z" fill="#dba86b"/><path d="M0 392h900" stroke="#a87542" stroke-width="6"/>
    <path d="M560 440C640 470 650 400 690 380" fill="none" stroke="#28465c" stroke-width="4"/>
    <g data-p="monitor" class="part" stroke="#28465c" stroke-width="4"><path d="M330 342h100l14 62H316z" fill="#b8c9d6"/><path d="M280 406h200" stroke-width="12"/><rect x="130" y="24" width="500" height="320" rx="18" fill="#3a4f60"/><rect x="152" y="46" width="456" height="262" rx="6" fill="#101c26" stroke="none"/></g>
    <g data-p="monbtn" class="part"><circle cx="596" cy="326" r="17" fill="#2b3c4a"/><circle cx="596" cy="326" r="11" fill="#eaf7ff" stroke="#28465c" stroke-width="2"/><path d="M596 320v5M591.500 323a6 6 0 1 0 9 0" fill="none" stroke="#0a6fa8" stroke-width="2.200"/></g>
    <circle id="ledMon" cx="566" cy="326" r="5" fill="#64798a"/>
    <g data-p="tower" class="part" stroke="#28465c" stroke-width="4"><rect x="680" y="70" width="180" height="342" rx="14" fill="#4a6072"/><rect x="702" y="96" width="136" height="26" rx="5" fill="#dfe9f0"/><path d="M712 316h116M712 336h116M712 356h116M712 376h116" stroke="#2f4251" stroke-width="7"/></g>
    <g data-p="powbtn" class="part"><circle cx="770" cy="176" r="30" fill="#2f4251"/><circle cx="770" cy="176" r="23" fill="#eaf7ff" stroke="#28465c" stroke-width="3"/><path d="M770 163v12M760 169a14 14 0 1 0 20 0" fill="none" stroke="#0a6fa8" stroke-width="4"/></g>
    <circle id="ledTow" cx="818" cy="176" r="7" fill="#64798a"/>
    <g data-p="usb" class="part"><rect x="714" y="236" width="112" height="46" rx="8" fill="#2f4251"/><rect x="726" y="250" width="36" height="16" rx="3" fill="#c6d6e1"/><rect x="731" y="258" width="26" height="6" fill="#0a8fd8"/><rect x="776" y="250" width="36" height="16" rx="3" fill="#c6d6e1"/><rect x="781" y="258" width="26" height="6" fill="#0a8fd8"/></g>
    <g data-p="keyboard" class="part"><path d="M176 420h340l22 72H154z" fill="#f5f9fc" stroke="#28465c" stroke-width="4"/>${[0, 1, 2].map(r => Array.from({ length: 12 }, (_, i) => `<rect x="${186 - r * 5 + i * (27 + r * 0.8)}" y="${428 + r * 15}" width="${23 + r * 0.8}" height="11" rx="2.500" fill="#c6d6e1"/>`).join('')).join('')}<rect x="250" y="473" width="180" height="11" rx="3" fill="#c6d6e1"/></g>
    <g data-p="mouse" class="part" stroke="#28465c" stroke-width="4"><ellipse cx="604" cy="458" rx="34" ry="42" fill="#fff"/><path d="M571 450h66M604 416v34" stroke-width="3"/><rect x="598" y="424" width="12" height="20" rx="6" fill="#0a8fd8" stroke-width="2"/></g></svg>`;

  // ── 키보드 배열: [code, 글자, 너비, 종류, 아래 글자(한글)] ──
  const K = [];
  const row = (y, x, keys) => keys.forEach(k => { if (typeof k === 'number') { x += k; return; } const [c, t, w = 1, g = 'l', h = ''] = k; K.push({ c, t, w, g, h, x, y, ht: k[5] || 1 }); x += w; });
  const F = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => ['F' + (a + i), 'F' + (a + i), 1, 'f']);
  row(0, 0, [['Escape', 'Esc', 1, 'e'], 1, ...F(1, 4), 0.5, ...F(5, 8), 0.5, ...F(9, 12), 0.25, ['PrintScreen', 'PrtSc', 1, 'f'], ['ScrollLock', 'ScrLk', 1, 'f'], ['Pause', 'Pause', 1, 'f']]);
  row(1.4, 0, [['Backquote', '`', 1, 's'], ...'1234567890'.split('').map(n => ['Digit' + n, n, 1, 'n']), ['Minus', '-', 1, 's'], ['Equal', '=', 1, 's'], ['Backspace', '← Backspace', 2, 'e'], 0.25, ['Insert', 'Insert', 1, 'f'], ['Home', 'Home', 1, 'f'], ['PageUp', 'PgUp', 1, 'f'], 0.25, ['NumLock', 'Num', 1, 'f'], ['NumpadDivide', '/', 1, 's'], ['NumpadMultiply', '*', 1, 's'], ['NumpadSubtract', '-', 1, 's']]);
  const letters = (en, ko) => en.split('').map((c, i) => ['Key' + c, c, 1, 'l', ko[i]]);
  row(2.4, 0, [['Tab', 'Tab', 1.5, 'e'], ...letters('QWERTYUIOP', 'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ'), ['BracketLeft', '[', 1, 's'], ['BracketRight', ']', 1, 's'], ['Backslash', '\\', 1.5, 's'], 0.25, ['Delete', 'Delete', 1, 'e'], ['End', 'End', 1, 'f'], ['PageDown', 'PgDn', 1, 'f'], 0.25, ['Numpad7', '7', 1, 'n'], ['Numpad8', '8', 1, 'n'], ['Numpad9', '9', 1, 'n'], ['NumpadAdd', '+', 1, 's', '', 2]]);
  row(3.4, 0, [['CapsLock', 'Caps Lock', 1.75, 'e'], ...letters('ASDFGHJKL', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ'), ['Semicolon', ';', 1, 's'], ['Quote', "'", 1, 's'], ['Enter', 'Enter ↵', 2.25, 'e'], 3.5, ['Numpad4', '4', 1, 'n'], ['Numpad5', '5', 1, 'n'], ['Numpad6', '6', 1, 'n']]);
  row(4.4, 0, [['ShiftLeft', 'Shift ⇧', 2.25, 'e'], ...letters('ZXCVBNM', 'ㅋㅌㅊㅍㅠㅜㅡ'), ['Comma', ',', 1, 's'], ['Period', '.', 1, 's'], ['Slash', '/', 1, 's'], ['ShiftRight', 'Shift ⇧', 2.75, 'e'], 1.25, ['ArrowUp', '↑', 1, 'a'], 1.25, ['Numpad1', '1', 1, 'n'], ['Numpad2', '2', 1, 'n'], ['Numpad3', '3', 1, 'n'], ['NumpadEnter', 'Enter', 1, 'e', '', 2]]);
  row(5.4, 0, [['ControlLeft', 'Ctrl', 1.25, 'e'], ['MetaLeft', '⊞', 1.25, 'e'], ['AltLeft', 'Alt', 1.25, 'e'], ['Space', '스페이스 바', 6.25, 'e'], ['Lang1', '한/영', 1.25, 'e'], ['Lang2', '한자', 1.25, 'e'], ['ContextMenu', '▤', 1.25, 'f'], ['ControlRight', 'Ctrl', 1.25, 'e'], 0.25, ['ArrowLeft', '←', 1, 'a'], ['ArrowDown', '↓', 1, 'a'], ['ArrowRight', '→', 1, 'a'], 0.25, ['Numpad0', '0', 2, 'n'], ['NumpadDecimal', '.', 1, 's']]);

  const KEYINFO = {
    Escape: ['Esc (이에스씨)', '하던 일을 취소하거나 전체 화면에서 빠져나올 때 눌러요.'],
    Backspace: ['Backspace (백스페이스)', '커서 앞(왼쪽)에 있는 글자를 하나씩 지워요. 틀렸을 때 가장 많이 써요!'],
    Delete: ['Delete (딜리트)', '커서 뒤(오른쪽)에 있는 글자를 지워요. 고른 파일을 버릴 때도 써요.'],
    Enter: ['Enter (엔터)', '줄을 바꾸거나 “이대로 할게요!” 하고 정할 때 눌러요.'], NumpadEnter: ['Enter (엔터)', '큰 엔터 키와 같은 일을 해요.'],
    Space: ['스페이스 바', '글자와 글자 사이를 한 칸 띄어요. 가장 긴 키예요.'],
    ShiftLeft: ['Shift (시프트)', '다른 키와 함께 눌러요. ㅃ, ㄲ 같은 쌍자음이나 영어 큰 글자, !, ? 를 쓸 수 있어요.'], ShiftRight: ['Shift (시프트)', '왼쪽 시프트와 똑같아요. 편한 손으로 누르면 돼요.'],
    CapsLock: ['Caps Lock (캡스 록)', '한 번 누르면 영어가 계속 큰 글자로 써져요. 다시 누르면 꺼져요.'],
    Tab: ['Tab (탭)', '커서를 여러 칸 띄우거나 다음 칸으로 옮겨요.'],
    ControlLeft: ['Ctrl (컨트롤)', '다른 키와 함께 눌러요. Ctrl + C 는 복사, Ctrl + V 는 붙여넣기!'], ControlRight: ['Ctrl (컨트롤)', '왼쪽 컨트롤과 똑같아요.'],
    AltLeft: ['Alt (알트)', '다른 키와 함께 눌러서 특별한 일을 해요. Alt + Tab 은 창 바꾸기!'],
    MetaLeft: ['윈도우 키', '누르면 시작 메뉴가 열려요.'],
    Lang1: ['한/영 키', '한글과 영어를 바꿔요. 영어만 써지면 이 키를 한 번 눌러 보세요.'], Lang2: ['한자 키', '한글을 한자나 특수 기호로 바꿀 때 써요.'],
    ArrowUp: ['위쪽 화살표', '커서나 캐릭터를 위로 움직여요.'], ArrowDown: ['아래쪽 화살표', '커서나 캐릭터를 아래로 움직여요.'], ArrowLeft: ['왼쪽 화살표', '커서나 캐릭터를 왼쪽으로 움직여요.'], ArrowRight: ['오른쪽 화살표', '커서나 캐릭터를 오른쪽으로 움직여요.'],
    PrintScreen: ['Print Screen (프린트 스크린)', '지금 보이는 화면을 사진처럼 찍어요.'], Insert: ['Insert (인서트)', '끼워 쓰기와 덮어 쓰기를 바꿔요. 자주 쓰지는 않아요.'],
    Home: ['Home (홈)', '줄의 맨 앞으로 가요.'], End: ['End (엔드)', '줄의 맨 끝으로 가요.'], PageUp: ['Page Up (페이지 업)', '화면을 한 쪽 위로 올려요.'], PageDown: ['Page Down (페이지 다운)', '화면을 한 쪽 아래로 내려요.'],
    NumLock: ['Num Lock (넘 록)', '오른쪽 숫자판을 켜고 꺼요. 숫자가 안 써지면 눌러 보세요.'], ContextMenu: ['메뉴 키', '마우스 오른쪽 버튼을 누른 것처럼 메뉴를 열어요.'],
    ScrollLock: ['Scroll Lock (스크롤 록)', '요즘은 거의 쓰지 않는 키예요.'], Pause: ['Pause (포즈)', '요즘은 거의 쓰지 않는 키예요.'],
    KeyF: ['F · ㄹ 키', '볼록한 줄이 있어요! 왼손 집게손가락을 여기에 올려요.'], KeyJ: ['J · ㅓ 키', '볼록한 줄이 있어요! 오른손 집게손가락을 여기에 올려요.']
  };
  const DOUBLE = { Q: 'ㅃ', W: 'ㅉ', E: 'ㄸ', R: 'ㄲ', T: 'ㅆ', O: 'ㅒ', P: 'ㅖ' };
  const keyInfo = c => {
    if (KEYINFO[c]) return KEYINFO[c];
    const k = K.find(x => x.c === c); if (!k) return null;
    if (k.g === 'l') return [`${k.t} · ${k.h} 키`, `한글로는 ${k.h}, 영어로는 ${k.t} 를 써요.` + (DOUBLE[k.t] ? ` Shift 와 함께 누르면 ${DOUBLE[k.t]} 가 돼요.` : '')];
    if (k.g === 'n') return [`숫자 ${k.t}`, `숫자 ${k.t} 를 써요.` + (c.startsWith('Numpad') ? ' 계산할 때 편한 숫자판이에요.' : '')];
    if (/^F\d+$/.test(c)) return [`${c} 키`, '프로그램마다 다른 일을 하는 기능 키예요.' + (c === 'F5' ? ' 인터넷에서는 새로 고침!' : c === 'F11' ? ' 인터넷에서는 전체 화면!' : c === 'F1' ? ' 보통 도움말이 나와요.' : '')];
    return [`${k.t} 기호 키`, '글에 쓰는 기호나 계산 기호를 써요.'];
  };
  window.KCART = { ART, BIG_MOUSE, DESK, KEYS: K, keyInfo };
})();
