// Блок 10 — расчёт 2: ёлка за весь праздник
(() => {
const T = TS['10'];
const r = (i, b) => T[i] - T[b];
const room10 = roomTreeStage({ kettle: (lt) => eo(seg(lt, r(11, 0), r(11, 0) + .5)),
  keys: (lt, s) => [[0, [0, 2.4, 10], [0, 1.5, -1], 32], [r(7, 0), [.6, 2, 9], [1.4, 1.4, -1], 32], [s.d + .5, [1.2, 1.8, 8.5], [1.8, 1.2, -.5], 32]] });
function season(g, lt, s) {
  const t = i => r(i, 0);
  draw3(g, 'room10', room10, lt, s); dim3(g, .55 * (1 - eo(seg(lt, t(7) - .3, t(7) + .2))) + .1);
  badge(g, 'РАСЧЁТ №2 · ёлка за весь праздник', W / 2, 110, eo(seg(lt, .05, .5)), { size: 44 });
  const ca = eo(seg(lt, t(2), t(2) + .5)) * (1 - seg(lt, t(7) - .3, t(7)));
  if (ca > 0) { g.save(); g.globalAlpha = ca; calendar(g, W / 2, 470, eo(seg(lt, t(2) + .3, t(3) + 1.5)), lt); g.restore();
    if (lt > t(3)) badge(g, '≈ 30 вечеров', 560, 900, eo(seg(lt, t(3), t(3) + .4)) * ca, { size: 50 });
    if (lt > t(4)) badge(g, 'по 6 часов: 17:00 – 23:00', 1340, 900, eo(seg(lt, t(4), t(4) + .4)) * ca, { size: 46, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    if (lt > t(6)) badge(g, '30 × 6 = 180 часов', W / 2, 1010, eo(seg(lt, t(6), t(6) + .4)) * ca, { size: 50 }); }
  if (lt > t(7) - .3) {
    const a = eo(seg(lt, t(7) - .3, t(7) + .2));
    veil3(g, .6 * a, 500);
    formula(g, [['10 Вт', t(7)], ['× 180 ч', t(7) + .4, C.dim], ['= 1 800 Вт·ч', t(8), '#fff']], 1140, 300, lt, 70);
    if (lt > t(9)) bigNum(g, 1140, 470, 1.8, lt, t(9), { size: 140, fmt: v => v.toFixed(1).replace('.', ','), unit: ' кВт·ч', color: '#8fd0ff' });
    if (lt > t(10)) txt(g, 'за весь Новый год!', 1140, 560, { size: 52, align: 'center', alpha: eo(seg(lt, t(10), t(10) + .4)) });
    if (lt > t(11)) { txt(g, '= чайник на 54 минуты', 1140, 660, { size: 54, weight: 700, align: 'center', color: C.y, alpha: eo(seg(lt, t(13), t(13) + .4)) }); }
    if (lt > t(15)) badge(g, 'в деньгах — несколько десятков рублей за сезон', 1140, 960, eo(seg(lt, t(15), t(15) + .4)) * (1 - seg(lt, t(16), t(16) + .3)), { size: 38, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    if (lt > t(16)) card(g, 1140, 960, 1000, 150, eo(seg(lt, t(16), t(16) + .4)), {}, g2 => { ltxt(g2, 'старая ёлка: 80 Вт × 180 ч ≈ 14,4 кВт·ч', 0, 0, 44, '#ffb347', 700); });
  }
}
window.SEG = { img: { famtree: 'assets/img/family_tree.jpg', vint: 'assets/img/vintage_tree.jpg', }, shots: [{ t0: 0, type: 'custom', trans: .3, fn: season }], inserts: [{ t0: .3, t1: T[2] - .3, src: 'famtree' }, { t0: T[16], t1: T[16] + 3.4, src: 'vint', cap: 'ёлка с лампами накаливания' }] };
})();
