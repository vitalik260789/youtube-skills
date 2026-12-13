// Блок 09 — турбина и генератор
(() => {
const T = TS['09'];
function trainScene(g, lt, s) {
  // lt=0 ↔ T[2]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[2];
  const c = camAt(lt, [[0, 1500, 930, 1.3], [t(5) - .3, 1800, 930, 1.05], [t(6) - .2, 2000, 960, 1.15]]);
  g.save(); applyCam(g, c);
  plant(g, lt, { hi: { hp: lt < t(3) ? 1 : 0, msr: lt > t(3) && lt < t(5) ? 1 : 0, lp: lt > t(5) && lt < t(6) ? 1 : 0, gen: lt > t(6) ? 1 : 0, sec: 1 }, a: { prim: .3, tert: .3, grid: .3 } });
  g.restore();
  tag(g, c, PL.hp[0], PL.hp[1] + 40, 'цилиндр высокого давления', lt, .2, t(3), { dx: -60, dy: 200 });
  tag(g, c, PL.msr[0], PL.msr[1], 'сепаратор-пароперегреватель', lt, t(3), t(5), { dx: 80, dy: -170 });
  if (lt > t(4) && lt < t(5)) { const [x, y] = w2s(c, PL.msr[0], PL.msr[1]); const R = rng(Math.floor(lt * 8));
    for (let i = 0; i < 8; i++) { const ph = (lt * 1.4 + i / 8) % 1; g.fillStyle = `rgba(120,190,255,${1 - ph})`; g.beginPath(); g.arc(x - 40 + (i * 13) % 80, y + 40 + ph * 160, 7, 0, 7); g.fill(); }
    txt(g, 'убирают капли и подогревают', W / 2, 1000, { size: 44, align: 'center', alpha: eo(seg(lt, t(4), t(4) + .4)) }); }
  tag(g, c, PL.lp[1][0], PL.lp[1][1] + 60, 'цилиндры низкого давления', lt, t(5), t(6), { dx: 0, dy: 230 });
  tag(g, c, PL.gen[0], PL.gen[1], 'генератор — на том же валу', lt, t(6) + .2, s.d + 1, { dx: -100, dy: -230 });
}
function rpmScene(g, lt) {
  // lt=0 ↔ T[7]
  blueprint(g, lt, { glow: '#2a2a10' });
  const t = i => T[i] - T[7];
  const a = eo(seg(lt, 0, .4));
  // вращающийся вал
  g.save(); g.globalAlpha = a; g.translate(520, 560);
  g.fillStyle = '#7d8aa0'; g.beginPath(); g.arc(0, 0, 230, 0, 7); g.fill();
  g.rotate(lt * 2 * Math.PI * 2.2); g.strokeStyle = '#1b2434'; g.lineWidth = 16;
  for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(200, 0); g.stroke(); }
  g.fillStyle = '#c9d4e6'; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.restore();
  bigNum(g, 1250, 520, 3000, lt, .2, { size: 170, dur: 1.6 });
  txt(g, 'оборотов в минуту', 1250, 610, { size: 50, align: 'center', alpha: eo(seg(lt, .6, 1)) });
  const ha = eo(seg(lt, t(8) + 1.2, t(8) + 1.7));
  if (ha > 0) { txt(g, '= 50 Гц', 1250, 800, { size: 120, align: 'center', color: '#7cc4ff', alpha: ha });
    g.save(); g.globalAlpha = ha; g.strokeStyle = '#7cc4ff'; g.lineWidth = 6; g.beginPath();
    for (let x = 0; x <= 700; x += 6) g.lineTo(900 + x, 940 + Math.sin(x * .045 - lt * 8) * 50); g.stroke(); g.restore();
    iconSocket(g, 1720, 800, 70 * ha); }
  txt(g, 'в вашей розетке', 1250, 1050, { size: 40, align: 'center', color: C.dim, alpha: ha });
}
function effScene(g, lt, s) {
  // lt=0 ↔ T[9]
  blueprint(g, lt, { glow: '#2a1410' });
  const t = i => T[i] - T[9];
  kinetic(g, 'НЕПРИЯТНАЯ ПРАВДА', W / 2, 140, lt, .05, t(10), { size: 80, align: 'center', color: C.r, spacing: 5 });
  const x0 = 300, bw = 1320, y1 = 380, y2 = 620, bh = 130;
  const p1 = eio(seg(lt, t(10), t(10) + 1.2));
  if (p1 > 0) { g.fillStyle = 'rgba(255,120,60,.9)'; rrect(g, x0, y1, bw * p1, bh, 16); g.fill();
    txt(g, 'тепло реактора', x0, y1 - 24, { size: 40, color: C.o }); bigNum(g, x0 + bw - 30, y1 + 95, 3200, lt, t(10), { size: 80, align: 'right', unit: ' МВт', color: '#1a0a00', dur: 1.2 }); }
  const p2 = eio(seg(lt, t(11), t(11) + 1.0));
  if (p2 > 0) { g.fillStyle = C.y; rrect(g, x0, y2, bw * 1200 / 3200 * p2, bh, 16); g.fill();
    txt(g, 'электричество', x0, y2 - 24, { size: 40, color: C.y }); bigNum(g, x0 + bw * 1200 / 3200 + 30, y2 + 95, 1200, lt, t(11), { size: 80, align: 'left', unit: ' МВт', dur: 1.0 }); }
  badge(g, '≈ 37 %', x0 + bw * 1200 / 3200 / 2, y2 + bh + 70, eo(seg(lt, t(12), t(12) + .4)), { size: 70 });
  const p3 = eo(seg(lt, t(13), t(13) + .6));
  if (p3 > 0) { g.save(); g.globalAlpha = p3; g.setLineDash([14, 12]); g.strokeStyle = 'rgba(160,190,230,.7)'; g.lineWidth = 4;
    rrect(g, x0 + bw * 1200 / 3200 + 10, y2, bw * 2000 / 3200 - 10, bh, 16); g.stroke(); g.restore();
    txt(g, '≈ 2000 МВт — сбрасывают', x0 + bw * .7, y2 + bh + 80, { size: 46, align: 'center', color: C.dim, alpha: p3 });
    steamPuffs(g, x0 + bw * .55, y2 - 10, bw * .4, lt, 14, 9, p3 * .8); }
  caption(g, 'так у любой паровой электростанции', lt, t(15), s.d + 1, { y: 980 });
  if (lt > t(16)) { kinetic(g, 'ФИЗИКУ НЕ ОБМАНЕШЬ', W / 2, 160, lt, t(16), undefined, { size: 70, align: 'center', color: '#fff', spacing: 4 }); }
}
window.SEG = {
  img: { rotor: 'assets/img/lp_rotor.jpg' },
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: (g, lt, s) => {
        blueprint(g, lt, { glow: '#13305a' });
        const c = camAt(lt, [[0, 860, 830, 1.4], [s.d, 1400, 820, .9]]);
        g.save(); applyCam(g, c); plant(g, lt, { hi: { sec: 1 }, a: { tert: .35, grid: .35 } }); g.restore();
        chapterCard(g, 'ТУРБИНА И ГЕНЕРАТОР', 'машинный зал', lt, s.d + 1);
      } },
    { t0: T[1] - .1, type: 'photo', src: 'rotor', trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.2, .45, .5, 0] },
      fx: (g, lt) => caption(g, 'ротор турбины', lt, .3, T[2] - T[1] + .4) },
    { t0: T[2] - .1, type: 'custom', trans: .35, fn: trainScene },
    { t0: T[7] - .1, type: 'custom', trans: .35, fn: rpmScene },
    { t0: T[9] - .1, type: 'custom', trans: .35, fn: effScene },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"turbine_hall": "assets/img/turbine_hall.jpg", "ct_sunset": "assets/img/ct_sunset.jpg"});
window.SEG.inserts = [
  { t0: TS['09'][0] + 0.1, t1: TS['09'][2], src: "turbine_hall", cap: "машинный зал" },
  { t0: TS['09'][13] + 0.1, t1: TS['09'][15], src: "ct_sunset", cap: "лишнее тепло уходит в градирни" },
  { t0: TS['09'][16] + -0.1, t1: TS['09'][16] + 3.5, src: "turbine_hall", mix: true }
];
