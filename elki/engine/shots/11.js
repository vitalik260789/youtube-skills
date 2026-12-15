// Блок 11 — расчёт 3: что блок делает за одни сутки
(() => {
const T = TS['11'];
const r = (i, b) => T[i] - T[b];
const plant11 = plantNightStage((lt, s) => [[0, [44, 9, 46], [2, 8, 0], 30], [s.d + .5, [22, 13, 58], [0, 8, 0], 30]]);
const field11 = forestFieldStage(lt => eo(seg(lt, r(4, 0), r(5, 0) + 2)), (lt, s) => [[0, [0, 6, 12], [0, 2, -40], 36], [s.d + .5, [0, 40, 40], [0, 0, -70], 40]], { seed: 44 });
function day(g, lt, s) {
  const t = i => r(i, 0);
  if (lt < t(4) + .4) { draw3(g, 'pl11', plant11, lt, s); dim3(g, .55); }
  badge(g, 'РАСЧЁТ №3 · одни сутки работы блока', W / 2, 110, eo(seg(lt, .05, .5)), { size: 44 });
  // циферблат 24 ч
  const cx = 380, cy = 560, p = clamp(seg(lt, t(1), t(1) + 3));
  g.strokeStyle = '#c9d4e6'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, 200, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,200,61,.3)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 190, -Math.PI / 2, -Math.PI / 2 + p * 2 * Math.PI); g.fill();
  ltxt(g, '24 ч', cx, cy, 80, '#fff', 700);
  formula(g, [['1 100 МВт', t(1)], ['× 24 ч', t(1) + .4, C.dim]], 1250, 380, lt, 64);
  if (lt > t(1)) bigNum(g, 1250, 520, 26400000, lt, t(1) + 1, { size: 110, unit: ' кВт·ч', dur: 1.5 });
  if (lt > t(2)) formula(g, [['÷ 1,8 кВт·ч', t(2), '#8fd0ff'], ['на ёлку за сезон', t(2) + .3, C.dim]], 1250, 640, lt, 56);
  if (lt > t(4)) { g.save(); g.globalAlpha = eo(seg(lt, t(4), t(4) + .4)); draw3(g, 'fd11', field11, lt, s); g.restore(); veil3(g, .75);
    bigNum(g, W / 2, 440, 14700000, lt, t(4), { size: 170, dur: 1.5 }); txt(g, 'ёлок на весь праздник', W / 2, 540, { size: 56, align: 'center', color: C.y, alpha: eo(seg(lt, t(4) + .5, t(4) + .9)) }); }
  if (lt > t(6)) caption(g, 'на электричестве всего за одни сутки', lt, t(6), s.d + 1, { y: 250, size: 48 });
}
window.SEG = { img: { market: 'assets/img/market_night.jpg', }, shots: [{ t0: 0, type: 'custom', trans: .3, fn: day }], inserts: [{ t0: T[7] + .2, t1: T[7] + 4, src: 'market' }] };
})();
