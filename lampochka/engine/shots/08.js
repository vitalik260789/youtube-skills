// Блок 08 — парогенератор: передать тепло, не передав радиацию
(() => {
const T = TS['08'];
// разрез горизонтального парогенератора; k: {tubes, hot, cold, p7, boil}
function sgCut(g, lt, cx, cy, sc, k, a = 1) {
  g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.scale(sc, sc);
  const w = 1300, h = 440;
  // корпус
  const sg = g.createLinearGradient(0, -h / 2 - 30, 0, h / 2 + 30); sg.addColorStop(0, '#b4c0d2'); sg.addColorStop(1, '#5d6a7e');
  g.fillStyle = sg; rrect(g, -w / 2 - 30, -h / 2 - 30, w + 60, h + 60, h / 2 + 30); g.fill();
  g.fillStyle = '#0c1830'; rrect(g, -w / 2, -h / 2, w, h, h / 2); g.fill();
  g.save(); rrect(g, -w / 2, -h / 2, w, h, h / 2); g.clip();
  // вода второго контура
  if (k.cold > 0) { g.save(); g.globalAlpha *= k.cold; waterFill(g, -w / 2, -h / 2 + 120, w, h, lt, 1); g.restore(); }
  // трубки
  const rows = 7, cols = 22;
  for (let r = 0; r < rows; r++) {
    const y = -h / 2 + 150 + r * 38; const p = eo(seg(k.tubes, r / rows * .6, r / rows * .6 + .4));
    if (p <= 0) continue;
    g.strokeStyle = `rgba(255,${90 + 20 * r},60,.95)`; g.lineWidth = 14; g.beginPath(); g.moveTo(-w / 2 + 90, y); g.lineTo(-w / 2 + 90 + (w - 180) * p, y); g.stroke();
    if (k.hot > 0) { g.save(); g.setLineDash([16, 26]); g.lineDashOffset = -lt * 200; g.strokeStyle = `rgba(255,240,220,${.7 * k.hot})`; g.lineWidth = 5;
      g.beginPath(); g.moveTo(-w / 2 + 90, y); g.lineTo(w / 2 - 90, y); g.stroke(); g.restore(); }
  }
  if (k.boil > 0) { bubbles(g, -w / 2 + 60, -h / 2 + 110, w - 120, h - 140, lt, 70, 8, k.boil); }
  g.restore();
  // коллекторы первого контура
  [[-w / 2 + 90, 'вход'], [w / 2 - 90, 'выход']].forEach(([x], i) => { g.fillStyle = i ? '#c0453a' : '#ff5a3d'; rrect(g, x - 34, -h / 2 + 100, 68, h - 50, 30); g.fill(); });
  // паровой патрубок
  g.fillStyle = '#9aa9bd'; rrect(g, -60, -h / 2 - 140, 120, 130, 14); g.fill();
  if (k.boil > 0) steamPuffs(g, -60, -h / 2 - 150, 120, lt, 12, 6, k.boil);
  g.restore();
}
function cutScene(g, lt, s) {
  // lt=0 ↔ T[3]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[3];
  const k = { tubes: seg(lt, t(4) - .2, t(4) + 1.6), hot: seg(lt, t(5), t(5) + .6), cold: seg(lt, t(6), t(6) + .8), boil: seg(lt, t(8), t(8) + .8) };
  sgCut(g, lt, W / 2, H / 2 + 80, 1, k, eo(seg(lt, 0, .5)));
  topTitle(g, 'ТЕПЛООБМЕННИК', lt, .1, t(4) + .3, { y: 120 });
  txt(g, 'тысячи тонких трубок', W / 2, 140, { size: 56, align: 'center', alpha: eo(seg(lt, t(4) + .3, t(4) + .7)) * (1 - seg(lt, t(5) - .2, t(5) + .2)) });
  txt(g, 'внутри — вода первого контура', W / 2, 140, { size: 52, align: 'center', color: '#ff8a6a', alpha: eo(seg(lt, t(5), t(5) + .4)) * (1 - seg(lt, t(6) - .2, t(6) + .2)) });
  txt(g, 'снаружи — вода второго контура', W / 2, 140, { size: 52, align: 'center', color: '#7cc4ff', alpha: eo(seg(lt, t(6), t(6) + .4)) * (1 - seg(lt, t(8) - .2, t(8) + .2)) });
  badge(g, '≈ 7 МПа', W - 320, 930, eo(seg(lt, t(7), t(7) + .4)), { size: 54, bg: C.b, color: '#fff' });
  badge(g, '16 МПа', 320, 930, eo(seg(lt, t(7) + .6, t(7) + 1)), { size: 54, bg: C.r, color: '#fff' });
  if (lt > t(8)) txt(g, 'кипит → пар', W / 2, 150, { size: 64, align: 'center', color: '#fff', alpha: eo(seg(lt, t(8), t(8) + .4)) });
}
function sgVertical(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const gr = g.createLinearGradient(-90, 0, 90, 0); gr.addColorStop(0, '#5d6a7e'); gr.addColorStop(.5, '#b4c0d2'); gr.addColorStop(1, '#5d6a7e');
  g.fillStyle = gr; rrect(g, -80, -120, 160, 420, 70); g.fill(); rrect(g, -120, -330, 240, 260, 110); g.fill();
  g.fillStyle = 'rgba(40,140,255,.6)'; rrect(g, -55, -20, 110, 290, 40); g.fill(); g.restore();
}
function sgHorizontal(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const gr = g.createLinearGradient(0, -110, 0, 110); gr.addColorStop(0, '#b4c0d2'); gr.addColorStop(1, '#5d6a7e');
  g.fillStyle = gr; rrect(g, -300, -110, 600, 220, 110); g.fill();
  g.fillStyle = 'rgba(40,140,255,.6)'; rrect(g, -270, -40, 540, 120, 50); g.fill(); g.restore();
}
function vsScene(g, lt) {
  // lt=0 ↔ T[9]
  blueprint(g, lt, { glow: '#20203a' });
  const t = i => T[i] - T[9];
  kinetic(g, 'КСТАТИ', W / 2, 140, lt, .05, t(10) - .1, { size: 70, align: 'center', color: C.dim, spacing: 8 });
  const a1 = eo(seg(lt, t(10), t(10) + .5)), a2 = eo(seg(lt, t(11), t(11) + .5));
  if (a1 > 0) { g.save(); g.globalAlpha = a1; sgHorizontal(g, 560, 560, 1); g.restore();
    txt(g, 'ВВЭР', 560, 280, { size: 72, align: 'center', color: C.y, alpha: a1 }); txt(g, 'лежит горизонтально', 560, 790, { size: 42, align: 'center', alpha: a1 }); }
  if (a2 > 0) { g.save(); g.globalAlpha = a2; sgVertical(g, 1380, 560, 1); g.restore();
    txt(g, 'западные реакторы', 1380, 180, { size: 56, align: 'center', color: C.dim, alpha: a2 }); txt(g, 'стоит вертикально', 1380, 950, { size: 42, align: 'center', alpha: a2 }); }
  const a3 = eo(seg(lt, t(12), t(12) + .5));
  if (a3 > 0) { badge(g, 'больше воды в запасе', 560, 900, a3, { size: 40, bg: C.b, color: '#fff' }); badge(g, 'спокойнее в нештатной ситуации', 560, 1000, eo(seg(lt, t(12) + 1.5, t(12) + 2)), { size: 36, bg: C.g, color: '#062a14' }); }
  if (lt > t(13)) { g.fillStyle = `rgba(4,10,22,${.6 * ss(seg(lt, t(13), t(13) + .4))})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'ФИРМЕННАЯ ФИШКА', W / 2, H / 2 - 10, lt, t(13) + .05, undefined, { size: 110, align: 'center', color: C.y, spacing: 5 });
    kinetic(g, 'российской школы', W / 2, H / 2 + 100, lt, t(13) + .6, undefined, { size: 70, align: 'center', weight: 500 }); }
}
function heatOnlyScene(g, lt, s) {
  // lt=0 ↔ T[14]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[14];
  const a = eo(seg(lt, 0, .5));
  // две петли и стенка между ними
  const loop = (cx, col, rev) => { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 36; g.setLineDash([]); rrect(g, cx - 260, 300, 520, 480, 120); g.stroke();
    g.setLineDash([30, 40]); g.lineDashOffset = (rev ? 1 : -1) * lt * 160; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 12; rrect(g, cx - 260, 300, 520, 480, 120); g.stroke(); g.restore(); };
  loop(620, '#ff5a3d', false); loop(1300, '#3d9bff', true);
  g.fillStyle = '#c9d4e6'; g.fillRect(W / 2 - 12, 260, 24, 560);
  // волны тепла
  for (let i = 0; i < 5; i++) { const ph = (lt * .8 + i / 5) % 1; const y = 340 + i * 95; g.save(); g.globalAlpha = a * Math.sin(ph * Math.PI);
    g.strokeStyle = C.o; g.lineWidth = 6; g.beginPath(); for (let x = 0; x <= 160; x += 8) g.lineTo(W / 2 - 80 + x, y + Math.sin(x * .08 + lt * 6) * 10); g.stroke(); g.restore(); }
  txt(g, 'первый контур', 620, 880, { size: 44, align: 'center', color: '#ff8a6a', alpha: a }); txt(g, 'второй контур', 1300, 880, { size: 44, align: 'center', color: '#7cc4ff', alpha: a });
  badge(g, 'ТОЛЬКО ТЕПЛО', W / 2, 160, eo(seg(lt, .3, .8)), { size: 56 });
  badge(g, 'НЕ ВОДОЙ', W / 2, 250, eo(seg(lt, t(15), t(15) + .4)), { size: 40, bg: C.r, color: '#fff' });
  badge(g, 'пар не радиоактивный', W / 2, 990, eo(seg(lt, t(16) + .3, t(16) + .8)), { size: 50, bg: C.g, color: '#062a14' });
}
window.SEG = {
  img: {},
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: (g, lt, s) => {
        blueprint(g, lt, { glow: '#13305a' });
        const c = camAt(lt, [[0, 650, 900, 1.05], [T[2], 860, 830, 1.6]]);
        g.save(); applyCam(g, c); plant(g, lt, { hi: { sg: lt > T[2] ? 1 : 0, prim: lt < T[2] ? 1 : 0 }, a: { tert: .35, elec: .35, grid: .35 } }); g.restore();
        kinetic(g, 'КАК ЗАБРАТЬ ТЕПЛО?', W / 2, 140, lt, T[1], T[2] + .2, { size: 76, align: 'center', color: C.y, spacing: 4 });
        chapterCard(g, 'ПАРОГЕНЕРАТОР', 'передать тепло, не передав радиацию', lt - T[2], s.d - T[2] + 1);
      } },
    { t0: T[3] - .1, type: 'custom', trans: .35, fn: cutScene },
    { t0: T[9] - .1, type: 'custom', trans: .35, fn: vsScene },
    { t0: T[14] - .1, type: 'custom', trans: .35, fn: heatOnlyScene },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"balakovo": "assets/img/balakovo.jpg", "rostov": "assets/img/rostov.jpg", "sg_real": "assets/img/sg_real.jpg", "kalinin_new": "assets/img/kalinin_new.jpg"});
window.SEG.inserts = [
  { t0: TS['08'][9], t1: TS['08'][10], src: "balakovo", mix: true },
  { t0: TS['08'][13], t1: TS['08'][14], src: "rostov", mix: true },
  { t0: TS['08'][2] + 0.1, t1: TS['08'][4] + 0.2, src: "sg_real", cap: "парогенератор" },
  { t0: TS['08'][16], t1: TS['08'][16] + 4, src: "kalinin_new" }
];
