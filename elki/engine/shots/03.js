// Блок 03 — герой: один энергоблок ВВЭР-1200, 1200 МВт и 1100 в сеть
(() => {
const T = TS['03'];
const r = (i, b) => T[i] - T[b];
function hero(g, lt, s) {
  photoBg(g, 'unit', lt, s.d + 1, { from: [1.0, .7, .5, 0], to: [1.18, .74, .5, 0] }, {});
  const a1 = eo(seg(lt, r(1, 0), r(1, 0) + .5));
  badge(g, 'энергоблоки с реактором ВВЭР-1200', W / 2, 130, a1, { size: 48, bg: 'rgba(4,10,22,.85)', color: '#fff' });
  snow(g, lt, .5);
}
function first(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  card(g, W / 2, 470, 1200, 380, eo(seg(lt, 0, .5)), {}, g2 => { ltxt(g2, 'первый такой блок', 0, -110, 48, C.dim, 500);
    ltxt(g2, 'Нововоронежская станция', 0, -20, 76, '#fff', 700); ltxt(g2, 'пуск в 2016 году', 0, 80, 60, C.y, 700); });
  const a3 = back(seg(lt, r(4, 3), r(4, 3) + .5)); if (a3 > 0) badge(g, 'этим летом — 10 лет!', W / 2, 820, a3, { size: 64 });
}
function power(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  topTitle(g, 'МОЩНОСТЬ БЛОКА', lt, .05, undefined, { size: 60 });
  const cx = 760, cy = 590, R = 300;
  const full = eo(seg(lt, r(6, 5) - .2, r(6, 5) + .6)), bite = eio(seg(lt, r(8, 5), r(8, 5) + .9)), ang = .08 * 2 * Math.PI * bite;
  // круг 1200 и «откушенный» сектор
  g.save(); g.globalAlpha = full; g.fillStyle = '#1d5fae'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R * full, -Math.PI / 2 + ang, Math.PI * 1.5); g.closePath(); g.fill();
  if (bite > 0) { const off = 70 * bite, mid = -Math.PI / 2 + ang / 2; g.fillStyle = C.o; g.beginPath(); g.moveTo(cx + Math.cos(mid) * off, cy + Math.sin(mid) * off);
    g.arc(cx + Math.cos(mid) * off, cy + Math.sin(mid) * off, R, -Math.PI / 2, -Math.PI / 2 + ang); g.closePath(); g.fill(); }
  g.restore();
  const big = lt < r(10, 5) ? '1 200' : '≈ 1 100';
  txt(g, big, cx, cy + 10, { size: 140, weight: 700, align: 'center', color: '#fff', alpha: full });
  txt(g, 'мегаватт', cx, cy + 90, { size: 48, align: 'center', color: C.dim, alpha: full });
  // справа: на нужды станции
  const na = eo(seg(lt, r(8, 5) + .4, r(8, 5) + .9));
  if (na > 0) { txt(g, 'станция ест сама:', 1560, 330, { size: 50, align: 'center', color: C.o, alpha: na });
    ['насосы', 'вентиляторы', 'системы управления'].forEach((w, i) => { const b = eo(seg(lt, r(9, 5) + i * .5, r(9, 5) + i * .5 + .4));
      badge(g, w, 1560, 440 + i * 110, b, { size: 40, bg: 'rgba(255,138,61,.25)', color: '#ffd7bd' }); }); }
  const sa = eo(seg(lt, r(10, 5), r(10, 5) + .5));
  if (sa > 0) { arrow(g, 1100, 860, 1420, 860, sa, C.y, 8); txt(g, 'в сеть, людям', 1600, 875, { size: 52, align: 'center', color: C.y, alpha: sa }); }
  const st = back(seg(lt, r(12, 5), r(12, 5) + .5));
  if (st > 0) { g.save(); g.translate(cx, cy + 300); g.rotate(-.05); badge(g, 'считаем с этой цифрой', 0, 0, st, { size: 46 }); g.restore(); }
}
window.SEG = { img: { unit: 'assets/img/laes_winter.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: hero },
  { t0: T[3], type: 'custom', trans: .35, fn: first },
  { t0: T[5], type: 'custom', trans: .35, fn: power },
] };
})();
