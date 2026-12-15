// Базовые сцены: фото, видео, текст + сцены блоков 01-02.
const SCENES = {};

// --- фото с движением камеры, подписями и наложениями ---
SCENES.photo = (g, lt, s) => {
  const im = IMG[s.src];
  const P = drawMedia(g, im, im.width, im.height, lt, s.d + (s.trans || 0), s.cam, s.opt || {});
  // подписи на фото — плашкой сверху, без выносок-указателей (выноска часто «мажет» мимо объекта)
  (s.labels || []).forEach(L => { const t1 = L.t1 === undefined ? s.d + 1 : L.t1; const a = Math.min(eo(seg(lt, L.t0, L.t0 + .4)), 1 - seg(lt, t1 - .3, t1));
    if (a > 0) badge(g, L.text, W / 2, 120, a, { size: 44, bg: 'rgba(4,10,22,.85)', color: '#fff' }); });
  if (s.fx) s.fx(g, lt, s, P);
  if (s.chapter) chapterCard(g, s.chapter[0], s.chapter[1], lt, s.chapter[2] || 4);
};
SCENES.video = (g, lt, s) => {
  const v = VID[s.src];
  const P = drawMedia(g, v, v.videoWidth, v.videoHeight, lt, s.d + (s.trans || 0), s.cam, s.opt || {});
  (s.labels || []).forEach(L => { const [x, y] = P(L.u, L.v); label(g, x, y, L.text, lt, L.t0, L.t1 === undefined ? s.d + 1 : L.t1, L); });
  if (s.fx) s.fx(g, lt, s, P);
};
// --- текстовая карточка на тёмном фоне ---
SCENES.text = (g, lt, s) => {
  blueprint(g, lt, { glow: s.glow || '#16345f' });
  (s.lines || []).forEach(L => kinetic(g, L.s, W / 2, L.y || H / 2 + 30, lt, L.t0 || 0, L.t1 === undefined ? s.d + 1 : L.t1,
    { size: L.size || 110, color: L.color, align: 'center', weight: L.weight || 700, spacing: L.spacing }));
  if (s.fx) s.fx(g, lt, s);
};
SCENES.custom = (g, lt, s, t) => s.fn(g, lt, s, t);

