// Блок 15 — Сабетта; ледокол разворачивается к следующему каравану; вся цепочка ещё раз
(() => {
const T = TS['15'], r = r_('15');
const sab = sabettaStage({ ship: lt => ({ x: -6 + lt * .3 }), cam: (lt, s, x) => [[0, [-20, 8, 26], [20, 3, -25], 32], [s.d + .5, [-10, 6, 22], [24, 3, -25], 32]] });
const on = (lt, t) => eo(seg(lt, t, t + .5));
const chain = plantChainStage({ k: (lt, s) => ({ r: on(lt, r(6, 5)), l1: on(lt, r(6, 5) + .8), st: on(lt, r(7, 5)), tu: on(lt, r(7, 5) + 1), el: on(lt, r(7, 5) + 2), mo: on(lt, r(8, 5)) }),
  cam: (lt, s) => [[0, [2, 5, 12], [-1, 0, 0], 30], [r(7, 5), [-2, 4, 9], [-3.5, 0, 0], 30], [r(8, 5), [-5, 3, 7], [-7, -.4, 0], 32], [s.d + .5, [-5, 3, 8], [-7, -.4, 0], 32]] });
const climb = climbStage({ cycle: 3, cam: (lt, s, x) => [[0, [x + 8, .8, 17], [x + 8, -.2, 0], 32]] });
const aerial = sailStage({ speed: .4, lng: [-26, -60], cam: (lt, s, x) => follow(x, [[0, [-30, 30, 22], [-20, 0, 0], 30], [s.d + .5, [-50, 26, 20], [-30, 0, 0], 30]]) });
function sSab(g, lt, s) { draw3(g, 'sb15', sab, lt, s); chapterCard(g, 'Сабетта', 'газовозы загружаются и уходят к покупателям', lt, r(2, 0));
  if (lt > r(2, 0)) caption(g, 'а ледокол разворачивается — его ждёт следующий караван', lt, r(2, 0), r(4, 0));
  if (lt > r(4, 0)) chip(g, 'и так 4 месяца подряд', W / 2, 150, eo(seg(lt, r(4, 0), r(4, 0) + .4))); }
function sChain(g, lt, s) { const st = draw3(g, 'ch15', chain, lt, s);
  topTitle(g, 'ВСЯ ЦЕПОЧКА', lt, .1, r(6, 5), { y: 150 });
  [[[-.6, .6, .55], 'уран греет воду', r(6, 5), r(7, 5)], [[-3.3, .1, -.55], 'пар → турбины → ток', r(7, 5), r(8, 5)], [[-6.3, -.2, 1.05], 'ток → три винта', r(8, 5), s.d + 1]].forEach(([p, t, a, b]) => tag3(g, st, p, t, lt, a, b, { dx: 140, dy: -130 })); }
function sPush(g, lt, s) { draw3(g, 'cl15', climb, lt, s); badge(g, '33 000 тонн стали на лёд', W / 2, 150, eo(seg(lt, .2, .6)), { size: 54 }); }
function sAer(g, lt, s) { draw3(g, 'ae15', aerial, lt, s); caption(g, 'а за кормой по чёрной полосе идут гиганты', lt, .3, s.d + 1); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sSab },
  { t0: T[5], type: 'custom', fn: sChain },
  { t0: T[9], type: 'custom', fn: sPush },
  { t0: T[11], type: 'custom', fn: sAer },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_lng_terminal": "assets/img/px_lng_terminal.jpg", "taimyr_port": "assets/img/taimyr_port.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 2.75, "t1": 9.79, "src": "px_lng_terminal", "fo": 0},
  {"t0": 9.09, "t1": 12.09, "src": "taimyr_port", "cap": "Атомфлот, Мурманск"}
]);
