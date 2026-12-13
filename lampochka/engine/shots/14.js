// Блок 14 — безопасность: четыре барьера и пассивная защита
(() => {
const T = TS['14'];
const tt = (i, base) => T[i] - T[base];
function introScene(g, lt) {
  blueprint(g, lt, { glow: '#13305a' });
  kinetic(g, 'БЕЗОПАСНОСТЬ', W / 2, 460, lt, .05, undefined, { size: 150, align: 'center', color: C.y, spacing: 8 });
  txt(g, 'строят как матрёшку', W / 2, 590, { size: 56, align: 'center', alpha: eo(seg(lt, T[1], T[1] + .4)) });
  badge(g, '4 барьера между радиацией и вами', W / 2, 760, eo(seg(lt, T[2], T[2] + .4)), { size: 50 });
}
function barriersScene(g, lt, s) {
  // lt=0 ↔ T[3]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => tt(i, 3);
  const cx = 700, cy = 600;
  const z = lerp(2.2, 1, eio(seg(lt, t(5) - .3, t(7) + .5)));
  g.save(); g.translate(cx, cy); g.scale(z, z);
  const on = [0, t(5), t(6), t(7)];
  const cur = lt < t(5) ? 0 : lt < t(6) ? 1 : lt < t(7) ? 2 : 3;
  // 4: защитная оболочка (двойная)
  const a4 = eo(seg(lt, on[3] - .2, on[3] + .4));
  if (a4 > 0) { g.save(); g.globalAlpha = a4;
    const dbl = eo(seg(lt, t(8), t(8) + .5));
    g.strokeStyle = cur === 3 && lt < t(11) ? C.y : '#9aa9bd'; g.lineWidth = 22; g.beginPath(); g.moveTo(-430, 360); g.lineTo(-430, -40); g.arc(0, -40, 430, Math.PI, 0); g.lineTo(430, 360); g.stroke();
    if (dbl > 0) { g.globalAlpha = a4 * dbl; g.lineWidth = 22; g.strokeStyle = '#c9d4e6'; g.beginPath(); g.moveTo(-500, 360); g.lineTo(-500, -40); g.arc(0, -40, 500, Math.PI, 0); g.lineTo(500, 360); g.stroke(); }
    g.restore(); }
  // 3: корпус реактора и контур
  const a3 = eo(seg(lt, on[2] - .2, on[2] + .4));
  if (a3 > 0) { g.save(); g.globalAlpha = a3; g.strokeStyle = cur === 2 ? C.y : '#7d8aa0'; g.lineWidth = 26; rrect(g, -170, -230, 340, 520, 110); g.stroke();
    g.strokeStyle = 'rgba(255,90,60,.7)'; g.lineWidth = 18; g.beginPath(); g.moveTo(170, -60); g.lineTo(330, -60); g.moveTo(170, 120); g.lineTo(330, 120); g.stroke(); g.restore(); }
  // 2: оболочка твэла
  const a2 = eo(seg(lt, on[1] - .2, on[1] + .4));
  if (a2 > 0) { g.save(); g.globalAlpha = a2; g.strokeStyle = cur === 1 ? C.y : '#b8c4d6'; g.lineWidth = 8; rrect(g, -38, -170, 76, 380, 36); g.stroke(); g.restore(); }
  // 1: таблетки
  for (let i = 0; i < 7; i++) iconPellet(g, 0, -130 + i * 52, 22);
  if (cur === 0) glow(g, 0, 20, 120, 'rgba(255,200,61,.35)');
  g.restore();
  // подписи справа
  const items = [['1', 'таблетка', 'керамика держит продукты деления', 0], ['2', 'трубка твэла', 'герметичная', t(5)], ['3', 'корпус и первый контур', 'сталь', t(6)], ['4', 'защитная оболочка', 'у ВВЭР-1200 — двойная', t(7)]];
  items.forEach(([n, a, b, t0], i) => { const al = eo(seg(lt, t0, t0 + .4)); if (al <= 0) return; const y = 260 + i * 170;
    g.save(); g.globalAlpha = al * (i === cur ? 1 : .55); g.fillStyle = i === cur ? C.y : 'rgba(150,175,210,.6)'; g.beginPath(); g.arc(1310, y - 14, 34, 0, 7); g.fill();
    g.font = font(40, 700); g.fillStyle = '#0d1a30'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 1310, y - 12); g.restore();
    txt(g, a, 1370, y, { size: 46, alpha: al * (i === cur ? 1 : .6) }); txt(g, b, 1370, y + 50, { size: 32, color: C.dim, alpha: al * (i === cur ? 1 : .6) }); });
  // давление изнутри / самолёт снаружи
  const pin = eo(seg(lt, t(9), t(9) + .4)) * (1 - seg(lt, t(10), t(10) + .3));
  if (pin > 0) { for (let i = 0; i < 6; i++) { const an = Math.PI + i * Math.PI / 5; arrow(g, cx + Math.cos(an) * 200, cy - 40 + Math.sin(an) * 200, cx + Math.cos(an) * 380, cy - 40 + Math.sin(an) * 380, pin, C.r, 6); }
    caption(g, 'внутренняя держит давление изнутри', lt, t(9), t(10) + .3, { y: 1010 }); }
  const pl = seg(lt, t(10), t(10) + 1.6);
  if (pl > 0 && lt < t(11)) { const x = lerp(1250, cx + 330, eo(pl)), y = lerp(80, cy - 380, eo(pl));
    g.save(); g.translate(x, y); g.rotate(2.5); g.fillStyle = '#e8eef8'; rrect(g, -90, -14, 180, 28, 14); g.fill(); g.beginPath(); g.moveTo(-10, 0); g.lineTo(-50, -80); g.lineTo(-20, -80); g.lineTo(40, 0); g.lineTo(-20, 80); g.lineTo(-50, 80); g.closePath(); g.fill(); g.restore();
    if (pl >= 1) glow(g, cx + 330, cy - 380, 160, 'rgba(255,200,100,.6)');
    caption(g, 'внешняя — от всего снаружи, вплоть до самолёта', lt, t(10), t(11), { y: 1010 }); }
  if (lt > t(11)) { g.fillStyle = `rgba(4,10,22,${.7 * ss(seg(lt, t(11), t(11) + .4))})`; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) { const a = eo(seg(lt, t(11) + .3 + i * .5, t(11) + .7 + i * .5)); const x = 420 + i * 360;
      g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(14,32,60,.95)'; rrect(g, x - 140, 380, 280, 200, 20); g.fill(); g.strokeStyle = C.y; g.lineWidth = 3; g.stroke(); g.restore();
      txt(g, 'барьер ' + (i + 1), x, 495, { size: 44, align: 'center', alpha: a });
      if (lt > t(12)) { const f = eo(seg(lt, t(12) + .2 + i * .25, t(12) + .5 + i * .25)); strike(g, x - 110, 410, x + 110, 550, f); } }
    txt(g, 'каждый считают так, будто предыдущий уже не выдержал', W / 2, 300, { size: 40, align: 'center', alpha: eo(seg(lt, t(11) + .3, t(11) + .7)) });
    badge(g, 'наружу — только если откажут все четыре сразу', W / 2, 760, eo(seg(lt, t(12) + 1.4, t(12) + 1.9)), { size: 44 }); }
}
function scramScene(g, lt) {
  // lt=0 ↔ T[13]
  blueprint(g, lt, { glow: '#2a1410' });
  const t = i => tt(i, 13);
  kinetic(g, 'АВАРИЙНАЯ ЗАЩИТА', W / 2, 130, lt, t(14), undefined, { size: 80, align: 'center', color: C.r, spacing: 5 });
  const vx = 620, top = 300;
  const drop = eio(ei(seg(lt, t(15), t(15) + .9)));
  // корпус
  g.fillStyle = '#7d8aa0'; rrect(g, vx - 200, top + 120, 400, 620, 120); g.fill(); g.fillStyle = '#0d1a30'; rrect(g, vx - 170, top + 150, 340, 560, 100); g.fill();
  const heat = 1 - drop * .85; g.fillStyle = `rgba(255,${110 + 60 * heat},60,${.3 + .6 * heat})`; rrect(g, vx - 120, top + 380, 240, 260, 16); g.fill(); glow(g, vx, top + 510, 260, `rgba(255,120,50,${.5 * heat})`);
  // электромагниты и стержни
  const mag = 1 - seg(lt, t(15) - .1, t(15));
  for (let i = -2; i <= 2; i++) { const x = vx + i * 50, y = lerp(top - 40, top + 330, drop);
    g.fillStyle = '#2a2f3a'; g.fillRect(x - 12, y, 24, 300); g.strokeStyle = '#9aa9bd'; g.lineWidth = 2; g.strokeRect(x - 12, y, 24, 300);
    g.fillStyle = mag > 0 ? '#c9a24a' : '#5b5340'; rrect(g, x - 22, top - 90, 44, 50, 8); g.fill(); if (mag > 0) glow(g, x, top - 65, 50, `rgba(255,200,61,${.6 * mag})`); }
  const pwr = 1 - seg(lt, t(15) - .1, t(15));
  txt(g, pwr > 0 ? '⚡ питание есть' : 'питание пропало', vx, top - 130, { size: 40, align: 'center', color: pwr > 0 ? C.y : C.r });
  // справа — тезисы
  const R = (s_, t0, y, col) => txt(g, s_, 1100, y, { size: 50, color: col || C.ink, alpha: eo(seg(lt, t0, t0 + .4)) });
  R('стержни падают под своим весом', t(15) + .2, 420); R('за считаные секунды', t(16), 510, C.y);
  R('электричество не нужно', t(17), 640, C.g); R('держат электромагниты', t(18), 730, C.dim);
  R('нет питания — сами падают', t(19), 860, C.r);
}
function decayScene(g, lt) {
  // lt=0 ↔ T[20]
  blueprint(g, lt, { glow: '#2a1410' });
  const t = i => tt(i, 20);
  kinetic(g, 'ТОЛЬКО ПОЛДЕЛА', W / 2, 140, lt, .05, t(21), { size: 80, align: 'center', color: C.y, spacing: 5 });
  const gx = 260, gy = 880, gw = 1400, gh = 520;
  const a = eo(seg(lt, t(21) - .3, t(21) + .2)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.strokeStyle = C.dim; g.lineWidth = 3; g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke();
  txt(g, 'тепло топлива', gx, gy - gh - 30, { size: 34, color: C.dim }); txt(g, 'время после остановки →', gx + gw - 420, gy + 50, { size: 32, color: C.dim });
  const p = eio(seg(lt, t(21), t(21) + 2.5));
  g.strokeStyle = C.o; g.lineWidth = 8; g.shadowColor = C.o; g.shadowBlur = 18; g.beginPath();
  for (let i = 0; i <= 120 * p; i++) { const u = i / 120; const v = .07 * Math.pow(1 + u * 60, -.3) / .08; g.lineTo(gx + u * gw, gy - v * gh); } g.stroke(); g.restore();
  txt(g, '8 %', gx - 16, gy - gh + 10, { size: 26, color: C.dim, align: 'right', shadow: false, alpha: a });
  txt(g, '≈ 6–7 % мощности сразу после остановки', gx + 120, gy - gh * .97, { size: 40, color: C.o, alpha: eo(seg(lt, t(21) + .8, t(21) + 1.2)) });
  badge(g, 'остаточное тепло', gx + gw * .62, gy - gh * .55, eo(seg(lt, t(22), t(22) + .4)), { size: 48, bg: C.o, color: '#1a0a00' });
}
function twoSetsScene(g, lt) {
  // lt=0 ↔ T[25]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => tt(i, 25);
  kinetic(g, 'ДВА НАБОРА ЗАЩИТЫ', W / 2, 140, lt, .05, undefined, { size: 76, align: 'center', color: C.y, spacing: 4 });
  const col = (x, title, sub, items, t0, c) => { const a = eo(seg(lt, t0, t0 + .4)); if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(12,28,54,.94)'; rrect(g, x - 380, 250, 760, 700, 26); g.fill(); g.strokeStyle = c; g.lineWidth = 4; g.stroke(); g.restore();
    txt(g, title, x, 340, { size: 64, align: 'center', color: c, alpha: a });
    items.forEach((w, i) => { const [nm, need] = Array.isArray(w) ? w : [w]; const ia = eo(seg(lt, t0 + .6 + i * .5, t0 + 1 + i * .5));
      txt(g, '• ' + nm, x - 300, 470 + i * 90, { size: 44, alpha: ia }); if (need) txt(g, need, x + 330, 470 + i * 90, { size: 36, align: 'right', color: C.o, alpha: ia }); });
    if (sub) badge(g, sub, x, 860, eo(seg(lt, t(28), t(28) + .4)), { size: 40, bg: C.g, color: '#062a14' }); };
  col(520, 'АКТИВНЫЙ', null, [['насосы', 'нужен ток'], ['дизели', 'нужен ток'], ['операторы', 'нужен человек']], t(26), C.b);
  col(1400, 'ПАССИВНЫЙ', 'ни тока, ни оператора', ['гидроёмкости', 'пассивный отвод тепла', 'рекомбинаторы водорода'], t(27), C.g);
}
function haScene(g, lt) {
  // lt=0 ↔ T[29]: гидроёмкости
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => tt(i, 29);
  topTitle(g, 'ГИДРОЁМКОСТИ', lt, .05, undefined, { y: 120 });
  const vx = 1200, vy = 600, tx = 520, ty = 560;
  const push = eio(seg(lt, t(31) + .5, t(31) + 2.5));
  // корпус реактора
  g.fillStyle = '#7d8aa0'; rrect(g, vx - 150, vy - 300, 300, 600, 100); g.fill(); g.fillStyle = '#0d1a30'; rrect(g, vx - 120, vy - 270, 240, 540, 80); g.fill();
  const lvl = lerp(.35, .9, push); waterFill(g, vx - 120, vy + 270 - 540 * lvl, 240, 540 * lvl, lt, .9);
  g.fillStyle = 'rgba(255,130,60,.8)'; rrect(g, vx - 70, vy + 40, 140, 180, 10); g.fill();
  // бак
  g.fillStyle = '#8b98ad'; rrect(g, tx - 150, ty - 260, 300, 520, 120); g.fill(); g.fillStyle = '#0d1a30'; rrect(g, tx - 125, ty - 235, 250, 470, 100); g.fill();
  const tw = lerp(.6, .2, push); waterFill(g, tx - 125, ty + 235 - 470 * tw, 250, 470 * tw, lt, 1);
  txt(g, 'азот', tx, ty - 130, { size: 44, align: 'center', color: '#cfe0ff', alpha: eo(seg(lt, t(30), t(30) + .4)) });
  txt(g, 'вода с бором', tx, ty + 200, { size: 36, align: 'center', alpha: eo(seg(lt, t(30) + .6, t(30) + 1)) });
  pipe(g, [[tx + 150, ty + 180], [vx - 150, ty + 180]], '#3d9bff', 26, lt, { flow: push > 0 && push < 1 ? 1 : 0, speed: 260 });
  if (push > 0 && push < 1) for (let i = 0; i < 4; i++) arrow(g, tx, ty - 60 + i * 0, tx, ty + 40, 1, 'rgba(207,224,255,.8)', 6);
  caption(g, 'давление упало — вода идёт в реактор сама', lt, t(31), 99);
}
function natCircScene(g, lt) {
  // lt=0 ↔ T[32]: пассивный отвод тепла
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => tt(i, 32);
  topTitle(g, 'ПАССИВНЫЙ ОТВОД ТЕПЛА', lt, .05, undefined, { y: 110 });
  // оболочка и теплообменник наверху
  g.strokeStyle = '#9aa9bd'; g.lineWidth = 16; g.beginPath(); g.moveTo(400, 1000); g.lineTo(400, 560); g.arc(960, 560, 560, Math.PI, 0); g.lineTo(1520, 1000); g.stroke();
  g.fillStyle = '#9aa9bd'; rrect(g, 830, 210, 260, 60, 12); g.fill(); g.fillStyle = '#7d8aa0'; rrect(g, 980, 860, 200, 120, 40); g.fill(); txt(g, 'парогенератор', 1080, 1040, { size: 30, align: 'center', color: C.dim });
  // петля
  pipe(g, [[1080, 860], [1080, 300], [1000, 270]], '#ff6a3d', 26, lt, { speed: 120 });
  pipe(g, [[920, 270], [840, 300], [840, 920], [980, 920]], '#3d9bff', 26, lt, { speed: 120 });
  const a = eo(seg(lt, t(33), t(33) + .4));
  txt(g, 'горячее поднимается ↑', 1130, 560, { size: 42, color: C.o, alpha: a }); txt(g, '↓ холодное опускается', 380, 560, { size: 42, color: '#7cc4ff', alpha: eo(seg(lt, t(33) + 1.2, t(33) + 1.6)), align: 'left' });
  // воздух уносит тепло
  for (let i = 0; i < 8; i++) { const ph = (lt * .6 + i / 8) % 1; glow(g, 900 + i * 18, 200 - ph * 160, 40, `rgba(255,150,80,${.5 * (1 - ph)})`); }
  badge(g, 'никаких насосов', W / 2, 1010, eo(seg(lt, t(34), t(34) + .4)), { size: 48, bg: C.g, color: '#062a14' });
}
function h2Scene(g, lt) {
  // lt=0 ↔ T[35]: рекомбинаторы
  blueprint(g, lt, { glow: '#13305a' });
  topTitle(g, 'РЕКОМБИНАТОРЫ ВОДОРОДА', lt, .05, undefined, { y: 120 });
  const bx = W / 2, by = 560;
  g.fillStyle = 'rgba(14,32,60,.95)'; rrect(g, bx - 220, by - 180, 440, 360, 24); g.fill(); g.strokeStyle = C.g; g.lineWidth = 4; g.stroke();
  for (let i = 0; i < 7; i++) { g.fillStyle = '#5b667a'; g.fillRect(bx - 180 + i * 56, by - 140, 30, 280); }
  const R = rng(3);
  for (let i = 0; i < 14; i++) { const ph = (lt * .35 + i / 14) % 1; const y0 = 960 - ph * 760; const inBox = y0 < by + 180 && y0 > by - 180; const x0 = bx - 600 + R() * 1200;
    const x = inBox ? lerp(x0, bx, .7) : x0;
    if (y0 > by + 180) { ball(g, x - 14, y0, 16, '#fff', '#e0e6f0', '#8a98ad'); ball(g, x + 14, y0, 16, '#fff', '#e0e6f0', '#8a98ad'); }
    else if (y0 < by - 180) { g.save(); g.globalAlpha = clamp((y0 - 200) / 80, 0, 1); waterMolSmall(g, x, y0); g.restore(); } }
  txt(g, 'H₂', bx - 560, 1000, { size: 50, color: '#e8eef8' }); txt(g, 'H₂O', bx + 480, 260, { size: 50, color: '#7cc4ff' });
  caption(g, 'без питания связывают водород', lt, 1.0, 99, { y: 1040 });
}
function waterMolSmall(g, x, y) { ball(g, x, y, 16, '#bfe0ff', C.water, '#0b2a5c'); ball(g, x - 18, y - 12, 9, '#fff', '#dfe8f5', '#8a98ad'); ball(g, x + 18, y - 12, 9, '#fff', '#dfe8f5', '#8a98ad'); }
function catcherScene(g, lt) {
  // lt=0 ↔ T[37]: ловушка расплава
  blueprint(g, lt, { glow: '#2a1410' });
  const t = i => tt(i, 37);
  topTitle(g, 'ЛОВУШКА РАСПЛАВА', lt, .05, undefined, { y: 110 });
  const cx = W / 2, vy = 360;
  // корпус
  g.fillStyle = '#7d8aa0'; rrect(g, cx - 140, vy - 180, 280, 380, 100); g.fill();
  // ловушка (чаша)
  const ca = eo(seg(lt, .3, .9)); g.save(); g.globalAlpha = ca;
  g.fillStyle = '#5b667a'; g.beginPath(); g.moveTo(cx - 330, 680); g.lineTo(cx - 260, 960); g.lineTo(cx + 260, 960); g.lineTo(cx + 330, 680); g.lineTo(cx + 280, 680); g.lineTo(cx + 220, 920); g.lineTo(cx - 220, 920); g.lineTo(cx - 280, 680); g.closePath(); g.fill();
  g.fillStyle = 'rgba(160,140,110,.7)'; g.beginPath(); g.moveTo(cx - 270, 700); g.lineTo(cx - 220, 900); g.lineTo(cx + 220, 900); g.lineTo(cx + 270, 700); g.closePath(); g.fill(); g.restore();
  txt(g, 'жертвенный материал', cx + 380, 820, { size: 36, color: C.dim, alpha: ca });
  // фундамент
  g.fillStyle = '#2a3446'; g.fillRect(0, 980, W, 100); txt(g, 'фундамент', 120, 1040, { size: 32, color: C.dim });
  // расплав
  const drip = seg(lt, t(39) + .5, t(39) + 2.2), cool = seg(lt, t(40) + .5, t(40) + 3);
  if (drip > 0) { const col = `rgba(${255 - 120 * cool},${140 - 60 * cool},${40 + 60 * cool},.95)`;
    g.fillStyle = col; const fall = Math.min(1, drip * 1.6); rrect(g, cx - 30, vy + 200, 60, (900 - vy - 200) * fall, 30); g.fill();
    const lvl = seg(drip, .5, 1); if (lvl > 0) { g.beginPath(); g.moveTo(cx - 200 - 40 * lvl, 900 - 120 * lvl); g.lineTo(cx - 220, 900); g.lineTo(cx + 220, 900); g.lineTo(cx + 200 + 40 * lvl, 900 - 120 * lvl); g.closePath(); g.fill(); }
    glow(g, cx, 860, 260, `rgba(255,120,40,${.6 * (1 - cool)})`); }
  caption(g, 'смешается, растечётся и остынет', lt, t(40), t(41) + .2);
  badge(g, 'внутри оболочки', cx - 400, 200, eo(seg(lt, t(41), t(41) + .4)), { size: 44, bg: C.g, color: '#062a14' });
  badge(g, 'фундамент цел', cx + 400, 200, eo(seg(lt, t(42), t(42) + .4)), { size: 44, bg: C.g, color: '#062a14' });
}
window.SEG = {
  img: { fuku: 'assets/img/fuku_unit.jpg' },
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: introScene },
    { t0: T[3] - .1, type: 'custom', trans: .35, fn: barriersScene },
    { t0: T[13] - .1, type: 'custom', trans: .35, fn: scramScene },
    { t0: T[20] - .1, type: 'custom', trans: .35, fn: decayScene },
    { t0: T[23] - .1, type: 'photo', src: 'fuku', trans: .35, cam: { from: [1.1, .5, .5, 0], to: [1.35, .45, .45, 0] }, opt: { dark: .15 },
      fx: (g, lt, s) => { badge(g, 'ФУКУСИМА', W / 2, 130, eo(seg(lt, .2, .6)), { size: 56, bg: C.r, color: '#fff' }); caption(g, 'цунами затопило дизели, насосы встали', lt, T[24] - T[23], s.d + 1); } },
    { t0: T[25] - .1, type: 'custom', trans: .35, fn: twoSetsScene },
    { t0: T[29] - .1, type: 'custom', trans: .35, fn: haScene },
    { t0: T[32] - .1, type: 'custom', trans: .35, fn: natCircScene },
    { t0: T[35] - .1, type: 'custom', trans: .35, fn: h2Scene },
    { t0: T[37] - .1, type: 'custom', trans: .35, fn: catcherScene },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"laes2_build": "assets/img/laes2_build.jpg", "nvaes_build1": "assets/img/nvaes_build1.jpg", "balakovo_air": "assets/img/balakovo_air.jpg", "refuel_blue": "assets/img/refuel_blue.jpg", "nvaes2_units12": "assets/img/nvaes2_units12.jpg", "nvaes_build2": "assets/img/nvaes_build2.jpg"});
window.SEG.inserts = [
  { t0: TS['14'][25], t1: TS['14'][26], src: "laes2_build", mix: true },
  { t0: TS['14'][37], t1: TS['14'][38], src: "nvaes_build1", mix: true },
  { t0: TS['14'][0] + 0.1, t1: TS['14'][2], src: "balakovo_air", mix: true },
  { t0: TS['14'][20], t1: TS['14'][21], src: "refuel_blue", mix: true },
  { t0: TS['14'][7] + 0.1, t1: TS['14'][8], src: "nvaes_build1", cap: "так строят защитную оболочку" },
  { t0: TS['14'][8], t1: TS['14'][9], src: "nvaes2_units12", cap: "двойная оболочка ВВЭР-1200" },
  { t0: TS['14'][9] + 0.1, t1: TS['14'][11], src: "nvaes_build2", cap: "внутренняя и внешняя оболочки" }
];
