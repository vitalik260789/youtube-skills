// Блок 05 — перегрузка, бассейн выдержки, черенков, топливный цикл (61 с)
function refuelScene(g, lt) {
  // lt=0 ↔ 5.5 с
  blueprint(g, lt, { glow: '#12305a' });
  const cx = 820, top = 600, pw = 700, poolTop = 260;
  // бетон шахты
  g.fillStyle = '#1c2638'; g.fillRect(cx - pw / 2 - 80, poolTop, 80, 760); g.fillRect(cx + pw / 2, poolTop, 80, 760); g.fillRect(cx - pw / 2 - 80, 960, pw + 160, 60);
  // вода
  const wl = lerp(top - 20, poolTop + 30, eio(seg(lt, 5.8, 8.6)));
  if (lt > 5.8) waterFill(g, cx - pw / 2, wl, pw, 960 - wl, lt);
  // корпус реактора
  g.fillStyle = '#3a475e'; rrect(g, cx - 200, top, 400, 360, 30); g.fill(); g.strokeStyle = C.steel; g.lineWidth = 4; g.stroke();
  // активная зона: ряды кассет
  for (let i = 0; i < 7; i++) { const x = cx - 150 + i * 50; const removed = i === 3 && lt > 9.6 && lt < 12.2; const fresh = i === 3 && lt >= 12.2;
    if (removed) continue; g.fillStyle = fresh ? '#4aa8ff' : '#ff8a3d'; rrect(g, x - 18, 700, 36, 220, 6); g.fill(); }
  glow(g, cx, 810, 260, 'rgba(255,130,50,.45)', 1 - .6 * seg(lt, .2, 1.5));
  // верхний блок (крышка с приводами)
  const lift = eio(seg(lt, 4.3, 5.7));
  const lx = cx + lift * 560, ly = top - 70 - lift * 300;
  g.save(); g.globalAlpha = 1 - seg(lt, 5.4, 5.8); g.fillStyle = '#5b667a'; rrect(g, lx - 220, ly, 440, 70, 20); g.fill();
  for (let i = 0; i < 9; i++) { g.fillStyle = '#8b98ad'; g.fillRect(lx - 180 + i * 45, ly - 70, 14, 70); } g.restore();
  // перегрузочная машина
  const mIn = eo(seg(lt, 8.2, 8.8));
  if (mIn > 0) {
    // путь: 8.8–9.6 опускание, 9.6–10.6 подъём со старой кассетой, 10.6–11.4 вбок, 11.4–12.2 обратно со свежей и опускание
    let mx = cx, my = 700;
    const down1 = eio(seg(lt, 8.8, 9.6)), up1 = eio(seg(lt, 9.6, 10.6)), side = eio(seg(lt, 10.6, 11.3)), back1 = eio(seg(lt, 11.3, 11.9)), down2 = eio(seg(lt, 11.9, 12.3)), up2 = eio(seg(lt, 12.3, 13.0));
    my = lerp(380, 700, down1); my = lerp(my, 380, up1); mx = lerp(cx, cx + 260, side); mx = lerp(mx, cx, back1); my = lerp(my, 700, down2); my = lerp(my, 380, up2);
    g.save(); g.globalAlpha = mIn;
    g.fillStyle = '#ffc83d'; g.fillRect(cx - pw / 2 - 80, poolTop - 50, pw + 160, 26); // мост
    g.fillStyle = '#e0a020'; rrect(g, mx - 60, poolTop - 80, 120, 60, 8); g.fill();
    g.strokeStyle = '#c9d4e6'; g.lineWidth = 10; g.beginPath(); g.moveTo(mx, poolTop - 20); g.lineTo(mx, my - 110); g.stroke();
    const carry = lt > 9.6 && lt < 11.3 ? 'old' : lt >= 11.3 && lt < 12.3 ? 'new' : null;
    if (carry) { g.fillStyle = carry === 'old' ? '#ff8a3d' : '#4aa8ff'; rrect(g, mx - 18, my - 110, 36, 220, 6); g.fill(); if (carry === 'old') glow(g, mx, my, 120, 'rgba(255,130,50,.5)'); }
    g.restore();
    txt(g, 'перегрузочная машина', cx - pw / 2 - 60, poolTop - 110, { size: 32, color: C.y, alpha: mIn * (1 - seg(lt, 13, 13.5)) });
  }
  // излучение гаснет в воде
  const rad = seg(lt, 13.1, 13.6);
  if (rad > 0) {
    for (let i = 0; i < 9; i++) { const x = cx - 160 + i * 40; g.save(); g.strokeStyle = C.y; g.lineWidth = 3;
      for (let k = 0; k < 30; k++) { const y0 = 690 - k * 10 - ((lt * 120 + i * 37) % 10); if (y0 < wl + 40) break; const fade = (y0 - (wl + 40)) / (690 - wl - 40);
        g.globalAlpha = rad * fade; g.beginPath(); g.moveTo(x + Math.sin(k * 1.3 + i) * 6, y0); g.lineTo(x + Math.sin(k * 1.3 + 1.3 + i) * 6, y0 - 10); g.stroke(); }
      g.restore(); }
    // скобка «несколько метров воды»
    const a = eo(seg(lt, 13.6, 14.1)); g.save(); g.globalAlpha = a; g.strokeStyle = C.ink; g.lineWidth = 3; const bx = cx + pw / 2 + 120;
    g.beginPath(); g.moveTo(bx - 20, wl); g.lineTo(bx, wl); g.lineTo(bx, top - 10); g.lineTo(bx - 20, top - 10); g.stroke(); g.restore();
    txt(g, 'несколько', bx + 30, (wl + top) / 2 - 10, { size: 40, alpha: a }); txt(g, 'метров воды', bx + 30, (wl + top) / 2 + 40, { size: 40, alpha: a });
    // человек наверху
    const p = eo(seg(lt, 14.2, 14.7)); g.save(); g.globalAlpha = p; g.fillStyle = C.g; g.beginPath(); g.arc(cx - 250, poolTop - 150, 18, 0, 7); g.fill(); rrect(g, cx - 272, poolTop - 128, 44, 60, 14); g.fill(); g.restore();
    txt(g, 'людям безопасно', cx - 220, poolTop - 120, { size: 32, color: C.g, alpha: p });
  }
  // шаги справа
  const steps = [['1', 'остановить реактор', 1.8], ['2', 'сбросить давление', 3.0], ['3', 'снять верхний блок', 4.3], ['4', 'залить водой', 5.8], ['5', 'заменить кассеты', 8.6]];
  steps.forEach(([n, s, t], i) => { const a = eo(seg(lt, t, t + .4)) * (1 - ss(seg(lt, 13.0, 13.4))); if (a <= 0) return;
    const y = 300 + i * 100, x = 1340; const cur = lt >= t && (i === steps.length - 1 || lt < steps[i + 1][2]);
    g.save(); g.globalAlpha = a; g.translate((1 - a) * 40, 0); g.fillStyle = cur ? C.y : '#1a3058'; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill();
    g.font = font(34, 700); g.fillStyle = cur ? '#1a1300' : C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, x, y + 2);
    g.font = font(40, cur ? 700 : 500); g.textAlign = 'left'; g.fillStyle = cur ? C.ink : C.dim; g.fillText(s, x + 56, y + 2); g.restore(); });
  kinetic(g, 'ПОД ВОДОЙ', W / 2, 140, lt, .05, 1.8, { size: 90, align: 'center', color: '#7cc4ff', spacing: 8 });
}
function poolScene(g, lt) {
  // lt=0 ↔ 23.05
  blueprint(g, lt, { glow: '#0f3a6a' });
  const x0 = 260, y0 = 300, w = 1000, h = 640;
  g.fillStyle = '#1c2638'; g.fillRect(x0 - 50, y0, 50, h + 50); g.fillRect(x0 + w, y0, 50, h + 50); g.fillRect(x0 - 50, y0 + h, w + 100, 50);
  waterFill(g, x0, y0 + 30, w, h - 30, lt);
  const cool = eio(seg(lt, 4.2, 10.0));
  for (let i = 0; i < 10; i++) {
    const x = x0 + 80 + i * 92, y = y0 + h - 260; const a = eo(seg(lt, .2 + i * .08, .6 + i * .08)); if (a <= 0) continue;
    const r = lerp(255, 70, cool), gg = lerp(130, 120, cool), b = lerp(50, 200, cool);
    g.save(); g.globalAlpha = a; g.fillStyle = `rgb(${r},${gg},${b})`; rrect(g, x - 26, y, 52, 240, 8); g.fill(); g.restore();
    glow(g, x, y + 120, 110, `rgba(${r},${gg},${b},.35)`, a * (1 - cool * .6));
  }
  txt(g, 'бассейн выдержки', x0, y0 - 40, { size: 50, alpha: eo(seg(lt, .3, .8)) });
  txt(g, 'рядом с реактором', x0, y0 + 10 - 60 + 90, { size: 30, color: C.dim, alpha: eo(seg(lt, 1.2, 1.6)) * 0 });
  // годы
  const yrs = Math.floor(lerp(0, 5, cool));
  const ya = eo(seg(lt, 4.0, 4.4));
  if (ya > 0) { g.save(); g.globalAlpha = ya; g.font = font(110, 700); g.fillStyle = C.ink; g.textAlign = 'left'; g.fillText(`${yrs}`, 1400, 420);
    g.font = font(44, 600); g.fillStyle = C.dim; g.fillText(yrs === 1 ? 'год' : yrs < 5 && yrs > 1 ? 'года' : 'лет', 1480, 420); g.restore(); }
  // убывающие шкалы
  [['тепло', C.r], ['радиоактивность', C.y]].forEach(([n, col], i) => {
    const a = eo(seg(lt, 6.4 + i * .3, 6.8 + i * .3)); if (a <= 0) return; const v = lerp(1, .12 + i * .05, eio(seg(lt, 6.6, 10.2)));
    const y = 560 + i * 150; g.save(); g.globalAlpha = a; g.font = font(36, 600); g.fillStyle = C.ink; g.fillText(n, 1400, y);
    g.fillStyle = 'rgba(140,180,230,.15)'; rrect(g, 1400, y + 20, 400, 40, 20); g.fill(); g.fillStyle = col; rrect(g, 1400, y + 20, 400 * v, 40, 20); g.fill(); g.restore(); });
}
function cherenkovScene(g, lt) {
  // lt=0 ↔ 33.5
  g.fillStyle = '#020814'; g.fillRect(0, 0, W, H);
  const cam = lerp(1.0, 1.15, ss(lt / 10));
  g.save(); g.translate(W / 2, H / 2); g.scale(cam, cam); g.translate(-W / 2, -H / 2);
  const r = rng(5);
  for (let q = -9; q <= 9; q++) for (let k = -6; k <= 6; k++) {
    const x = W / 2 + q * 104 + (k % 2) * 52, y = H / 2 + k * 90; const fl = .75 + .25 * Math.sin(lt * 2 + r() * 6);
    g.save(); g.translate(x, y); g.fillStyle = '#0a1a33'; hexPath4(g, 46); g.fill(); g.strokeStyle = 'rgba(120,200,255,.35)'; g.lineWidth = 2; g.stroke(); g.restore();
    glow(g, x, y, 90, `rgba(70,150,255,${.32 * fl})`); glow(g, x, y, 34, `rgba(190,230,255,${.5 * fl})`);
  }
  g.restore();
  // каустика
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(120,190,255,.05)'; g.lineWidth = 30;
  for (let i = 0; i < 8; i++) { g.beginPath(); for (let x = 0; x <= W; x += 40) g.lineTo(x, 100 + i * 130 + Math.sin(x * .004 + lt * .8 + i) * 40); g.stroke(); } g.restore();
  g.fillStyle = `rgba(2,8,20,${.55 * ss(seg(lt, 1.6, 2.2))})`; g.fillRect(0, 0, W, H);
  kinetic(g, 'ЭТО НЕ СПЕЦЭФФЕКТ', W / 2, 260, lt, 2.0, undefined, { size: 56, align: 'center', color: C.dim, weight: 500, spacing: 4 });
  kinetic(g, 'ЧЕРЕНКОВСКОЕ ИЗЛУЧЕНИЕ', W / 2, 380, lt, 3.1, undefined, { size: 96, align: 'center', color: '#9fd4ff', spacing: 4 });
  // частица обгоняет свет в воде: конус волн
  const pa = eo(seg(lt, 5.0, 5.5));
  if (pa > 0) {
    const y = 700, px = lerp(300, 1650, seg(lt, 5.0, 9.8));
    g.save(); g.globalAlpha = pa; g.strokeStyle = 'rgba(150,210,255,.55)'; g.lineWidth = 2;
    for (let k = 1; k < 14; k++) { const t0 = 5.0 + k * .3; if (lt < t0) break; const ex = lerp(300, 1650, seg(t0, 5.0, 9.8)); const rad = (lt - t0) * 110;
      g.beginPath(); g.arc(ex, y, rad, 0, 7); g.stroke(); }
    glow(g, px, y, 70, 'rgba(160,220,255,.9)'); ball(g, px, y, 12, '#fff', '#bfe4ff', '#4aa8ff'); g.restore();
    txt(g, 'частица летит быстрее, чем свет в воде', W / 2, 950, { size: 42, align: 'center', alpha: eo(seg(lt, 5.6, 6.1)) });
  }
}
function hexPath4(g, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; g.lineTo(r * Math.cos(a), r * Math.sin(a)); } g.closePath(); }
function cycleScene(g, lt) {
  // lt=0 ↔ 43.5
  blueprint(g, lt, { glow: '#13305a' });
  const cx = 760, cy = 560, R = 330;
  const nodes = [['реактор', -90, C.o], ['бассейн выдержки', -18, C.b], ['хранилище', 54, C.steel], ['переработка', 126, C.g], ['свежее топливо', 198, C.y]];
  const P = i => { const a = nodes[i][1] * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
  const arrows = [[0, 1, .1], [1, 2, .5], [1, 3, .9], [3, 4, 10.4], [4, 0, 11.2]];
  arrows.forEach(([a, b, t]) => { const p = eio(seg(lt, t, t + .7)); if (p <= 0) return; const [x1, y1] = P(a), [x2, y2] = P(b);
    const k1 = 95 / Math.hypot(x2 - x1, y2 - y1); arrow(g, lerp(x1, x2, k1), lerp(y1, y2, k1), lerp(x2, x1, k1), lerp(y2, y1, k1), p, b === 0 || a === 3 ? C.g : 'rgba(200,215,235,.8)', 6); });
  nodes.forEach(([n, ang, col], i) => { const show = i < 4 ? i * .4 : 10.4; const a = back(seg(lt, show, show + .45)); if (a <= 0) return; const [x, y] = P(i);
    g.save(); g.translate(x, y); g.scale(a, a); g.fillStyle = 'rgba(12,28,54,.96)'; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    [() => iconReactor(g, 0, 0, 40), () => { g.fillStyle = C.water; rrect(g, -44, -20, 88, 50, 8); g.fill(); }, () => { g.fillStyle = '#7d8aa0'; rrect(g, -40, -36, 80, 72, 8); g.fill(); },
      () => { g.strokeStyle = C.g; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 32, .3, 5.6); g.stroke(); }, () => iconPellet(g, 0, 0, 30)][i]();
    g.font = font(34, 600); g.fillStyle = C.ink; g.textAlign = 'center'; g.fillText(n, 0, 125); g.restore(); });
  // состав ОЯТ
  const ca = eo(seg(lt, 3.4, 3.9));
  if (ca > 0) {
    const x = 1250, y = 330, w = 520; g.save(); g.globalAlpha = ca; g.font = font(40, 700); g.fillStyle = C.ink; g.fillText('что в отработавшем топливе', x, y - 30);
    const parts = [['уран', .95, '#8fa3c4', 3.6], ['плутоний', .01, C.r, 5.2], ['осколки', .04, C.y, 4.6]];
    let ox = 0; parts.forEach(([n, v, col, t], i) => { const p = eio(seg(lt, t, t + .6)); g.fillStyle = col; g.fillRect(x + ox * w, y, Math.max(v * w * p, i === 1 ? 10 * p : 0), 70); ox += v; });
    g.font = font(34, 600); g.fillStyle = '#8fa3c4'; g.fillText('≈ 95% уран', x, y + 130); g.fillStyle = C.r; g.globalAlpha = ca * eo(seg(lt, 5.2, 5.6)); g.fillText('≈ 1% плутоний', x, y + 180);
    g.fillStyle = C.y; g.globalAlpha = ca * eo(seg(lt, 4.6, 5.0)); g.fillText('≈ 4% осколки деления', x, y + 230); g.restore();
  }
  // не закапывать
  const na = back(seg(lt, 9.2, 9.7));
  if (na > 0) { g.save(); g.translate(1450, 780); g.scale(na, na); g.fillStyle = '#3a2e22'; g.beginPath(); g.ellipse(0, 30, 130, 40, 0, 0, 7); g.fill();
    g.strokeStyle = '#c9a070'; g.lineWidth = 8; g.beginPath(); g.moveTo(-40, -70); g.lineTo(40, 10); g.stroke(); g.fillStyle = '#c9a070'; g.beginPath(); g.ellipse(48, 22, 30, 18, .8, 0, 7); g.fill();
    g.strokeStyle = C.r; g.lineWidth = 12; g.beginPath(); g.arc(0, -10, 110, 0, 7); g.moveTo(-78, -88); g.lineTo(78, 68); g.stroke();
    g.font = font(38, 700); g.fillStyle = C.ink; g.textAlign = 'center'; g.fillText('не закапывать', 0, 160); g.restore(); }
  const ra = eo(seg(lt, 9.4, 9.8)); txt(g, 'а переработать', 1450, 1010, { size: 44, color: C.g, alpha: ra, align: 'center' });
  badge(g, 'ДЛЯ ЭТОГО — РЕАКТОРЫ IV ПОКОЛЕНИЯ', cx, 90, eo(seg(lt, 13.9, 14.4)), { size: 44, bg: C.g });
  if (lt > 11.6) glow(g, cx, cy, 520, 'rgba(61,220,132,.25)', .5 + .5 * Math.sin(lt * 3));
}

