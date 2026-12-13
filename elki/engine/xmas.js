// Новогодние элементы ролика «Сколько ёлок зажжёт АЭС»: ёлка с гирляндой, снег, чайник, дом, календарь, формулы.
const XC = ['#ff4d4d', '#ffc83d', '#3ddc84', '#3b9cff', '#ff8ad8', '#ffffff'];
const OLD = ['#ffb347', '#ff6b4a', '#ffd36b', '#7fd0ff', '#9cff8a'];

// снег поверх кадра
function snow(g, lt, a = 1, n = 140, seed = 5) {
  if (a <= 0) return; const R = rng(seed);
  g.save(); g.globalAlpha *= a; g.fillStyle = '#ffffff';
  for (let i = 0; i < n; i++) {
    const x0 = R() * W, sp = 40 + R() * 70, r = 1.5 + R() * 3.5, ph = R() * H, sw = 20 + R() * 40;
    const y = (ph + lt * sp) % (H + 20) - 10, x = x0 + Math.sin(lt * .8 + i) * sw;
    g.globalAlpha = a * (.35 + .5 * (r / 5)); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  g.restore();
}

// ёлка: x,y — низ ствола по центру, h — высота; on 0..1 — гирлянда; o.kind 'led' | 'old'; o.lights — число огоньков
function tree(g, x, y, h, on, lt, o = {}) {
  const w = h * .62, R = rng(o.seed || 7);
  g.save(); g.translate(x, y);
  // ствол
  g.fillStyle = '#5a3a22'; g.fillRect(-h * .035, -h * .09, h * .07, h * .09);
  // ярусы
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const k = i / tiers, top = -h * (.25 + .75 * (1 - k) * 1.0) + h * 0.0, yb = -h * .08 - i * h * .19;
    const wb = w * (1 - i * .2), yt = yb - h * .36;
    const gr = g.createLinearGradient(-wb / 2, 0, wb / 2, 0);
    gr.addColorStop(0, '#0d4a2c'); gr.addColorStop(.5, '#1d7a45'); gr.addColorStop(1, '#0a3a22');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, yt);
    g.quadraticCurveTo(wb * .2, yb - h * .12, wb / 2, yb);
    for (let j = 0; j <= 6; j++) g.lineTo(wb / 2 - j * wb / 6, yb + (j % 2 ? h * .02 : 0));
    g.quadraticCurveTo(-wb * .2, yb - h * .12, 0, yt); g.fill();
    void top;
  }
  // звезда
  const sa = on > 0 ? on : .25;
  g.save(); g.translate(0, -h * .98);
  if (on > 0) glow(g, 0, 0, h * .14, `rgba(255,210,90,${.8 * on})`);
  g.fillStyle = on > 0 ? '#ffd54a' : '#7d7a5a'; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? h * .025 : h * .06, an = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
  g.closePath(); g.globalAlpha *= .6 + .4 * sa; g.fill(); g.restore();
  // гирлянда: огоньки по спирали
  const n = o.lights || 46, pal = o.kind === 'old' ? OLD : XC;
  g.strokeStyle = 'rgba(20,30,20,.8)'; g.lineWidth = Math.max(1, h * .004);
  for (let i = 0; i < n; i++) {
    const k = i / n, yy = -h * .12 - k * h * .78, half = (w * .5) * (1 - k * .92);
    const ph = k * Math.PI * 7, xx = Math.sin(ph) * half;
    if (Math.cos(ph) < -0.2) continue; // задняя сторона спрятана
    const col = pal[i % pal.length];
    const tw = o.kind === 'old' ? 1 : .75 + .25 * Math.sin(lt * 3 + i * 1.7); // светодиоды чуть мерцают
    const lit = clamp(on * (o.seq ? clamp(o.seq * n - i) : 1)) * tw;
    const r = h * (o.kind === 'old' ? .016 : .011);
    if (lit > .02) glow(g, xx, yy, r * (o.kind === 'old' ? 7 : 5), hexa(col, .55 * lit));
    g.fillStyle = lit > .02 ? col : '#3a4a3a'; g.globalAlpha = .5 + .5 * clamp(lit * 1.3);
    g.beginPath(); g.arc(xx, yy, r, 0, 7); g.fill(); g.globalAlpha = 1;
  }
  g.restore();
  void R;
}

