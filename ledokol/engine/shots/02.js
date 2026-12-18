// Блок 02 — Мурманск, Атомфлот, тёплое течение, проект «Арктика»
(() => {
const T = TS['02'], r = r_('02');
const port = portStage({ sisters: [[0, -11, 0], [-26, -11, 0]], ship: () => ({ x: 4, z: -1.2, r: 0 }), cam: (lt, s) => [[0, [30, 6, 26], [4, 1.5, -4], 30], [s.d + .5, [18, 3.5, 18], [2, 1.5, -4], 30]] });
const globe = routeGlobeStage({ current: true, k: (lt, s) => ({ current: eio(seg(lt, .3, 3)), route: 0 }), cam: (lt, s) => [[0, [6, 8, 12], [1, 3.5, 0], 30], [s.d + .5, [4, 9, 10], [1, 4, 0], 28]] });
const hero = sailStage({ speed: .35, cam: (lt, s, x) => follow(x, [[0, [26, 3, 12], [0, 1.2, 0], 30], [s.d * .5, [10, 2.2, 16], [0, 1.4, 0], 32], [s.d + .5, [-12, 3, 14], [0, 1.4, 0], 32]]) });
function sPort(g, lt, s) { draw3(g, 'p02', port, lt, s); chapterCard(g, 'Мурманск', 'причал Атомфлота', lt, s.d); }
function sGlobe(g, lt, s) { draw3(g, 'gl02', globe, lt, s);
  caption(g, 'вода у причала не замерзает даже в январе', lt, .1, r(4, 2), { y: 150 });
  if (lt > r(4, 2)) caption(g, 'тёплое течение из Атлантики', lt, r(4, 2), s.d + 1, { y: 150, color: '#ffb07a' }); }
function sHero(g, lt, s) { draw3(g, 'hr02', hero, lt, s);
  chapterCard(g, 'Проект «Арктика»', 'ледоколы проекта 22220', lt, r(7, 6));
  if (lt > r(7, 6)) ['«Арктика»', '«Сибирь»', '«Урал»', '«Якутия»'].forEach((n, i) => badge(g, n, 330 + i * 420, 150, eo(seg(lt, r(7, 6) + i * .45, r(7, 6) + i * .45 + .4)) * (1 - seg(lt, r(8, 6) - .2, r(8, 6) + .2)), { size: 50, bg: 'rgba(6,14,28,.85)', color: '#fff' }));
  if (lt > r(8, 6)) kinetic(g, 'САМЫЕ МОЩНЫЕ В МИРЕ', W / 2, 170, lt, r(8, 6), undefined, { size: 84, align: 'center', color: C.y, spacing: 4 }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sPort },
  { t0: T[2], type: 'custom', fn: sGlobe },
  { t0: T[6], type: 'custom', fn: sHero },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"murmansk_night": "assets/img/murmansk_night.jpg", "atomflot": "assets/img/atomflot.jpg", "kola_port": "assets/img/kola_port.jpg", "yamal_port": "assets/img/yamal_port.jpg", "yakutia_launch": "assets/img/yakutia_launch.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 4.11, "src": "murmansk_night", "cap": "Мурманск", "fo": 0, "fi": 0},
  {"t0": 3.41, "t1": 6.41, "src": "atomflot", "cap": "база атомных ледоколов"},
  {"t0": 11.13, "t1": 17.13, "src": "kola_port", "cap": "Кольский залив зимой", "fo": 0},
  {"t0": 16.43, "t1": 20.57, "src": "yamal_port"},
  {"t0": 24.97, "t1": 27.97, "src": "yakutia_launch", "cap": "спуск на воду «Якутии»"}
]);
