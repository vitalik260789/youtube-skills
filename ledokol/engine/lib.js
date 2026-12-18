// Ядро: таймлайн сегмента, ассеты, общие хелперы рисования.
const W = 1920, H = 1080;
const C = { bg: '#060e1c', bg2: '#0c1c36', ink: '#eef3ff', dim: '#8fa3c4', y: '#ffc83d', r: '#ff4d4d', o: '#ff8a3d',
  b: '#3b9cff', g: '#3ddc84', water: '#1e6fd9', steel: '#9aa9bd' };
// Bahnschrift есть только в Windows; в облаке (Linux) берётся свободный Inter (с кириллицей) из engine/fonts
const FONT = 'Bahnschrift, InterL, "Segoe UI", sans-serif';
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const buf = document.createElement('canvas'); buf.width = W; buf.height = H;
const bctx = buf.getContext('2d');

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eo = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
const ei = t => { t = clamp(t); return t * t * t; };
const back = t => { t = clamp(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const fadeIO = (lt, d, fi = .35, fo = .35) => Math.min(seg(lt, 0, fi), 1 - seg(lt, d - fo, d));
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- assets ----------
const IMG = {}, VID = {};
function loadImg(key, src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => { IMG[key] = i; res(); };
  i.onerror = () => rej('img ' + src); i.src = '/' + src; }); }
function loadVid(key, src) { return new Promise((res, rej) => { const v = document.createElement('video'); v.muted = true;
  v.preload = 'auto'; v.src = '/' + src; v.onloadeddata = () => { VID[key] = v; res(); }; v.onerror = () => rej('vid ' + src); }); }
function seekVid(v, t) { return new Promise(res => { t = Math.min(t, v.duration - 0.05);
  if (Math.abs(v.currentTime - t) < 0.001) return res(); const to = setTimeout(res, 3000); v.onseeked = () => { clearTimeout(to); res(); }; v.currentTime = t; }); }

// ---------- timeline ----------
let SHOTS = [], DUR = 0;
async function boot(dur) {
  DUR = dur;
  try {
    const S = window.SEG;
    SHOTS = S.shots.map(s => Object.assign({ trans: 0.4 }, s));
    for (let i = 0; i < SHOTS.length; i++) {
      if (SHOTS[i].t1 === undefined) SHOTS[i].t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t0 : DUR;
      SHOTS[i].d = SHOTS[i].t1 - SHOTS[i].t0;
    }
    const jobs = [];
    for (const [k, p] of Object.entries(S.img || {})) jobs.push(loadImg(k, p));
    for (const [k, p] of Object.entries(S.vid || {})) jobs.push(loadVid(k, p));
    await Promise.all(jobs);
    await document.fonts.load('700 40px Bahnschrift');
    await Promise.all([400, 500, 600, 700].map(w => document.fonts.load(`${w} 40px InterL`)));
    makeGrain();
    if (S.init) S.init();
    window.READY = true;
  } catch (e) { window.FAIL = String(e); }
}

function activeShots(t) {
  const out = [];
  for (let i = 0; i < SHOTS.length; i++) {
    const s = SHOTS[i], nx = SHOTS[i + 1];
    const tail = nx ? (nx.trans || 0) : 0;
    if (t >= s.t0 && t < s.t1 + tail) out.push(s);
  }
  return out;
}

window.frameAt = async function (t, mime) {
  t = warpT(t);
  const act = activeShots(t);
  for (const s of act) if (s.type === 'video' && VID[s.src]) {
    const lt = t - s.t0;
    await seekVid(VID[s.src], (s.start || 0) + lt * (s.rate || 1));
  }
  for (const ins of (window.SEG.inserts || [])) if (ins.vid && VID[ins.src] && t >= ins.t0 && t <= ins.t1) await seekVid(VID[ins.src], (ins.start || 0) + (t - ins.t0) * (ins.rate || 1));
  draw(t, act);
  return canvas.toDataURL(mime, 0.92).split(',')[1];
};

