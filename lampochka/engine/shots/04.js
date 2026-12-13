// Блок 04 — топливо (44.7 с)
// обогащение: сетка 20x10 атомов
function enrichScene(g, lt) {
  // lt=0 ↔ 8.4 с блока
  blueprint(g, lt, { glow: '#13305a' });
  kinetic(g, 'ТУТ ЕСТЬ НЮАНС', W / 2, 150, lt, .05, 1.3, { size: 70, align: 'center', color: C.y, spacing: 4 });
  const cols = 20, rows = 10, sp = 52, x0 = W / 2 - (cols - 1) * sp / 2 - 260, y0 = 300;
  const enr = eio(seg(lt, 10.8, 13.0)); // доводим до 4-5%
  const hot = new Set([47, 133]); const extra = [12, 28, 61, 77, 95, 104, 150, 171, 188];
  const zoomOut = eio(seg(lt, 14.2, 15.0));
  g.save(); g.translate(x0 + (cols - 1) * sp / 2, y0 + (rows - 1) * sp / 2); g.scale(lerp(1, .72, zoomOut), lerp(1, .72, zoomOut));
  g.translate(-(x0 + (cols - 1) * sp / 2) - zoomOut * 120, -(y0 + (rows - 1) * sp / 2));
  for (let i = 0; i < cols * rows; i++) {
    const c = i % cols, r = Math.floor(i / cols); const a = eo(seg(lt, 1.2 + (c + r) * .02, 1.6 + (c + r) * .02)); if (a <= 0) continue;
    const x = x0 + c * sp, y = y0 + r * sp;
    const is235 = i === 47 && lt > 5 || extra.includes(i) && enr > extra.indexOf(i) / extra.length;
    const pulse = is235 ? 1 + .12 * Math.sin(lt * 6 + i) : 1;
    g.save(); g.globalAlpha = a;
    if (is235) { glow(g, x, y, 50, 'rgba(255,140,60,.7)'); ball(g, x, y, 19 * pulse, '#ffe1a0', C.o, '#8a3010'); }
    else ball(g, x, y, 17, '#c9d4e6', '#6a7890', '#2a3446');
    g.restore();
  }
  g.restore();
  // подписи справа
  const RX = 1380;
  const l1 = eo(seg(lt, 1.6, 2.1)) * (1 - ss(seg(lt, 14.0, 14.4)));
  if (l1 > 0) { g.save(); g.globalAlpha = l1; ball(g, RX, 360, 20, '#c9d4e6', '#6a7890', '#2a3446'); g.restore();
    txt(g, 'уран-238  ≈ 99,3%', RX + 40, 374, { size: 46, alpha: l1 }); txt(g, 'почти не делится', RX + 40, 420, { size: 30, color: C.dim, alpha: l1 }); }
  const l2 = eo(seg(lt, 5.0, 5.5)) * (1 - ss(seg(lt, 14.0, 14.4)));
  if (l2 > 0) { g.save(); g.globalAlpha = l2; ball(g, RX, 520, 22, '#ffe1a0', C.o, '#8a3010'); g.restore();
    txt(g, 'уран-235', RX + 40, 534, { size: 46, color: C.o, alpha: l2 }); txt(g, 'вот он и делится', RX + 40, 580, { size: 30, color: C.dim, alpha: l2 }); }
  // проценты
  const p1 = eo(seg(lt, 8.0, 8.5)) * (1 - ss(seg(lt, 14.0, 14.4)));
  if (p1 > 0) { const val = lt < 10.8 ? '< 1%' : (lerp(.7, 4.5, enr)).toFixed(1).replace('.', ',') + '%';
    g.save(); g.globalAlpha = p1; g.font = font(130, 700); g.fillStyle = lt < 10.8 ? C.o : C.y; g.shadowColor = g.fillStyle; g.shadowBlur = 30; g.fillText(val, RX - 10, 790); g.restore();
    txt(g, lt < 10.8 ? 'в природе' : 'после обогащения', RX, 850, { size: 34, color: C.dim, alpha: p1 }); }
  // сравнение: реактор vs бомба
  const cp = zoomOut; if (cp > 0) {
    const bx = 1180, by = 860, bw = 120, bh = 540;
    const bars = [['реактор', 4.5, C.g, 14.4], ['бомба', 90, C.r, 17.9]];
    bars.forEach(([n, v, col, t], i) => {
      const a = eo(seg(lt, t, t + .4)); if (a <= 0) return; const x = bx + i * 300;
      const hh = bh * v / 100 * eio(seg(lt, t + .2, t + 1.2));
      g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(140,180,230,.12)'; rrect(g, x, by - bh, bw, bh, 10); g.fill();
      g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 20; rrect(g, x, by - Math.max(hh, 6), bw, Math.max(hh, 6), 10); g.fill(); g.shadowBlur = 0;
      g.font = font(54, 700); g.textAlign = 'center'; g.fillStyle = col; g.fillText(i ? '> 90%' : '4–5%', x + bw / 2, by - Math.max(hh, 6) - 24);
      g.font = font(36, 600); g.fillStyle = C.ink; g.fillText(n, x + bw / 2, by + 50); g.restore();
    });
    badge(g, 'НЕ ОРУЖЕЙНЫЙ', 600, 940, back(seg(lt, 14.8, 15.3)), { bg: C.g, size: 50 });
  }
}

