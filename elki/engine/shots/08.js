// Блок 08 — расчёт 1: сколько ёлок одновременно
(() => {
const T = TS['08'];
const r = (i, b) => T[i] - T[b];
function calc(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  badge(g, 'РАСЧЁТ №1 · одновременно, в одну секунду', W / 2, 110, eo(seg(lt, .05, .5)), { size: 44 });
  const t = i => r(i, 0);
  const p = eo(seg(lt, t(6), t(6) + 2.5));
  treeField(g, 80, 560, 1760, 480, 70, 18, p, lt, { dots: true, seed: 8 });
  formula(g, [['1 100 МВт', t(2)], ['=', t(3), C.dim], ['1 100 000 000 Вт', t(3) + .2, '#fff']], W / 2, 270, lt, 72);
  if (lt > t(4)) formula(g, [['÷ 10 Вт', t(4), '#8fd0ff'], ['на одну ёлку', t(4) + .3, C.dim]], W / 2, 380, lt, 60);
  if (lt > t(6)) { g.fillStyle = `rgba(4,10,22,${.55 * eo(seg(lt, t(6), t(6) + .3))})`; g.fillRect(0, 440, W, 260);
    bigNum(g, W / 2, 600, 110000000, lt, t(6), { size: 150, dur: 1.6 });
    txt(g, 'ёлок одновременно', W / 2, 680, { size: 50, align: 'center', color: C.y, alpha: eo(seg(lt, t(7), t(7) + .3)) }); }
}
function russia(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 8);
  const P = worldMap(g, 60, 220, W - 120, 820, .9, { col: 'rgba(120,160,220,.22)', lon0: 20, lon1: 185, lat0: 78, lat1: 40 });
  const old = eo(seg(lt, t(14), t(15)));
  const R = rng(21); WORLD_DOTS.forEach(([lo, la], i) => { if (lo < 27 || lo > 180 || la < 45 || la > 78) return; const [x, y] = P(lo, la); const k = R();
    if (k > .75 * eo(seg(lt, .2, 1.6))) return; if (old > 0 && k > .75 / 8 + (1 - old) * (.75 - .75 / 8)) return; const col = (old > .5 ? OLD : XC)[i % 5];
    glow(g, x, y, 22, hexa(col, .4)); g.fillStyle = col; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); });
  badge(g, '110 млн ёлок', 360, 140, eo(seg(lt, 0, .4)) * (1 - old), { size: 54 });
  if (lt > t(9)) card(g, 1560, 170, 620, 170, eo(seg(lt, t(9), t(9) + .4)), {}, g2 => { ltxt(g2, 'в России живёт', 0, -35, 38, C.dim, 500); ltxt(g2, '≈ 146 млн человек', 0, 30, 54, '#fff', 700); });
  const pa = eo(seg(lt, t(10), t(10) + .4)) * (1 - old);
  if (pa > 0) { g.save(); g.globalAlpha = pa; g.fillStyle = 'rgba(6,14,28,.9)'; rrect(g, 520, 670, 780, 420, 24); g.fill(); for (let i = 0; i < 4; i++) { person(g, 640 + i * 180, 1000, 150); if (i < 3) tree(g, 640 + i * 180, 830, 130, 1, lt, { lights: 12, seed: i }); }
    txt(g, 'ёлка у трёх из четырёх', 910, 1060, { size: 44, align: 'center', color: C.y }); g.restore(); }
  if (old > 0) { badge(g, 'старые лампы: 1,1 млрд ÷ 80 ≈ 14 млн', W / 2, 140, old, { size: 50, bg: '#ffb347' });
    if (lt > t(16)) badge(g, 'разница в 8 раз — вот что значат светодиоды', W / 2, 1000, eo(seg(lt, t(16), t(16) + .4)), { size: 46, bg: 'rgba(40,60,90,.95)', color: '#fff' }); }
}
window.SEG = { img: {}, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: calc },
  { t0: T[8], type: 'custom', trans: .35, fn: russia },
] };
})();