// поле маленьких ёлок, зажигаются по мере p (0..1)
function treeField(g, x, y, w, h, cols, rows, p, lt, o = {}) {
  const cw = w / cols, ch = h / rows, R = rng(o.seed || 3);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, order = R();
    const on = clamp((p - order * .95) / .05);
    const sh = ch * .9;
    if (o.dots) { // очень мелко — просто огоньки-точки
      const col = XC[i % XC.length]; const px = x + c * cw + cw / 2, py = y + r * ch + ch / 2;
      g.fillStyle = on > 0 ? col : 'rgba(120,150,190,.18)'; g.globalAlpha = on > 0 ? .4 + .6 * on : 1;
      if (on > 0) glow(g, px, py, cw * 1.6, hexa(col, .35 * on));
      g.beginPath(); g.arc(px, py, Math.max(1.2, cw * .22), 0, 7); g.fill(); g.globalAlpha = 1; continue;
    }
    tree(g, x + c * cw + cw / 2, y + (r + 1) * ch, sh, on, lt, { lights: o.lights || 16, kind: o.kind, seed: i });
  }
}

// чайник с паром
function kettle(g, x, y, s, steam = 0, lt = 0) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100);
  g.fillStyle = '#dfe6f1'; g.strokeStyle = '#9aa9bd'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(-60, 60); g.lineTo(-48, -50); g.quadraticCurveTo(0, -70, 48, -50); g.lineTo(60, 60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#2a3446'; rrect(g, -66, 58, 132, 18, 8); g.fill();
  g.strokeStyle = '#dfe6f1'; g.lineWidth = 14; g.beginPath(); g.moveTo(48, -30); g.quadraticCurveTo(100, -10, 52, 40); g.stroke();
  g.fillStyle = '#dfe6f1'; g.beginPath(); g.moveTo(-50, -20); g.lineTo(-92, -48); g.lineTo(-86, -30); g.lineTo(-56, 0); g.fill();
  g.fillStyle = '#3b9cff'; rrect(g, -30, -6, 12, 46, 5); g.fill();
  if (steam > 0) steamPuffs(g, -110, -40, 30, lt, 6, 9, steam);
  g.restore();
}

// домик; lit 0..1 — окна, o.lights — гирлянды по крыше
function house(g, x, y, s, lit, lt, o = {}) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100);
  g.fillStyle = '#26344d'; g.fillRect(-80, -70, 160, 100);
  g.fillStyle = '#3a2a3a'; g.beginPath(); g.moveTo(-100, -66); g.lineTo(0, -140); g.lineTo(100, -66); g.closePath(); g.fill();
  g.fillStyle = '#eef3ff'; g.beginPath(); g.moveTo(-104, -64); g.lineTo(0, -146); g.lineTo(104, -64); g.lineTo(96, -62); g.lineTo(0, -132); g.lineTo(-96, -62); g.closePath(); g.fill();
  const wcol = lit > 0 ? `rgba(255,${200 + 30 * lit},${110 + 40 * lit},${.25 + .75 * lit})` : '#162238';
  [[-50, -40], [20, -40]].forEach(([wx, wy]) => { if (lit > 0) glow(g, wx + 15, wy + 15, 60, `rgba(255,200,100,${.4 * lit})`); g.fillStyle = wcol; g.fillRect(wx, wy, 30, 30); });
  g.fillStyle = '#4a3020'; g.fillRect(-12, -10, 26, 40);
  if (o.lights) {
    const n = 18; for (let i = 0; i <= n; i++) {
      const k = i / n, px = lerp(-100, 100, k), py = -66 - (1 - Math.abs(k - .5) * 2) * 74 - 4;
      const col = o.kind === 'old' ? OLD[i % OLD.length] : XC[i % XC.length], on = clamp(o.lights) * (.8 + .2 * Math.sin(lt * 4 + i));
      if (on > 0) glow(g, px, py, o.kind === 'old' ? 26 : 18, hexa(col, .5 * on));
      g.fillStyle = on > 0 ? col : '#555'; g.beginPath(); g.arc(px, py, 5, 0, 7); g.fill();
    }
    for (let i = 0; i <= 10; i++) { const px = lerp(-80, 80, i / 10), col = XC[(i + 2) % XC.length]; const on = clamp(o.lights);
      if (on > 0) glow(g, px, 30, 16, hexa(col, .45 * on)); g.fillStyle = on > 0 ? col : '#555'; g.beginPath(); g.arc(px, 30, 4.5, 0, 7); g.fill(); }
  }
  g.restore();
}

