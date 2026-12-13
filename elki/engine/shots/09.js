// Блок 09 — дом целиком в гирляндах
(() => {
const T = TS['09'];
const r = (i, b) => T[i] - T[b];
function houses(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 4);
  kinetic(g, 'ПОСЧИТАЕМ И ТАКОЙ ДОМ', W / 2, 140, lt, .05, undefined, { size: 74, align: 'center', color: C.y, spacing: 4 });
  txt(g, '≈ 150 м больших уличных гирлянд', W / 2, 230, { size: 46, align: 'center', color: C.dim, alpha: eo(seg(lt, t(5), t(5) + .4)) });
  const oa = eo(seg(lt, t(6), t(6) + .5)), la = eo(seg(lt, t(8), t(8) + .5));
  house(g, 560, 720, 300, 1, lt, { lights: oa, kind: 'old' }); house(g, 1360, 720, 300, 1, lt, { lights: la });
  if (oa > 0) { txt(g, '≈ 3 500 Вт', 560, 880, { size: 80, weight: 700, align: 'center', color: '#ffb347', alpha: oa }); txt(g, 'лампы накаливания', 560, 950, { size: 40, align: 'center', color: C.dim, alpha: oa }); }
  if (lt > t(7)) badge(g, '≈ 2 чайника, кипящих весь вечер', 560, 1030, eo(seg(lt, t(7), t(7) + .4)), { size: 36, bg: 'rgba(40,60,90,.95)', color: '#fff' });
  if (la > 0) { txt(g, '≈ 480 Вт', 1360, 880, { size: 80, weight: 700, align: 'center', color: '#8fd0ff', alpha: la }); txt(g, 'светодиоды', 1360, 950, { size: 40, align: 'center', color: C.dim, alpha: la }); }
}
function howMany(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 10);
  kinetic(g, 'СКОЛЬКО ТАКИХ ДОМОВ ПОТЯНЕТ БЛОК?', W / 2, 140, lt, .05, undefined, { size: 64, align: 'center', color: '#fff', spacing: 3 });
  // ряды домиков
  const p = eo(seg(lt, t(11), t(12) + 1.5));
  for (let i = 0; i < 60; i++) { const x = 130 + (i % 15) * 119, y = 460 + Math.floor(i / 15) * 150; house(g, x, y, 62, 1, lt, { lights: clamp(p * 60 - i), kind: lt < t(12) ? 'old' : 'led' }); }
  if (lt > t(11)) card(g, 520, 1010, 760, 110, eo(seg(lt, t(11), t(11) + .4)), {}, g2 => { ltxt(g2, 'старые лампы: ≈ 315 тысяч домов', 0, 0, 42, '#ffb347', 700); });
  if (lt > t(12)) card(g, 1400, 1010, 760, 110, eo(seg(lt, t(12), t(12) + .4)), {}, g2 => { ltxt(g2, 'светодиоды: ≈ 2,3 млн домов', 0, 0, 44, '#8fd0ff', 700); });
  if (lt > t(14)) badge(g, 'от одного реактора', W / 2, 230, eo(seg(lt, t(14), t(14) + .4)), { size: 50 });
}
window.SEG = { img: { house: 'assets/img/house.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: (g, lt) => { blueprint(g, lt, { glow: '#13305a' }); kinetic(g, 'ЁЛКА — ЭТО СКРОМНО', W / 2, 560, lt, .05, undefined, { size: 120, align: 'center', color: C.y, spacing: 6 }); snow(g, lt, .6); } },
  { t0: T[1], type: 'photo', src: 'house', trans: .35, cam: { from: [1.0, .5, .55, 0], to: [1.2, .5, .5, 0] }, labels: [{ text: 'дом в рождественских гирляндах', t0: .4 }] },
  { t0: T[4], type: 'custom', trans: .35, fn: houses },
  { t0: T[10], type: 'custom', trans: .35, fn: howMany },
] };
})();
