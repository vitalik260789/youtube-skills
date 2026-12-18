// Блок 10 — 3 метра льда со скоростью пешехода; ледовый пояс и «рёбра»
(() => {
const T = TS['10'], r = r_('10');
const slow = sailStage({ speed: .08, cam: (lt, s, x) => follow(x, [[0, [14, 1.2, 7], [6, .6, 0], 32], [s.d + .5, [10, 1.6, 9], [4, .6, 0], 32]]) });
const belt = beltStage({ k: (lt, s) => ({ thick: eo(seg(lt, r(8, 6), r(8, 6) + 1)), frames: seg(lt, r(8, 6) + 1, r(8, 6) + 3) + (lt < r(8, 6) ? 1 : 0) * 0 }),
  cam: (lt, s) => [[0, [5, 2, 8], [0, 0, 0], 32], [r(8, 6), [-2, 1.5, -6], [0, 0, 0], 32], [s.d + .5, [3, 1, -7], [0, 0, 0], 32]] });
function sSlow(g, lt, s) { draw3(g, 'sl10', slow, lt, s);
  if (lt > r(1, 0)) bigNum(g, W / 2, 230, 3, lt, r(1, 0), { size: 150, unit: ' км/ч', dur: .8 });
  if (lt > r(2, 0)) caption(g, 'медленнее прогулки по парку', lt, r(2, 0), r(3, 0) + .3);
  if (lt > r(3, 0)) kinetic(g, 'НО ИДЁТ. САМ.', W / 2, 930, lt, r(3, 0), undefined, { size: 90, align: 'center', color: '#fff', spacing: 4 });
  if (lt > r(5, 0)) chip(g, 'по такому льду ездят грузовики', W / 2, 360, eo(seg(lt, r(5, 0), r(5, 0) + .4))); }
function sBelt(g, lt, s) { const st = draw3(g, 'bl10', belt, lt, s);
  topTitle(g, 'ЛЕДОВЫЙ ПОЯС', lt, r(7, 6), s.d + 1, { y: 150 });
  if (lt > r(8, 6)) caption(g, 'толще обшивка · частые «рёбра» внутри', lt, r(8, 6), r(9, 6));
  if (lt > r(9, 6)) caption(g, 'каждый удар — сотни тонн в одну точку', lt, r(9, 6), r(10, 6));
  if (lt > r(10, 6)) bigNum(g, W / 2, 980, 1000, lt, r(10, 6), { size: 90, unit: '+ ударов за рейс', dur: 1.5, fmt: v => Math.round(v / 100) * 100 + '' }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sSlow },
  { t0: T[6], type: 'custom', fn: sBelt },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_ib_ice": "assets/img/px_ib_ice.jpg", "yamal_ice": "assets/img/yamal_ice.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"px_icecracks": "assets/vid/px_icecracks.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 4.07, "src": "px_ib_ice", "fi": 0},
  {"t0": 9.07, "t1": 12.07, "src": "yamal_ice"},
  {"t0": 25.65, "t1": 32.13, "src": "px_icecracks", "vid": true, "fo": 0}
]);
