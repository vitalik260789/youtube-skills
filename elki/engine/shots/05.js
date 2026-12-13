// Блок 05 — сколько семей кормит один блок; честно про город
(() => {
const T = TS['05'];
const r = (i, b) => T[i] - T[b];
function homes(g, lt, s) {
  photoBg(g, 'block', lt, s.d + 1, { from: [1.02, .5, .5, 0], to: [1.16, .5, .45, 0] }, { dark: .15 });
  badge(g, 'сколько квартир прокормит один блок?', W / 2, 130, eo(seg(lt, r(1, 0), r(1, 0) + .4)), { size: 50, bg: 'rgba(4,10,22,.85)', color: '#fff' });
}
function family(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 2);
  txt(g, 'по данным Высшей школы экономики', W / 2, 170, { size: 44, align: 'center', color: C.dim, alpha: eo(seg(lt, 0, .4)) });
  txt(g, 'обычная семья в месяц', W / 2, 300, { size: 56, align: 'center', alpha: eo(seg(lt, t(3), t(3) + .4)) });
  bigNum(g, W / 2, 470, 206, lt, t(3) + .2, { size: 190, unit: ' кВт·ч' });
  ['свет', 'холодильник', 'стиралка', 'телевизор', 'чайник'].forEach((w, i) => badge(g, w, 360 + i * 300, 640, eo(seg(lt, t(4) + i * .35, t(4) + i * .35 + .35)), { size: 40, bg: 'rgba(40,60,90,.95)', color: '#fff' }));
  const ya = eo(seg(lt, t(6), t(6) + .5));
  if (ya > 0) formula(g, [['206', t(6)], ['× 12 мес', t(6) + .3, C.dim], ['≈ 2 470 кВт·ч в год', t(6) + .8, C.y]], W / 2, 860, lt, 74);
}
function year(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 7);
  kinetic(g, 'А СКОЛЬКО ДАЁТ БЛОК ЗА ГОД?', W / 2, 160, lt, 0, undefined, { size: 76, align: 'center', color: C.y, spacing: 3 });
  // теоретически
  const ta = eo(seg(lt, t(9), t(9) + .5));
  if (ta > 0) { formula(g, [['1 100 МВт', t(9)], ['× 8 760 ч', t(9) + .4, C.dim], ['≈ 9,6 млрд кВт·ч', t(9) + 1, '#fff']], W / 2, 380, lt, 70);
    txt(g, 'если без единой остановки', W / 2, 460, { size: 40, align: 'center', color: C.dim, alpha: ta }); }
  strike(g, 380, 360, 1540, 360, eo(seg(lt, t(10), t(10) + .4)));
  const pa = eo(seg(lt, t(11), t(11) + .4));
  if (pa > 0) badge(g, 'раз в год-полтора: перегрузка топлива и ремонт', W / 2, 560, pa, { size: 42, bg: 'rgba(255,138,61,.3)', color: '#ffd7bd' });
  const ra = eo(seg(lt, t(13), t(13) + .5));
  if (ra > 0) card(g, W / 2, 800, 1300, 260, ra, {}, g2 => { ltxt(g2, 'первый блок в Нововоронеже за 10 лет:', 0, -70, 42, C.dim, 500);
    ltxt(g2, '79 млрд кВт·ч', 0, 10, 96, '#fff', 700); const b = eo(seg(lt, t(14), t(14) + .4)); g2.globalAlpha *= b; ltxt(g2, '≈ 8 млрд кВт·ч в год', 0, 92, 56, C.y, 700); });
}
function divide(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 16);
  // город из многоэтажек загорается
  const p = eo(seg(lt, t(17), t(18) + 1.5));
  const R = rng(12); for (let i = 0; i < 16; i++) { const w = 90 + R() * 70, h = 220 + R() * 260; block(g, 40 + i * 118, H, w, h, p, i + 3); }
  formula(g, [['8 млрд', 0], ['÷ 2 470', .4, C.dim], ['≈', .9, C.dim]], W / 2, 180, lt, 80);
  if (lt > t(17)) { bigNum(g, W / 2, 360, 3200000, lt, t(17), { size: 160, dur: 1.4 }); txt(g, 'семей', W / 2, 460, { size: 60, align: 'center', alpha: eo(seg(lt, t(17) + .5, t(17) + .9)) }); }
  if (lt > t(19)) badge(g, 'от одного-единственного блока', W / 2, 560, eo(seg(lt, t(19), t(19) + .4)), { size: 46 });
}
function city(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 20);
  topTitle(g, 'ЧЕСТНОЕ ПРЕДУПРЕЖДЕНИЕ', lt, .05, undefined, { size: 64 });
  // макет города: жилые дома жёлтые, остальное серое
  const items = [['дома', 1], ['завод', 0], ['метро', 0], ['дома', 1], ['больница', 0], ['магазины', 0], ['дома', 1], ['фонари', 0]];
  items.forEach(([n, home], i) => { const x = 180 + i * 222, a = eo(seg(lt, (home ? t(21) : t(23)) + (home ? 0 : i * .12), (home ? t(21) : t(23)) + .4 + (home ? 0 : i * .12))); if (a <= 0) return;
    g.save(); g.globalAlpha = a; const h = home ? 260 : 200; g.fillStyle = home ? 'rgba(255,200,61,.85)' : 'rgba(120,140,170,.45)'; rrect(g, x - 85, 700 - h, 170, h, 10); g.fill();
    ltxt(g, n, x, 740, 34, home ? C.y : C.dim, 600); g.restore(); });
  if (lt > t(24)) caption(g, 'серое — ещё не посчитано, и оно ест больше', lt, t(24), s.d + 1, { y: 860, size: 44 });
  const f = eo(seg(lt, t(25), t(25) + .4)), tr = eo(seg(lt, t(26), t(26) + .4));
  if (f > 0) { g.fillStyle = `rgba(4,10,22,${.8 * f})`; g.fillRect(0, 0, W, H);
    txt(g, '✗  «один блок освещает город на 8 млн человек»', W / 2, 440, { size: 54, align: 'center', color: C.r, alpha: f });
    txt(g, '✓  «один блок — домашний свет 3 млн семей»', W / 2, 600, { size: 58, align: 'center', color: C.g, alpha: tr }); }
}
window.SEG = { img: { block: 'assets/img/block.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: homes },
  { t0: T[2], type: 'custom', trans: .35, fn: family },
  { t0: T[7], type: 'custom', trans: .35, fn: year },
  { t0: T[16], type: 'custom', trans: .35, fn: divide },
  { t0: T[20], type: 'custom', trans: .35, fn: city },
] };
})();
