// Блок 01 — хук: Карское море, ледокол стоит во льду, газовозы позади; миф про «режет»; вопросы; обещание; канал
(() => {
const T = TS['01'], r = r_('01');
const hook = sailStage({ speed: .06, lng: [-34, -70], aurPos: [-100, 250, -650], cam: (lt, s, x) => follow(x, [[0, [40, 22, 46], [0, 0, 0], 26], [r(3, 0), [16, 6, 20], [0, .8, 0], 30], [r(4, 0) + 1, [11, 4, 14], [0, .6, 0], 32]]) });
const back = sailStage({ speed: .06, lng: [-30, -64], cam: (lt, s, x) => follow(x, [[0, [6, 3.2, 3], [-30, .5, 0], 28], [s.d + .5, [4, 3.4, 4], [-34, .5, 0], 26]]) });
const climb = climbStage({ cycle: 3, cam: (lt, s, x) => [[0, [x + 8, .8, 17], [x + 8, -.2, 0], 32], [s.d + .5, [x + 10, 1.2, 15], [x + 9, 0, 0], 32]] });
const icecut = climbStage({ cycle: 1e9, cam: () => [[0, [10.5, -.05, 3.2], [10.5, -.1, 0], 34], [8, [10.3, -.05, 2.9], [10.5, -.1, 0], 34]] });
const qbg = sailStage({ speed: .3, lng: [-40], cam: (lt, s, x) => follow(x, [[0, [-14, 5, 16], [4, 0, 0], 30], [s.d + .5, [-8, 4, 18], [6, 0, 0], 30]]) });
const globe = routeGlobeStage({ k: (lt, s) => ({ route: eio(seg(lt, .6, s.d - .4)), ship: 0 }), cam: (lt, s) => [[0, [0, 9, 13], [0, 3, 0], 32], [s.d + .5, [0, 11, 7], [0, 4, 0], 32]] });
const danger = sailStage({ speed: .2, lng: [-40, -80], ch: lt => ({ w: 1.9 }), cam: (lt, s, x) => follow(x, [[0, [-60, 10, 12], [-60, 0, 0], 30], [s.d + .5, [-56, 14, 18], [-64, 0, 0], 30]]) });

function sHook(g, lt, s) {
  const st = draw3(g, 'h01', hook, lt + 2, s);
  if (lt < r(3, 0) - .2) { kinetic(g, 'КАРСКОЕ МОРЕ · ЯНВАРЬ', W / 2, 150, lt, .1, r(3, 0) - .3, { size: 76, align: 'center', color: '#fff', spacing: 6 });
    if (lt > r(1, 0)) caption(g, 'полярная ночь', lt, r(1, 0), r(3, 0) - .3, { y: 250 });
    if (lt > r(2, 0)) txt(g, '−40 °C', W - 200, 360, { size: 120, weight: 700, align: 'right', color: '#9fd4ff', alpha: eo(seg(lt, r(2, 0), r(2, 0) + .4)) * (1 - seg(lt, r(3, 0) - .6, r(3, 0) - .2)) }); }
  const x = st.A.ib.group.position.x;
  if (lt > r(3, 0)) { const a = Math.min(eo(seg(lt, r(3, 0) + .2, r(3, 0) + .8)), 1 - seg(lt, r(4, 0) + .3, r(4, 0) + .8));
    dim3d(g, st, [x - 8.6, 1.9, 2.4], [x + 8.6, 1.9, 2.4], '173 м', a);
    if (lt > r(3, 0) + 1.6) badge(g, '33 000 т', W / 2, 960, Math.min(eo(seg(lt, r(3, 0) + 1.6, r(3, 0) + 2)), 1 - seg(lt, r(4, 0) + .3, r(4, 0) + .8)), { size: 56 }); }
}
function sIce(g, lt, s) {
  const st = draw3(g, 'ic01', icecut, lt, s);
  const [x1, y1] = proj3(st, 10.2, .03, 1.8), [, y2] = proj3(st, 10.2, -.25, 1.8), h = y2 - y1;
  const a = eo(seg(lt, .3, .8));
  g.save(); g.globalAlpha = a; g.strokeStyle = C.y; g.lineWidth = 5; g.beginPath(); g.moveTo(x1 - 330, y1); g.lineTo(x1 - 330, y2); g.stroke();
  for (const y of [y1, y2]) { g.beginPath(); g.moveTo(x1 - 350, y); g.lineTo(x1 - 310, y); g.stroke(); } g.restore();
  txt(g, '≈ 2,7 м', x1 - 370, (y1 + y2) / 2 + 20, { size: 64, weight: 700, align: 'right', color: C.y, alpha: a });
  person(g, x1 - 200, y2, h * 1.8 / 2.8, `rgba(255,236,190,${.9 * eo(seg(lt, .8, 1.3))})`);
  caption(g, 'лёд толщиной с потолок квартиры', lt, .5, s.d + 1, { y: 150 });
}
function sBack(g, lt, s) { draw3(g, 'b01', back, lt, s); caption(g, 'два газовоза · по 300 метров', lt, .4, s.d + 1); }
function sMyth(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a' });
  kinetic(g, 'РЕЖЕТ ЛЁД НОСОМ', W / 2, 520, lt, .1, undefined, { size: 110, align: 'center', color: '#fff', spacing: 4 });
  txt(g, '«как нож масло»', W / 2, 640, { size: 56, align: 'center', color: C.dim, alpha: eo(seg(lt, .6, 1)) });
  strike(g, 380, 560, 1540, 450, eo(seg(lt, r(8, 7), r(8, 7) + .35)));
  if (lt > r(8, 7)) badge(g, 'А ВОТ И НЕТ', W / 2, 820, eo(seg(lt, r(8, 7), r(8, 7) + .4)), { size: 60, bg: C.r, color: '#fff' });
}
function sClimb(g, lt, s) { draw3(g, 'cl01', climb, lt, s); topTitle(g, 'НЕ РЕЖЕТ — ЗАЛЕЗАЕТ И ДАВИТ', lt, .2, s.d + 1, { y: 140, size: 64 }); }
function sQ(g, lt, s) {
  draw3(g, 'q01', qbg, lt, s); dim3(g, .55);
  qList(g, [['Зачем ему два атомных реактора', 0], ['Почему газовоз шире ледокола', r(13, 12)], ['Как ломать лёд, перекачивая воду', r(14, 12)], ['Что, если корабль позади встал', r(15, 12)]], lt, { y: 300, step: 160 });
}
function sGlobe(g, lt, s) { draw3(g, 'g01', globe, lt, s); caption(g, 'один рейс: от Мурманска до каравана во льдах', lt, .4, s.d + 1, { y: 980 }); }
function sDanger(g, lt, s) {
  draw3(g, 'd01', danger, lt, s); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,40,40,${.35 + .15 * Math.sin(lt * 4)})`; g.fillRect(0, 0, W, H); g.restore(); dim3(g, .35);
  kinetic(g, 'САМЫЙ ОПАСНЫЙ МОМЕНТ', W / 2, 430, lt, r(18, 17) - .2, undefined, { size: 100, align: 'center', color: '#ff8a7a', spacing: 4 });
  txt(g, 'будет не в самом толстом льду', W / 2, 560, { size: 60, align: 'center', alpha: eo(seg(lt, r(18, 17) + 1, r(18, 17) + 1.5)) });
  if (lt > r(19, 17)) badge(g, 'ответ — ближе к концу', W / 2, 720, eo(seg(lt, r(19, 17), r(19, 17) + .4)), { size: 44 });
}
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: 0, fn: sHook },
  { t0: T[4], type: 'custom', fn: sIce },
  { t0: T[5], type: 'custom', fn: sBack },
  { t0: T[7], type: 'custom', fn: sMyth },
  { t0: T[9], type: 'custom', fn: sClimb },
  { t0: T[12], type: 'custom', fn: sQ },
  { t0: T[16], type: 'custom', fn: sGlobe },
  { t0: T[17], type: 'custom', fn: sDanger },
  { t0: T[20], type: 'channel', trans: .3, k: { on: .1, title: .35, sub: .9, click: 1.7, go: 2.6 } },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_gas_tanker": "assets/img/px_gas_tanker.jpg", "l50_shadow": "assets/img/l50_shadow.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"aurora": "assets/vid/aurora.webm", "px_icefield": "assets/vid/px_icefield.webm", "px_packice": "assets/vid/px_packice.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 6.26, "src": "aurora", "vid": true, "fi": 0},
  {"t0": 11.24, "t1": 14.3, "src": "px_icefield", "vid": true},
  {"t0": 18.04, "t1": 22.4, "src": "px_gas_tanker", "cap": "газовоз"},
  {"t0": 30.06, "t1": 33.06, "src": "l50_shadow", "cap": "ледокол давит весом"},
  {"t0": 54.0, "t1": 61.14, "src": "px_packice", "vid": true}
]);
