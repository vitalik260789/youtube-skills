// Блок 07 — гирлянды: лампы накаливания против светодиодов; что такое «одна ёлка»
(() => {
const T = TS['07'];
const r = (i, b) => T[i] - T[b];
function heroes(g, lt) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  kinetic(g, 'ДВА ГЕРОЯ', W / 2, 220, lt, .05, undefined, { size: 110, align: 'center', color: C.y, spacing: 6 });
  tree(g, 560, 980, 600, eo(seg(lt, .3, .9)), lt, { kind: 'old', lights: 40 }); tree(g, 1360, 980, 600, eo(seg(lt, .6, 1.2)), lt, { kind: 'led', lights: 46 });
  txt(g, 'старая', 560, 330, { size: 50, align: 'center', color: '#ffb347', alpha: eo(seg(lt, .3, .7)) }); txt(g, 'светодиодная', 1360, 330, { size: 50, align: 'center', color: '#8fd0ff', alpha: eo(seg(lt, .6, 1)) });
}
function heat(g, lt, s) {
  blueprint(g, lt, { glow: '#3a1a0a', vx: 0, vy: 0 });
  const t = i => r(i, 5);
  topTitle(g, 'ЛАМПЫ НАКАЛИВАНИЯ', lt, .05, undefined, { size: 64, color: '#ffb347' });
  bar(g, 600, 820, 220, 520, 40, 45, eo(seg(lt, .2, 1)), '#ffb347', '≈ 40 Вт', '100 лампочек');
  const ha = eo(seg(lt, t(6), t(6) + .5));
  if (ha > 0) { g.save(); g.globalAlpha = ha; for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(255,${120 + i * 20},60,.8)`; g.lineWidth = 8; g.beginPath();
      for (let y = 0; y < 300; y += 10) g.lineTo(1150 + i * 110 + Math.sin(y / 30 - lt * 5 + i) * 18, 820 - y); g.stroke(); }
    txt(g, 'большая часть — в тепло', 1320, 420, { size: 54, align: 'center', color: '#ff9a5a' }); g.restore();
    txt(g, 'эти лампочки греются', 1320, 900, { size: 46, align: 'center', color: C.dim, alpha: eo(seg(lt, t(7), t(7) + .4)) }); }
}
function compare(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 10);
  topTitle(g, '100 ОГОНЬКОВ', lt, .05, undefined, { size: 64 });
  bar(g, 640, 850, 240, 560, 40, 45, 1, '#ffb347', '≈ 40 Вт', 'лампы накаливания');
  bar(g, 1280, 850, 240, 560, 10, 45, eo(seg(lt, .2, 1)), '#8fd0ff', '5–10 Вт', 'светодиоды');
  if (lt > t(11)) badge(g, 'в 4–8 раз меньше', W / 2, 200 + 60, eo(seg(lt, t(11), t(11) + .4)), { size: 54 });
}
function oneTree(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 12);
  kinetic(g, 'ЧТО ТАКОЕ «ОДНА ЁЛКА»', W / 2, 140, lt, .05, undefined, { size: 76, align: 'center', color: C.y, spacing: 4 });
  const split = eio(seg(lt, t(16) - .3, t(16) + .6));
  const x1 = lerp(W / 2, 560, split);
  tree(g, x1, 1000, lerp(700, 560, split), 1, lt, { kind: 'led', lights: 60 });
  // рулетка 1,8 м
  const ra = eo(seg(lt, t(13), t(13) + .4)) * (1 - split);
  if (ra > 0) { g.save(); g.globalAlpha = ra; g.strokeStyle = C.y; g.lineWidth = 5; g.beginPath(); g.moveTo(x1 + 340, 1000); g.lineTo(x1 + 340, 300); g.stroke();
    for (let k = 0; k <= 6; k++) { g.beginPath(); g.moveTo(x1 + 325, 1000 - k * 116); g.lineTo(x1 + 355, 1000 - k * 116); g.stroke(); }
    ltxt(g, '1,8 м', x1 + 440, 650, 54, C.y, 700); g.restore(); }
  const la = eo(seg(lt, t(14), t(14) + .4)) * (1 - split);
  if (la > 0) { badge(g, '≈ 200 огоньков', W / 2 - 520, 420, la, { size: 50 }); if (lt > t(15)) badge(g, '= 2 гирлянды по 100', W / 2 - 520, 540, eo(seg(lt, t(15), t(15) + .4)) * (1 - split), { size: 44, bg: 'rgba(40,60,90,.95)', color: '#fff' }); }
  if (split > 0) {
    tree(g, 1360, 1000, 560, split, lt, { kind: 'old', lights: 50 });
    txt(g, '2 × 5 Вт', 560, 230, { size: 46, align: 'center', color: C.dim, alpha: split });
    bigNum(g, 560, 330, 10, lt, t(17), { size: 110, unit: ' Вт', color: '#8fd0ff' });
    const oa = eo(seg(lt, t(19), t(19) + .4)); txt(g, '2 × 40 Вт', 1360, 230, { size: 46, align: 'center', color: C.dim, alpha: oa });
    bigNum(g, 1360, 330, 80, lt, t(19) + .3, { size: 110, unit: ' Вт', color: '#ffb347' });
    if (lt > t(18)) txt(g, 'берём экономную', 560, 410, { size: 38, align: 'center', color: C.dim, alpha: eo(seg(lt, t(18), t(18) + .4)) * (1 - seg(lt, t(19), t(19) + .3)) });
  }
}
function vsKettle(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 20);
  tree(g, 520, 900, 420, 1, lt, { lights: 36 }); kettle(g, 1400, 620, 300 * eo(seg(lt, t(21), t(21) + .5)) + .01, 1, lt);
  txt(g, '10 Вт', 520, 990, { size: 70, weight: 700, align: 'center', color: '#8fd0ff' });
  if (lt > t(21)) { txt(g, '2 000 Вт', 1400, 990, { size: 70, weight: 700, align: 'center', color: '#fff', alpha: eo(seg(lt, t(21), t(21) + .4)) });
    badge(g, 'в 200 раз меньше', W / 2, 200, eo(seg(lt, t(21) + .3, t(21) + .7)), { size: 56 }); }
  if (lt > t(22)) caption(g, 'вечер ёлки — меньше одного кипячения чайника', lt, t(22), t(23), { y: 330, size: 44 });
  if (lt > t(23)) { g.fillStyle = `rgba(4,10,22,${.6 * eo(seg(lt, t(23), t(23) + .3))})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'ВКЛЮЧАЕМ!', W / 2, 580, lt, t(23), undefined, { size: 170, align: 'center', color: C.y, spacing: 8 }); }
}
window.SEG = { img: { old: 'assets/img/old_snow.jpg', bulb: 'assets/img/old_bulb.jpg', led: 'assets/img/led_tree.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: heroes },
  { t0: T[1], type: 'photo', src: 'old', trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.14, .5, .5, 0] }, labels: [{ text: 'гирлянда на лампочках накаливания', t0: .3 }] },
  { t0: T[3], type: 'photo', src: 'bulb', trans: .35, cam: { from: [1.0, .55, .6, 0], to: [1.3, .58, .72, 0] }, labels: [{ text: 'внутри — тонкая проволочка, она раскаляется', t0: .3 }] },
  { t0: T[5], type: 'custom', trans: .35, fn: heat },
  { t0: T[10], type: 'custom', trans: .35, fn: compare },
  { t0: T[12], type: 'custom', trans: .35, fn: oneTree },
  { t0: T[20], type: 'custom', trans: .35, fn: vsKettle },
], inserts: [{ t0: T[8], t1: Math.max(T[10], T[8] + 3.2), src: 'led', fit: true, cap: 'светодиодная гирлянда' }] };
})();
