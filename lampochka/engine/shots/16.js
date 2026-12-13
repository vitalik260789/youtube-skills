// Блок 16 — три мифа об АЭС
(() => {
const T = TS['16'];
function mythHead(g, lt, n, s_, tNo) {
  const a = back(seg(lt, 0, .5));
  g.save(); g.translate(W / 2, 150); g.scale(a, a); g.fillStyle = 'rgba(60,14,14,.95)'; rrect(g, -760, -70, 1520, 140, 24); g.fill(); g.strokeStyle = C.r; g.lineWidth = 4; g.stroke();
  ltxt(g, 'МИФ ' + n, -720, 2, 54, C.r, 700, 'left'); ltxt(g, s_, 80, 2, 50, C.ink, 600, 'center'); g.restore();
  const no = eo(seg(lt, tNo, tNo + .35)); if (no > 0) { strike(g, W / 2 - 520, 150, W / 2 + 700, 150, no); badge(g, 'НЕТ', W / 2 + 800, 150, no, { size: 50, bg: C.r, color: '#fff' }); }
}
function introScene(g, lt) {
  blueprint(g, lt, { glow: '#2a1410' });
  kinetic(g, 'ТРИ СТРАШИЛКИ', W / 2, 300, lt, .1, undefined, { size: 120, align: 'center', color: C.y, spacing: 6 });
  for (let i = 0; i < 3; i++) { const a = back(seg(lt, 1 + i * .4, 1.5 + i * .4)); if (a <= 0) continue;
    g.save(); g.translate(560 + i * 400, 640); g.rotate((i - 1) * .06); g.scale(a, a); g.fillStyle = 'rgba(60,14,14,.95)'; rrect(g, -160, -200, 320, 400, 24); g.fill(); g.strokeStyle = C.r; g.lineWidth = 4; g.stroke();
    ltxt(g, 'МИФ', 0, -40, 70, C.r, 700); ltxt(g, String(i + 1), 0, 70, 110, C.ink, 700); g.restore(); }
}
function bombScene(g, lt) {
  // lt=0 ↔ T[1]
  blueprint(g, lt, { glow: '#2a1410' });
  const t = i => T[i] - T[1];
  mythHead(g, lt, 1, 'АЭС взорвётся как атомная бомба', t(2));
  const x0 = 520, bw = 1100;
  const b1 = eio(seg(lt, t(3), t(3) + 1.2)), b2 = eio(seg(lt, t(5), t(5) + 1.0));
  txt(g, 'обогащение урана-235', W / 2, 330, { size: 40, align: 'center', color: C.dim, alpha: eo(seg(lt, t(3), t(3) + .4)) });
  if (b1 > 0) { txt(g, 'бомба', x0 - 30, 470, { size: 50, align: 'right', color: C.r }); g.fillStyle = C.r; rrect(g, x0, 420, bw * .9 * b1, 90, 14); g.fill(); bigNum(g, x0 + bw * .9 * b1 + 20, 490, 90, lt, t(3), { size: 60, align: 'left', unit: '%+', color: C.r, dur: 1.2 }); }
  if (b2 > 0) { txt(g, 'топливо ВВЭР', x0 - 30, 630, { size: 50, align: 'right', color: C.g }); g.fillStyle = C.g; rrect(g, x0, 580, bw * .05 * b2 + 4, 90, 14); g.fill(); bigNum(g, x0 + bw * .05 + 30, 650, 5, lt, t(5), { size: 60, align: 'left', unit: ' %', color: C.g, dur: 1 }); }
  caption(g, 'и особая конструкция: сжатие за миллионные доли секунды', lt, t(4), t(5), { y: 800, size: 40 });
  badge(g, 'бомбу из реактора сделать физически невозможно', W / 2, 820, eo(seg(lt, t(6), t(6) + .4)), { size: 44, bg: C.g, color: '#062a14' });
  caption(g, 'тяжёлая авария — перегрев топлива, а не ядерный гриб', lt, t(7) + .2, 99, { y: 980 });
}
function doseScene(g, lt) {
  // lt=0 ↔ T[9]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[9];
  mythHead(g, lt, 2, 'рядом с АЭС всё «фонит»', t(10));
  const x0 = 640, bw = 1100;
  const bar = (y, lab, frac, col, t0, note) => { const p = eio(seg(lt, t0, t0 + 1)); if (p <= 0) return; txt(g, lab, x0 - 30, y + 58, { size: 44, align: 'right', color: col, alpha: eo(seg(lt, t0, t0 + .3)) });
    g.fillStyle = col; rrect(g, x0, y, Math.max(6, bw * frac * p), 80, 12); g.fill(); if (note) txt(g, note, x0 + Math.max(6, bw * frac) + 24, y + 56, { size: 34, color: C.dim, alpha: p }); };
  bar(360, 'природный фон', 1, '#7cc4ff', t(11) + 2.5, '≈ 2,4 мЗв в год — есть везде');
  bar(520, 'один перелёт', .02, C.y, t(12) + 2.5, 'доли процента от фона');
  bar(680, 'жизнь рядом с АЭС', .004, C.g, t(11) + 4.2, 'ещё меньше');
  caption(g, 'по оценкам научного комитета ООН по атомной радиации', lt, t(12), 99, { y: 960, size: 36 });
}
function chernScene(g, lt) {
  // lt=0 ↔ T[13]
  blueprint(g, lt, { glow: '#20203a' });
  const t = i => T[i] - T[13];
  mythHead(g, lt, 3, 'Чернобыль повторится на любой АЭС', 999);
  const col = (x, name, c, items, t0) => { const a = eo(seg(lt, t0, t0 + .4)); if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(12,28,54,.94)'; rrect(g, x - 400, 290, 800, 620, 26); g.fill(); g.strokeStyle = c; g.lineWidth = 4; g.stroke(); g.restore();
    txt(g, name, x, 380, { size: 70, align: 'center', color: c, alpha: a });
    items.forEach((w, i) => txt(g, w, x - 340, 500 + i * 120, { size: 42, alpha: eo(seg(lt, t0 + .8 + i * 1.3, t0 + 1.2 + i * 1.3)) })); };
  col(520, 'РБМК', C.r, ['✕ перегрев → разгон реакции', '✕ замедлитель — графит', '✕ нет полной оболочки'], t(15));
  col(1400, 'ВВЭР', C.g, ['✓ перегрев → реакция гаснет', '✓ замедлитель — вода', '✓ двойная оболочка'], t(16));
  caption(g, 'аварии бывают — но чернобыльский сценарий здесь не складывается', lt, t(17) + .3, 99, { y: 1000, size: 40 });
}
window.SEG = {
  img: {},
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: introScene },
    { t0: T[1] - .1, type: 'custom', trans: .35, fn: bombScene },
    { t0: T[9] - .1, type: 'custom', trans: .35, fn: doseScene },
    { t0: T[13] - .1, type: 'custom', trans: .35, fn: chernScene },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"nvaes2_units12": "assets/img/nvaes2_units12.jpg", "nvaes2_ct": "assets/img/nvaes2_ct.jpg", "plane": "assets/img/plane.jpg", "chnpp_nsc": "assets/img/chnpp_nsc.jpg", "smolensk": "assets/img/smolensk.jpg", "chnpp_ctrl": "assets/img/chnpp_ctrl.jpg", "dosimeter": "assets/img/dosimeter.jpg", "rostov_water": "assets/img/rostov_water.jpg"});
window.SEG.inserts = [
  { t0: TS['16'][17], t1: TS['16'][18] + 5, src: "nvaes2_units12", mix: 0.68 },
  { t0: TS['16'][0], t1: TS['16'][1], src: "nvaes2_ct", mix: true },
  { t0: TS['16'][12] + 0.1, t1: TS['16'][13], src: "plane", cap: "меньше, чем от перелёта на самолёте" },
  { t0: TS['16'][13] + 0.1, t1: TS['16'][15], src: "chnpp_nsc", cap: "Чернобыльская АЭС сегодня" },
  { t0: TS['16'][15] + 0.1, t1: TS['16'][15] + 3, src: "smolensk", cap: "Смоленская АЭС — реакторы РБМК" },
  { t0: TS['16'][15] + 3, t1: TS['16'][16], src: "chnpp_ctrl", cap: "щит управления РБМК, Чернобыль" },
  { t0: TS['16'][9] + 0.1, t1: TS['16'][11], src: "dosimeter" },
  { t0: TS['16'][11] + 0.1, t1: TS['16'][12], src: "rostov_water" }
];
