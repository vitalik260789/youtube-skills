// Блок 14 — спасение: ледокол обкалывает газовоз; 2021 год; караван снова идёт
(() => {
const T = TS['14'], r = r_('14');
const LX = -40;
const free = sailStage({ xf: () => 0, endf: () => -8, lng: [LX], w: .9,
  init: (THREE, A) => { A.rg = [1, -1].map(sd => ridge(THREE, A.scene, LX - 16, LX + 16, sd * 2.6, 120, sd > 0 ? 5 : 6)); },
  ch: (lt, s) => ({ w: 1.0, ring: [LX, 0, 16 + 4 * clamp(s.ringK ? s.ringK(lt) : 0), 3 + 4.5 * clamp(s.ringK ? s.ringK(lt) : 0)], chunks: 0 }),
  extra: (A, lt, s, x) => { const k = s.ringK ? s.ringK(lt) : 0; A.lngs[0].group.position.set(LX, 0, 0);
    const a = lt * .32 + 1.2, rx = 15 + 3 * k, rz = 2.6 + 4 * k; A.ib.group.position.set(LX + Math.cos(a) * rx, 0, Math.sin(a) * rz); A.ib.group.rotation.y = -Math.atan2(Math.cos(a) * rz, -Math.sin(a) * rx);
    A.rg.forEach(f => f(1 - k, (1 - k) * 0)); A.ib.group.userData.radar.rotation.y = lt * 2; },
  cam: (lt, s) => [[0, [LX + 20, 22, 30], [LX, 0, 0], 30], [s.d + .5, [LX - 10, 26, 32], [LX, 0, 0], 30]] });
const conv = sailStage({ speed: .4, lng: [-26, -60], cam: (lt, s, x) => follow(x, [[0, [-30, 14, -22], [-26, 0, 0], 30], [s.d + .5, [-20, 10, -24], [-20, 0, 0], 30]]) });
const many = sailStage({ speed: 0, lng: [-30, -55, -85, -110], w: .3, extra: (A, lt) => A.lngs.forEach((l, i) => { l.group.position.set(-30 - i * 28, 0, (i % 2 ? 8 : -6)); l.group.rotation.y = .2 * (i % 2 ? 1 : -1); }),
  noIb: true, aurora: .4, cam: (lt, s) => [[0, [20, 26, 40], [-60, 0, 0], 28], [s.d + .5, [10, 22, 44], [-70, 0, 0], 28]] });
function sFree(g, lt, s) { s.ringK = l => eio(seg(l, r(2, 0), r(5, 0))); draw3(g, 'fr14', free, lt, s);
  if (lt < r(2, 0)) caption(g, 'ледокол возвращается вдоль застрявшего судна', lt, .2, r(2, 0), { y: 150 });
  if (lt > r(2, 0) && lt < r(3, 0)) badge(g, 'обкалывает лёд — круг за кругом', W / 2, 150, eo(seg(lt, r(2, 0), r(2, 0) + .4)), { size: 54 });
  if (lt > r(3, 0) && lt < r(4, 0)) caption(g, 'иногда подходит к носу и тянет за собой', lt, r(3, 0), r(4, 0), { y: 150 });
  if (lt > r(5, 0)) badge(g, 'ошибка в несколько метров — и в ловушке сам', W / 2, 150, eo(seg(lt, r(5, 0), r(5, 0) + .4)), { size: 50, bg: C.r, color: '#fff' }); }
function sMany(g, lt, s) { draw3(g, 'mn14', many, lt, s); dim3(g, .3);
  if (lt < r(8, 6)) kinetic(g, 'РЕАЛЬНЫЙ СЛУЧАЙ', W / 2, 200, lt, .1, r(8, 6), { size: 90, align: 'center', color: C.y, spacing: 5 });
  if (lt > r(8, 6)) { chapterCard(g, 'Ноябрь 2021', 'лёд встал на две недели раньше', lt, 30); }
  if (lt > r(9, 6)) bigNum(g, W / 2, 260, 20, lt, r(9, 6), { size: 150, unit: ' судов', dur: 1, fmt: v => '≈ ' + Math.round(v) });
  if (lt > r(9, 6) + 1.6) txt(g, 'зажаты во льдах', W / 2, 350, { size: 56, align: 'center', alpha: eo(seg(lt, r(9, 6) + 1.6, r(9, 6) + 2)) });
  if (lt > r(10, 6)) caption(g, 'вытаскивали несколько недель', lt, r(10, 6), s.d + 1, { y: 980 }); }
function sConv(g, lt, s) { draw3(g, 'cv14', conv, lt, s); if (lt > r(12, 11)) caption(g, 'давление спало — караван снова в пути', lt, r(12, 11), s.d + 1); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sFree },
  { t0: T[6], type: 'custom', fn: sMany },
  { t0: T[11], type: 'custom', fn: sConv },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"beset1": "assets/img/beset1.jpg", "beset2": "assets/img/beset2.jpg", "px_drift_ice2": "assets/img/px_drift_ice2.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"px_ship_winter": "assets/vid/px_ship_winter.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 6.69, "src": "beset1", "fi": 0},
  {"t0": 9.51, "t1": 12.67, "src": "beset2"},
  {"t0": 31.93, "t1": 37.27, "src": "px_drift_ice2", "fo": 0},
  {"t0": 36.57, "t1": 44.35, "src": "px_ship_winter", "vid": true, "fo": 0}
]);
