// Блок 03 — поколения реакторов (81.2 с)
const A3 = { kola: 'assets/img/kola_vver440.jpg', kal: 'assets/img/kalinin_vver1000.jpg', bel: 'assets/img/beloyarsk.jpg', laes: 'assets/img/laes_rbmk.jpg' };
const OB = { src: 'ob', type: 'video', opt: { filter: 'grayscale(.4) contrast(1.15) brightness(1.05)' }, credit: 'Кадры: «Первая в мире», ЦСДФ, 1955 — общественное достояние' };
const obFx = (cap) => (g, lt, s) => { filmFX(g, lt); if (cap) cap(g, lt, s); };

// мир поколений: узлы на горизонтальной оси, камера едет вдоль
const GENS = [
  { n: 'I', y: '1950-е', x: 300, t: 0 }, { n: 'II', y: '1970–80-е', x: 1050, t: 3.4 },
  { n: 'III', y: '1990-е', x: 1950, t: 27.7 }, { n: 'III+', y: '2000-е →', x: 2700, t: 34.0 }, { n: 'IV', y: 'будущее', x: 3450, t: 47.5 }];
function gensScene(g, lt, s) {
  // lt=0 соответствует 14.5 с блока
  const focus = [[0, 300], [3.4, 1050], [26.5, 1050], [28.0, 1950], [33.6, 2700]];
  let cx = 300; for (let i = 0; i < focus.length; i++) { const [t, x] = focus[i], nx = focus[i + 1]; if (lt >= t) cx = nx ? lerp(x, nx[1], eio(seg(lt, nx[0] - 1.2, nx[0]))) : x; }
  if (lt < focus[1][0]) cx = lerp(300, 1050, eio(seg(lt, 2.2, 3.4)));
  const zoom = 1 + .06 * Math.sin(lt * .25);
  blueprint(g, lt, { ox: cx * .3, glow: '#12305a' });
  g.save(); g.translate(W / 2, 0); g.scale(zoom, zoom); g.translate(-cx, 0);
  const AY = 760;
  // ось
  g.strokeStyle = 'rgba(140,180,230,.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-400, AY); g.lineTo(4200, AY); g.stroke();
  const prog = Math.max(...GENS.filter(G => lt >= G.t).map(G => G.x), 300);
  g.strokeStyle = C.y; g.lineWidth = 6; g.shadowColor = C.y; g.shadowBlur = 14; g.beginPath(); g.moveTo(-400, AY); g.lineTo(prog, AY); g.stroke(); g.shadowBlur = 0;
  GENS.forEach((G, i) => {
    const a = back(seg(lt, G.t, G.t + .5)); const dimmed = i === 4 ? .45 : 1;
    if (a <= 0) { g.fillStyle = 'rgba(140,180,230,.4)'; g.beginPath(); g.arc(G.x, AY, 10, 0, 7); g.fill(); return; }
    g.save(); g.translate(G.x, AY); g.scale(a, a); g.globalAlpha = dimmed;
    g.fillStyle = i === 3 ? C.y : '#10264a'; g.strokeStyle = C.y; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill(); g.stroke();
    g.font = font(G.n.length > 2 ? 48 : 58, 700); g.fillStyle = i === 3 ? '#1a1300' : C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(G.n, 0, 3);
    g.font = font(32, 500); g.fillStyle = C.dim; g.fillText(G.y, 0, 120);
    g.font = font(26, 600); g.fillStyle = C.y; g.fillText('ПОКОЛЕНИЕ', 0, -100); g.restore();
  });
  // Поколение I — Обнинск
  txt(g, 'опытные установки', 300, 960, { size: 34, align: 'center', color: C.dim, alpha: eo(seg(lt, .4, .9)) });
  // Поколение II — фото-карточки
  const k1 = eo(seg(lt, 6.6, 7.1)) * (1 - ss(seg(lt, 16.8, 17.4)));
  photoCard(g, IMG.kola, 640, 380, 400, 250, k1, 'ВВЭР-440 · Кольская', { rot: -.03 });
  const k2 = eo(seg(lt, 8.4, 8.9)) * (1 - ss(seg(lt, 16.8, 17.4)));
  photoCard(g, IMG.kal, 1060, 360, 400, 250, k2, 'ВВЭР-1000 · Калининская', { rot: .02 });
  const k3 = back(seg(lt, 10.6, 11.1)) * (1 - ss(seg(lt, 16.8, 17.4)));
  if (k3 > 0) { g.save(); g.globalAlpha = clamp(k3); g.translate(1480, 380); g.rotate(.03); g.fillStyle = '#1b1f2c'; rrect(g, -200, -135, 400, 270, 14); g.fill();
    g.strokeStyle = C.o; g.lineWidth = 3; g.stroke(); g.font = font(84, 700); g.fillStyle = C.o; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('РБМК', 0, -20);
    g.font = font(30, 500); g.fillStyle = C.dim; g.fillText('канальный, графит', 0, 60); g.restore(); }
  // статистика «большинство в мире»
  const st = eo(seg(lt, 12.7, 13.2)) * (1 - ss(seg(lt, 16.8, 17.4)));
  if (st > 0) { g.save(); g.globalAlpha = st; g.fillStyle = 'rgba(6,14,28,.9)'; rrect(g, 760, 110, 580, 100, 16); g.fill(); g.strokeStyle = C.y; g.lineWidth = 2; g.stroke();
    g.font = font(40, 600); g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('большинство работающих сегодня', 1050, 160); g.restore(); }
  // активные системы: насосы, дизели, люди
  const act = [['насосы', 17.4, 'нужен ток'], ['дизели', 22.4, 'нужен ток'], ['операторы', 23.7, 'нужен человек']];
  act.forEach(([n, t, need], i) => { const a = back(seg(lt, t, t + .45)) * (1 - ss(seg(lt, 26.4, 27.2)));
    if (a <= 0) return; const x = 760 + i * 290, y = 430;
    g.save(); g.translate(x, y); g.scale(a, a); g.fillStyle = 'rgba(16,36,70,.95)'; rrect(g, -125, -60, 250, 120, 16); g.fill(); g.strokeStyle = C.b; g.lineWidth = 3; g.stroke();
    g.font = font(36, 700); g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 0, 0);
    g.font = font(22, 600); g.fillStyle = C.b; g.fillText(need, 0, 40); g.restore(); });
  txt(g, 'АКТИВНАЯ безопасность', 1050, 300, { size: 40, align: 'center', color: C.b, alpha: eo(seg(lt, 17.4, 17.9)) * (1 - ss(seg(lt, 26.4, 27.2))) });
  // Чернобыль 1986
  const ch = back(seg(lt, 25.1, 25.6));
  if (ch > 0) { const x = 1500; g.save(); g.globalAlpha = clamp(ch); g.strokeStyle = C.r; g.lineWidth = 5; g.beginPath(); g.moveTo(x, AY - 60); g.lineTo(x, AY + 60); g.stroke();
    g.font = font(36, 700); g.fillStyle = C.r; g.textAlign = 'center'; g.fillText('1986 · Чернобыль', x, AY - 80); g.restore(); }
  // Поколение III — три пункта
  ['больше запасов', 'прочнее оболочка', 'срок службы 60 лет'].forEach((b, i) => {
    const a = eo(seg(lt, 29.5 + i * 1.3, 30 + i * 1.3)); if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.translate(1950 + (1 - a) * 40, 340 + i * 90); g.fillStyle = C.g; g.beginPath(); g.arc(-180, 0, 10, 0, 7); g.fill();
    g.font = font(40, 600); g.fillStyle = C.ink; g.textBaseline = 'middle'; g.fillText(b, -150, 0); g.restore(); });
  g.restore();
}

