// Общие схемы для блоков 07–18: схема всей станции, камера по ключам, карточки, графики.

// ---------- камера по ключевым кадрам ----------
// keys: [[t, x, y, z], ...] — x,y центр кадра в координатах схемы, z — масштаб
function camAt(lt, keys) {
  if (lt <= keys[0][0]) return keys[0].slice(1);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (lt < b[0]) { const hold = a[4] || 0; const k = eio(seg(lt, a[0] + hold, b[0])); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; }
  }
  return keys[keys.length - 1].slice(1);
}
function applyCam(g, c) { g.translate(W / 2, H / 2); g.scale(c[2], c[2]); g.translate(-c[0], -c[1]); }
// мировые координаты -> экранные при камере c
const w2s = (c, x, y) => [W / 2 + (x - c[0]) * c[2], H / 2 + (y - c[1]) * c[2]];

// ---------- трубы с бегущим потоком ----------
function pipe(g, pts, col, w, lt, o = {}) {
  const a = o.a === undefined ? 1 : o.a; if (a <= 0) return;
  g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); };
  path(); g.strokeStyle = 'rgba(8,16,32,.9)'; g.lineWidth = w + 8; g.stroke();
  path(); g.strokeStyle = hexa(col, o.dim ? .35 : .85); g.lineWidth = w; g.stroke();
  const flow = o.flow === undefined ? 1 : o.flow;
  if (flow > 0) {
    path(); g.setLineDash([w * 1.4, w * 2.2]); g.lineDashOffset = -lt * (o.speed || 120) * flow;
    g.strokeStyle = `rgba(255,255,255,${.55 * flow})`; g.lineWidth = w * .42; g.stroke();
  }
  if (o.glow) { path(); g.setLineDash([]); g.shadowColor = col; g.shadowBlur = 30 * o.glow; g.strokeStyle = hexa(col, .5 * o.glow); g.lineWidth = w; g.stroke(); }
  g.restore();
}

