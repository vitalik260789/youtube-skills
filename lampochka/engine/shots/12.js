// Блок 12 — как реактор оживает: пуск блока
(() => {
const T = TS['12'];
function leverScene(g, lt, s) {
  blueprint(g, lt, { glow: '#2a2a10' });
  kinetic(g, 'КАК ЗАПУСКАЮТ БЛОК?', W / 2, 160, lt, .05, undefined, { size: 80, align: 'center', color: C.y, spacing: 4 });
  const a = eo(seg(lt, T[1] - .3, T[1] + .2)); if (a <= 0) return;
  const pull = eio(seg(lt, T[1] + .3, T[1] + .9));
  g.save(); g.globalAlpha = a; g.translate(W / 2, 640);
  g.fillStyle = '#3a4458'; rrect(g, -200, -220, 400, 440, 30); g.fill(); g.strokeStyle = '#9aa9bd'; g.lineWidth = 4; g.stroke();
  g.save(); g.rotate(lerp(-.7, .7, pull)); g.fillStyle = '#c9d4e6'; g.fillRect(-14, -230, 28, 230); g.fillStyle = C.r; g.beginPath(); g.arc(0, -240, 42, 0, 7); g.fill(); g.restore();
  g.fillStyle = '#9aa9bd'; g.beginPath(); g.arc(0, 0, 36, 0, 7); g.fill(); g.restore();
  txt(g, 'рубильник дёрнули — и поехали?', W / 2, 960, { size: 50, align: 'center', alpha: a });
  const no = eo(seg(lt, T[2], T[2] + .3)); if (no > 0) { strike(g, W / 2 - 260, 380, W / 2 + 260, 900, no); strike(g, W / 2 + 260, 380, W / 2 - 260, 900, no); }
}
function startScene(g, lt, s) {
  // lt=0 ↔ T[3]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[3];
  const stages = [['загрузка топлива', 0], ['физический пуск', t(4)], ['МКУ', t(6)], ['энергетический пуск', t(10)], ['100 %', t(13) + 1]];
  stages.forEach(([name, tt], i) => { const a = back(seg(lt, tt, tt + .45)); if (a <= 0) return; const x = 230 + i * 365;
    const active = (i === stages.length - 1 || lt < (stages[i + 1] || [0, 1e9])[1]) && lt >= tt;
    g.save(); g.translate(x, 170); g.scale(a, a); g.fillStyle = active ? 'rgba(60,45,10,.95)' : 'rgba(10,24,48,.94)'; rrect(g, -165, -48, 330, 96, 18); g.fill();
    g.strokeStyle = active ? C.y : 'rgba(150,175,210,.4)'; g.lineWidth = 3; g.stroke(); ltxt(g, name, 0, 2, name.length > 16 ? 30 : 36, active ? C.y : C.ink); g.restore();
    if (i < stages.length - 1 && lt > (stages[i + 1][1])) arrow(g, x + 172, 170, x + 192, 170, 1, 'rgba(200,215,235,.8)', 4); });
  // график мощности (лог. шкала по-простому: 0..100 %)
  const gx = 200, gy = 870, gw = 1520, gh = 500;
  const ga = eo(seg(lt, t(4) - .3, t(4) + .3)); if (ga <= 0) { // загрузка топлива: кассеты опускаются
    const R = rng(4); for (let i = 0; i < 9; i++) { const p = eio(seg(lt, .2 + i * .15, .8 + i * .15)); g.save(); g.translate(560 + i * 100, lerp(300, 720, p)); g.fillStyle = '#9aa9bd';
      g.beginPath(); for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3; g.lineTo(Math.cos(an) * 40, Math.sin(an) * 40); } g.closePath(); g.fill(); g.fillStyle = '#ff8a3d'; g.fillRect(-10, -10, 20, 20); g.restore(); }
    caption(g, 'в реактор загружают топливо', lt, .2, t(4)); return; }
  g.save(); g.globalAlpha = ga; g.strokeStyle = C.dim; g.lineWidth = 3; g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke();
  txt(g, 'мощность', gx - 20, gy - gh - 20, { size: 30, color: C.dim }); txt(g, 'время →', gx + gw - 140, gy + 50, { size: 30, color: C.dim });
  [[0, '0'], [1, '100 %']].forEach(([v, s_]) => txt(g, s_, gx - 16, gy - v * gh + 10, { size: 26, color: C.dim, align: 'right', shadow: false }));
  g.restore();
  // точки кривой: x доля времени, y доля мощности
  const pts = [[0, 0], [.08, 0], [.22, .006], [.32, .006], [.38, .05], [.44, .05], [.47, .25], [.55, .25], [.58, .5], [.66, .5], [.69, .75], [.77, .75], [.8, 1], [1, 1]];
  const tt = [0, t(4), t(6), t(9) + 1, t(10), t(11), t(12), t(12) + 1, t(12) + 1.6, t(13), t(13) + .6, t(13) + 1.4, t(13) + 2, t(14)];
  g.save(); g.strokeStyle = C.y; g.lineWidth = 7; g.shadowColor = C.y; g.shadowBlur = 16; g.beginPath(); g.moveTo(gx, gy);
  let head = null;
  for (let i = 1; i < pts.length; i++) { if (lt < tt[i - 1]) break; const p = seg(lt, tt[i - 1], tt[i]); const x = gx + lerp(pts[i - 1][0], pts[i][0], p) * gw, y = gy - lerp(pts[i - 1][1], pts[i][1], p) * gh; g.lineTo(x, y); head = [x, y]; }
  g.stroke(); g.restore(); if (head) glow(g, head[0], head[1], 50, 'rgba(255,220,120,.9)');
  // подписи
  const mku = eo(seg(lt, t(6) + .5, t(6) + 1)) * (1 - seg(lt, t(10) - .3, t(10)));
  if (mku > 0) { txt(g, 'минимально контролируемый уровень', gx + .2 * gw, gy - 200, { size: 40, alpha: mku });
    txt(g, 'доли процента мощности', gx + .2 * gw, gy - 145, { size: 36, color: C.y, alpha: eo(seg(lt, t(7), t(7) + .4)) * mku });
    txt(g, 'тепла почти нет — физики проверяют зону', gx + .2 * gw, gy - 90, { size: 34, color: C.dim, alpha: eo(seg(lt, t(8), t(8) + .4)) * mku }); }
    // стержни вверх, бор вниз
  if (lt > t(5) && lt < t(6) + .6) caption(g, 'стержни — вверх медленно-медленно, бор — понемногу убирают', lt, t(5), t(6) + .6, { size: 38 });
  const net = eo(seg(lt, t(11), t(11) + .5)) * (1 - seg(lt, t(12) + .6, t(12) + 1));
  if (net > 0) { iconPylon(g, gx + .44 * gw, gy - .05 * gh - 140, 50); txt(g, 'первые мегаватты в сеть', gx + .44 * gw + 80, gy - .05 * gh - 140, { size: 40, color: C.y, alpha: net }); }
  if (lt > t(12) && lt < t(14)) caption(g, 'ступенька — проверка — следующая ступенька', lt, t(12) + .3, t(14));
  badge(g, 'МЕСЯЦЫ', gx + .5 * gw, gy + 90, eo(seg(lt, t(14), t(14) + .4)) * (1 - seg(lt, t(15) - .2, t(15) + .2)), { size: 50 });
  const tail = eo(seg(lt, t(15), t(15) + .5));
  if (tail > 0) { g.fillStyle = `rgba(4,10,22,${.55 * tail})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'ДЕСЯТИЛЕТИЯ', W / 2, 480, lt, t(15), undefined, { size: 130, align: 'center', color: C.y, spacing: 6 });
    txt(g, 'круглые сутки, почти на полной мощности', W / 2, 590, { size: 50, align: 'center', alpha: eo(seg(lt, t(15) + .6, t(15) + 1)) });
    txt(g, 'остановки — только перегрузка топлива и ремонт', W / 2, 700, { size: 42, align: 'center', color: C.dim, alpha: eo(seg(lt, t(16), t(16) + .4)) }); }
}
window.SEG = {
  img: {},
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: leverScene },
    { t0: T[3] - .1, type: 'custom', trans: .35, fn: startScene },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"kalinin_new": "assets/img/kalinin_new.jpg", "bshu_ru": "assets/img/bshu_ru.jpg", "ctrl_modern": "assets/img/ctrl_modern.jpg", "lines2": "assets/img/lines2.jpg", "npp_night": "assets/img/npp_night.jpg"});
window.SEG.inserts = [
  { t0: TS['12'][0], t1: TS['12'][2], src: "kalinin_new", mix: true },
  { t0: TS['12'][10] + 0.1, t1: TS['12'][11], src: "bshu_ru", cap: "энергетический пуск" },
  { t0: TS['12'][9] + 0.1, t1: TS['12'][10], src: "ctrl_modern", cap: "физики проверяют зону" },
  { t0: TS['12'][11] + 0.1, t1: TS['12'][12], src: "lines2", cap: "первые мегаватты — в сеть" },
  { t0: TS['12'][15] + 0.3, t1: TS['12'][16] + 4, src: "npp_night", cap: "круглые сутки, десятилетиями" }
];