// ---------- общие пиктограммы ----------
function iconBulb(g, x, y, r, on) {
  g.save(); g.translate(x, y);
  if (on > 0) { glow(g, 0, -r * .2, r * 4.5, `rgba(255,205,90,${.9 * on})`); glow(g, 0, -r * .2, r * 1.6, `rgba(255,240,200,${on})`); }
  g.lineWidth = r * .09; g.strokeStyle = on > .3 ? '#fff4cc' : '#c9d4e6';
  g.fillStyle = on > 0 ? `rgba(255,220,130,${.25 + .55 * on})` : 'rgba(150,170,200,.12)';
  g.beginPath(); g.arc(0, -r * .25, r, Math.PI * .78, Math.PI * 2.22); g.lineTo(r * .38, r * .95); g.lineTo(-r * .38, r * .95); g.closePath();
  g.fill(); g.stroke();
  g.fillStyle = '#9aa9bd'; for (let i = 0; i < 3; i++) { rrect(g, -r * .42, r * (1.02 + i * .2), r * .84, r * .14, r * .05); g.fill(); }
  g.strokeStyle = on > 0 ? `rgba(255,${200 + 55 * on},${120 + 120 * on},1)` : '#7f8da3'; g.lineWidth = r * .07;
  g.beginPath(); g.moveTo(-r * .22, r * .9); g.lineTo(-r * .22, r * .1); g.lineTo(-r * .1, -r * .1); g.lineTo(0, r * .1); g.lineTo(r * .1, -r * .1); g.lineTo(r * .22, r * .1); g.lineTo(r * .22, r * .9); g.stroke();
  g.restore();
}
function iconSocket(g, x, y, r) {
  g.save(); g.translate(x, y); g.fillStyle = '#e8edf5'; rrect(g, -r, -r, r * 2, r * 2, r * .35); g.fill();
  g.fillStyle = '#c3ccd9'; g.beginPath(); g.arc(0, 0, r * .72, 0, 7); g.fill();
  g.fillStyle = '#2a3446'; g.beginPath(); g.arc(-r * .3, 0, r * .12, 0, 7); g.arc(r * .3, 0, r * .12, 0, 7); g.fill(); g.restore();
}
function iconPellet(g, x, y, r) {
  g.save(); g.translate(x, y);
  const gr = g.createLinearGradient(-r, 0, r, 0); gr.addColorStop(0, '#2b2b33'); gr.addColorStop(.5, '#6b6b78'); gr.addColorStop(1, '#25252c');
  g.fillStyle = gr; rrect(g, -r * .8, -r, r * 1.6, r * 2, r * .25); g.fill();
  g.fillStyle = '#8a8a99'; g.beginPath(); g.ellipse(0, -r, r * .8, r * .25, 0, 0, 7); g.fill(); g.restore();
}
function iconReactor(g, x, y, r, hot = .6) {
  g.save(); g.translate(x, y);
  glow(g, 0, 0, r * 1.6, `rgba(255,120,60,${.35 * hot})`);
  g.fillStyle = '#7d8aa0'; rrect(g, -r * .55, -r, r * 1.1, r * 2, r * .5); g.fill();
  g.fillStyle = `rgba(255,${110 + 60 * hot},60,.9)`; rrect(g, -r * .32, -r * .45, r * .64, r * .9, r * .12); g.fill();
  g.fillStyle = '#5b667a'; rrect(g, -r * .7, -r * 1.08, r * 1.4, r * .25, r * .1); g.fill(); g.restore();
}
function iconTurbine(g, x, y, r, ang = 0) {
  g.save(); g.translate(x, y); g.fillStyle = '#7d8aa0'; g.strokeStyle = '#c9d4e6'; g.lineWidth = r * .06;
  g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.rotate(ang);
  for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * .5, -r * .2, r * .85, r * .1); g.stroke(); }
  g.fillStyle = '#c9d4e6'; g.beginPath(); g.arc(0, 0, r * .18, 0, 7); g.fill(); g.restore();
}
function iconTower(g, x, y, r) {
  g.save(); g.translate(x, y); g.fillStyle = '#8b98ad';
  g.beginPath(); g.moveTo(-r * .7, r); g.quadraticCurveTo(-r * .3, 0, -r * .45, -r); g.lineTo(r * .45, -r); g.quadraticCurveTo(r * .3, 0, r * .7, r); g.closePath(); g.fill();
  g.restore();
}
function iconPylon(g, x, y, r) {
  g.save(); g.translate(x, y); g.strokeStyle = '#c9d4e6'; g.lineWidth = r * .07;
  g.beginPath(); g.moveTo(-r * .5, r); g.lineTo(0, -r); g.lineTo(r * .5, r); g.moveTo(-r * .7, -r * .55); g.lineTo(r * .7, -r * .55);
  g.moveTo(-r * .55, -r * .1); g.lineTo(r * .55, -r * .1); g.moveTo(-r * .3, r * .3); g.lineTo(r * .3, -r * .1); g.moveTo(r * .3, r * .3); g.lineTo(-r * .3, -r * .1); g.stroke(); g.restore();
}

// ---------- блок 01 ----------
// таймер 72:00:00 поверх кадра; s.tStart — когда появляется, s.tRun — когда начинает идти
function drawTimer(g, lt, t0, cx, cy, size, speed = 1800) {
  const a = eo(seg(lt, t0, t0 + .5));
  if (a <= 0) return;
  const run = Math.max(0, lt - t0 - .6) * speed; // секунд таймера
  const rem = Math.max(0, 72 * 3600 - run);
  const hh = String(Math.floor(rem / 3600)).padStart(2, '0'), mm = String(Math.floor(rem % 3600 / 60)).padStart(2, '0'), sc = String(Math.floor(rem % 60)).padStart(2, '0');
  g.save(); g.globalAlpha = a;
  g.translate(cx, cy); const z = lerp(1.3, 1, eo(seg(lt, t0, t0 + .6))); g.scale(z, z);
  g.font = font(size, 700); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(4,10,22,.55)'; const w = g.measureText('00:00:00').width;
  rrect(g, -w / 2 - 40, -size * .7, w + 80, size * 1.4, 18); g.fill();
  g.strokeStyle = 'rgba(255,200,61,.6)'; g.lineWidth = 3; g.stroke();
  g.shadowColor = 'rgba(255,190,60,.8)'; g.shadowBlur = 30; g.fillStyle = C.y;
  g.fillText(`${hh}:${mm}:${sc}`, 0, 4);
  g.restore();
}