// III+: пассивные системы
function plusScene(g, lt, s) {
  blueprint(g, lt, { glow: '#3a3010' });
  kinetic(g, 'ПОКОЛЕНИЕ III+', W / 2, 190, lt, .05, undefined, { size: 84, align: 'center', color: C.y, spacing: 6 });
  kinetic(g, 'ПАССИВНЫЕ СИСТЕМЫ', W / 2, 330, lt, 2.4, undefined, { size: 72, align: 'center' });
  // два зачёркнутых значка: розетка и человек
  [[W / 2 - 260, 'не нужен ток', 3.6], [W / 2 + 260, 'не нужен человек', 5.0]].forEach(([x, cap, t], i) => {
    const a = back(seg(lt, t, t + .5)); if (a <= 0) return;
    g.save(); g.translate(x, 540); g.scale(a, a);
    g.fillStyle = 'rgba(14,30,58,.95)'; g.beginPath(); g.arc(0, 0, 110, 0, 7); g.fill(); g.strokeStyle = C.g; g.lineWidth = 4; g.stroke();
    if (i === 0) iconSocket(g, 0, 0, 50); else { g.fillStyle = '#c9d4e6'; g.beginPath(); g.arc(0, -35, 26, 0, 7); g.fill(); rrect(g, -38, -2, 76, 70, 26); g.fill(); }
    const k = eo(seg(lt, t + .4, t + .8)); g.strokeStyle = C.r; g.lineWidth = 10; g.beginPath(); g.moveTo(-70, -70); g.lineTo(-70 + 140 * k, -70 + 140 * k); g.stroke();
    g.font = font(36, 600); g.fillStyle = C.ink; g.textAlign = 'center'; g.fillText(cap, 0, 170); g.restore(); });
  // ловушка расплава
  const m = seg(lt, 6.6, 7.2);
  if (m > 0) {
    const a = eo(m); g.save(); g.globalAlpha = a; blueprint(g, lt, { glow: '#3a1a08' }); g.restore();
    const cx = W / 2, cy = 640;
    g.save(); g.globalAlpha = a;
    g.strokeStyle = C.steel; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 140, 380); g.lineTo(cx - 140, 560); g.quadraticCurveTo(cx, 640, cx + 140, 560); g.lineTo(cx + 140, 380); g.stroke();
    const drip = seg(lt, 7.3, 9.4);
    ball(g, cx, lerp(560, 760, ei(drip)), 26 + 10 * drip, '#fff1a0', '#ff8a3d', '#a02010');
    g.fillStyle = '#2a3446'; g.beginPath(); g.moveTo(cx - 260, 760); g.lineTo(cx + 260, 760); g.lineTo(cx + 190, 900); g.lineTo(cx - 190, 900); g.closePath(); g.fill();
    g.strokeStyle = C.y; g.lineWidth = 4; g.stroke();
    const fill = seg(lt, 9.0, 10.4); if (fill > 0) { g.fillStyle = '#ff6a2a'; g.beginPath(); g.ellipse(cx, 860 - 30 * fill, 170 * fill + 10, 26 * fill + 4, 0, 0, 7); g.fill(); glow(g, cx, 850, 260, 'rgba(255,120,40,.6)', fill); }
    g.restore();
    txt(g, 'ловушка расплава', cx + 300, 840, { size: 44, color: C.y, alpha: eo(seg(lt, 8.0, 8.5)) });
    txt(g, 'на случай, если топливо расплавится', W / 2, 200, { size: 44, align: 'center', alpha: eo(seg(lt, 7.0, 7.5)) });
    kinetic(g, '«раньше считали невозможным»', W / 2, 1000, lt, 10.5, undefined, { size: 46, align: 'center', color: C.dim, weight: 500, stagger: .012 });
  }
}