// ---------- схема станции ----------
// мир ≈ 3300 x 1500; земля y = 1300
const PL = {
  vessel: [470, 930], pzr: [640, 690], sg: [860, 830], pump: [800, 1080],
  hp: [1420, 990], msr: [1560, 800], lp: [[1720, 990], [1900, 990], [2080, 990]], gen: [2270, 990],
  cond: [1660, 1120, 470, 100], tower: [2780, 1300], trafo: [2470, 1180], diesel: [1205, 1300],
};
// st: { a:{prim,sec,feed,tert,elec,grid}, flow, heat, dark, rods, hi:{...}, lt }
function plant(g, lt, st = {}) {
  const A = Object.assign({ prim: 1, sec: 1, feed: 1, tert: 1, elec: 1, grid: 1, bld: 1 }, st.a || {});
  const flow = st.flow === undefined ? 1 : st.flow, heat = st.heat === undefined ? 1 : st.heat, hi = st.hi || {};
  const dark = st.dark || 0;
  // земля
  g.fillStyle = '#0b1526'; g.fillRect(-2000, 1300, 7400, 900);
  g.strokeStyle = 'rgba(120,160,220,.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-2000, 1300); g.lineTo(5400, 1300); g.stroke();
  // здания
  g.save(); g.globalAlpha *= A.bld;
  // защитная оболочка: двойная
  const shell = (pad, col, lw) => { g.beginPath(); g.moveTo(180 - pad, 1300); g.lineTo(180 - pad, 640); g.arc(650, 640, 470 + pad, Math.PI, 0); g.lineTo(1120 + pad, 1300);
    g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  g.fillStyle = 'rgba(30,50,80,.35)'; g.beginPath(); g.moveTo(150, 1300); g.lineTo(150, 640); g.arc(650, 640, 500, Math.PI, 0); g.lineTo(1150, 1300); g.fill();
  shell(30, hi.shellOut ? C.y : 'rgba(150,175,210,.55)', hi.shellOut ? 10 : 8);
  shell(0, hi.shellIn ? C.y : 'rgba(150,175,210,.4)', hi.shellIn ? 8 : 6);
  // машинный зал
  g.fillStyle = 'rgba(30,50,80,.3)'; rrect(g, 1260, 680, 1110, 620, 10); g.fill();
  g.strokeStyle = 'rgba(150,175,210,.4)'; g.lineWidth = 5; rrect(g, 1260, 680, 1110, 620, 10); g.stroke();
  g.restore();
  // третий контур: конденсатор <-> градирня
  const [cx, cy, cw, ch] = PL.cond;
  pipe(g, [[cx + cw, cy + 70], [2560, cy + 70], [2560, 1250], [2660, 1250]], '#5fb7ff', 22, lt, { a: A.tert, flow, dim: hi.tert === 0 });
  pipe(g, [[2900, 1250], [3000, 1250], [3000, 1275], [cx + cw - 30, 1275], [cx + cw - 30, cy + ch]], '#2f7fd0', 22, lt, { a: A.tert, flow, dim: hi.tert === 0 });
  // ЛЭП (за градирней)
  { const [trx, try_] = PL.trafo; pipe(g, [[trx + 60, try_ - 20], [2620, try_ - 20], [2620, 980], [3150, 945], [3500, 945], [3850, 945], [4300, 945]], C.y, 10, lt, { a: A.grid * A.elec, flow: flow * A.grid, glow: hi.grid ? 1 : .3, speed: 260 }); }
  // градирня
  g.save(); g.globalAlpha *= A.tert;
  const [tx, ty] = PL.tower;
  const tg = g.createLinearGradient(tx - 260, 0, tx + 260, 0); tg.addColorStop(0, '#6f7c90'); tg.addColorStop(.5, '#aab6c8'); tg.addColorStop(1, '#5d697c');
  g.fillStyle = tg; g.beginPath(); g.moveTo(tx - 250, ty); g.quadraticCurveTo(tx - 120, ty - 420, tx - 150, ty - 700); g.lineTo(tx + 150, ty - 700); g.quadraticCurveTo(tx + 120, ty - 420, tx + 250, ty); g.closePath(); g.fill();
  if (hi.tower) { g.strokeStyle = C.y; g.lineWidth = 8; g.stroke(); }
  // пар над градирней
  if ((st.plume === undefined ? 1 : st.plume) > 0) { const R = rng(5); for (let i = 0; i < 16; i++) { const ph = (lt * .12 + i / 16) % 1; const x = tx + (R() - .5) * 200 + ph * 260, y = ty - 720 - ph * 520, r = 90 + ph * 160;
    g.fillStyle = `rgba(235,240,248,${.22 * (1 - ph) * (st.plume === undefined ? 1 : st.plume)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  g.restore();
  // ЛЭП
  g.save(); g.globalAlpha *= A.grid;
  [3150, 3500, 3850].forEach(x => iconPylonW(g, x, 1300, 1));
  g.restore();
  // первый контур
  const [vx, vy] = PL.vessel, [sx, sy] = PL.sg, [px, py] = PL.pump, [zx, zy] = PL.pzr;
  const primCol = hi.prim === 0 ? '#7a4a40' : '#ff5a3d';
  pipe(g, [[vx + 60, vy - 80], [sx - 150, vy - 80], [sx - 150, sy]], primCol, 30, lt, { a: A.prim, flow: flow * (st.primFlow === undefined ? 1 : st.primFlow), glow: hi.prim ? 1 : 0, speed: 160 });
  pipe(g, [[sx + 150, sy], [sx + 190, sy], [sx + 190, py], [px + 40, py]], '#e04a3a', 30, lt, { a: A.prim, flow: flow * (st.primFlow === undefined ? 1 : st.primFlow), glow: hi.prim ? 1 : 0, speed: 160 });
  pipe(g, [[px - 40, py], [vx + 60, py], [vx + 60, vy + 70]], '#d84436', 30, lt, { a: A.prim, flow: flow * (st.primFlow === undefined ? 1 : st.primFlow), glow: hi.prim ? 1 : 0, speed: 160 });
  pipe(g, [[zx, zy + 140], [zx, vy - 80]], '#ff5a3d', 16, lt, { a: A.prim, flow: 0 });
  // второй контур: пар SG -> турбина
  const steamA = A.sec;
  pipe(g, [[sx, sy - 55], [sx, 560], [1210, 560], [1210, 820], [PL.hp[0], 820], [PL.hp[0], PL.hp[1] - 70]], '#e8eef8', 26, lt, { a: steamA, flow, glow: hi.sec ? 1 : 0, speed: 200 });
  pipe(g, [[PL.hp[0] + 60, PL.hp[1] - 60], [PL.hp[0] + 60, PL.msr[1]], [PL.msr[0] - 60, PL.msr[1]]], '#e8eef8', 20, lt, { a: steamA, flow, glow: hi.sec ? 1 : 0, speed: 200 });
  pipe(g, [[PL.msr[0] + 60, PL.msr[1]], [2080, PL.msr[1]], [2080, PL.lp[2][1] - 80]], '#e8eef8', 20, lt, { a: steamA, flow, glow: hi.sec ? 1 : 0, speed: 200 });
  pipe(g, [[1720, PL.msr[1]], [1720, PL.lp[0][1] - 80]], '#e8eef8', 20, lt, { a: steamA, flow, glow: hi.sec ? 1 : 0, speed: 200 });
  pipe(g, [[1900, PL.msr[1]], [1900, PL.lp[1][1] - 80]], '#e8eef8', 20, lt, { a: steamA, flow, glow: hi.sec ? 1 : 0, speed: 200 });
  // питательная вода: конденсатор -> SG
  pipe(g, [[cx, cy + 60], [1300, cy + 60], [1300, 1210], [sx + 40, 1210], [sx + 40, sy + 55]], '#3d9bff', 20, lt, { a: A.feed, flow, glow: hi.feed ? 1 : 0, speed: 140 });
  // корпус реактора
  g.save(); g.globalAlpha *= A.prim;
  const vg = g.createLinearGradient(vx - 70, 0, vx + 70, 0); vg.addColorStop(0, '#4f5b6e'); vg.addColorStop(.5, '#9aa9bd'); vg.addColorStop(1, '#465163');
  g.fillStyle = vg; rrect(g, vx - 70, vy - 200, 140, 400, 60); g.fill();
  if (hi.vessel) { g.strokeStyle = C.y; g.lineWidth = 8; rrect(g, vx - 70, vy - 200, 140, 400, 60); g.stroke(); }
  g.fillStyle = `rgba(255,${100 + 80 * heat},50,${.35 + .6 * heat})`; rrect(g, vx - 40, vy - 20, 80, 150, 10); g.fill();
  if (heat > 0) glow(g, vx, vy + 55, 160, `rgba(255,130,50,${.5 * heat})`);
  // стержни
  const rd = st.rods === undefined ? 0 : st.rods; g.fillStyle = '#2a2f3a';
  for (let i = -1; i <= 1; i++) { g.fillRect(vx + i * 22 - 5, vy - 260 + rd * 230, 10, 200); }
  g.fillStyle = '#5b667a'; g.fillRect(vx - 50, vy - 280, 100, 40);
  g.restore();
  // компенсатор давления
  g.save(); g.globalAlpha *= A.prim;
  g.fillStyle = '#7d8aa0'; rrect(g, zx - 38, zy - 150, 76, 290, 38); g.fill();
  g.fillStyle = 'rgba(60,150,255,.8)'; rrect(g, zx - 28, zy - 10, 56, 140, 20); g.fill();
  g.fillStyle = 'rgba(235,240,250,.55)'; rrect(g, zx - 28, zy - 140, 56, 126, 20); g.fill();
  if (hi.pzr) { g.strokeStyle = C.y; g.lineWidth = 7; rrect(g, zx - 38, zy - 150, 76, 290, 38); g.stroke(); }
  g.restore();
  // парогенератор (горизонтальный)
  g.save(); g.globalAlpha *= A.prim;
  const sgg = g.createLinearGradient(0, sy - 60, 0, sy + 60); sgg.addColorStop(0, '#a8b4c6'); sgg.addColorStop(1, '#5d6a7e');
  g.fillStyle = sgg; rrect(g, sx - 160, sy - 60, 320, 120, 60); g.fill();
  if (hi.sg) { g.strokeStyle = C.y; g.lineWidth = 8; rrect(g, sx - 160, sy - 60, 320, 120, 60); g.stroke(); }
  g.restore();
  // ГЦН
  g.save(); g.globalAlpha *= A.prim; g.translate(px, py);
  g.fillStyle = '#8492a8'; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill();
  g.rotate(lt * 8 * flow * (st.primFlow === undefined ? 1 : st.primFlow)); g.strokeStyle = '#1b2434'; g.lineWidth = 7;
  for (let i = 0; i < 3; i++) { g.rotate(Math.PI * 2 / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(32, 0); g.stroke(); }
  if (hi.pump) { g.strokeStyle = C.y; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 54, 0, 7); g.stroke(); }
  g.restore();
  // турбина: ЦВД + СПП + 3 ЦНД + генератор на одном валу
  const spin = lt * 12 * flow;
  g.save(); g.globalAlpha *= A.sec;
  g.strokeStyle = '#c9d4e6'; g.lineWidth = 10; g.beginPath(); g.moveTo(PL.hp[0] - 80, PL.hp[1]); g.lineTo(PL.gen[0] + 60, PL.gen[1]); g.stroke();
  turbineBody(g, PL.hp[0], PL.hp[1], 70, 120, spin, hi.hp);
  PL.lp.forEach(([x, y]) => turbineBody(g, x, y, 80, 160, spin, hi.lp));
  g.fillStyle = '#7d8aa0'; rrect(g, PL.msr[0] - 60, PL.msr[1] - 50, 120, 100, 18); g.fill();
  if (hi.msr) { g.strokeStyle = C.y; g.lineWidth = 7; rrect(g, PL.msr[0] - 60, PL.msr[1] - 50, 120, 100, 18); g.stroke(); }
  // генератор
  const [gx, gy] = PL.gen; const gg = g.createLinearGradient(0, gy - 70, 0, gy + 70); gg.addColorStop(0, '#c9a24a'); gg.addColorStop(1, '#7a5f22');
  g.fillStyle = gg; rrect(g, gx - 80, gy - 70, 160, 140, 24); g.fill();
  if (hi.gen) { g.strokeStyle = C.y; g.lineWidth = 8; rrect(g, gx - 80, gy - 70, 160, 140, 24); g.stroke(); }
  g.restore();
  // конденсатор
  g.save(); g.globalAlpha *= A.sec; g.fillStyle = '#4d5a70'; rrect(g, cx, cy, cw, ch, 14); g.fill();
  if (hi.cond) { g.strokeStyle = C.y; g.lineWidth = 8; rrect(g, cx, cy, cw, ch, 14); g.stroke(); }
  g.restore();
  // электричество: генератор -> трансформатор -> ЛЭП
  const [trx, try_] = PL.trafo;
  pipe(g, [[gx + 80, gy], [trx, gy], [trx, try_ - 60]], C.y, 12, lt, { a: A.elec, flow: flow * A.elec, glow: hi.elec ? 1 : .3, speed: 260 });
  g.save(); g.globalAlpha *= A.elec; g.fillStyle = '#6b7890'; rrect(g, trx - 60, try_ - 60, 120, 120, 12); g.fill();
  g.strokeStyle = hi.trafo ? C.y : '#9aa9bd'; g.lineWidth = hi.trafo ? 8 : 4; g.beginPath(); g.arc(trx - 18, try_, 30, 0, 7); g.moveTo(trx + 48, try_); g.arc(trx + 18, try_, 30, 0, 7); g.stroke(); g.restore();
  // дизели
  g.save(); g.globalAlpha *= (st.dieselA === undefined ? 1 : st.dieselA);
  const [dx, dy] = PL.diesel; g.fillStyle = st.dieselOn === 0 ? '#3a3f4a' : '#5d6a7e'; rrect(g, dx - 50, dy - 60, 100, 60, 8); g.fill();
  if (hi.diesel) { g.strokeStyle = C.y; g.lineWidth = 6; rrect(g, dx - 50, dy - 60, 100, 60, 8); g.stroke(); }
  g.restore();
  if (dark > 0) { g.fillStyle = `rgba(2,6,14,${dark})`; g.fillRect(-2000, -800, 7400, 3200); }
}
function turbineBody(g, x, y, w, h, spin, hl) {
  const gr = g.createLinearGradient(0, y - h / 2, 0, y + h / 2); gr.addColorStop(0, '#b7c3d4'); gr.addColorStop(1, '#5a667a');
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - w, y - h * .3); g.lineTo(x + w, y - h / 2); g.lineTo(x + w, y + h / 2); g.lineTo(x - w, y + h * .3); g.closePath(); g.fill();
  g.save(); g.beginPath(); g.moveTo(x - w, y - h * .3); g.lineTo(x + w, y - h / 2); g.lineTo(x + w, y + h / 2); g.lineTo(x - w, y + h * .3); g.closePath(); g.clip();
  g.strokeStyle = 'rgba(30,40,60,.5)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { const xx = x - w + ((i * 2 * w / 8 + spin * 30) % (2 * w)); g.beginPath(); g.moveTo(xx, y - h); g.lineTo(xx, y + h); g.stroke(); }
  g.restore();
  if (hl) { g.strokeStyle = C.y; g.lineWidth = 7; g.beginPath(); g.moveTo(x - w, y - h * .3); g.lineTo(x + w, y - h / 2); g.lineTo(x + w, y + h / 2); g.lineTo(x - w, y + h * .3); g.closePath(); g.stroke(); }
}
function iconPylonW(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#8fa0b8'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(-70, 0); g.lineTo(0, -360); g.lineTo(70, 0); g.moveTo(-110, -300); g.lineTo(110, -300); g.moveTo(-90, -220); g.lineTo(90, -220);
  g.moveTo(-50, -100); g.lineTo(30, -200); g.moveTo(50, -100); g.lineTo(-30, -200); g.stroke(); g.restore();
}

// подпись к точке схемы в экранных координатах
function tag(g, c, x, y, s, lt, t0, t1, o = {}) { const [sx, sy] = w2s(c, x, y); label(g, sx, sy, s, lt, t0, t1, o); }

// ---------- карточки ----------
// fn(g) рисует содержимое в координатах центра карточки
function card(g, x, y, w, h, a, o = {}, fn) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); const s = lerp(.85, 1, back(clamp(a))); g.scale(s, s);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; g.fillStyle = o.bg || 'rgba(10,24,48,.94)'; rrect(g, -w / 2, -h / 2, w, h, 22); g.fill();
  g.shadowBlur = 0; g.strokeStyle = o.border || 'rgba(255,200,61,.6)'; g.lineWidth = 3; g.stroke();
  if (fn) fn(g);
  g.restore();
}
// текст в локальных координатах (для card)
function ltxt(g, s, x, y, size, col = C.ink, weight = 600, align = 'center') { g.font = font(size, weight); g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
// большое число со счётчиком
function bigNum(g, x, y, val, lt, t0, o = {}) {
  const a = eo(seg(lt, t0, t0 + .4)); if (a <= 0) return;
  const p = eo(seg(lt, t0, t0 + (o.dur || 1.2)));
  const v = (o.from || 0) + (val - (o.from || 0)) * p;
  const s = (o.fmt || (v => Math.round(v).toLocaleString('ru-RU')))(v) + (o.unit || '');
  txt(g, s, x, y, { size: o.size || 120, weight: 700, align: o.align || 'center', color: o.color || C.y, alpha: a * (o.alpha === undefined ? 1 : o.alpha) });
}
// плашка-заголовок сверху
function topTitle(g, s, lt, t0, t1, o = {}) { kinetic(g, s, W / 2, o.y || 130, lt, t0, t1, { size: o.size || 70, align: 'center', color: o.color || C.y, spacing: 4 }); }
// подпись снизу (лёгкий субтитр-акцент)
function caption(g, s, lt, t0, t1, o = {}) {
  const a = Math.min(eo(seg(lt, t0, t0 + .35)), 1 - ss(seg(lt, t1 - .3, t1))); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.font = font(o.size || 44, 600); const w = g.measureText(s).width;
  const y = o.y || H - 120; g.fillStyle = 'rgba(4,10,22,.72)'; rrect(g, W / 2 - w / 2 - 30, y - 42, w + 60, 76, 14); g.fill();
  g.fillStyle = o.color || C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, W / 2, y - 3); g.restore();
}
// перечёркивание
function strike(g, x1, y1, x2, y2, p, col = C.r) { if (p <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = 12; g.lineCap = 'round'; g.shadowColor = col; g.shadowBlur = 20;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); g.stroke(); g.restore(); }
// фото на весь кадр внутри custom-сцены
function photoBg(g, key, lt, d, cam, opt) { const im = IMG[key]; if (!im) { blueprint(g, lt); return () => [0, 0]; } return drawMedia(g, im, im.width, im.height, lt, d, cam, opt || {}); }
// человечек
function person(g, x, y, h, col = '#cfd8e8') {
  g.save(); g.translate(x, y); g.fillStyle = col; const r = h * .12;
  g.beginPath(); g.arc(0, -h + r, r, 0, 7); g.fill(); rrect(g, -h * .14, -h + 2.1 * r, h * .28, h * .45, h * .08); g.fill();
  g.fillRect(-h * .12, -h * .36, h * .09, h * .36); g.fillRect(h * .03, -h * .36, h * .09, h * .36); g.restore();
}
// пузырьки кипения в области
function bubbles(g, x, y, w, h, lt, n, seed = 1, a = 1) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) { const bx = x + R() * w, sp = 60 + R() * 120, ph = R(); const yy = y + h - ((lt * sp + ph * h) % h); const r = 4 + R() * 8;
    g.save(); g.globalAlpha *= a * .8; g.strokeStyle = 'rgba(230,240,255,.9)'; g.lineWidth = 2; g.beginPath(); g.arc(bx + Math.sin(lt * 3 + i) * 5, yy, r, 0, 7); g.stroke(); g.restore(); }
}
// пар (облачка) поднимается
function steamPuffs(g, x, y, w, lt, n, seed = 2, a = 1) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) { const ph = (lt * (.25 + R() * .2) + R()) % 1; const px = x + R() * w + ph * 40, py = y - ph * 260, r = 20 + ph * 50;
    g.fillStyle = `rgba(235,240,248,${.35 * (1 - ph) * a})`; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); }
}
// карта мира точками; lon,lat -> x,y в прямоугольнике
function worldMap(g, x, y, w, h, a = 1, o = {}) {
  const lon0 = o.lon0 === undefined ? -170 : o.lon0, lon1 = o.lon1 === undefined ? 190 : o.lon1, lat0 = o.lat0 === undefined ? 80 : o.lat0, lat1 = o.lat1 === undefined ? -56 : o.lat1;
  const P = (lo, la) => [x + (lo - lon0) / (lon1 - lon0) * w, y + (la - lat0) / (lat1 - lat0) * h];
  g.save(); g.globalAlpha *= a; g.fillStyle = o.col || 'rgba(120,160,220,.45)';
  const r = (w / (lon1 - lon0)) * .62;
  WORLD_DOTS.forEach(([lo, la]) => { const [px, py] = P(lo, la); if (px < -20 || px > W + 20 || py < -20 || py > H + 20) return; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); });
  g.restore();
  return P;
}