function draw(t, act) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  let top = null;
  act.forEach((s, k) => {
    const lt = t - s.t0;
    const a = k === 0 ? 1 : clamp(lt / (s.trans || 0.001));
    const fn = SCENES[s.type];
    if (!fn) return;
    if (a >= 1) { resetCtx(ctx); fn(ctx, lt, s, t); }
    else {
      resetCtx(bctx); bctx.fillStyle = C.bg; bctx.fillRect(0, 0, W, H);
      fn(bctx, lt, s, t);
      resetCtx(ctx); ctx.globalAlpha = ss(a); ctx.drawImage(buf, 0, 0); ctx.globalAlpha = 1;
    }
    top = s;
  });
  resetCtx(ctx);
  drawInserts(t);
  // подписи источников на экран не выводятся (пользователь просил убрать); авторы — в описании ролика
  if (window.SHOW_CREDITS) for (const s of act) if (s.credit) {
    const lt = t - s.t0;
    const a = Math.min(seg(lt, 0.3, 0.9), 1 - seg(lt, s.d - 0.2, s.d + 0.1));
    if (a > 0) credit(ctx, s.credit, a);
  }
  if (window.SEG.overlay) { resetCtx(ctx); window.SEG.overlay(ctx, t); }
  resetCtx(ctx);
  vignette(ctx, 0.55);
  grain(ctx, t);
}

function resetCtx(g) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  g.globalCompositeOperation = 'source-over'; g.shadowBlur = 0; g.shadowColor = 'transparent'; g.lineCap = 'round'; g.lineJoin = 'round'; }