window.SEG = {
  img: { kola: 'assets/img/kola_vver440.jpg' },
  shots: [
    { t0: 0, type: 'photo', src: 'kola', trans: 0, cam: { from: [1.0, .5, .5, 0], to: [1.3, .53, .6, 0] },
      credit: 'Фото: Кольская АЭС, общественное достояние, Wikimedia Commons',
      labels: [{ u: .53, v: .62, text: 'реакторный зал · крышка реактора', t0: .3, t1: 2.8, dx: 170, dy: -130 }],
      fx: (g, lt) => { g.fillStyle = `rgba(4,10,22,${.5 * ss(seg(lt, 1.4, 2.0))})`; g.fillRect(0, 0, W, H);
        kinetic(g, 'КАК МЕНЯТЬ ТОПЛИВО,', W / 2, 460, lt, 1.7, undefined, { size: 92, align: 'center' });
        kinetic(g, 'ЕСЛИ ТАМ РАДИАЦИЯ?', W / 2, 590, lt, 3.2, undefined, { size: 92, align: 'center', color: C.y }); } },
    { t0: 5.5, type: 'custom', trans: .35, fn: refuelScene },
    { t0: 23.05, type: 'custom', trans: .35, fn: poolScene },
    { t0: 33.45, type: 'custom', trans: .35, fn: cherenkovScene },
    { t0: 43.5, type: 'custom', trans: .35, fn: cycleScene },
  ],
};
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"refuel_blue": "assets/img/refuel_blue.jpg", "cherenkov": "assets/img/cherenkov.jpg"});
window.SEG.inserts = [
  { t0: 12.0, t1: 18.5, src: "refuel_blue", cap: "перегрузка топлива — всё под водой" },
  { t0: 35.0, t1: 42.0, src: "cherenkov", cap: "черенковское свечение — настоящее фото" }
];
