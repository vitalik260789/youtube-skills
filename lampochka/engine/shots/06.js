// Блок 06 — цепная реакция, замедление, управление, обратная связь (80.6 с)
function nucleus(g, x, y, r, col = 'u235', a = 1) {
  g.save(); g.globalAlpha *= a;
  const R = rng(Math.floor(x * 7 + y * 13));
  const cols = col === 'u235' ? [['#ffd9a0', '#ff8a3d', '#8a3010'], ['#d6e6ff', '#5b87c9', '#1c3260']] : [['#d0d8e4', '#7d8aa0', '#2a3446'], ['#b8c4d6', '#5e6b82', '#222b3c']];
  for (let i = 0; i < 14; i++) { const ang = R() * 6.28, d = Math.sqrt(R()) * r * .55; const c = cols[i % 2];
    ball(g, x + Math.cos(ang) * d, y + Math.sin(ang) * d, r * .34, c[0], c[1], c[2]); }
  g.restore();
}
function neutron(g, x, y, r, vx = 0, vy = 0) {
  const sp = Math.hypot(vx, vy); if (sp > 1) { const k = Math.min(1, sp / 400) * 60; g.save(); g.strokeStyle = 'rgba(170,220,255,.5)'; g.lineWidth = r * 1.4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - vx / sp * k, y - vy / sp * k); g.stroke(); g.restore(); }
  glow(g, x, y, r * 4, 'rgba(150,210,255,.6)'); ball(g, x, y, r, '#ffffff', '#cfe8ff', '#4a90d9');
}
// дерево делений
const CHAIN = (() => {
  const R = rng(42); const ev = [{ x: 0, y: 0, t: 3.3, gen: 0, kids: [] }];
  const travel = [8.5, 1.3, 1.0, .85, .8];
  for (let i = 0; i < ev.length && ev.length < 140; i++) {
    const e = ev[i]; if (e.gen >= 5) continue;
    const n = e.gen === 0 ? 3 : 2 + (R() < .5 ? 1 : 0); const base = R() * 6.28;
    for (let k = 0; k < n; k++) {
      const ang = base + k * 6.28 / n + (R() - .5) * .6, d = e.gen === 0 ? 420 : 300 + R() * 160;
      const x = e.x + Math.cos(ang) * d, y = e.y + Math.sin(ang) * d * .8;
      const hit = !(e.gen > 0 && R() < .2) && ev.every(o => Math.hypot(o.x - x, o.y - y) > 170);
      const kid = { x, y, t: e.t + travel[e.gen], gen: e.gen + 1, kids: [], miss: !hit, ang, px: e.x, py: e.y, pt: e.t };
      e.kids.push(kid); if (hit) ev.push(kid);
    }
  }
  return ev;
})();
const BG_NUC = (() => { const R = rng(7), out = []; for (let i = 0; i < 260; i++) out.push([(R() - .5) * 5400, (R() - .5) * 3600, R() < .2]); return out; })();
function fissionScene(g, lt) {
  // lt=0 ↔ 2.9 с блока
  blueprint(g, lt, { glow: '#2a1a10', vx: 0, vy: 0 });
  const z = lerp(1.15, .3, eio(seg(lt, 11.0, 16.5)));
  const pan = eio(seg(lt, 11.0, 16.5));
  g.save(); g.translate(W / 2 - 120 * (1 - pan), H / 2); g.scale(z, z);
  // фоновые ядра U-238 (серые) и U-235
  BG_NUC.forEach(([x, y, u]) => { if (Math.hypot(x, y) < 520) return; nucleus(g, x, y, 34, u ? 'u235' : 'u238', .18 + .55 * pan); });
  // ядра будущих делений
  const fw = (p) => eio(p);
  CHAIN.forEach(e => {
    const dt = lt - e.t;
    if (dt < 0) { const wob = e.gen === 0 && lt > 2.4 ? Math.sin(lt * 40) * 3 * seg(lt, 2.4, 3.3) : 0; nucleus(g, e.x + wob, e.y, e.gen === 0 ? 70 : 52, 'u235'); return; }
    // осколки
    const slow = e.gen === 0 ? (lt < 8.2 ? dt * 40 : (8.2 - e.t) * 40 + (lt - 8.2) * 260) : dt * 260;
    const dist = Math.min(slow, 900), ang = e.gen * 1.7 + .6, fa = 1 - seg(dist, 500, 900);
    if (fa > 0) {
      const heat = e.gen === 0 ? seg(lt, 8.2, 9) : 1;
      [1, -1].forEach(s => { const fx = e.x + Math.cos(ang) * dist * s, fy = e.y + Math.sin(ang) * dist * s;
        glow(g, fx, fy, 90, `rgba(255,120,40,${.55 * heat})`, fa); nucleus(g, fx, fy, e.gen === 0 ? 46 : 36, 'u235', fa); });
    }
    const fl = 1 - seg(dt, 0, .5); if (fl > 0) glow(g, e.x, e.y, 260, `rgba(255,230,160,${fl})`);
    // нейтроны к детям
    e.kids.forEach(k => {
      const T = k.t - e.t; let p = dt / T;
      if (e.gen === 0) p = lt < 5.3 ? .1 * eo(seg(lt, 3.3, 5.3)) : lt < 11.2 ? .1 + .2 * seg(lt, 5.3, 11.2) : .3 + .7 * ei(seg(lt, 11.2, 11.8));
      if (p >= 1 && !k.miss) return; if (p > 1.6) return;
      const x = lerp(e.x, k.x, p), y = lerp(e.y, k.y, p);
      neutron(g, x, y, e.gen === 0 ? 13 : 11, (k.x - e.x) * 2, (k.y - e.y) * 2);
    });
  });
  // первый нейтрон
  if (lt < 3.4) { const p = eio(seg(lt, .3, 2.6)); const x = lerp(-1400, -70, p), y = lerp(-500, 0, p) * 1; neutron(g, x, y, 14, 600, 220); }
  g.restore();
  // подписи (экранные)
  const L = (s, x, y, t0, t1, col) => txt(g, s, x, y, { size: 44, color: col || C.ink, alpha: eo(seg(lt, t0, t0 + .4)) * (1 - ss(seg(lt, t1, t1 + .4))), align: 'center' });
  L('нейтрон', 520, 330, .5, 2.6, '#bfe4ff'); L('ядро урана-235', W / 2 - 120, 680, 1.2, 3.2, C.o);
  L('два осколка', W / 2 - 120, 240, 3.6, 7.8, C.o); L('+ 2–3 нейтрона', W / 2 - 120, 900, 5.4, 10.6, '#bfe4ff');
  L('осколки греют топливо', W / 2 - 120, 240, 8.3, 10.8, C.r);
  if (lt > 3.7 && lt < 11.4) { const a = eo(seg(lt, 3.8, 4.2)) * (1 - seg(lt, 11.0, 11.4)); g.save(); g.globalAlpha = a; g.font = font(26, 600); g.fillStyle = C.dim; g.fillText('ЗАМЕДЛЕННО', 60, 70); g.restore(); }
  if (lt > 15.6) { g.fillStyle = `rgba(4,10,22,${.45 * ss(seg(lt, 15.6, 16.2))})`; g.fillRect(0, 0, W, H); }
  kinetic(g, 'ЦЕПНАЯ РЕАКЦИЯ', W / 2, H / 2 + 40, lt, 15.8, undefined, { size: 150, align: 'center', color: C.y, spacing: 8 });
}
function waterMol(g, x, y, s, hot = 0, a = 1) {
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s);
  ball(g, 0, 0, 22, '#bfe0ff', hot > 0 ? `rgb(${30 + 200 * hot},${110 - 40 * hot},${220 - 160 * hot})` : C.water, '#0b2a5c');
  ball(g, -24, -16, 12, '#ffffff', '#dfe8f5', '#8a98ad'); ball(g, 24, -16, 12, '#ffffff', '#dfe8f5', '#8a98ad'); g.restore();
}
const MOL = (() => { const R = rng(3), o = []; for (let i = 0; i < 46; i++) o.push([200 + R() * 1520, 180 + R() * 760, R() * 6.28]); return o; })();
function moderScene(g, lt) {
  // lt=0 ↔ 20.7
  blueprint(g, lt, { glow: '#0e2c55' });
  kinetic(g, 'НО ЕСТЬ ЗАГВОЗДКА', W / 2, 130, lt, .05, 4.6, { size: 70, align: 'center', color: C.r, spacing: 4 });
  const ux = 1500, uy = 560;
  // быстрый нейтрон пролетает
  if (lt < 4.8) { nucleus(g, ux, uy, 60, 'u235');
    const p = seg(lt, 1.6, 2.6); if (p > 0 && p < 1) neutron(g, lerp(-100, 2100, p), lerp(420, 640, p), 13, 2200, 220);
    txt(g, 'быстрый нейтрон', W / 2, 860, { size: 46, color: '#bfe4ff', alpha: eo(seg(lt, 1.6, 2.0)) * (1 - seg(lt, 4.3, 4.7)), align: 'center' });
    txt(g, 'пролетает мимо — деления нет', W / 2, 920, { size: 38, color: C.dim, alpha: eo(seg(lt, 2.6, 3.0)) * (1 - seg(lt, 4.3, 4.7)), align: 'center' }); }
  // вода: молекулы
  const wa = eo(seg(lt, 4.8, 5.6)); const hot = seg(lt, 9.0, 10.0) * (1 - seg(lt, 14.0, 15.0) * .5);
  if (wa > 0) {
    MOL.forEach(([x, y, ph], i) => waterMol(g, x + Math.sin(lt * 1.5 + ph) * 8, y + Math.cos(lt * 1.3 + ph) * 8 - hot * ((lt * 60 + i * 40) % 80), .9, hot, wa * (lt > 10.3 ? .45 : 1)));
    if (lt < 10.3) nucleus(g, ux + 120, uy + 40, 60, 'u235', lt > 9.3 ? 1 - seg(lt, 9.3, 9.5) : 1);
    // зигзаг замедления
    const pts = [[100, 500], [480, 330], [760, 640], [1010, 420], [1230, 690], [1390, 520], [1620, 600]];
    const tt = [6.0, 6.6, 7.2, 7.8, 8.4, 9.0, 9.4];
    for (let i = 0; i < pts.length - 1; i++) { if (lt < tt[i] || lt > tt[i + 1] + .02) continue; const p = seg(lt, tt[i], tt[i + 1]);
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; const v = 2000 / (i + 1);
      neutron(g, lerp(x1, x2, p), lerp(y1, y2, p), 13, (x2 - x1) / Math.hypot(x2 - x1, y2 - y1) * v, (y2 - y1) / Math.hypot(x2 - x1, y2 - y1) * v);
      if (i > 0 && p < .25) glow(g, x1, y1, 80, 'rgba(255,255,255,.7)', 1 - p * 4); }
    if (lt > 9.4 && lt < 10.4) { const f = seg(lt, 9.4, 10.4); glow(g, ux + 120, uy + 40, 300 * f + 60, `rgba(255,220,150,${1 - f})`);
      [1, -1].forEach(s => nucleus(g, ux + 120 + s * 200 * f, uy + 40 + s * 120 * f, 42, 'u235', 1 - f)); }
    txt(g, 'вода тормозит нейтроны', 160, 1010, { size: 42, alpha: eo(seg(lt, 5.4, 5.8)) * (1 - seg(lt, 10.0, 10.4)) });
    txt(g, 'и забирает тепло', 160, 1010, { size: 42, color: C.o, alpha: eo(seg(lt, 9.0, 9.4)) * (1 - seg(lt, 10.0, 10.4)) * 0 });
  }
  if (lt > 10.3) {
    g.fillStyle = `rgba(4,10,22,${.55 * ss(seg(lt, 10.3, 10.8))})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'ВОДО-ВОДЯНОЙ', W / 2, 400, lt, 10.4, undefined, { size: 120, align: 'center', color: '#7cc4ff', spacing: 6 });
    kinetic(g, 'ЭНЕРГЕТИЧЕСКИЙ РЕАКТОР', W / 2, 530, lt, 11.4, undefined, { size: 84, align: 'center', spacing: 4 });
    txt(g, 'В · В · Э · Р', W / 2, 640, { size: 46, align: 'center', color: C.y, alpha: eo(seg(lt, 12.6, 13.1)) });
    badge(g, 'замедлитель', W / 2 - 250, 820, eo(seg(lt, 14.3, 14.7)), { bg: C.b, color: '#fff', size: 46 });
    badge(g, 'теплоноситель', W / 2 + 250, 820, eo(seg(lt, 15.0, 15.4)), { bg: C.o, color: '#1a0a00', size: 46 });
  }
}
function controlScene(g, lt) {
  // lt=0 ↔ 37.4
  blueprint(g, lt, { glow: '#0e2c55' });
  const x0 = 260, y0 = 300, w = 900, h = 640;
  waterFill(g, x0, y0, w, h, lt, .9);
  const rodsDown = eio(seg(lt, 6.3, 8.0)); const boron = seg(lt, 9.0, 12.0);
  const power = lerp(1, .45, rodsDown) * lerp(1, .8, boron);
  // твэлы
  for (let i = 0; i < 8; i++) { const x = x0 + 70 + i * 110; g.fillStyle = '#ff8a3d'; rrect(g, x - 16, y0 + 140, 32, h - 180, 8); g.fill(); glow(g, x, y0 + 420, 90, `rgba(255,130,50,${.4 * power})`); }
  // нейтроны (кол-во ∝ мощности)
  const R = rng(Math.floor(lt * 12));
  const n = Math.round(60 * power);
  for (let i = 0; i < n; i++) { const x = x0 + 30 + R() * (w - 60), y = y0 + 150 + R() * (h - 200); g.fillStyle = 'rgba(190,230,255,.85)'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  // бор
  const B = rng(99); for (let i = 0; i < 70 * boron; i++) { const x = x0 + 20 + B() * (w - 40), y = y0 + 40 + B() * (h - 60); g.fillStyle = C.g; g.beginPath(); g.arc(x + Math.sin(lt + i) * 4, y, 7, 0, 7); g.fill(); }
  // стержни-поглотители между твэлами
  const ra = eo(seg(lt, 2.3, 2.8));
  g.save(); g.beginPath(); g.rect(x0, y0 + 10, w, h); g.clip();
  for (let i = 0; i < 7; i++) { const x = x0 + 125 + i * 110; const yb = lerp(y0 + 60, y0 + h - 40, rodsDown);
    g.save(); g.globalAlpha = ra; g.fillStyle = '#2b2f3a'; g.fillRect(x - 13, yb - h, 26, h); g.strokeStyle = '#9aa9bd'; g.lineWidth = 2; g.strokeRect(x - 13, yb - h, 26, h); g.restore(); }
  g.restore();
  g.fillStyle = '#1c2638'; g.fillRect(x0 - 40, y0 - 10, 40, h + 50); g.fillRect(x0 + w, y0 - 10, 40, h + 50); g.fillRect(x0 - 40, y0 + h, w + 80, 40);
  kinetic(g, 'КАК УПРАВЛЯТЬ?', W / 2, 150, lt, .05, 2.2, { size: 80, align: 'center', color: C.y, spacing: 4 });
  // мощность
  const mx = 1330, my = 330, mh = 560;
  g.fillStyle = 'rgba(140,180,230,.12)'; rrect(g, mx, my, 90, mh, 14); g.fill();
  const col = power > .8 ? C.o : power > .55 ? C.y : C.g; g.fillStyle = col; rrect(g, mx, my + mh * (1 - power), 90, mh * power, 14); g.fill();
  txt(g, 'мощность', mx + 45, my + mh + 50, { size: 34, align: 'center' }); txt(g, Math.round(power * 100) + '%', mx + 45, my - 24, { size: 48, align: 'center', color: col });
  // способы
  const S = (n, s, sub, t, y, c) => { const a = eo(seg(lt, t, t + .4)); if (a <= 0) return; txt(g, n + '  ' + s, 1500, y, { size: 46, color: c, alpha: a }); txt(g, sub, 1500, y + 50, { size: 32, color: C.dim, alpha: eo(seg(lt, t + 1.4, t + 1.8)) }); };
  S('1', 'стержни', 'поглощают нейтроны', 2.3, 420, C.ink); S('2', 'борная кислота', 'меняют медленно', 9.0, 640, C.g);
  if (lt > 2.3) txt(g, 'стержни ↓', x0 + w / 2, y0 - 40, { size: 38, align: 'center', alpha: eo(seg(lt, 6.3, 6.7)) * (1 - seg(lt, 8.8, 9.2)) });
}
function feedbackScene(g, lt) {
  // lt=0 ↔ 52.4
  blueprint(g, lt, { glow: '#13305a' });
  kinetic(g, 'ТРЕТИЙ СПОСОБ', W / 2, 360, lt, .1, 3.0, { size: 110, align: 'center', color: C.y, spacing: 6 });
  kinetic(g, 'сама физика', W / 2, 520, lt, 3.1, 4.6, { size: 90, align: 'center', weight: 500 });
  const cx = W / 2, cy = 560, R = 300;
  const cards = [['температура воды', '↑', C.r, 5.4], ['плотность воды', '↓', C.b, 6.6], ['замедление нейтронов', '↓', C.b, 8.8], ['мощность реакции', '↓', C.g, 10.4]];
  const pos = [[cx, cy - R], [cx + R * 1.6, cy], [cx, cy + R], [cx - R * 1.6, cy]];
  cards.forEach(([s, ar, col, t], i) => { const nx = pos[(i + 1) % 4], p = eio(seg(lt, t + .3, t + 1.0)); const [x, y] = pos[i];
    if (p > 0 && i < 3) { arrow(g, lerp(x, nx[0], .25), lerp(y, nx[1], .25), lerp(x, nx[0], .75), lerp(y, nx[1], .75), p, 'rgba(200,215,235,.8)', 5); } });
  const loop = eio(seg(lt, 11.4, 12.2)); if (loop > 0) arrow(g, lerp(pos[3][0], pos[0][0], .25), lerp(pos[3][1], pos[0][1], .25), lerp(pos[3][0], pos[0][0], .75), lerp(pos[3][1], pos[0][1], .75), loop, C.g, 6);
  cards.forEach(([s, ar, col, t], i) => { const a = back(seg(lt, t, t + .45)); if (a <= 0) return; const [x, y] = pos[i];
    g.save(); g.translate(x, y); g.scale(a, a); g.fillStyle = 'rgba(12,28,54,.96)'; rrect(g, -230, -70, 460, 140, 22); g.fill(); g.strokeStyle = col; g.lineWidth = 4; g.stroke();
    g.font = font(36, 600); g.fillStyle = C.ink; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, -200, 0);
    g.font = font(80, 700); g.fillStyle = col; g.textAlign = 'right'; g.fillText(ar, 205, 4); g.restore(); });
  const na = eo(seg(lt, 12.8, 13.2)); if (na > 0) { txt(g, 'никто ничего не нажимал', cx, cy + 12, { size: 36, align: 'center', color: C.dim, alpha: na }); }
  badge(g, 'ОТРИЦАТЕЛЬНАЯ ОБРАТНАЯ СВЯЗЬ', cx, 110, eo(seg(lt, 14.4, 14.9)), { size: 50, bg: C.g });
}
function vsScene(g, lt) {
  // lt=0 ↔ 70.2
  blueprint(g, lt, { glow: '#20203a' });
  kinetic(g, 'ГЛАВНОЕ ОТЛИЧИЕ', W / 2, 120, lt, .05, undefined, { size: 64, align: 'center', color: C.dim, spacing: 6 });
  g.strokeStyle = 'rgba(140,180,230,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(W / 2, 200); g.lineTo(W / 2, 1000); g.stroke();
  const G = (ox, name, col, up, t0, cap) => {
    const a = eo(seg(lt, t0 - 2.2, t0 - 1.8));
    txt(g, name, ox + 420, 260, { size: 72, align: 'center', color: col, alpha: a });
    const gx = ox + 140, gy = 860, gw = 560, gh = 460;
    g.save(); g.globalAlpha = a; g.strokeStyle = C.dim; g.lineWidth = 3; g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke();
    g.font = font(28, 500); g.fillStyle = C.dim; g.fillText('температура →', gx + gw - 200, gy + 44); g.save(); g.translate(gx - 24, gy - 120); g.rotate(-Math.PI / 2); g.fillText('мощность →', 0, 0); g.restore();
    const p = eio(seg(lt, t0, t0 + 1.6)); g.strokeStyle = col; g.lineWidth = 8; g.shadowColor = col; g.shadowBlur = 16; g.beginPath();
    for (let i = 0; i <= 50 * p; i++) { const u = i / 50; const v = up ? .2 + .7 * u * u : .85 - .55 * Math.sqrt(u); g.lineTo(gx + u * gw, gy - v * gh); } g.stroke(); g.restore();
    txt(g, cap, ox + 420, 960, { size: 40, align: 'center', color: C.ink, alpha: eo(seg(lt, t0 + .8, t0 + 1.2)) });
  };
  G(60, 'РБМК', C.r, true, 3.8, 'горячее → мощнее');
  G(W / 2 + 40, 'ВВЭР', C.g, false, 7.9, 'горячее → слабее');
  if (lt > 5.0) { const a = eo(seg(lt, 5.0, 5.4)); txt(g, 'в аварийном режиме', 480, 330, { size: 30, align: 'center', color: C.dim, alpha: a }); }
}

window.SEG = {
  img: {},
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: (g, lt) => {
        g.fillStyle = '#030a18'; g.fillRect(0, 0, W, H);
        const z = 1 + ei(seg(lt, 1.6, 2.9)) * 6;
        g.save(); g.translate(W / 2, H / 2); g.scale(z, z);
        for (let i = 0; i < 6; i++) { const r = 120 + i * 90; g.strokeStyle = `rgba(80,150,255,${.25 - i * .03})`; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r + Math.sin(lt * 2 + i) * 6, 0, 7); g.stroke(); }
        glow(g, 0, 0, 300, 'rgba(70,150,255,.6)'); g.restore();
        kinetic(g, 'САМОЕ ИНТЕРЕСНОЕ', W / 2, 200, lt, .05, 1.8, { size: 66, align: 'center', color: C.dim, spacing: 6 });
        kinetic(g, 'ЧТО ВНУТРИ?', W / 2, H / 2 + 40, lt, 1.8, 2.8, { size: 140, align: 'center', color: '#fff', spacing: 6 });
      } },
    { t0: 2.9, type: 'custom', trans: .3, fn: fissionScene },
    { t0: 20.7, type: 'custom', trans: .35, fn: moderScene },
    { t0: 37.45, type: 'custom', trans: .35, fn: controlScene },
    { t0: 52.45, type: 'custom', trans: .35, fn: feedbackScene },
    { t0: 70.2, type: 'custom', trans: .35, fn: vsScene },
  ],
};
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"obninsk": "assets/img/obninsk.jpg", "rod_drives": "assets/img/rod_drives.jpg", "chnpp4": "assets/img/chnpp4.jpg"});
window.SEG.inserts = [
  { t0: 0.0, t1: 3.1, src: "obninsk", mix: true },
  { t0: 40.0, t1: 45.6, src: "rod_drives", cap: "приводы стержней управления" },
  { t0: 70.4, t1: 77.8, src: "chnpp4", cap: "Чернобыльская АЭС, четвёртый блок" }
];