// ---------- post ----------
let GRAIN = [];
function makeGrain() {
  const r = rng(11);
  for (let k = 0; k < 4; k++) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const im = g.createImageData(256, 256);
    for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 14; }
    g.putImageData(im, 0, 0); GRAIN.push(g.createPattern(c, 'repeat'));
  }
}
function grain(g, t) {
  const k = Math.floor(t * 30) % 4;
  g.save(); g.globalCompositeOperation = 'overlay'; g.fillStyle = GRAIN[k];
  g.translate((k * 97) % 256, (k * 53) % 256); g.fillRect(-256, -256, W + 512, H + 512); g.restore();
}
function vignette(g, s) {
  const gr = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${s})`);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
}

// ---------- photo / video ----------
// cam: {from:[zoom, fx, fy, rotDeg], to:[...]} — fx,fy фокус в долях кадра
function drawMedia(g, src, iw, ih, lt, d, cam = {}, opt = {}) {
  const f = cam.from || [1.04, .5, .5, 0], to = cam.to || [1.14, .5, .5, 0];
  const k = (opt.ease || ss)(clamp(lt / d));
  const z = lerp(f[0], to[0], k), fx = lerp(f[1], to[1], k), fy = lerp(f[2], to[2], k), rot = lerp(f[3] || 0, to[3] || 0, k);
  const cover = Math.max(W / iw, H / ih) * z;
  const dw = iw * cover, dh = ih * cover;
  let x = W / 2 - fx * dw, y = H / 2 - fy * dh;
  x = Math.min(0, Math.max(W - dw, x)); y = Math.min(0, Math.max(H - dh, y));
  g.save();
  g.translate(W / 2, H / 2); g.rotate(rot * Math.PI / 180); g.translate(-W / 2, -H / 2);
  g.filter = opt.filter || 'contrast(1.06) saturate(0.92)';
  g.drawImage(src, x, y, dw, dh);
  g.filter = 'none';
  g.restore();
  if (opt.tint) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = opt.tint; g.fillRect(0, 0, W, H); g.restore(); }
  if (opt.dark) { g.fillStyle = `rgba(4,10,22,${opt.dark})`; g.fillRect(0, 0, W, H); }
  // экранные координаты точки изображения (u,v в долях) — для подписей
  return (u, v) => [x + u * dw, y + v * dh];
}

// ---------- text ----------
function font(size, weight = 600) { return `${weight} ${size}px ${FONT}`; }
function txt(g, s, x, y, o = {}) {
  g.save();
  g.font = font(o.size || 40, o.weight || 600);
  g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'alphabetic';
  g.globalAlpha *= (o.alpha === undefined ? 1 : o.alpha);
  if (o.shadow !== false) { g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = o.blur || 18; }
  if (o.spacing) g.letterSpacing = o.spacing + 'px';
  g.fillStyle = o.color || C.ink; g.fillText(s, x, y);
  g.restore();
}
// побуквенное появление: t0 — начало, t1 — конец (исчезновение)
function kinetic(g, s, x, y, lt, t0, t1, o = {}) {
  const size = o.size || 80;
  g.save(); g.font = font(size, o.weight || 700);
  if (o.spacing) g.letterSpacing = o.spacing + 'px';
  const chars = [...s]; const ws = chars.map(c => g.measureText(c).width + (o.spacing || 0));
  const total = ws.reduce((a, b) => a + b, 0);
  let cx = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x;
  const st = o.stagger === undefined ? 0.025 : o.stagger;
  chars.forEach((c, i) => {
    const ki = eo(seg(lt, t0 + i * st, t0 + i * st + 0.4));
    const ko = t1 === undefined ? 0 : ss(seg(lt, t1 - 0.35 + i * st * 0.4, t1 + i * st * 0.4));
    const a = ki * (1 - ko);
    if (a > 0.001) {
      g.save(); g.globalAlpha = a;
      g.translate(cx + ws[i] / 2, y + (1 - ki) * size * 0.45 - ko * size * 0.3);
      const sc = lerp(o.from || 1.25, 1, ki); g.scale(sc, sc);
      g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 24;
      g.fillStyle = o.color || C.ink; g.textAlign = 'center'; g.fillText(c, 0, 0);
      g.restore();
    }
    cx += ws[i];
  });
  g.restore();
  return total;
}
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// подпись с выноской к точке (ax, ay)
function label(g, ax, ay, s, lt, t0, t1, o = {}) {
  const a = Math.min(eo(seg(lt, t0, t0 + .4)), 1 - ss(seg(lt, t1 - .3, t1)));
  if (a <= 0) return;
  const dx = o.dx === undefined ? 120 : o.dx, dy = o.dy === undefined ? -90 : o.dy;
  const p = eo(seg(lt, t0, t0 + .45));
  const ex = ax + dx * p, ey = ay + dy * p;
  g.save(); g.globalAlpha = a;
  g.strokeStyle = o.color || C.y; g.lineWidth = 3;
  g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex, ey); g.stroke();
  g.fillStyle = o.color || C.y; g.beginPath(); g.arc(ax, ay, 7, 0, 7); g.fill();
  const pulse = (lt - t0) % 1.6 / 1.6;
  g.globalAlpha = a * (1 - pulse) * .8; g.lineWidth = 2; g.beginPath(); g.arc(ax, ay, 7 + pulse * 22, 0, 7); g.stroke();
  g.globalAlpha = a;
  g.font = font(o.size || 34, 600);
  const tw = g.measureText(s).width, pad = 16, hh = (o.size || 34) + 20;
  const bx = dx >= 0 ? ex : ex - tw - pad * 2, by = ey - hh / 2;
  const reveal = eo(seg(lt, t0 + .25, t0 + .7));
  g.fillStyle = 'rgba(6,14,28,.78)'; rrect(g, bx, by, (tw + pad * 2) * reveal, hh, 8); g.fill();
  g.strokeStyle = 'rgba(255,200,61,.55)'; g.lineWidth = 1.5; rrect(g, bx, by, (tw + pad * 2) * reveal, hh, 8); g.stroke();
  g.save(); rrect(g, bx, by, (tw + pad * 2) * reveal, hh, 8); g.clip();
  g.fillStyle = C.ink; g.textBaseline = 'middle'; g.fillText(s, bx + pad, ey + 1); g.restore();
  g.restore();
}
function credit(g, s, a) {
  g.save(); g.globalAlpha = a * .85; g.font = font(20, 400); g.textAlign = 'right';
  g.fillStyle = 'rgba(0,0,0,.45)'; const w = g.measureText(s).width;
  rrect(g, W - w - 44, H - 52, w + 24, 32, 6); g.fill();
  g.fillStyle = '#cfd8e8'; g.fillText(s, W - 32, H - 30); g.restore();
}
// крупная плашка главы слева снизу
function chapterCard(g, title, sub, lt, d) {
  const a = Math.min(eo(seg(lt, .1, .6)), 1 - ss(seg(lt, d - .4, d)));
  if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  const x = 120, y = H - 210;
  g.fillStyle = C.y; g.fillRect(x, y - 54, 10 * eo(seg(lt, 0, .5)), 120);
  g.restore();
  kinetic(g, title, x + 36, y + 10, lt, .15, d, { size: 70, weight: 700 });
  if (sub) txt(g, sub, x + 38, y + 58, { size: 30, weight: 400, color: C.dim, alpha: a * eo(seg(lt, .5, 1)) });
}
function glow(g, x, y, r, color, a = 1) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.save(); g.globalAlpha *= a; g.globalCompositeOperation = 'lighter'; g.fillStyle = gr;
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore();
}
function hexa(c, a) { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }
function arrow(g, x1, y1, x2, y2, p, color = C.y, w = 6) {
  if (p <= 0) return;
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p);
  g.save(); g.strokeStyle = color; g.fillStyle = color; g.lineWidth = w;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x, y); g.stroke();
  const an = Math.atan2(y2 - y1, x2 - x1), hs = w * 3.2;
  g.beginPath(); g.moveTo(x + Math.cos(an) * hs * .6, y + Math.sin(an) * hs * .6);
  g.lineTo(x - Math.cos(an - .5) * hs, y - Math.sin(an - .5) * hs);
  g.lineTo(x - Math.cos(an + .5) * hs, y - Math.sin(an + .5) * hs); g.closePath(); g.fill();
  g.restore();
}
// сферка с объёмом
function ball(g, x, y, r, c0, c1, c2) {
  const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
  gr.addColorStop(0, c0); gr.addColorStop(.55, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
}
// фон «схемы»: тёмный градиент + сетка, сдвигается с камерой
function blueprint(g, lt, o = {}) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a1a33'); gr.addColorStop(1, '#050b17');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const step = 80, ox = (o.ox || 0) + lt * (o.vx || 6), oy = (o.oy || 0) + lt * (o.vy || 3);
  g.save(); g.strokeStyle = 'rgba(80,140,220,.07)'; g.lineWidth = 1; g.beginPath();
  for (let x = -step + (-(ox % step)); x < W + step; x += step) { g.moveTo(x, 0); g.lineTo(x, H); }
  for (let y = -step + (-(oy % step)); y < H + step; y += step) { g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke(); g.restore();
  if (o.glow) glow(g, W * (o.gx || .5), H * (o.gy || .5), 900, o.glow, .35);
}

// Страховка: отрицательный радиус (из-за пружинящих easing) не должен ронять рендер.
(() => { const P = CanvasRenderingContext2D.prototype, A = P.arc, E = P.ellipse;
  P.arc = function (x, y, r, ...a) { return A.call(this, x, y, Math.max(0, r), ...a); };
  P.ellipse = function (x, y, rx, ry, ...a) { return E.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...a); }; })();

// Вставки живых фото поверх таймлайна блока (сцены под ними идут своим чередом).
// SEG.inserts: { t0, t1, src, cam?, opt?, cap?, labels?, card?: [x, y, w, h], cardCap? }
function drawInserts(t) {
  for (const ins of (window.SEG.inserts || [])) {
    const lt = t - ins.t0, d = ins.t1 - ins.t0; if (lt < 0 || lt > d) continue;
    const fi = ins.fi === undefined ? .35 : ins.fi, fo = ins.fo === undefined ? .35 : ins.fo;
    const a = Math.min(fi ? clamp(lt / fi) : 1, fo ? clamp((d - lt) / fo) : 1);
    if (ins.grid) { drawGrid(lt, d, a, ins); continue; }
    if (ins.card) { const [x, y, w, h] = ins.card; resetCtx(ctx); photoCard(ctx, IMG[ins.src], x, y, w, h, a, ins.cardCap); continue; }
    const s = Object.assign({ d, trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.15, .5, .45, 0] } }, ins);
    resetCtx(bctx); bctx.fillStyle = C.bg; bctx.fillRect(0, 0, W, H);
    if (ins.fit) { // фото целиком (не обрезая) на тёмном фоне — для вертикальных и «тесных» снимков
      const im = IMG[ins.src]; blueprint(bctx, lt, { glow: '#13305a' });
      const sc = Math.min((W - 160) / im.width, (H - 200) / im.height) * (1 + .04 * clamp(lt / d)), w = im.width * sc, h = im.height * sc;
      bctx.save(); bctx.shadowColor = 'rgba(0,0,0,.6)'; bctx.shadowBlur = 40; bctx.drawImage(im, W / 2 - w / 2, H / 2 - 30 - h / 2, w, h); bctx.restore();
    } else if (ins.vid) SCENES.video(bctx, lt, Object.assign({ cam: { from: [1.0, .5, .5, 0], to: [1.06, .5, .5, 0] } }, ins, { d }));
    else SCENES.photo(bctx, lt, s);
    if (ins.mix) { // фото фоном под текстовой сценой: тёмный фон сцены заменяется фото, светлый текст остаётся
      bctx.fillStyle = `rgba(2,6,14,${ins.mix === true ? .5 : ins.mix})`; bctx.fillRect(0, 0, W, H);
      bctx.globalCompositeOperation = 'lighten'; bctx.drawImage(canvas, 0, 0); bctx.globalCompositeOperation = 'source-over'; }
    if (ins.cap) caption(bctx, ins.cap, lt, .3, d + 1);
    resetCtx(ctx); ctx.globalAlpha = ss(a); ctx.drawImage(buf, 0, 0); ctx.globalAlpha = 1;
  }
}

// Коллаж 2×2 из живых фото (каждое кадрируется по центру, появляются по очереди)
function drawGrid(lt, d, a, ins) {
  resetCtx(bctx); bctx.fillStyle = '#050b17'; bctx.fillRect(0, 0, W, H);
  const gap = 14, cw = (W - gap * 3) / 2, ch = (H - gap * 3) / 2;
  ins.grid.forEach(([src, cap], i) => {
    const im = IMG[src]; if (!im) return; const x = gap + (i % 2) * (cw + gap), y = gap + Math.floor(i / 2) * (ch + gap);
    const ia = eo(seg(lt, i * (ins.step || .5), i * (ins.step || .5) + .4)); if (ia <= 0) return;
    const z = 1.04 + .06 * clamp(lt / d), sc = Math.max(cw / im.width, ch / im.height) * z;
    bctx.save(); bctx.globalAlpha = ia; bctx.beginPath(); bctx.rect(x, y, cw, ch); bctx.clip();
    bctx.drawImage(im, x + cw / 2 - im.width * sc / 2, y + ch / 2 - im.height * sc / 2, im.width * sc, im.height * sc); bctx.restore();
    if (cap) badge(bctx, cap, x + cw / 2, y + ch - 50, ia, { size: 34, bg: 'rgba(4,10,22,.85)', color: '#fff' });
  });
  resetCtx(ctx); ctx.globalAlpha = ss(a); ctx.drawImage(buf, 0, 0); ctx.globalAlpha = 1;
}

// Подгонка старой анимации под новую озвучку: WARP[блок] = [[новое_t, старое_t], ...] (tools/warp_js.py)
function warpT(t) {
  const seg = new URLSearchParams(location.search).get('seg'); const m = (typeof WARP !== 'undefined' ? WARP : {})[seg]; if (!m || !m.length) return t;
  if (t <= m[0][0]) return m[0][1] + (t - m[0][0]);
  for (let i = 1; i < m.length; i++) if (t <= m[i][0]) { const [a0, b0] = m[i - 1], [a1, b1] = m[i]; return b0 + (t - a0) * (b1 - b0) / Math.max(1e-6, a1 - a0); }
  const [a, b] = m[m.length - 1]; return b + (t - a);
}
