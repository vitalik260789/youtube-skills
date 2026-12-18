// Блок 16 — ледокол «Ленин»; чёрная полоса во льду; вопрос в комментарии; подписка
(() => {
const T = TS['16'], r = r_('16');
const port = portStage({ ship: () => ({ x: 0, z: -1.2, r: 0 }), cam: (lt, s) => [[0, [26, 6, 24], [0, 1.5, -4], 30], [s.d + .5, [14, 3, 16], [0, 1.5, -4], 32]] });
const strip = sailStage({ speed: .4, lng: [-26], aurora: 1, cam: (lt, s, x) => follow(x, [[0, [-120, 90, 6], [-60, 0, 0], 34], [s.d + .5, [-40, 60, 4], [-10, 0, 0], 32]]) });
const night = sailStage({ speed: .3, aurora: .9, lng: [-30], cam: (lt, s, x) => follow(x, [[0, [16, 3, 12], [0, 1.4, 0], 32], [s.d + .5, [10, 2.4, 14], [-2, 1.4, 0], 32]]) });
function sLenin(g, lt, s) { draw3(g, 'pl16', port, lt, s); dim3(g, .45);
  if (lt < r(2, 0)) topTitle(g, 'А ВСЁ НАЧАЛОСЬ ЗДЕСЬ', lt, .1, r(2, 0), { y: 160 });
  if (lt > r(2, 0)) chapterCard(g, 'Ледокол «Ленин»', 'Мурманск, у морского вокзала', lt, 60);
  [['1957 — спущен на воду', r(3, 0)], ['первый в мире надводный атомный корабль', r(4, 0)], ['30 лет во льдах', r(5, 0)], ['сейчас — музей', r(6, 0)]].forEach(([t, t0], i) =>
    badge(g, t, W / 2, 200 + i * 120, eo(seg(lt, t0, t0 + .4)), { size: 48, bg: 'rgba(6,14,28,.88)', color: i === 1 ? C.y : '#fff' })); }
function sStrip(g, lt, s) { draw3(g, 'sp16', strip, lt, s);
  if (lt > r(8, 7)) caption(g, 'значит, где-то впереди идёт атомный ледокол', lt, r(8, 7), r(9, 7));
  if (lt > r(9, 7)) caption(g, 'полсотни человек месяцами не видят солнца', lt, r(9, 7), s.d + 1); }
function sAsk(g, lt, s) { draw3(g, 'nt16', night, lt, s); dim3(g, .4);
  kinetic(g, 'А ВЫ БЫ ПОШЛИ В ТАКОЙ РЕЙС?', W / 2, 330, lt, .1, undefined, { size: 84, align: 'center', color: C.y, spacing: 3 });
  [['4 месяца', r(11, 10)], ['без интернета', r(11, 10) + .4], ['полярная ночь', r(11, 10) + .8], ['бассейн с арктической водой', r(11, 10) + 1.2]].forEach(([t, t0], i) => badge(g, t, W / 2, 470 + i * 110, eo(seg(lt, t0, t0 + .35)), { size: 46, bg: 'rgba(6,14,28,.88)', color: '#fff' }));
  if (lt > r(12, 10)) kinetic(g, 'НАПИШИТЕ В КОММЕНТАРИЯХ', W / 2, 960, lt, r(12, 10), undefined, { size: 64, align: 'center', color: '#fff', spacing: 3 }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sLenin },
  { t0: T[7], type: 'custom', fn: sStrip },
  { t0: T[10], type: 'custom', fn: sAsk },
  { t0: T[13], type: 'channel', trans: .3, k: { on: .1, title: .35, sub: .9, click: 2.0, } },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"morvokzal": "assets/img/morvokzal.jpg", "lenin": "assets/img/lenin.jpg", "lenin_bridge": "assets/img/lenin_bridge.jpg", "px_seaice_top": "assets/img/px_seaice_top.jpg", "px_moon_sea": "assets/img/px_moon_sea.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 5.21, "src": "morvokzal", "cap": "морской вокзал Мурманска", "fo": 0, "fi": 0},
  {"t0": 4.51, "t1": 11.09, "src": "lenin", "cap": "атомный ледокол «Ленин»"},
  {"t0": 19.25, "t1": 23.35, "src": "lenin_bridge", "cap": "сейчас это музей", "fo": 0},
  {"t0": 22.65, "t1": 32.11, "src": "px_seaice_top", "fo": 0},
  {"t0": 31.41, "t1": 36.41, "src": "px_moon_sea"}
]);
