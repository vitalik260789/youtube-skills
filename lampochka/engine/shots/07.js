// Блок 07 — первый контур: кипяток, который не кипит
(() => {
const T = TS['07'];
// камера на первый контур
const CAM_PRIM = [650, 900, 1.05];
function primScene(g, lt, s) {
  // lt=0 ↔ T[0]
  blueprint(g, lt, { glow: '#2a1410' });
  const c = camAt(lt, [[0, 1700, 900, .52], [2.2, ...CAM_PRIM]]);
  g.save(); applyCam(g, c); plant(g, lt, { hi: { prim: 1 }, a: { sec: .35, feed: .35, tert: .35, elec: .35, grid: .35 } }); g.restore();
  chapterCard(g, 'ПЕРВЫЙ КОНТУР', 'вода, которая омывает топливо', lt, T[1] - T[0] + 1.2);
  const t2 = T[2] - T[0], t3 = T[3] - T[0];
  tag(g, c, 650, PL.pump[1], 'вход ≈ 298 °C', lt, t2, s.d + 1, { dx: -260, dy: 150, color: '#7cc4ff' });
  tag(g, c, 650, PL.vessel[1] - 80, 'выход ≈ 329 °C', lt, t3, s.d + 1, { dx: 40, dy: -260, color: C.r });
}
function pressureScene(g, lt) {
  // lt=0 ↔ T[4]
  blueprint(g, lt, { glow: '#0e2c55' });
  const t = i => T[i] - T[4];
  // левая панель: кастрюля
  const a1 = eo(seg(lt, 0, .5));
  const px = 560, py = 640;
  g.save(); g.globalAlpha = a1;
  glow(g, px, py + 230, 240, 'rgba(255,120,40,.5)');
  g.fillStyle = '#9aa9bd'; rrect(g, px - 230, py - 120, 460, 300, 30); g.fill();
  waterFill(g, px - 205, py - 80, 410, 240, lt, 1);
  bubbles(g, px - 200, py - 70, 400, 220, lt, 30, 3, 1);
  steamPuffs(g, px - 180, py - 120, 360, lt, 10, 4, 1);
  g.restore();
  txt(g, '1 атмосфера', px, 300, { size: 50, align: 'center', alpha: a1 });
  txt(g, 'кипит при 100 °C', px, 960, { size: 46, align: 'center', color: '#7cc4ff', alpha: eo(seg(lt, .3, .8)) });
  // правая панель: реактор под давлением
  const a2 = eo(seg(lt, t(6) - .2, t(6) + .4));
  const rx = 1360, ry = 640;
  if (a2 > 0) {
    g.save(); g.globalAlpha = a2;
    glow(g, rx, ry, 300, 'rgba(255,90,40,.45)');
    const vg = g.createLinearGradient(rx - 200, 0, rx + 200, 0); vg.addColorStop(0, '#4f5b6e'); vg.addColorStop(.5, '#9aa9bd'); vg.addColorStop(1, '#465163');
    g.fillStyle = vg; rrect(g, rx - 200, ry - 230, 400, 460, 120); g.fill();
    const wg = g.createLinearGradient(0, ry - 190, 0, ry + 190); wg.addColorStop(0, 'rgba(255,110,60,.85)'); wg.addColorStop(1, 'rgba(200,60,40,.9)');
    g.fillStyle = wg; rrect(g, rx - 160, ry - 190, 320, 380, 90); g.fill();
    // давление: стрелки внутрь
    const pp = .5 + .5 * Math.sin(lt * 4);
    for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; const r1 = 330 + pp * 20, r2 = 250;
      arrow(g, rx + Math.cos(an) * r1, ry + Math.sin(an) * r1 * .9, rx + Math.cos(an) * r2, ry + Math.sin(an) * r2 * .9, 1, 'rgba(255,200,61,.8)', 6); }
    g.restore();
    txt(g, '≈ 16 МПа', rx, 300, { size: 60, align: 'center', color: C.y, alpha: a2 });
    txt(g, '329 °C — и не кипит', rx, 960, { size: 46, align: 'center', color: C.r, alpha: eo(seg(lt, t(8), t(8) + .5)) });
  }
  // ×160
  const a3 = eo(seg(lt, t(7), t(7) + .5)) * (1 - seg(lt, t(8) - .1, t(8) + .3));
  if (a3 > 0) { g.fillStyle = `rgba(4,10,22,${.55 * a3})`; g.fillRect(0, 0, W, H);
    kinetic(g, '× 160', W / 2, H / 2 + 40, lt, t(7), t(8) + .2, { size: 220, align: 'center', color: C.y, spacing: 6 });
    txt(g, 'давления, чем вокруг нас', W / 2, H / 2 + 150, { size: 46, align: 'center', alpha: a3 }); }
  // сравнение-стрелка «да, но»
  txt(g, 'при обычном давлении', px, 1020, { size: 34, align: 'center', color: C.dim, alpha: eo(seg(lt, t(5), t(5) + .4)) * (1 - seg(lt, t(6), t(6) + .3)) });
  if (lt > t(9) - .2) { g.fillStyle = `rgba(4,10,22,${.6 * ss(seg(lt, t(9) - .2, t(9) + .3))})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'КИПЯТОК, КОТОРЫЙ НЕ КИПИТ', W / 2, H / 2 + 30, lt, t(9), undefined, { size: 96, align: 'center', color: '#fff', spacing: 3 }); }
}
function vesselScene(g, lt, s) {
  // lt=0 ↔ T[11]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[11];
  const z = lerp(1, 2.4, eio(seg(lt, t(12) - .3, t(12) + .7))) * (1 - .0);
  const zo = eio(seg(lt, t(13) - .3, t(13) + .5));
  const zz = lerp(z, 1, zo);
  const vx = 760, top = 170, bot = 960, hw = 170;
  g.save(); g.translate(vx + 170 * (zz - 1) * 1.1, H / 2); g.scale(zz, zz); g.translate(-vx, -H / 2);
  const a = eo(seg(lt, 0, .5));
  g.globalAlpha = a;
  const vg = g.createLinearGradient(vx - hw, 0, vx + hw, 0); vg.addColorStop(0, '#4f5b6e'); vg.addColorStop(.5, '#a9b6c8'); vg.addColorStop(1, '#465163');
  g.fillStyle = vg; rrect(g, vx - hw, top, hw * 2, bot - top, 90); g.fill();
  g.fillStyle = '#0d1a30'; rrect(g, vx - hw + 26, top + 26, hw * 2 - 52, bot - top - 52, 70); g.fill();
  g.fillStyle = 'rgba(255,130,60,.85)'; rrect(g, vx - 80, top + 380, 160, 300, 14); g.fill(); glow(g, vx, top + 530, 200, 'rgba(255,130,50,.5)');
  g.fillStyle = '#5b667a'; rrect(g, vx - hw - 20, top - 30, hw * 2 + 40, 60, 16); g.fill();
  // стенка: подсветка толщины
  const wa = eo(seg(lt, t(12), t(12) + .4)) * (1 - seg(lt, t(13) - .3, t(13)));
  if (wa > 0) { g.strokeStyle = `rgba(255,200,61,${wa})`; g.lineWidth = 4; g.strokeRect(vx + hw - 26, top + 300, 26, 160); }
  g.restore();
  // настоящий корпус рядом с рисунком (кроме момента наезда на стенку)
  photoCard(g, IMG.ves, 1520, 520, 560, 380, eo(seg(lt, .6, 1.1)) * (1 - seg(lt, t(12) - .5, t(12) - .2)), 'настоящий корпус ВВЭР');
  // размер по высоте
  const ha = eo(seg(lt, .3, .9)) * (1 - seg(lt, t(12) - .3, t(12)));
  if (ha > 0) { g.save(); g.globalAlpha = ha; g.strokeStyle = C.y; g.lineWidth = 4;
    const x = vx + hw + 80; g.beginPath(); g.moveTo(x, top - 30); g.lineTo(x, bot); g.moveTo(x - 20, top - 30); g.lineTo(x + 20, top - 30); g.moveTo(x - 20, bot); g.lineTo(x + 20, bot); g.stroke();
    g.restore(); txt(g, '> 10 м', vx + hw + 110, (top + bot) / 2, { size: 64, color: C.y, alpha: ha });
    person(g, vx - hw - 110, bot, 1.8 / 10.5 * (bot - top + 30), '#cfd8e8'); txt(g, 'человек', vx - hw - 110, bot + 50, { size: 30, align: 'center', color: C.dim, alpha: ha }); }
  if (wa > 0) txt(g, '≈ 20 см стали', W / 2 + 300, 330, { size: 70, color: C.y, alpha: wa });
  // 60 лет
  const la = eo(seg(lt, t(13), t(13) + .5));
  if (la > 0) {
    badge(g, '60 ЛЕТ', 1420, 300, la, { size: 80 });
    ['давление', 'температура', 'поток нейтронов'].forEach((w, i) => { const tt = t(13) + 1.4 + i * .9; badge(g, w, 1420, 520 + i * 150, eo(seg(lt, tt, tt + .4)), { size: 44, bg: 'rgba(30,60,110,.95)', color: '#fff' }); });
  }
}
function loopsScene(g, lt) {
  // вид сверху: 4 петли
  blueprint(g, lt, { glow: '#2a1410' });
  const cx = W / 2, cy = H / 2 + 40, a = eo(seg(lt, 0, .5));
  g.save(); g.globalAlpha = a;
  for (let i = 0; i < 4; i++) {
    const an = Math.PI / 4 + i * Math.PI / 2; const ex = cx + Math.cos(an) * 420, ey = cy + Math.sin(an) * 320;
    const p = eo(seg(lt, .2 + i * .25, .8 + i * .25));
    const nx = cx + Math.cos(an + .35) * 400, ny = cy + Math.sin(an + .35) * 300;
    pipe(g, [[cx + Math.cos(an - .12) * 120, cy + Math.sin(an - .12) * 120], [lerp(cx, ex, p), lerp(cy, ey, p)]], '#ff5a3d', 24, lt, { speed: 160 });
    if (p >= 1) pipe(g, [[ex, ey], [nx, ny], [cx + Math.cos(an + .12) * 120, cy + Math.sin(an + .12) * 120]], '#d84436', 24, lt, { speed: 160 });
    if (p >= 1) { g.save(); g.translate(ex, ey); g.rotate(an); g.fillStyle = '#93a1b6'; rrect(g, -100, -46, 200, 92, 46); g.fill(); g.restore();
      g.save(); g.translate(nx, ny); g.fillStyle = '#8492a8'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.rotate(lt * 8); g.strokeStyle = '#1b2434'; g.lineWidth = 6;
      for (let k = 0; k < 3; k++) { g.rotate(Math.PI * 2 / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(28, 0); g.stroke(); } g.restore(); }
  }
  ball(g, cx, cy, 130, '#c9d4e6', '#7d8aa0', '#2a3446'); glow(g, cx, cy, 160, 'rgba(255,130,50,.35)');
  g.restore();
  topTitle(g, '4 ПЕТЛИ · 4 НАСОСА', lt, .4, undefined, { y: 120 });
  txt(g, 'реактор', cx, cy + 12, { size: 34, align: 'center', color: '#0d1a30', shadow: false, alpha: a });
}
function insideScene(g, lt, s) {
  // lt=0 ↔ T[17]
  blueprint(g, lt, { glow: '#2a1410' });
  const t = i => T[i] - T[17];
  const c = camAt(lt, [[0, 900, 820, .78], [t(19), 1050, 820, .66]]);
  const pulse = .5 + .5 * Math.sin(lt * 5);
  g.save(); applyCam(g, c); plant(g, lt, { hi: { prim: 1, shellIn: lt > t(21) ? 1 : 0 }, a: { tert: .3, elec: .3, grid: .3 } });
  glow(g, 650, 900, 520, `rgba(255,60,40,${.18 + .12 * pulse})`); g.restore();
  badge(g, 'РАДИОАКТИВНАЯ', W / 2, 140, eo(seg(lt, t(18) + 1.5, t(18) + 2)), { bg: C.r, color: '#fff', size: 52 });
  const xa = eo(seg(lt, t(20), t(20) + .4));
  if (xa > 0) {
    const [sx1, sy1] = w2s(c, 1220, 690), [sx2, sy2] = w2s(c, 140, 560);
    [[sx1, sy1, 'не в турбину'], [sx2, sy2, 'не наружу']].forEach(([x, y, w], i) => { const a = eo(seg(lt, t(20) + i * .6, t(20) + i * .6 + .4)); if (a <= 0) return;
      strike(g, x - 40, y - 40, x + 40, y + 40, a); strike(g, x + 40, y - 40, x - 40, y + 40, a); txt(g, w, x, y + 90, { size: 40, align: 'center', color: C.r, alpha: a }); });
  }
  caption(g, 'крутится только внутри защитной оболочки', lt, t(21) + .2, s.d + 1);
}
window.SEG = {
  img: { ves: 'assets/img/vver440_vessel.jpg' },
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: primScene },
    { t0: T[4] - .15, type: 'custom', trans: .35, fn: pressureScene },
    { t0: T[10] - .1, type: 'photo', src: 'ves', trans: .35, cam: { from: [1.0, .5, .35, 0], to: [1.25, .5, .5, 0] }, opt: { dark: .1 },
      fx: (g, lt) => caption(g, 'корпус реактора изнутри', lt, .4, T[11] - T[10] + .3) },
    { t0: T[11] - .1, type: 'custom', trans: .35, fn: vesselScene },
    { t0: T[14] - .1, type: 'custom', trans: .35, fn: (g, lt, s) => {
        blueprint(g, lt, { glow: '#2a1410' });
        const c = camAt(lt, [[0, 700, 800, 1.0], [1.2, 640, 720, 1.7]]);
        g.save(); applyCam(g, c); plant(g, lt, { hi: { pzr: 1 }, a: { sec: .3, feed: .3, tert: .3, elec: .3, grid: .3 } }); g.restore();
        topTitle(g, 'КОМПЕНСАТОР ДАВЛЕНИЯ', lt, .2, undefined, { y: 120 });
        const t15 = T[15] - T[14];
        tag(g, c, PL.pzr[0], PL.pzr[1] - 80, 'паровая подушка', lt, t15 + 1.2, s.d + 1, { dx: 220, dy: -40 });
        tag(g, c, PL.pzr[0], PL.pzr[1] + 60, 'вода', lt, t15 + .4, s.d + 1, { dx: 220, dy: 60, color: '#7cc4ff' });
      } },
    { t0: T[16] - .1, type: 'custom', trans: .35, fn: loopsScene },
    { t0: T[17] - .1, type: 'custom', trans: .35, fn: insideScene },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"kalinin_vver1000": "assets/img/kalinin_vver1000.jpg", "nvaes_both": "assets/img/nvaes_both.jpg", "laes2_build": "assets/img/laes2_build.jpg"});
window.SEG.inserts = [
  { t0: TS['07'][9], t1: TS['07'][10], src: "kalinin_vver1000", mix: true },
  { t0: TS['07'][17], t1: TS['07'][18], src: "nvaes_both", mix: true },
  { t0: TS['07'][19] + 0.1, t1: TS['07'][21] + 3, src: "laes2_build", cap: "защитная оболочка — вода остаётся внутри" }
];
