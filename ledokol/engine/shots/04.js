// Блок 04 — отдают швартовы, чистая вода, белая полоса; «зачем ледоколу атом?»
(() => {
const T = TS['04'], r = r_('04');
const port = portStage({ ship: lt => { const k = eio(seg(lt, .5, 14)); return { x: lerp(0, 26, k), z: lerp(-1.2, 6, k * k), r: -.25 * k }; },
  cam: (lt, s) => [[0, [14, 5, 16], [0, 1.2, -1], 32], [s.d + .5, [30, 7, 26], [18, 1, 3], 30]] });
const open = sailStage({ speed: 1.1, ch: () => ({ w: 70 }), drift: .5, cam: (lt, s, x) => follow(x, [[0, [-16, 3, 8], [20, 0, 0], 30], [s.d + .5, [-12, 3.5, 10], [30, .3, 0], 30]]) });
const chain = plantChainStage({ k: () => ({ r: .6, l1: 0, st: 0, tu: 0, el: 0, mo: 0 }), cam: (lt, s) => [[0, [6, 6, 16], [-1, 0, 0], 30], [s.d + .5, [3, 4, 12], [-1, 0, 0], 30]] });
function sOut(g, lt, s) { draw3(g, 'po04', port, lt, s);
  if (lt > r(1, 0)) chip(g, 'до 40 км/ч по чистой воде', W / 2, 140, eo(seg(lt, r(1, 0), r(1, 0) + .4)));
  if (lt > r(2, 0)) badge(g, 'весит как 500 гружёных вагонов', W / 2, 960, eo(seg(lt, r(2, 0), r(2, 0) + .4)), { size: 48 }); }
function sOpen(g, lt, s) { draw3(g, 'op04', open, lt, s); caption(g, 'через несколько суток — белая полоса на горизонте', lt, .3, s.d + 1); }
function sWhy(g, lt, s) { draw3(g, 'ch04', chain, lt, s); dim3(g, .4);
  kinetic(g, 'ЗАЧЕМ ЛЕДОКОЛУ АТОМ?', W / 2, 200, lt, r(6, 5) - .1, undefined, { size: 100, align: 'center', color: C.y, spacing: 4 });
  if (lt > r(7, 5)) { badge(g, 'а почему не дизель?', W / 2, 900, eo(seg(lt, r(7, 5), r(7, 5) + .4)), { size: 54, bg: 'rgba(6,14,28,.9)', color: '#fff' }); } }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sOut },
  { t0: T[3], type: 'custom', fn: sOpen },
  { t0: T[5], type: 'custom', fn: sWhy },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"arktika_old": "assets/img/arktika_old.jpg", "px_bow_ice": "assets/img/px_bow_ice.jpg", "px_tanker_port": "assets/img/px_tanker_port.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"px_tanker_bow": "assets/vid/px_tanker_bow.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 3.95, "src": "arktika_old", "cap": "отдают швартовы", "fo": 0, "fi": 0},
  {"t0": 3.25, "t1": 6.85, "src": "px_tanker_bow", "vid": true},
  {"t0": 11.67, "t1": 17.81, "src": "px_bow_ice", "cap": "впереди — лёд"},
  {"t0": 20.87, "t1": 25.1, "src": "px_tanker_port", "fo": 0}
]);