// сборка: таблетки → твэл → кассета (312) → активная зона (163)
function hexPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); }
function hexRing(n) { // координаты гексагональной решётки (axial) до радиуса n
  const out = []; for (let q = -n; q <= n; q++) for (let r = Math.max(-n, -q - n); r <= Math.min(n, -q + n); r++) out.push([q, r]); return out; }
const CORE = hexRing(7).filter(([q, r]) => { const s = -q - r; return Math.max(Math.abs(q), Math.abs(r), Math.abs(s)) <= 7; }).slice(0, 169);
function asmScene(g, lt) {
  // lt=0 ↔ 28.4 с блока
  blueprint(g, lt, { glow: '#13305a' });
  // фаза 1: таблетки падают в трубку (0–5.4)
  const f1 = 1 - ss(seg(lt, 5.0, 5.8));
  if (f1 > 0) {
    g.save(); g.globalAlpha = f1;
    const tx = 460, ty = H / 2, tl = 1100, th = 70;
    const tubeIn = eo(seg(lt, .2, 1.0));
    g.fillStyle = 'rgba(180,195,215,.18)'; rrect(g, tx, ty - th / 2, tl * tubeIn, th, 34); g.fill();
    g.strokeStyle = '#c9d4e6'; g.lineWidth = 3; rrect(g, tx, ty - th / 2, tl * tubeIn, th, 34); g.stroke();
    const n = 18;
    for (let i = 0; i < n; i++) {
      const t = 1.0 + i * .14; const p = eo(seg(lt, t, t + .45)); if (p <= 0) continue;
      const x = tx + 40 + i * 58, y = lerp(ty - 300, ty, p);
      iconPellet(g, x + 10, y, 24);
    }
    txt(g, 'циркониевый сплав', tx + 20, ty - 70, { size: 32, color: C.dim, alpha: eo(seg(lt, .8, 1.2)) });
    g.restore();
    kinetic(g, 'ТВЭЛ', W / 2, 800, lt, 3.9, 5.2, { size: 130, align: 'center', color: C.y, spacing: 10 });
    txt(g, 'тепловыделяющий элемент · ≈ 4 м', W / 2, 870, { size: 34, align: 'center', color: C.dim, alpha: eo(seg(lt, 4.2, 4.6)) * f1 });
  }
  // фаза 2: кассета из 312 твэлов (5.4–8.8), фаза 3: зона 163 кассет (8.8+)
  const f2 = eo(seg(lt, 5.4, 6.0));
  if (f2 > 0) {
    const toCore = eio(seg(lt, 8.8, 10.6));
    const big = lerp(300, 34, toCore); // радиус центральной кассеты
    const cx = lerp(W / 2 - 200, 640, toCore), cy = H / 2 + 20;
    g.save(); g.globalAlpha = f2;
    // остальные кассеты активной зоны
    if (toCore > 0) {
      const sp = big * 1.78;
      CORE.forEach(([q, r], i) => {
        if (q === 0 && r === 0) return;
        const x = cx + sp * (q + r / 2), y = cy + sp * r * .866;
        const a = eo(seg(lt, 9.6 + Math.hypot(q, r) * .14, 10.0 + Math.hypot(q, r) * .14)); if (a <= 0) return;
        const fresh = lt > 13.6 && (i * 7) % 3 === 0;
        const sw = seg(lt, 13.6 + (i % 9) * .08, 14.2 + (i % 9) * .08);
        g.save(); g.globalAlpha = f2 * a; hexPath(g, x, y, big * .98);
        g.fillStyle = fresh ? `rgba(${lerp(255, 60, sw)},${lerp(140, 200, sw)},${lerp(60, 255, sw)},.85)` : 'rgba(255,140,60,.75)'; g.fill();
        g.strokeStyle = 'rgba(10,20,40,.8)'; g.lineWidth = 2; g.stroke(); g.restore();
      });
    }
    // центральная кассета с твэлами
    hexPath(g, cx, cy, big); g.fillStyle = toCore > .5 ? 'rgba(255,170,80,.9)' : 'rgba(30,50,85,.95)'; g.fill(); g.strokeStyle = C.y; g.lineWidth = 4; g.stroke();
    if (toCore < .6) {
      const rr = big * .92, n = 10, step = rr / (n + .5); let k = 0; const shown = 312 * eo(seg(lt, 5.8, 8.4));
      g.globalAlpha = f2 * (1 - toCore / .6);
      for (const [q, r] of hexRing(n)) { const x = cx + step * (q + r / 2), y = cy + step * r * .866;
        if (Math.hypot(x - cx, y - cy) > rr * .95) continue; if (k++ > shown) break;
        g.fillStyle = (q * 3 + r * 5) % 7 === 0 ? '#5b6b85' : '#ffb070'; g.beginPath(); g.arc(x, y, step * .36, 0, 7); g.fill(); }
      g.globalAlpha = f2;
      const cnt = Math.min(312, Math.round(shown));
      g.font = font(120, 700); g.fillStyle = C.y; g.textAlign = 'left'; g.shadowColor = C.y; g.shadowBlur = 24; g.fillText(String(cnt), 1260, 520); g.shadowBlur = 0;
      g.font = font(40, 600); g.fillStyle = C.ink; g.fillText('твэлов в одной кассете', 1260, 580);
      g.font = font(32, 500); g.fillStyle = C.dim; g.fillText('шестигранная тепловыделяющая сборка', 1260, 630);
    }
    g.restore();
    if (toCore > .8) {
      const a = eo(seg(lt, 10.8, 11.3));
      const cnt = Math.round(163 * eo(seg(lt, 9.6, 11.4)));
      g.save(); g.globalAlpha = a; g.font = font(110, 700); g.fillStyle = C.y; g.shadowColor = C.y; g.shadowBlur = 24; g.fillText(String(cnt), 1300, 470); g.shadowBlur = 0;
      g.font = font(40, 600); g.fillStyle = C.ink; g.fillText("кассет", 1300, 530); g.restore();
      kinetic(g, 'АКТИВНАЯ ЗОНА', 1300, 650, lt, 11.6, undefined, { size: 58, color: C.ink });
      txt(g, '— сердце реактора', 1300, 710, { size: 36, color: C.dim, alpha: eo(seg(lt, 12.2, 12.6)) });
      const sw = eo(seg(lt, 13.5, 14.0));
      if (sw > 0) { g.save(); g.globalAlpha = sw; g.fillStyle = C.b; g.beginPath(); g.arc(1320, 830, 14, 0, 7); g.fill(); g.restore();
        txt(g, 'свежие кассеты · раз в 12–18 мес.', 1350, 842, { size: 34, alpha: sw }); }
    }
  }
}