// многоэтажка: окна загораются по p
function block(g, x, y, w, h, p, seed = 4) {
  g.fillStyle = '#1a2740'; g.fillRect(x, y - h, w, h); const R = rng(seed);
  const cols = Math.max(3, Math.round(w / 46)), rows = Math.max(4, Math.round(h / 56));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const on = clamp((p - R() * .95) / .05), wx = x + 12 + c * (w - 24) / cols, wy = y - h + 14 + r * (h - 24) / rows;
    g.fillStyle = on > 0 ? `rgba(255,${190 + 40 * R()},110,${.3 + .7 * on})` : '#0f1a2e'; g.fillRect(wx, wy, (w - 24) / cols - 10, (h - 24) / rows - 14);
  }
}

// формула по шагам: parts = [[текст, t0, цвет?], ...], выравнивание по центру
function formula(g, parts, x, y, lt, size = 76) {
  g.save(); g.font = font(size, 700);
  const ws = parts.map(p => g.measureText(p[0]).width), gap = size * .35, tot = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let cx = x - tot / 2; g.restore();
  parts.forEach((p, i) => { kinetic(g, p[0], cx, y, lt, p[1], p[3], { size, color: p[2] || C.ink, stagger: .015 }); cx += ws[i] + gap; });
}

// календарь: дни 20.12 .. 18.01, k — сколько вечеров «прожито» (0..1)
function calendar(g, cx, cy, k, lt) {
  const days = []; for (let d = 20; d <= 31; d++) days.push([d, 'дек']); for (let d = 1; d <= 18; d++) days.push([d, 'янв']);
  const cols = 10, cw = 150, ch = 120, x0 = cx - cols * cw / 2, y0 = cy - 1.5 * ch;
  days.forEach(([d, m], i) => {
    const x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * ch, on = clamp(k * days.length - i);
    g.fillStyle = on > 0 ? `rgba(255,200,61,${.12 + .2 * on})` : 'rgba(20,40,70,.7)'; rrect(g, x + 6, y + 6, cw - 12, ch - 12, 12); g.fill();
    g.strokeStyle = on > 0 ? 'rgba(255,200,61,.7)' : 'rgba(120,150,190,.3)'; g.lineWidth = 2; g.stroke();
    ltxt(g, String(d), x + cw / 2, y + ch / 2 - 14, 44, on > 0 ? '#fff' : C.dim, 700);
    ltxt(g, m, x + cw / 2, y + ch / 2 + 28, 24, on > 0 ? C.y : C.dim, 500);
    if (on > 0) { const col = XC[i % XC.length]; glow(g, x + cw - 24, y + 24, 22, hexa(col, .6 * on)); g.fillStyle = col; g.beginPath(); g.arc(x + cw - 24, y + 24, 6, 0, 7); g.fill(); }
  });
}

// шкала-столбик с подписью
function bar(g, x, y, w, hmax, val, max, p, col, top, bottom) {
  const h = hmax * clamp(val / max) * eo(p);
  g.fillStyle = 'rgba(120,150,190,.12)'; rrect(g, x - w / 2, y - hmax, w, hmax, 12); g.fill();
  g.fillStyle = col; rrect(g, x - w / 2, y - h, w, Math.max(h, 1), 12); g.fill();
  if (p > 0) { txt(g, top, x, y - h - 26, { size: 50, weight: 700, align: 'center', color: col, alpha: clamp(p * 2) });
    txt(g, bottom, x, y + 60, { size: 34, weight: 500, align: 'center', color: C.ink, alpha: clamp(p * 2) }); }
}

// гирлянда-нить через весь кадр сверху (украшение)
function topGarland(g, lt, a = 1, y = 40) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; g.strokeStyle = 'rgba(30,50,40,.9)'; g.lineWidth = 3; g.beginPath();
  for (let x = -20; x <= W + 20; x += 20) g.lineTo(x, y + Math.sin(x / 160) * 18 + 10); g.stroke();
  for (let i = 0; i < 26; i++) { const x = 30 + i * (W - 60) / 25, yy = y + Math.sin(x / 160) * 18 + 22, col = XC[i % XC.length];
    const on = .65 + .35 * Math.sin(lt * 2.5 + i * 1.3); glow(g, x, yy, 30, hexa(col, .45 * on)); g.fillStyle = col; g.beginPath(); g.ellipse(x, yy, 7, 11, 0, 0, 7); g.fill(); }
  g.restore();
}