window.SEG = {
  vid: { ob1: 'assets/video/clips/ob1.mp4', ob2: 'assets/video/clips/ob2.mp4', ob3: 'assets/video/clips/ob3.mp4', ob4: 'assets/video/clips/ob4.mp4' },
  img: { ...A3 },
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: (g, lt) => {
        blueprint(g, lt, { glow: '#2a2a10' });
        kinetic(g, 'ЧТО ТАКОЕ', W / 2, 400, lt, .1, undefined, { size: 70, align: 'center', color: C.dim, weight: 500 });
        const a = back(seg(lt, .6, 1.2)); if (a > 0) { g.save(); g.translate(W / 2, 600); g.scale(a, a); g.font = font(260, 700); g.textAlign = 'center'; g.textBaseline = 'middle';
          g.shadowColor = C.y; g.shadowBlur = 50; g.fillStyle = C.y; g.fillText('III+', 0, 0); g.restore(); }
        kinetic(g, '?', W / 2 + 330, 640, lt, 1.6, undefined, { size: 200, color: C.ink });
      } },
    { ...OB, t0: 3.65, src: 'ob1', start: 0, trans: .3, cam: { from: [1.0, .5, .5, 0], to: [1.12, .45, .5, 0] },
      fx: obFx((g, lt) => { badge(g, 'ОБНИНСК · 1954', W / 2, 150, eo(seg(lt, .4, .9)), { size: 50 }); }) },
    { ...OB, t0: 6.6, src: 'ob2', start: 0, trans: .2, cam: { from: [1.05, .45, .45, 0], to: [1.2, .42, .4, 0] },
      fx: obFx((g, lt) => { kinetic(g, 'ПЕРВАЯ В МИРЕ АЭС', W / 2, H - 140, lt, .3, undefined, { size: 66, align: 'center', spacing: 4 }); }) },
    { ...OB, t0: 9.7, src: 'ob3', start: 0, trans: .2, cam: { from: [1.0, .5, .5, 0], to: [1.15, .5, .45, 0] },
      fx: obFx((g, lt) => { badge(g, 'всего 5 МВт', W / 2, 150, eo(seg(lt, .1, .5)), { size: 56 }); }) },
    { ...OB, t0: 12.1, src: 'ob4', start: 0, trans: .2, cam: { from: [1.08, .55, .55, 0], to: [1.0, .5, .5, 0] },
      fx: obFx((g, lt) => { txt(g, 'опытная установка', W / 2, H - 120, { size: 52, align: 'center', alpha: eo(seg(lt, .2, .6)) }); }) },
    { t0: 14.5, type: 'custom', trans: .35, fn: gensScene },
    { t0: 48.05, type: 'custom', trans: .35, fn: plusScene },
    { t0: 61.9, type: 'photo', src: 'bel', trans: .4, cam: { from: [1.0, .5, .45, 0], to: [1.25, .52, .42, 0] },
      credit: 'Фото: Белоярская АЭС, общественное достояние, Wikimedia Commons',
      labels: [{ u: .53, v: .35, text: 'Белоярская АЭС · БН-800', t0: 4.3, dx: 170, dy: -120 }],
      fx: (g, lt) => { badge(g, 'ПОКОЛЕНИЕ IV · быстрые нейтроны', W / 2, H - 150, eo(seg(lt, .5, 1)), { size: 44 }); } },
    { t0: 70.65, type: 'custom', trans: .35, fn: (g, lt) => {
        blueprint(g, lt, { glow: '#222838' });
        kinetic(g, 'БРЕСТ-300', W / 2, 420, lt, .1, undefined, { size: 180, align: 'center', spacing: 8 });
        txt(g, 'Северск · свинцовый теплоноситель', W / 2, 540, { size: 46, align: 'center', color: C.dim, alpha: eo(seg(lt, 1.2, 1.7)) });
        const a = back(seg(lt, 4.7, 5.1)); if (a > 0) { g.save(); g.translate(W / 2 + 330, 720); g.rotate(-.12); g.scale(a, a); g.strokeStyle = C.r; g.lineWidth = 6;
          rrect(g, -300, -60, 600, 120, 14); g.stroke(); g.font = font(50, 700); g.fillStyle = C.r; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ОТДЕЛЬНЫЙ РОЛИК', 0, 3); g.restore(); }
      } },
    { t0: 77.7, type: 'photo', src: 'laes', trans: .35, cam: { from: [1.0, .45, .45, 0], to: [1.18, .45, .4, 0] },
      credit: 'Фото: Ler from RU SPb, CC BY-SA 2.0, Wikimedia Commons',
      fx: (g, lt) => { badge(g, 'Ленинградская АЭС · ВВЭР-1200', W / 2, 120, eo(seg(lt, .5, .9)), { size: 44, bg: 'rgba(4,10,22,.85)', color: '#fff' }); badge(g, 'СТРОЯТ СЕРИЙНО', W / 2, H - 150, eo(seg(lt, 1.3, 1.8)), { size: 50 }); } },
  ],
};
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"obninsk1": "assets/img/obninsk1.jpg", "balakovo": "assets/img/balakovo.jpg", "ctrl_1968": "assets/img/ctrl_1968.jpg"});
window.SEG.inserts = [
  { t0: 3.9, t1: 14.4, src: "obninsk1", cap: "Обнинская АЭС, 1954 — первая в мире" },
  { t0: 20.1, t1: 27.0, src: "balakovo", cap: "Балаковская АЭС — серийные ВВЭР-1000" },
  { t0: 36.1, t1: 39.4, src: "ctrl_1968", cap: "всё держалось на технике и людях" }
];