window.SEG = {
  img: { p1: 'assets/img/fuel_pellets.jpg', p2: 'assets/img/fuel_pellets2.jpg' },
  shots: [
    { t0: 0, type: 'photo', src: 'p1', trans: 0, cam: { from: [1.25, .55, .45, 0], to: [1.05, .5, .5, 0] }, opt: { dark: .15 },
      credit: 'Фото: NRC (США), общественное достояние, Wikimedia Commons', chapter: ['ТОПЛИВО', 'от таблетки до активной зоны', 2.3],
      labels: [{ u: .55, v: .48, text: 'таблетка UO₂ — диоксид урана', t0: 2.6, t1: 4.7, dx: 160, dy: -150 }] },
    { t0: 4.75, type: 'photo', src: 'p2', trans: .35, cam: { from: [1.1, .5, .55, 0], to: [1.4, .5, .55, 0] },
      credit: 'Фото: Siarhei Besarab, CC BY-SA 4.0, Wikimedia Commons',
      fx: (g, lt) => { badge(g, '≈ 1 см — как ластик на карандаше', W / 2, 160, eo(seg(lt, .2, .6)) * (1 - ss(seg(lt, 3.3, 3.6))), { size: 44 }); } },
    { t0: 8.4, type: 'custom', trans: .35, fn: enrichScene },
    { t0: 28.4, type: 'custom', trans: .35, fn: asmScene },
  ],
};
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"uranium_ore": "assets/img/uranium_ore.jpg", "fuel_rods": "assets/img/fuel_rods.jpg"});
window.SEG.inserts = [
  { t0: 9.0, t1: 14.0, src: "uranium_ore", cap: "урановая руда и концентрат" },
  { t0: 36.0, t1: 43.0, src: "fuel_rods", cap: "тепловыделяющие сборки" }
];
