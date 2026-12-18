// Блок 03 — экипаж, жизнь на борту, вахты, полярная ночь, связь
(() => {
const T = TS['03'], r = r_('03');
const port = portStage({ ship: () => ({ x: 0, z: -1.2, r: 0 }), cam: (lt, s) => [[0, [9, 1.6, 7], [0, 1.4, -1], 32], [s.d + .5, [5, 2.4, 9], [-2, 1.4, -1], 32]] });
const ROOMS = [ // x, y, z, w, h, d, цвет: 0 каюты ×3, 3 спортзал, 4 баня, 5 бассейн, 6 мостик, 7 машинное, 8 пост реакторов
  [1.6, 1.0, 0, 3.6, .26, 2.4, 0x4a8cff], [1.6, 1.32, 0, 3.6, .26, 2.4, 0x4a8cff], [1.6, 1.64, 0, 3.4, .26, 2.3, 0x4a8cff],
  [-2.2, .35, .7, 2, .5, 1.2, 0x3ddc84], [-2.2, .35, -.8, 1.1, .4, 1, 0xff8a3d], [-.5, .1, 0, 1.5, .35, 2.2, 0x2fc6ff],
  [3.25, 2.4, 0, 1.1, .3, 3.2, 0xffc83d], [-4.2, -.4, 0, 2.6, .7, 2.4, 0xb07aff], [-.9, -.45, 0, .8, .4, 1, 0xff4d4d]];
const hiAt = (i, lt, keyT) => keyT.map(([idx, t0, t1]) => idx.includes(i) ? eo(seg(lt, t0, t0 + .3)) * (1 - seg(lt, t1, t1 + .3)) : 0).reduce((a, b) => Math.max(a, b), 0);
const decks = decksStage({ rooms: ROOMS, show: (i, lt) => i < 6 ? seg(lt, [0, 0, 0, 1.6, 1.6, 2.6][i] + r(6, 5), [0, 0, 0, 1.6, 1.6, 2.6][i] + r(6, 5) + .5) : seg(lt, r(12, 5), r(12, 5) + .5 + (i - 6) * 1.2),
  hi: (i, lt) => hiAt(i, lt, [[[0, 1, 2], r(6, 5), r(7, 5)], [[3, 4], r(7, 5), r(8, 5)], [[5], r(8, 5), r(10, 5)], [[6], r(12, 5), r(13, 5)], [[7], r(13, 5), r(14, 5)], [[8], r(14, 5), r(17, 5)]]),
  cam: (lt, s) => [[0, [6, 6, 13], [0, .6, 0], 30], [r(10, 5), [4, 6, 15], [0, .8, 0], 30], [r(12, 5) + 1, [9, 6, 13], [1.5, 1, 0], 30], [r(13, 5), [-1, 5, 13], [-3, -.2, 0], 30], [r(14, 5), [3, 4.5, 11], [-.9, -.3, 0], 30], [s.d + .5, [4, 4, 11], [-.9, -.3, 0], 30]] });
const night = sailStage({ speed: .3, aurora: .25, cam: (lt, s, x) => follow(x, [[0, [-4, 2.6, 2], [30, 1, -6], 40], [s.d + .5, [-2, 2.6, 2.5], [30, 1, 0], 40]]) });
const sat = sailStage({ speed: .3, cam: (lt, s, x) => follow(x, [[0, [10, 30, 30], [0, 0, 0], 30], [s.d + .5, [20, 22, 34], [0, 0, 0], 30]]) });
function sCrew(g, lt, s) { draw3(g, 'pc03', port, lt, s);
  [['50+ человек', 0], ['уходят на 4 месяца', r(1, 0)], ['еда — на полгода', r(2, 0)]].forEach(([t, t0], i) => chip(g, t, 340 + i * 620, 140, eo(seg(lt, t0, t0 + .4))));
  if (lt > r(4, 0)) caption(g, 'до ближайшей помощи — сотни километров льда', lt, r(4, 0), s.d + 1); }
function sDecks(g, lt, s) {
  const st = draw3(g, 'dk03', decks, lt, s);
  const L = [[[1.6, 1.8, 1.2], 'каюты с душем', r(6, 5), r(7, 5)], [[-2.2, .6, .7], 'спортзал', r(7, 5), r(8, 5)], [[-2.2, .55, -.8], 'баня', r(7, 5) + .5, r(8, 5)],
    [[-.5, .3, 0], 'бассейн с морской водой', r(8, 5), r(10, 5)], [[3.25, 2.6, 0], 'ходовой мостик', r(12, 5), r(13, 5)], [[-4.2, 0, 0], 'машинное отделение', r(13, 5), r(14, 5)], [[-.9, -.2, 0], 'пост управления реакторами', r(14, 5), r(17, 5)]];
  L.forEach(([p, t, a, b]) => tag3(g, st, p, t, lt, a, b, { dx: 140, dy: -110 }));
  if (lt < r(6, 5)) topTitle(g, 'МАЛЕНЬКИЙ ГОРОД НА БОРТУ', lt, .1, r(6, 5), { y: 140 });
  if (lt > r(10, 5) && lt < r(12, 5) + .3) { const a = Math.min(eo(seg(lt, r(10, 5), r(10, 5) + .4)), 1 - seg(lt, r(12, 5) - .1, r(12, 5) + .3));
    dim3(g, .5 * a); watchRing(g, W / 2, 560, 250, lt - r(11, 5), a); }
  if (lt > r(15, 5)) chip(g, 'температура · давление · мощность', W / 2, 150, eo(seg(lt, r(15, 5), r(15, 5) + .4)));
}
// кольцо суток вахты: 4 часа работы (жёлтое), 8 часов отдыха (синее) — дважды за сутки
function watchRing(g, x, y, R, lt, a) {
  g.save(); g.globalAlpha = a; g.lineWidth = 46;
  for (let k = 0; k < 6; k++) { const a0 = -Math.PI / 2 + k * Math.PI / 3, a1 = a0 + Math.PI / 3 - .03, work = k % 3 === 0;
    const p = clamp(lt * 1.2 - k * .25); if (p <= 0) continue; g.strokeStyle = work ? C.y : '#2f6fd0'; g.beginPath(); g.arc(x, y, R, a0, a0 + (a1 - a0) * p); g.stroke(); }
  g.restore(); ltxt(g, '24 ч', x, y, 80, `rgba(255,255,255,${a})`, 700);
  txt(g, '4 ч вахта', x - R - 80, y - 40, { size: 50, align: 'right', color: C.y, alpha: a }); txt(g, '8 ч отдых', x + R + 80, y - 40, { size: 50, color: '#8fc0ff', alpha: a });
}
function sNight(g, lt, s) { draw3(g, 'n03', night, lt, s); dim3(g, .25);
  const items = [['подъём', r(20, 17)], ['завтрак', r(20, 17) + .5], ['вахта', r(20, 17) + 1], ['спортзал', r(20, 17) + 1.5], ['ужин', r(20, 17) + 2]];
  if (lt < r(20, 17)) caption(g, 'неделями — одна и та же темнота', lt, .3, r(20, 17));
  items.forEach(([t, t0], i) => badge(g, t, 300 + i * 330, 900, eo(seg(lt, t0, t0 + .35)), { size: 44, bg: 'rgba(6,14,28,.85)', color: '#fff' }));
  if (lt > r(21, 17)) kinetic(g, 'ВСЁ ПО РАСПИСАНИЮ', W / 2, 190, lt, r(21, 17), undefined, { size: 84, align: 'center', color: C.y, spacing: 4 }); }
function sSat(g, lt, s) { draw3(g, 's03', sat, lt, s);
  card(g, W / 2, 520, 760, 280, eo(seg(lt, .3, .7)), {}, g2 => { ltxt(g2, 'видео грузится…', 0, -50, 52, C.ink, 700);
    g2.fillStyle = 'rgba(255,255,255,.15)'; rrect(g2, -300, 30, 600, 28, 14); g2.fill(); g2.fillStyle = C.y; rrect(g2, -300, 30, 600 * (.08 + .1 * clamp(lt / s.d)), 28, 14); g2.fill(); }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sCrew },
  { t0: T[5], type: 'custom', fn: sDecks },
  { t0: T[17], type: 'custom', fn: sNight },
  { t0: T[23], type: 'custom', fn: sSat },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"l50_bow": "assets/img/l50_bow.jpg", "px_sauna": "assets/img/px_sauna.jpg", "px_pool": "assets/img/px_pool.jpg", "px_wheelhouse": "assets/img/px_wheelhouse.jpg", "px_control": "assets/img/px_control.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"px_brokenice": "assets/vid/px_brokenice.webm", "px_aurora_sea": "assets/vid/px_aurora_sea.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 6.25, "t1": 10.77, "src": "l50_bow", "fo": 0},
  {"t0": 10.07, "t1": 14.97, "src": "px_brokenice", "vid": true},
  {"t0": 21.17, "t1": 25.69, "src": "px_sauna", "cap": "баня", "fo": 0},
  {"t0": 24.99, "t1": 29.19, "src": "px_pool", "cap": "бассейн"},
  {"t0": 36.61, "t1": 39.61, "src": "px_wheelhouse", "cap": "ходовой мостик"},
  {"t0": 46.11, "t1": 53.13, "src": "px_control", "fo": 0},
  {"t0": 52.43, "t1": 58.75, "src": "px_aurora_sea", "vid": true, "cap": "полярная ночь"}
]);
