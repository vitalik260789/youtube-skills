// Блок 10 — расчёт 2: ёлка за весь праздник
(() => {
const T = TS['10'];
const r = (i, b) => T[i] - T[b];
function season(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 0);
  badge(g, 'РАСЧЁТ №2 · ёлка за весь праздник', W / 2, 110, eo(seg(lt, .05, .5)), { size: 44 });
  const ca = eo(seg(lt, t(2), t(2) + .5)) * (1 - seg(lt, t(7) - .3, t(7)));
  if (ca > 0) { g.save(); g.globalAlpha = ca; calendar(g, W / 2, 470, eo(seg(lt, t(2) + .3, t(3) + 1.5)), lt); g.restore();
    if (lt > t(3)) badge(g, '≈ 30 вечеров', 560, 900, eo(seg(lt, t(3), t(3) + .4)) * ca, { size: 50 });
    if (lt > t(4)) badge(g, 'по 6 часов: 17:00 – 23:00', 1340, 900, eo(seg(lt, t(4), t(4) + .4)) * ca, { size: 46, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    if (lt > t(6)) badge(g, '30 × 6 = 180 часов', W / 2, 1010, eo(seg(lt, t(6), t(6) + .4)) * ca, { size: 50 }); }
  if (lt > t(7) - .3) {
    const a = eo(seg(lt, t(7) - .3, t(7) + .2));
    g.save(); g.globalAlpha = a; tree(g, 360, 1000, 520, 1, lt, { lights: 40 }); g.restore();
    formula(g, [['10 Вт', t(7)], ['× 180 ч', t(7) + .4, C.dim], ['= 1 800 Вт·ч', t(8), '#fff']], 1140, 300, lt, 70);
    if (lt > t(9)) bigNum(g, 1140, 470, 1.8, lt, t(9), { size: 140, fmt: v => v.toFixed(1).replace('.', ','), unit: ' кВт·ч', color: '#8fd0ff' });
    if (lt > t(10)) txt(g, 'за весь Новый год!', 1140, 560, { size: 52, align: 'center', alpha: eo(seg(lt, t(10), t(10) + .4)) });
    if (lt > t(11)) { kettle(g, 900, 780, 110 * eo(seg(lt, t(11), t(11) + .4)) + .01, 1, lt); txt(g, '= чайник на 54 минуты', 1300, 800, { size: 54, weight: 700, align: 'center', color: C.y, alpha: eo(seg(lt, t(13), t(13) + .4)) }); }
    if (lt > t(15)) badge(g, 'в деньгах — несколько десятков рублей за сезон', 1140, 960, eo(seg(lt, t(15), t(15) + .4)) * (1 - seg(lt, t(16), t(16) + .3)), { size: 38, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    if (lt > t(16)) card(g, 1140, 960, 1000, 150, eo(seg(lt, t(16), t(16) + .4)), {}, g2 => { ltxt(g2, 'старая ёлка: 80 Вт × 180 ч ≈ 14,4 кВт·ч', 0, 0, 44, '#ffb347', 700); });
  }
}
window.SEG = { img: {}, shots: [{ t0: 0, type: 'custom', trans: .3, fn: season }] };
})();