SCENES.blackout = (g, lt, s) => {
  // ночная станция; к s.cut свет «вырубается» с миганием
  const im = IMG[s.src];
  const cut = s.cut;
  let lum = 1;
  if (lt > cut) { const k = lt - cut; lum = k < .5 ? ([1, .15, .8, .05, .5, 0][Math.floor(k / .085)] ?? 0) : 0; }
  drawMedia(g, im, im.width, im.height, lt, s.d + .5, s.cam, { filter: `contrast(1.1) saturate(.85) brightness(${.35 + .65 * lum})` });
  g.fillStyle = `rgba(2,5,12,${(1 - lum) * .82})`; g.fillRect(0, 0, W, H);
  if (lum < 1) { // красный аварийный отсвет
    const pulse = .5 + .5 * Math.sin((lt - cut) * 7);
    g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,40,40,${.35 * pulse * (1 - lum)})`; g.fillRect(0, 0, W, H); g.restore();
  }
  if (s.fx) s.fx(g, lt, s);
};

SCENES.channel = (g, lt, s) => {
  // логотип «Лампочка»: лампа зажигается, название, кнопка «Подписаться» с кликом, на «поехали» — влёт в лампу
  const k = s.k; // {on, title, sub, click, go}
  blueprint(g, lt, { glow: '#2a2a10', vx: 0, vy: 0 });
  const goP = k.go === undefined ? 0 : ei(seg(lt, k.go, s.d + .4));
  g.save(); g.translate(W / 2, H / 2); g.scale(1 + goP * 9, 1 + goP * 9); g.translate(-W / 2, -H / 2);
  const flick = lt < k.on ? 0 : lt < k.on + .35 ? ([.2, 0, .7, .1, 1][Math.floor((lt - k.on) / .07)] ?? 1) : 1;
  const bx = W / 2 - 330, by = H / 2 - 40;
  iconBulb(g, bx, by, 120, flick);
  kinetic(g, 'ЛАМПОЧКА', bx + 190, by + 60, lt, k.title, undefined, { size: 150, weight: 700, color: '#fff3d0', spacing: 6 });
  const subA = eo(seg(lt, k.sub, k.sub + .4));
  if (subA > 0) {
    const bw = 470, bh = 92, x0 = bx + 200, y0 = by + 120;
    const pressed = lt > k.click && lt < k.click + .18;
    const done = lt > k.click;
    g.save(); g.globalAlpha = subA; g.translate(x0 + bw / 2, y0 + bh / 2); const sc = pressed ? .94 : lerp(.8, 1, back(seg(lt, k.sub, k.sub + .5))); g.scale(sc, sc);
    g.fillStyle = done ? '#3a4458' : '#e8312f'; rrect(g, -bw / 2, -bh / 2, bw, bh, 46); g.fill();
    g.fillStyle = '#fff'; g.font = font(44, 700); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(done ? 'ВЫ ПОДПИСАНЫ ✓' : 'ПОДПИСАТЬСЯ', 0, 2); g.restore();
    // курсор
    const cp = eo(seg(lt, k.sub + .2, k.click));
    const cx = lerp(x0 + bw + 260, x0 + bw * .62, cp), cy = lerp(y0 + 260, y0 + bh * .62, cp);
    g.save(); g.globalAlpha = subA * (1 - seg(lt, k.click + .6, k.click + 1)); g.translate(cx, cy); g.scale(pressed ? .85 : 1, pressed ? .85 : 1);
    g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 46); g.lineTo(12, 35); g.lineTo(22, 56); g.lineTo(30, 52); g.lineTo(20, 32); g.lineTo(36, 32); g.closePath(); g.fill(); g.stroke(); g.restore();
    if (lt > k.click && lt < k.click + .6) { const p = (lt - k.click) / .6; g.save(); g.globalAlpha = 1 - p; g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(x0 + bw * .62, y0 + bh * .62, 20 + p * 70, 0, 7); g.stroke(); g.restore(); }
  }
  g.restore();
  if (goP > 0) { g.fillStyle = `rgba(255,236,190,${ss(seg(lt, k.go + .25, s.d + .3))})`; g.fillRect(0, 0, W, H); }
};

// ---------- блок 02 ----------
SCENES.route = (g, lt, s) => {
  // путь «таблетка → реактор → турбина → ЛЭП → розетка»
  blueprint(g, lt, { glow: '#13305a' });
  const pts = [[260, 600], [640, 470], [1000, 620], [1340, 470], [1680, 600]];
  const names = ['таблетка урана', 'реактор', 'турбина', 'ЛЭП', 'розетка'];
  const T = s.k.start, step = s.k.step;
  for (let i = 0; i < pts.length - 1; i++) {
    const p = eio(seg(lt, T + i * step + .3, T + (i + 1) * step));
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    g.save(); g.setLineDash([4, 14]); g.strokeStyle = 'rgba(160,190,230,.35)'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
    if (p > 0) { g.save(); g.strokeStyle = C.y; g.lineWidth = 6; g.shadowColor = C.y; g.shadowBlur = 16; g.beginPath(); g.moveTo(x1, y1); g.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); g.stroke(); g.restore();
      if (p < 1) glow(g, lerp(x1, x2, p), lerp(y1, y2, p), 60, 'rgba(255,220,120,.9)'); }
  }
  pts.forEach(([x, y], i) => {
    const a = back(seg(lt, T + i * step, T + i * step + .5));
    if (a <= 0) return;
    g.save(); g.translate(x, y); g.scale(a, a);
    g.fillStyle = 'rgba(14,32,60,.92)'; g.beginPath(); g.arc(0, 0, 92, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,200,61,.7)'; g.lineWidth = 3; g.stroke();
    [() => iconPellet(g, 0, 0, 34), () => iconReactor(g, 0, 0, 44), () => iconTurbine(g, 0, 0, 46, lt * 3), () => iconPylon(g, 0, 0, 46), () => iconSocket(g, 0, 0, 40)][i]();
    g.restore();
    txt(g, names[i], x, y + 140, { size: 34, align: 'center', alpha: eo(seg(lt, T + i * step + .2, T + i * step + .6)) });
  });
  if (s.fx) s.fx(g, lt, s);
};

SCENES.chips = (g, lt, s) => {
  // список тем ролика: чипы появляются по одному
  if (s.bg) { const im = IMG[s.bg]; drawMedia(g, im, im.width, im.height, lt, s.d + .5, s.cam, { dark: .62, filter: 'blur(3px) saturate(.7)' }); }
  else blueprint(g, lt);
  const items = s.items; const n = items.length;
  items.forEach((it, i) => {
    const a = back(seg(lt, it.t, it.t + .45));
    if (a <= 0) return;
    const col = i % 3, row = Math.floor(i / 3);
    const cols = Math.min(3, n - row * 3);
    const x = W / 2 + (col - (cols - 1) / 2) * 520, y = 400 + row * 230;
    g.save(); g.translate(x, y); g.scale(a, a);
    g.fillStyle = 'rgba(10,24,48,.9)'; rrect(g, -230, -70, 460, 140, 22); g.fill();
    g.strokeStyle = it.color || 'rgba(255,200,61,.7)'; g.lineWidth = 3; g.stroke();
    g.font = font(48, 700); g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(it.s, 0, 2);
    g.restore();
  });
  if (s.fx) s.fx(g, lt, s);
};

// ---------- общие хелперы для схем ----------
// фото-карточка с подписью: x,y — центр
function photoCard(g, im, x, y, w, h, a, cap, o = {}) {
  if (a <= 0 || !im) return;
  g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(o.rot || 0); const s = lerp(.85, 1, back(a)); g.scale(s, s);
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.fillStyle = '#0d1a30'; rrect(g, -w / 2 - 10, -h / 2 - 10, w + 20, h + 20 + (cap ? 56 : 0), 14); g.fill();
  g.shadowBlur = 0;
  const sc = Math.max(w / im.width, h / im.height), iw = im.width * sc, ih = im.height * sc;
  g.save(); rrect(g, -w / 2, -h / 2, w, h, 8); g.clip(); g.filter = o.filter || 'contrast(1.05) saturate(.9)';
  g.drawImage(im, -iw / 2 + (o.ox || 0) * iw, -ih / 2 + (o.oy || 0) * ih, iw, ih); g.restore();
  if (cap) { g.font = font(32, 600); g.fillStyle = o.capColor || C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(cap, 0, h / 2 + 30); }
  g.restore();
}
// бейдж-плашка с текстом
function badge(g, s, x, y, a, o = {}) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); const sc = lerp(.7, 1, back(clamp(a))); g.scale(sc, sc);
  g.font = font(o.size || 44, 700); const tw = g.measureText(s).width, h = (o.size || 44) * 1.8;
  g.fillStyle = o.bg || C.y; rrect(g, -tw / 2 - 34, -h / 2, tw + 68, h, h / 2); g.fill();
  g.fillStyle = o.color || '#1a1300'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 3); g.restore();
}
// архивная плёнка: тёплый тон, мерцание, царапины
function filmFX(g, lt) {
  const r = rng(Math.floor(lt * 24) + 7);
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(200,150,80,.35)'; g.fillRect(0, 0, W, H); g.restore();
  g.fillStyle = `rgba(0,0,0,${.05 + r() * .06})`; g.fillRect(0, 0, W, H);
  g.save(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1.5;
  for (let i = 0; i < 2; i++) { const x = r() * W; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + r() * 6 - 3, H); g.stroke(); } g.restore();
}

// вода с волнистой поверхностью
function waterFill(g, x, y, w, h, lt, a = 1) {
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgba(40,140,255,.55)'); gr.addColorStop(1, 'rgba(10,60,160,.75)');
  g.save(); g.globalAlpha *= a; g.fillStyle = gr; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y);
  for (let i = 0; i <= 40; i++) { const xx = x + w * i / 40; g.lineTo(xx, y + Math.sin(i * .8 + lt * 3) * 4); }
  g.lineTo(x + w, y + h); g.closePath(); g.fill(); g.restore();
}
