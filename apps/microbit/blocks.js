/* 꿈틀 마이크로비트 블록 — 블록 모양, 파이썬(실제 마이크로비트용), 자바스크립트(화면 속 마이크로비트용) */
(function () {
  'use strict';
  const B = Blockly, PY = python.pythonGenerator, JS = javascript.javascriptGenerator;
  const ORDER_PY = python.Order, ORDER_JS = javascript.Order;
  PY.INDENT = '    ';
  JS.INFINITE_LOOP_TRAP = 'await mb.tick();\n';
  JS.addReservedWords('mb,H');
  PY.addReservedWords('_received,_ab,_num,_toggle,_show_number,on_start,forever,_r,_g,uart');

  /* 아이콘: [한글 이름, MicroPython 이름, 5x5 모양] */
  const ICONS = [
    ['❤️ 하트', 'HEART', '09090:99999:99999:09990:00900'], ['💗 작은 하트', 'HEART_SMALL', '00000:09090:09990:00900:00000'],
    ['😀 웃음', 'HAPPY', '00000:09090:00000:90009:09990'], ['🙂 미소', 'SMILE', '00000:00000:00000:90009:09990'],
    ['😢 슬픔', 'SAD', '00000:09090:00000:09990:90009'], ['😕 헷갈림', 'CONFUSED', '00000:09090:00000:09090:90909'],
    ['😠 화남', 'ANGRY', '90009:09090:00000:99999:90909'], ['😴 잠', 'ASLEEP', '00000:99099:00000:09990:00000'],
    ['😮 놀람', 'SURPRISED', '09090:00000:00900:09090:00900'], ['😜 장난', 'SILLY', '90009:00000:99999:00909:00999'],
    ['😎 멋짐', 'FABULOUS', '99999:99099:00000:09090:09990'], ['😐 그저 그래', 'MEH', '09090:00000:00090:00900:09000'],
    ['✔️ 예', 'YES', '00000:00009:00090:90900:09000'], ['❌ 아니오', 'NO', '90009:09090:00900:09090:90009'],
    ['⬆️ 위 화살표', 'ARROW_N', '00900:09990:90909:00900:00900'], ['➡️ 오른쪽 화살표', 'ARROW_E', '00900:00090:99999:00090:00900'],
    ['⬇️ 아래 화살표', 'ARROW_S', '00900:00900:90909:09990:00900'], ['⬅️ 왼쪽 화살표', 'ARROW_W', '00900:09000:99999:09000:00900'],
    ['🔺 세모', 'TRIANGLE', '00000:00900:09090:99999:00000'], ['🔷 다이아몬드', 'DIAMOND', '00900:09090:90009:09090:00900'],
    ['⬜ 네모', 'SQUARE', '99999:90009:90009:90009:99999'], ['▫️ 작은 네모', 'SQUARE_SMALL', '00000:09990:09090:09990:00000'],
    ['🏁 체크무늬', 'CHESSBOARD', '09090:90909:09090:90909:09090'], ['🐰 토끼', 'RABBIT', '90900:90900:99990:99090:99990'],
    ['🐮 소', 'COW', '90009:90009:99999:09990:00900'], ['🎵 음표', 'MUSIC_QUAVER', '00900:00990:00909:99900:99900'],
    ['🦆 오리', 'DUCK', '09900:99900:09999:09990:00000'], ['🏠 집', 'HOUSE', '00900:09990:99999:09990:09090'],
    ['🐢 거북이', 'TORTOISE', '00000:09990:99999:09090:00000'], ['🦋 나비', 'BUTTERFLY', '99099:99999:00900:99999:99099'],
    ['🧍 사람', 'STICKFIGURE', '00900:99999:00900:09090:90009'], ['👻 유령', 'GHOST', '99999:90909:99999:99999:90909'],
    ['🗡️ 칼', 'SWORD', '00900:00900:00900:09990:00900'], ['🦒 기린', 'GIRAFFE', '99000:09000:09000:09990:09090'],
    ['💀 해골', 'SKULL', '09990:90909:99999:09990:09990'], ['☂️ 우산', 'UMBRELLA', '09990:99999:00900:90900:09900'],
    ['🐍 뱀', 'SNAKE', '99000:99099:09090:09990:00000'], ['🎯 과녁', 'TARGET', '00900:09990:99099:09990:00900']
  ];
  window.MB_ICONS = {}; ICONS.forEach(i => window.MB_ICONS[i[1]] = i[2]);
  const NOTES = [['도', 262], ['도#', 277], ['레', 294], ['레#', 311], ['미', 330], ['파', 349], ['파#', 370], ['솔', 392], ['솔#', 415], ['라', 440], ['라#', 466], ['시', 494], ['높은 도', 523], ['높은 레', 587], ['높은 미', 659], ['높은 파', 698], ['높은 솔', 784], ['낮은 솔', 196], ['낮은 라', 220], ['낮은 시', 247]];
  const BEATS = [['1박자', '500'], ['1/2박자', '250'], ['1/4박자', '125'], ['2박자', '1000'], ['4박자', '2000']];
  /* 멜로디: MicroPython music.play 형식 (음이름+옥타브:길이) */
  const MELODIES = {
    BIRTHDAY: ['🎂 생일 축하', ['c4:3', 'c4:1', 'd4:4', 'c4:4', 'f4:4', 'e4:8', 'c4:3', 'c4:1', 'd4:4', 'c4:4', 'g4:4', 'f4:8', 'c4:3', 'c4:1', 'c5:4', 'a4:4', 'f4:4', 'e4:4', 'd4:4', 'a#4:3', 'a#4:1', 'a4:4', 'f4:4', 'g4:4', 'f4:8']],
    TWINKLE: ['⭐ 작은 별', ['c4:4', 'c4:4', 'g4:4', 'g4:4', 'a4:4', 'a4:4', 'g4:8', 'f4:4', 'f4:4', 'e4:4', 'e4:4', 'd4:4', 'd4:4', 'c4:8']],
    SCHOOL: ['🔔 학교종', ['g4:4', 'g4:4', 'a4:4', 'a4:4', 'g4:4', 'g4:4', 'e4:8', 'g4:4', 'g4:4', 'e4:4', 'e4:4', 'd4:12']],
    LAMB: ['✈️ 떴다 떴다 비행기', ['e4:3', 'd4:1', 'c4:2', 'd4:2', 'e4:2', 'e4:2', 'e4:4', 'd4:2', 'd4:2', 'd4:4', 'e4:2', 'e4:2', 'e4:4']],
    DINGDONG: ['🔔 띵동', ['b5:1', 'e6:3']],
    POWERUP: ['⬆️ 파워 업', ['g4:1', 'c5:1', 'e5:1', 'g5:2', 'e5:1', 'g5:3']],
    POWERDOWN: ['⬇️ 파워 다운', ['g5:1', 'd#5:1', 'c5:1', 'g4:2', 'b4:1', 'c5:3']],
    JUMP: ['🦘 점프', ['c5:1', 'd5:1', 'e5:1', 'f5:1', 'g5:1']],
    WIN: ['🏆 성공!', ['c5:1', 'e5:1', 'g5:1', 'c6:4']],
    LOSE: ['💥 실패', ['g4:2', 'f#4:2', 'f4:2', 'e4:6']]
  };
  window.MB_MELODIES = MELODIES;
  const GESTURES = [['흔들면', 'shake'], ['로고가 위로 가면', 'up'], ['로고가 아래로 가면', 'down'], ['왼쪽으로 기울이면', 'left'], ['오른쪽으로 기울이면', 'right'], ['화면이 위를 보면', 'face up'], ['화면이 아래를 보면', 'face down']];

  const C = { basic: '#1e90ff', input: '#c2185b', led: '#5c2d91', sound: '#e63022', radio: '#d81b60', serial: '#00838f' };
  const defs = [
    /* 기본 */
    { type: 'mb_on_start', message0: '▶ 시작하면 %1 %2', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.basic, tooltip: '마이크로비트가 켜지면 한 번 실행해요' },
    { type: 'mb_forever', message0: '🔁 무한 반복 %1 %2', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.basic, tooltip: '계속해서 되풀이해요' },
    { type: 'mb_show_icon', message0: '아이콘 보이기 %1', args0: [{ type: 'field_dropdown', name: 'ICON', options: ICONS.map(i => [i[0], i[1]]) }], previousStatement: null, nextStatement: null, colour: C.basic },
    { type: 'mb_show_leds', message0: 'LED 그리기 %1 %2 %3 %4 %5 %6 %7 %8 %9 %10 %11 %12 %13 %14 %15 %16 %17 %18 %19 %20 %21 %22 %23 %24 %25 %26 %27 %28 %29 %30', args0: (() => { const a = [{ type: 'input_dummy' }]; for (let r = 0; r < 5; r++) { for (let c = 0; c < 5; c++) a.push({ type: 'field_checkbox', name: 'P' + r + c, checked: false }); a.push({ type: 'input_dummy' }); } return a; })(), previousStatement: null, nextStatement: null, colour: C.basic, tooltip: '칸을 눌러 켜고 끄며 그림을 그려요' },
    { type: 'mb_show_number', message0: '숫자 보이기 %1', args0: [{ type: 'input_value', name: 'N', check: 'Number' }], previousStatement: null, nextStatement: null, colour: C.basic, inputsInline: true },
    { type: 'mb_show_string', message0: '글자 보이기 %1', args0: [{ type: 'input_value', name: 'T' }], previousStatement: null, nextStatement: null, colour: C.basic, inputsInline: true, tooltip: '영어·숫자만 보여요 (한글은 마이크로비트에 나오지 않아요)' },
    { type: 'mb_clear', message0: '화면 지우기', previousStatement: null, nextStatement: null, colour: C.basic },
    { type: 'mb_pause', message0: '%1 밀리초 기다리기', args0: [{ type: 'input_value', name: 'MS', check: 'Number' }], previousStatement: null, nextStatement: null, colour: C.basic, inputsInline: true, tooltip: '1000밀리초 = 1초' },
    /* 입력 */
    { type: 'mb_on_button', message0: '버튼 %1 을(를) 누르면 %2 %3', args0: [{ type: 'field_dropdown', name: 'BTN', options: [['A', 'A'], ['B', 'B'], ['A+B', 'AB']] }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.input },
    { type: 'mb_on_gesture', message0: '%1 %2 %3', args0: [{ type: 'field_dropdown', name: 'G', options: GESTURES }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.input },
    { type: 'mb_is_pressed', message0: '버튼 %1 누르고 있나?', args0: [{ type: 'field_dropdown', name: 'BTN', options: [['A', 'A'], ['B', 'B'], ['A+B', 'AB']] }], output: 'Boolean', colour: C.input },
    { type: 'mb_accel', message0: '기울기 %1', args0: [{ type: 'field_dropdown', name: 'AX', options: [['좌우 (x)', 'x'], ['앞뒤 (y)', 'y'], ['위아래 (z)', 'z']] }], output: 'Number', colour: C.input, tooltip: '-1024 ~ 1024 (밀리지)' },
    { type: 'mb_temperature', message0: '온도 (°C)', output: 'Number', colour: C.input },
    { type: 'mb_light', message0: '빛 밝기', output: 'Number', colour: C.input, tooltip: '0(어두움) ~ 255(밝음)' },
    { type: 'mb_running_time', message0: '켜진 뒤 지난 시간 (밀리초)', output: 'Number', colour: C.input },
    /* LED */
    { type: 'mb_plot', message0: '점 켜기 x %1 y %2', args0: [{ type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' }], previousStatement: null, nextStatement: null, colour: C.led, inputsInline: true, tooltip: 'x, y는 0~4' },
    { type: 'mb_unplot', message0: '점 끄기 x %1 y %2', args0: [{ type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' }], previousStatement: null, nextStatement: null, colour: C.led, inputsInline: true },
    { type: 'mb_toggle', message0: '점 바꾸기 x %1 y %2', args0: [{ type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' }], previousStatement: null, nextStatement: null, colour: C.led, inputsInline: true, tooltip: '켜져 있으면 끄고, 꺼져 있으면 켜요' },
    { type: 'mb_point', message0: '점 x %1 y %2 켜져 있나?', args0: [{ type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' }], output: 'Boolean', colour: C.led, inputsInline: true },
    /* 소리 */
    { type: 'mb_tone', message0: '음 %1 %2 연주하기', args0: [{ type: 'field_dropdown', name: 'NOTE', options: NOTES.map(n => [n[0], String(n[1])]) }, { type: 'field_dropdown', name: 'BEAT', options: BEATS }], previousStatement: null, nextStatement: null, colour: C.sound },
    { type: 'mb_melody', message0: '멜로디 %1 연주하기', args0: [{ type: 'field_dropdown', name: 'M', options: Object.entries(MELODIES).map(([k, v]) => [v[0], k]) }], previousStatement: null, nextStatement: null, colour: C.sound, tooltip: 'V1은 0번 핀에 스피커·이어폰을 연결해야 들려요' },
    { type: 'mb_rest', message0: '%1 쉬기', args0: [{ type: 'field_dropdown', name: 'BEAT', options: BEATS }], previousStatement: null, nextStatement: null, colour: C.sound },
    /* 무선 */
    { type: 'mb_radio_group', message0: '무선 그룹을 %1 (으)로 정하기', args0: [{ type: 'field_number', name: 'G', value: 1, min: 0, max: 255, precision: 1 }], previousStatement: null, nextStatement: null, colour: C.radio, tooltip: '같은 그룹끼리만 주고받아요' },
    { type: 'mb_radio_send', message0: '무선으로 보내기 %1', args0: [{ type: 'input_value', name: 'V' }], previousStatement: null, nextStatement: null, colour: C.radio, inputsInline: true },
    { type: 'mb_on_radio', message0: '무선으로 받으면 %1 %2', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.radio },
    { type: 'mb_radio_value', message0: '받은 값', output: null, colour: C.radio },
    { type: 'mb_to_number', message0: '%1 을(를) 숫자로', args0: [{ type: 'input_value', name: 'V' }], output: 'Number', colour: C.radio, inputsInline: true },
    /* 시리얼 */
    { type: 'mb_serial', message0: '컴퓨터에 보내기 (시리얼) %1', args0: [{ type: 'input_value', name: 'V' }], previousStatement: null, nextStatement: null, colour: C.serial, inputsInline: true, tooltip: '아래 "시리얼 출력"에 나와요' }
  ];
  /* 🏎️ 자동차 게임 조종기 */
  C.car = '#ff6d00';
  const CAR_ACT = [['🚀 부스터', 'boost'], ['💡 라이트 켜기/끄기', 'light'], ['🦘 점프', 'jump'], ['📯 경적', 'horn']];
  const CAR_EV = [['🪙 코인을 먹었다는', 'coin'], ['💥 부딪혔다는', 'crash'], ['🚩 체크포인트', 'check'], ['🏁 골인', 'finish']];
  window.MB_CAR_ACT = CAR_ACT; window.MB_CAR_EV = CAR_EV;
  defs.push(
    { type: 'mb_car_steer', message0: '🏎️ 핸들 꺾기 %1', args0: [{ type: 'input_value', name: 'V', check: 'Number' }], previousStatement: null, nextStatement: null, colour: C.car, inputsInline: true, tooltip: '-1024(왼쪽 끝) ~ 0(똑바로) ~ 1024(오른쪽 끝). 기울기 x를 넣으면 기울인 쪽으로 가요' },
    { type: 'mb_car_gas', message0: '🏎️ 가속 페달 %1 %%', args0: [{ type: 'input_value', name: 'V', check: 'Number' }], previousStatement: null, nextStatement: null, colour: C.car, inputsInline: true, tooltip: '0 ~ 100. 100이면 힘껏 달려요' },
    { type: 'mb_car_brake', message0: '🏎️ 브레이크 밟기', previousStatement: null, nextStatement: null, colour: C.car, tooltip: '속도를 줄여요' },
    { type: 'mb_car_action', message0: '🏎️ %1 쓰기', args0: [{ type: 'field_dropdown', name: 'A', options: CAR_ACT }], previousStatement: null, nextStatement: null, colour: C.car },
    { type: 'mb_car_on', message0: '🏎️ 게임에서 %1 신호가 오면 %2 %3', args0: [{ type: 'field_dropdown', name: 'EV', options: CAR_EV }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.car, tooltip: '게임 속 일이 마이크로비트로 전해져요' }
  );
  B.common.defineBlocksWithJsonArray(defs);
  window.MB_HATS = ['mb_on_start', 'mb_forever', 'mb_on_button', 'mb_on_gesture', 'mb_on_radio', 'mb_car_on'];

  /* ───────── 파이썬 (실제 마이크로비트) ───────── */
  const pv = (b, n, o) => PY.valueToCode(b, n, o || ORDER_PY.NONE) || '0';
  const need = k => { PY.definitions_['import_' + k] = 'import ' + k; };
  const ledStr = b => { const r = []; for (let y = 0; y < 5; y++) { let s = ''; for (let x = 0; x < 5; x++) s += b.getFieldValue('P' + y + x) === 'TRUE' ? '9' : '0'; r.push(s); } return r.join(':'); };
  const clamp = v => 'min(4, max(0, int(' + v + ')))';
  const P = PY.forBlock;
  ['mb_on_start', 'mb_forever', 'mb_on_button', 'mb_on_gesture', 'mb_on_radio', 'mb_car_on'].forEach(t => P[t] = () => '');
  P.mb_car_steer = b => "print('S:' + str(int(" + pv(b, 'V') + ")))\n";
  P.mb_car_gas = b => "print('G:' + str(int(" + pv(b, 'V') + ")))\n";
  P.mb_car_brake = () => "print('G:-100')\n";
  P.mb_car_action = b => "print('E:" + b.getFieldValue('A') + "')\n";
  P.mb_show_icon = b => 'display.show(Image.' + b.getFieldValue('ICON') + ')\n';
  P.mb_show_leds = b => 'display.show(Image("' + ledStr(b) + '"))\n';
  P.mb_show_number = b => '_show_number(' + pv(b, 'N') + ')\n';
  P.mb_show_string = b => 'display.scroll(str(' + pv(b, 'T') + '))\n';
  P.mb_clear = () => 'display.clear()\n';
  P.mb_pause = b => 'sleep(' + pv(b, 'MS') + ')\n';
  P.mb_is_pressed = b => [{ A: 'button_a.is_pressed()', B: 'button_b.is_pressed()', AB: '(button_a.is_pressed() and button_b.is_pressed())' }[b.getFieldValue('BTN')], ORDER_PY.ATOMIC];
  P.mb_accel = b => ['accelerometer.get_' + b.getFieldValue('AX') + '()', ORDER_PY.FUNCTION_CALL];
  P.mb_temperature = () => ['temperature()', ORDER_PY.FUNCTION_CALL];
  P.mb_light = () => ['display.read_light_level()', ORDER_PY.FUNCTION_CALL];
  P.mb_running_time = () => ['running_time()', ORDER_PY.FUNCTION_CALL];
  P.mb_plot = b => 'display.set_pixel(' + clamp(pv(b, 'X')) + ', ' + clamp(pv(b, 'Y')) + ', 9)\n';
  P.mb_unplot = b => 'display.set_pixel(' + clamp(pv(b, 'X')) + ', ' + clamp(pv(b, 'Y')) + ', 0)\n';
  P.mb_toggle = b => '_toggle(' + pv(b, 'X') + ', ' + pv(b, 'Y') + ')\n';
  P.mb_point = b => ['(display.get_pixel(' + clamp(pv(b, 'X')) + ', ' + clamp(pv(b, 'Y')) + ') > 0)', ORDER_PY.ATOMIC];
  P.mb_tone = b => { need('music'); return 'music.pitch(' + b.getFieldValue('NOTE') + ', ' + b.getFieldValue('BEAT') + ')\n'; };
  P.mb_melody = b => { need('music'); return 'music.play(' + JSON.stringify(MELODIES[b.getFieldValue('M')][1]).replace(/"/g, "'") + ')\n'; };
  P.mb_rest = b => 'sleep(' + b.getFieldValue('BEAT') + ')\n';
  P.mb_radio_group = b => { need('radio'); return 'radio.config(group=' + b.getFieldValue('G') + ')\n'; };
  P.mb_radio_send = b => { need('radio'); return 'radio.send(str(' + pv(b, 'V') + '))\n'; };
  P.mb_radio_value = () => ['_received', ORDER_PY.ATOMIC];
  P.mb_to_number = b => ['_num(' + pv(b, 'V') + ')', ORDER_PY.FUNCTION_CALL];
  P.math_change = b => { const v = PY.getVariableName(b.getFieldValue('VAR')); return v + ' = ' + v + ' + ' + (PY.valueToCode(b, 'DELTA', ORDER_PY.ADDITIVE) || '0') + '\n'; };
  P.mb_serial = b => 'print(' + pv(b, 'V') + ')\n';

  /* ───────── 자바스크립트 (화면 속 마이크로비트) ───────── */
  const jv = (b, n, o) => JS.valueToCode(b, n, o || ORDER_JS.NONE) || '0';
  const J = JS.forBlock;
  ['mb_on_start', 'mb_forever', 'mb_on_button', 'mb_on_gesture', 'mb_on_radio', 'mb_car_on'].forEach(t => J[t] = () => '');
  J.mb_car_steer = b => "mb.game('S', " + jv(b, 'V') + ');\n';
  J.mb_car_gas = b => "mb.game('G', " + jv(b, 'V') + ');\n';
  J.mb_car_brake = () => "mb.game('G', -100);\n";
  J.mb_car_action = b => "mb.game('E', '" + b.getFieldValue('A') + "');\n";
  J.mb_show_icon = b => 'await mb.showLeds(' + JSON.stringify(window.MB_ICONS[b.getFieldValue('ICON')]) + ');\n';
  J.mb_show_leds = b => 'await mb.showLeds("' + ledStr(b) + '");\n';
  J.mb_show_number = b => 'await mb.showNumber(' + jv(b, 'N') + ');\n';
  J.mb_show_string = b => 'await mb.scroll(String(' + jv(b, 'T') + '));\n';
  J.mb_clear = () => 'mb.clear();\n';
  J.mb_pause = b => 'await mb.pause(' + jv(b, 'MS') + ');\n';
  J.mb_is_pressed = b => ['mb.isPressed("' + b.getFieldValue('BTN') + '")', ORDER_JS.FUNCTION_CALL];
  J.mb_accel = b => ['mb.accel("' + b.getFieldValue('AX') + '")', ORDER_JS.FUNCTION_CALL];
  J.mb_temperature = () => ['mb.temperature()', ORDER_JS.FUNCTION_CALL];
  J.mb_light = () => ['mb.light()', ORDER_JS.FUNCTION_CALL];
  J.mb_running_time = () => ['mb.runningTime()', ORDER_JS.FUNCTION_CALL];
  J.mb_plot = b => 'mb.plot(' + jv(b, 'X') + ', ' + jv(b, 'Y') + ', 9);\n';
  J.mb_unplot = b => 'mb.plot(' + jv(b, 'X') + ', ' + jv(b, 'Y') + ', 0);\n';
  J.mb_toggle = b => 'mb.toggle(' + jv(b, 'X') + ', ' + jv(b, 'Y') + ');\n';
  J.mb_point = b => ['mb.point(' + jv(b, 'X') + ', ' + jv(b, 'Y') + ')', ORDER_JS.FUNCTION_CALL];
  J.mb_tone = b => 'await mb.tone(' + b.getFieldValue('NOTE') + ', ' + b.getFieldValue('BEAT') + ');\n';
  J.mb_melody = b => 'await mb.melody(' + JSON.stringify(MELODIES[b.getFieldValue('M')][1]) + ');\n';
  J.mb_rest = b => 'await mb.pause(' + b.getFieldValue('BEAT') + ');\n';
  J.mb_radio_group = b => 'mb.radioGroup(' + b.getFieldValue('G') + ');\n';
  J.mb_radio_send = b => 'mb.radioSend(' + jv(b, 'V') + ');\n';
  J.mb_radio_value = () => ['mb.received', ORDER_JS.MEMBER];
  J.mb_to_number = b => ['mb.num(' + jv(b, 'V') + ')', ORDER_JS.FUNCTION_CALL];
  J.mb_serial = b => 'mb.print(' + jv(b, 'V') + ');\n';

  /* ───────── 프로그램 전체 만들기 ───────── */
  function collect(ws) {
    const out = { start: [], forever: [], buttons: { A: [], B: [], AB: [] }, gestures: {}, radio: [], game: {} };
    ws.getTopBlocks(true).forEach(b => {
      if (!b.isEnabled()) return;
      if (b.type === 'mb_on_start') out.start.push(b);
      else if (b.type === 'mb_forever') out.forever.push(b);
      else if (b.type === 'mb_on_button') out.buttons[b.getFieldValue('BTN')].push(b);
      else if (b.type === 'mb_on_gesture') (out.gestures[b.getFieldValue('G')] = out.gestures[b.getFieldValue('G')] || []).push(b);
      else if (b.type === 'mb_on_radio') out.radio.push(b);
      else if (b.type === 'mb_car_on') (out.game[b.getFieldValue('EV')] = out.game[b.getFieldValue('EV')] || []).push(b);
    });
    out.car = ws.getAllBlocks(false).some(b => /^mb_car_/.test(b.type) && b.isEnabled());
    return out;
  }
  window.MB_toPython = function (ws) {
    PY.init(ws);
    const c = collect(ws), fns = [], loop = [];
    const vars = ws.getAllVariables().map(v => PY.getVariableName(v.getId()));
    const glob = vars.length ? PY.INDENT + 'global ' + vars.concat(c.radio.length ? ['_received'] : []).join(', ') + '\n' : (c.radio.length ? PY.INDENT + 'global _received\n' : '');
    const body = list => { const s = list.map(b => PY.statementToCode(b, 'DO')).join(''); return s.trim() ? s : PY.INDENT + 'pass\n'; };
    const def = (name, list) => fns.push('def ' + name + '():\n' + glob + body(list));
    if (c.start.length) def('on_start', c.start);
    const btn = { A: 'button_a.was_pressed()', B: 'button_b.was_pressed()' };
    ['A', 'B'].forEach(k => { if (c.buttons[k].length) { def('on_button_' + k.toLowerCase(), c.buttons[k]); loop.push('if ' + btn[k] + ':\n' + PY.INDENT + 'on_button_' + k.toLowerCase() + '()'); } });
    if (c.buttons.AB.length) { def('on_button_ab', c.buttons.AB); loop.push('if button_a.is_pressed() and button_b.is_pressed():\n' + PY.INDENT + 'if not _ab:\n' + PY.INDENT + PY.INDENT + '_ab = True\n' + PY.INDENT + PY.INDENT + 'on_button_ab()\nelse:\n' + PY.INDENT + '_ab = False'); }
    Object.keys(c.gestures).forEach((g, i) => { def('on_gesture_' + i, c.gestures[g]); loop.push("if accelerometer.was_gesture('" + g + "'):\n" + PY.INDENT + 'on_gesture_' + i + '()'); });
    if (c.radio.length) { need('radio'); def('on_radio', c.radio); loop.push('_r = radio.receive()\nif _r is not None:\n' + PY.INDENT + '_received = _r\n' + PY.INDENT + 'on_radio()'); }
    const gev = Object.keys(c.game);
    if (gev.length) {
      gev.forEach((ev, i) => def('on_game_' + i, c.game[ev]));
      loop.push('if uart.any():\n' + PY.INDENT + '_g = uart.readline()\n' + PY.INDENT + 'if _g:\n' + PY.INDENT + PY.INDENT + "_g = str(_g, 'utf-8').strip()\n" + gev.map((ev, i) => PY.INDENT + PY.INDENT + "if _g == '" + ev + "':\n" + PY.INDENT + PY.INDENT + PY.INDENT + 'on_game_' + i + '()').join('\n'));
    }
    if (c.forever.length) { def('forever', c.forever); loop.push('forever()'); }
    let code = '# 꿈틀 마이크로비트 블록으로 만든 프로그램\nfrom microbit import *\n';
    const defsTxt = PY.finish('').trim();
    const imports = [], rest = [];
    defsTxt.split('\n').forEach(l => { if (/^from numbers import/.test(l)) return; (/^(import|from)\s/.test(l) ? imports : rest).push(l.replace(/^(\w+) = None$/, '$1 = 0')); });
    code += imports.join('\n') + (imports.length ? '\n' : '');
    if (imports.some(l => l.trim() === 'import radio')) code += 'radio.on()\n';
    code += '\n' + (rest.join('\n').trim() ? rest.join('\n').trim() + '\n' : '');
    code += '_received = ""\n_ab = False\n\n';
    code += 'def _show_number(n):\n    if isinstance(n, float) and n == int(n):\n        n = int(n)\n    if isinstance(n, int) and 0 <= n <= 9:\n        display.show(n)\n    else:\n        display.scroll(str(n))\n\n';
    code += 'def _toggle(x, y):\n    x = min(4, max(0, int(x)))\n    y = min(4, max(0, int(y)))\n    display.set_pixel(x, y, 0 if display.get_pixel(x, y) else 9)\n\n';
    code += 'def _num(v):\n    try:\n        f = float(v)\n        return int(f) if f == int(f) else f\n    except Exception:\n        return 0\n\n';
    code += fns.join('\n') + (fns.length ? '\n' : '');
    if (c.start.length) code += 'on_start()\n';
    if (loop.length) code += 'while True:\n' + loop.map(s => s.split('\n').map(l => PY.INDENT + l).join('\n')).join('\n') + '\n' + PY.INDENT + 'sleep(' + (c.car ? 20 : 10) + ')\n';
    return code;
  };
  window.MB_toJS = function (ws) {
    JS.init(ws);
    const c = collect(ws), body = list => list.map(b => JS.statementToCode(b, 'DO')).join('');
    let fns = 'const H = { start: null, forever: null, buttons: {}, gestures: {}, radio: null, game: {} };\n';
    if (c.start.length) fns += 'H.start = async () => {\n' + body(c.start) + '};\n';
    if (c.forever.length) fns += 'H.forever = async () => {\n' + body(c.forever) + '};\n';
    ['A', 'B', 'AB'].forEach(k => { if (c.buttons[k].length) fns += 'H.buttons.' + k + ' = async () => {\n' + body(c.buttons[k]) + '};\n'; });
    Object.keys(c.gestures).forEach(g => { fns += 'H.gestures[' + JSON.stringify(g) + '] = async () => {\n' + body(c.gestures[g]) + '};\n'; });
    if (c.radio.length) fns += 'H.radio = async () => {\n' + body(c.radio) + '};\n';
    Object.keys(c.game).forEach(ev => { fns += 'H.game[' + JSON.stringify(ev) + '] = async () => {\n' + body(c.game[ev]) + '};\n'; });
    const defsTxt = JS.finish('');
    return defsTxt + '\n' + fns + 'return H;';
  };
  const CAR_CAT = { kind: 'category', name: '🏎️ 자동차', colour: '#ff6d00', contents: [
    { kind: 'block', type: 'mb_car_steer', inputs: { V: { block: { type: 'mb_accel', fields: { AX: 'x' } } } } },
    { kind: 'block', type: 'mb_car_gas', inputs: { V: { shadow: { type: 'math_number', fields: { NUM: 100 } } } } },
    { kind: 'block', type: 'mb_car_brake' },
    { kind: 'block', type: 'mb_car_action', fields: { A: 'boost' } }, { kind: 'block', type: 'mb_car_action', fields: { A: 'light' } },
    { kind: 'block', type: 'mb_car_action', fields: { A: 'jump' } }, { kind: 'block', type: 'mb_car_action', fields: { A: 'horn' } },
    { kind: 'block', type: 'mb_car_on', fields: { EV: 'coin' } }, { kind: 'block', type: 'mb_car_on', fields: { EV: 'crash' } }] };
  window.MB_TOOLBOX = {
    kind: 'categoryToolbox',
    contents: [
      { kind: 'category', name: '기본', colour: C.basic, contents: [
        { kind: 'block', type: 'mb_on_start' }, { kind: 'block', type: 'mb_forever' },
        { kind: 'block', type: 'mb_show_icon' }, { kind: 'block', type: 'mb_show_leds' },
        { kind: 'block', type: 'mb_show_number', inputs: { N: { shadow: { type: 'math_number', fields: { NUM: 7 } } } } },
        { kind: 'block', type: 'mb_show_string', inputs: { T: { shadow: { type: 'text', fields: { TEXT: 'Hello!' } } } } },
        { kind: 'block', type: 'mb_pause', inputs: { MS: { shadow: { type: 'math_number', fields: { NUM: 1000 } } } } },
        { kind: 'block', type: 'mb_clear' }] },
      { kind: 'category', name: '입력', colour: C.input, contents: [
        { kind: 'block', type: 'mb_on_button' }, { kind: 'block', type: 'mb_on_gesture' }, { kind: 'block', type: 'mb_is_pressed' },
        { kind: 'block', type: 'mb_accel' }, { kind: 'block', type: 'mb_temperature' }, { kind: 'block', type: 'mb_light' }, { kind: 'block', type: 'mb_running_time' }] },
      { kind: 'category', name: 'LED', colour: C.led, contents: ['mb_plot', 'mb_unplot', 'mb_toggle', 'mb_point'].map(t => ({ kind: 'block', type: t, inputs: { X: { shadow: { type: 'math_number', fields: { NUM: 2 } } }, Y: { shadow: { type: 'math_number', fields: { NUM: 2 } } } } })) },
      { kind: 'category', name: '소리', colour: C.sound, contents: [{ kind: 'block', type: 'mb_tone' }, { kind: 'block', type: 'mb_melody' }, { kind: 'block', type: 'mb_rest' }] },
      { kind: 'category', name: '무선', colour: C.radio, contents: [
        { kind: 'block', type: 'mb_radio_group' }, { kind: 'block', type: 'mb_radio_send', inputs: { V: { shadow: { type: 'math_number', fields: { NUM: 1 } } } } },
        { kind: 'block', type: 'mb_on_radio' }, { kind: 'block', type: 'mb_radio_value' }, { kind: 'block', type: 'mb_to_number', inputs: { V: { block: { type: 'mb_radio_value' } } } }] },
      { kind: 'category', name: '반복', colour: '#00a65a', contents: [
        { kind: 'block', type: 'controls_repeat_ext', inputs: { TIMES: { shadow: { type: 'math_number', fields: { NUM: 4 } } } } },
        { kind: 'block', type: 'controls_whileUntil' },
        { kind: 'block', type: 'controls_for', inputs: { FROM: { shadow: { type: 'math_number', fields: { NUM: 0 } } }, TO: { shadow: { type: 'math_number', fields: { NUM: 4 } } }, BY: { shadow: { type: 'math_number', fields: { NUM: 1 } } } } }] },
      { kind: 'category', name: '논리', colour: '#00a4a6', contents: [
        { kind: 'block', type: 'controls_if' }, { kind: 'block', type: 'controls_if', extraState: { hasElse: true } },
        { kind: 'block', type: 'logic_compare' }, { kind: 'block', type: 'logic_operation' }, { kind: 'block', type: 'logic_negate' }, { kind: 'block', type: 'logic_boolean' }] },
      { kind: 'category', name: '변수', colour: '#dc143c', custom: 'VARIABLE' },
      { kind: 'category', name: '수학', colour: '#9400d3', contents: [
        { kind: 'block', type: 'math_number' }, { kind: 'block', type: 'math_arithmetic' },
        { kind: 'block', type: 'math_random_int', inputs: { FROM: { shadow: { type: 'math_number', fields: { NUM: 1 } } }, TO: { shadow: { type: 'math_number', fields: { NUM: 6 } } } } },
        { kind: 'block', type: 'math_modulo', inputs: { DIVIDEND: { shadow: { type: 'math_number', fields: { NUM: 10 } } }, DIVISOR: { shadow: { type: 'math_number', fields: { NUM: 3 } } } } },
        { kind: 'block', type: 'math_round' }, { kind: 'block', type: 'math_single' }] },
      { kind: 'category', name: '글자', colour: '#b8860b', contents: [{ kind: 'block', type: 'text' }, { kind: 'block', type: 'text_join' }, { kind: 'block', type: 'text_length' }] },
      { kind: 'category', name: '컴퓨터로', colour: C.serial, contents: [{ kind: 'block', type: 'mb_serial', inputs: { V: { shadow: { type: 'text', fields: { TEXT: 'hello' } } } } }] }
    ]
  };
  window.MB_TOOLBOX_CAR = { kind: 'categoryToolbox', contents: [CAR_CAT].concat(window.MB_TOOLBOX.contents) };
})();
