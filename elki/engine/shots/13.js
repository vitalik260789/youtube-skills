// Блок 13 — бонус: одна таблетка урана
(() => {
const T = TS['13'];
const r = (i, b) => T[i] - T[b];
function pellet(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 3);
  iconPellet(g, 420, 520, 120); glow(g, 420, 520, 260, 'rgba(80,200,120,.18)');
  txt(g, '1 таблетка', 420, 760, { size: 56, align: 'center', weight: 700 });
  formula(g, [['> 1 000 кВт·ч', 0, '#fff'], ['за всё время в реакторе', .4, C.dim]], 1220, 360, lt, 60);
  if (lt > t(4)) formula(g, [['÷ 1,8 кВт·ч', t(4), '#8fd0ff'], ['ёлка за праздник', t(4) + .3, C.dim]], 1220, 480, lt, 56);
  if (lt > t(5)) { bigNum(g, 1220, 680, 500, lt, t(5), { size: 170, unit: '+', dur: 1.2 }); txt(g, 'Новых годов подряд', 1220, 780, { size: 56, align: 'center', color: C.y, alpha: eo(seg(lt, t(5) + .5, t(5) + .9)) }); }
  if (lt > t(6)) caption(g, 'из кусочка размером с ноготь', lt, t(6), s.d + 1, { y: 960, size: 48 });
}
window.SEG = { img: { pel: 'assets/img/fuel_pellets.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: (g, lt) => { blueprint(g, lt, { glow: '#13305a' }); kinetic(g, 'БОНУС', W / 2, 540, lt, .05, undefined, { size: 160, align: 'center', color: C.y, spacing: 10 }); txt(g, 'одна таблетка урана', W / 2, 660, { size: 60, align: 'center', alpha: eo(seg(lt, .5, .9)) }); } },
  { t0: T[1], type: 'photo', src: 'pel', trans: .35, cam: { from: [1.0, .65, .4, 0], to: [1.25, .68, .38, 0] }, labels: [{ text: 'топливные таблетки: несколько граммов каждая', t0: .4 }] },
  { t0: T[3], type: 'custom', trans: .35, fn: pellet },
] };
})();
