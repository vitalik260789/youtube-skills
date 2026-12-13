// Блок 02 — откуда в гирлянде ток; ссылка на прошлый ролик; игра «напишите догадку»
(() => {
const T = TS['02'];
const r = (i, b) => T[i] - T[b];
function plug(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#e8edf5'; rrect(g, -70, -60, 120, 120, 26); g.fill();
  g.fillStyle = '#c3ccd9'; g.fillRect(50, -14, 60, 28); g.fillStyle = '#9aa9bd'; g.fillRect(-170, -12, 100, 24); // провод
  g.fillStyle = '#b8c0cc'; g.fillRect(50, -40, 70, 12); g.fillRect(50, 28, 70, 12); g.restore(); }
function socketScene(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const ins = eio(seg(lt, r(1, 0), r(1, 0) + 1.1)), on = lt > r(2, 0) ? 1 : 0;
  // стена и розетка
  g.fillStyle = '#132644'; g.fillRect(1180, 0, W - 1180, H);
  iconSocket(g, 1320, 640, 130);
  plug(g, lerp(500, 1150, ins), 640, 1.1);
  // гирлянда от вилки к ёлке слева
  tree(g, 420, 1000, 720, on * eo(seg(lt, r(2, 0), r(2, 0) + .8)), lt, { seq: eo(seg(lt, r(2, 0), r(2, 0) + 1)), lights: 56 });
  if (lt > r(2, 0) && lt < r(2, 0) + .6) { const p = (lt - r(2, 0)) / .6; g.save(); g.globalAlpha = 1 - p; g.strokeStyle = C.y; g.lineWidth = 6; g.beginPath(); g.arc(1320, 640, 140 + p * 120, 0, 7); g.stroke(); g.restore();
    txt(g, 'ЩЁЛК!', 1320, 400, { size: 90, weight: 700, align: 'center', color: C.y, alpha: 1 - p }); }
  if (lt > r(3, 0)) { const a = eo(seg(lt, r(3, 0), r(3, 0) + .4)); g.fillStyle = `rgba(4,10,22,${.55 * a})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'А ОТКУДА ТОК?', W / 2, 300, lt, r(3, 0), undefined, { size: 120, align: 'center', color: C.y, spacing: 6 });
    txt(g, 'он не живёт в розетке', W / 2, 400, { size: 52, align: 'center', alpha: eo(seg(lt, r(4, 0), r(4, 0) + .4)) }); }
  snow(g, lt, .35, 60);
}
function routeScene(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a' });
  const y = 560, xs = [1700, 1340, 960, 580, 240];
  const p = eo(seg(lt, .1, r(7, 5) + .5));
  // линия тока справа налево
  g.save(); g.strokeStyle = 'rgba(255,200,61,.35)'; g.lineWidth = 8; g.beginPath(); g.moveTo(xs[0], y); g.lineTo(lerp(xs[0], xs[4], p), y); g.stroke();
  g.setLineDash([30, 26]); g.lineDashOffset = lt * 160; g.strokeStyle = C.y; g.lineWidth = 8; g.beginPath(); g.moveTo(lerp(xs[0], xs[4], p), y); g.lineTo(xs[0], y); g.stroke(); g.restore();
  const items = [['ваш дом', 0], ['провода в стене', .05], ['подстанция', r(6, 5)], ['ЛЭП, сотни км', r(6, 5) + 1], ['электростанция', r(7, 5)]];
  items.forEach(([name, t0], i) => { const a = back(seg(lt, t0, t0 + .5)); if (a <= 0) return; const x = xs[i];
    g.save(); g.translate(x, y); g.scale(a, a); g.fillStyle = 'rgba(14,32,60,.95)'; g.beginPath(); g.arc(0, 0, 110, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,200,61,.7)'; g.lineWidth = 4; g.stroke();
    [() => house(g, 0, 50, 70, 1, lt, { lights: 1 }), () => iconSocket(g, 0, 0, 50), () => { g.fillStyle = '#9aa9bd'; g.fillRect(-55, -35, 110, 70); g.fillStyle = '#c9d4e6'; for (let k = 0; k < 4; k++) g.fillRect(-45 + k * 28, -70, 10, 36); },
     () => iconPylon(g, 0, 0, 70), () => { iconTower(g, -20, 20, 55); iconReactor(g, 45, 20, 40); }][i](); g.restore();
    txt(g, name, x, y + 170, { size: 38, align: 'center', alpha: clamp(a) }); });
  // типы станций
  const types = [['газовая', r(8, 5)], ['угольная', r(8, 5) + .7], ['гидро', r(8, 5) + 1.4], ['атомная', r(9, 5)]];
  types.forEach(([s2, t0], i) => { const a = back(seg(lt, t0, t0 + .4)); if (a <= 0) return; const last = i === 3;
    badge(g, s2, 360 + i * 400, 230, a * (last ? 1 : 1 - .6 * seg(lt, r(9, 5), r(9, 5) + .4)), { size: last ? 58 : 44, bg: last ? C.y : 'rgba(40,60,90,.95)', color: last ? '#1a1300' : '#fff' }); });
}
function prevVideo(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a' });
  const im = IMG.prev, mv = eio(seg(lt, r(11, 10) + .3, r(11, 10) + 1.3));
  const w = lerp(1100, 520, mv), h = w * 9 / 16, x = lerp(W / 2, W - 330, mv), y = lerp(H / 2 - 40, 250, mv);
  photoCard(g, im, x, y, w, h, eo(seg(lt, 0, .5)), 'Как устроена атомная станция');
  txt(g, 'реактор, контуры, турбина', W / 2 - 260 * mv, lerp(960, 640, mv), { size: 48, align: 'center', color: C.dim, alpha: eo(seg(lt, .6, 1)) * (1 - seg(lt, r(12, 10) - .5, r(12, 10))) });
  if (lt > r(11, 10)) txt(g, 'ссылка в описании ↗', 560, 620, { size: 60, align: 'center', color: C.y, alpha: eo(seg(lt, r(11, 10) + 1, r(11, 10) + 1.4)) });
}
function todayScene(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  treeField(g, 160, 520, 1600, 480, 8, 2, eo(seg(lt, .2, r(13, 12) + 1.5)), lt, { lights: 26 });
  kinetic(g, 'СЕГОДНЯ', W / 2, 250, lt, .1, undefined, { size: 80, align: 'center', color: '#fff', spacing: 5 });
  kinetic(g, 'ПРОСТО СЧИТАЕМ ЁЛКИ', W / 2, 380, lt, r(13, 12), undefined, { size: 110, align: 'center', color: C.y, spacing: 5 });
  snow(g, lt, .6);
}
function gameScene(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  kinetic(g, 'ДАВАЙТЕ СЫГРАЕМ', W / 2, 190, lt, .05, undefined, { size: 96, align: 'center', color: C.y, spacing: 5 });
  // окно комментария
  const a = eo(seg(lt, r(15, 14), r(15, 14) + .5)); if (a <= 0) return;
  card(g, W / 2, 560, 1300, 420, a, {}, g2 => {
    g2.fillStyle = '#3b9cff'; g2.beginPath(); g2.arc(-560, -120, 44, 0, 7); g2.fill(); ltxt(g2, 'Вы', -560, -120, 30, '#fff', 700);
    ltxt(g2, 'Ваша догадка: сколько ёлок за год?', -490, -120, 44, C.ink, 600, 'left');
    const guesses = [['тысяча?', r(16, 14)], ['миллион?', r(17, 14)], ['миллиард?', r(18, 14)]];
    guesses.forEach(([s2, t0], i) => { const b = back(seg(lt, t0, t0 + .4)); if (b <= 0) return; g2.save(); g2.translate(-340 + i * 360, 40); g2.scale(b, b);
      g2.fillStyle = 'rgba(255,200,61,.15)'; rrect(g2, -160, -50, 320, 100, 50); g2.fill(); g2.strokeStyle = C.y; g2.lineWidth = 3; g2.stroke(); ltxt(g2, s2, 0, 2, 50, C.y, 700); g2.restore(); });
    const c = eo(seg(lt, r(19, 14), r(19, 14) + .4)); if (c > 0) { g2.globalAlpha *= c; ltxt(g2, 'в конце сверимся, кто был ближе!', 0, 150, 40, C.dim, 500); }
  });
}
window.SEG = { img: { prev: 'assets/img/prev_video.jpg', lep: 'assets/img/lep.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: 0, fn: socketScene },
  { t0: T[5], type: 'custom', trans: .35, fn: routeScene },
  { t0: T[10], type: 'custom', trans: .35, fn: prevVideo },
  { t0: T[12], type: 'custom', trans: .35, fn: todayScene },
  { t0: T[14], type: 'custom', trans: .35, fn: gameScene },
], inserts: [{ t0: T[6], t1: Math.max(T[7], T[6] + 3.2), src: 'lep', cam: { from: [1.0, .5, .5, 0], to: [1.12, .5, .45, 0] } }] };
})();
