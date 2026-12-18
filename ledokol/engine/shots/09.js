// Блок 09 — цистерны и раскачка, разгон-таран, пузыри воздуха, изменяемая осадка
(() => {
const T = TS['09'], r = r_('09');
const tanks = tanksStage({ amp: lt => .2 + .8 * seg(lt, r(3, 0), r(4, 0) + 1), cam: (lt, s, x) => [[0, [x + 16, 7, 14], [x, 0, 0], 30], [r(2, 0), [x + 9, 9, 9], [x, -.2, 0], 30], [r(4, 0), [x + 4, 2.2, 14], [x + 1, .2, 0], 30], [s.d + .5, [x - 2, 2.6, 15], [x, .2, 0], 30]] });
// таран: отход назад по каналу, разгон, удар; кромка продвигается после каждого удара
const ramX = lt => { const P = 3.2, c = lt / P, i = Math.floor(c), f = c - i; const base = i * .5;
  return base + (f < .45 ? -2.2 * eio(seg(f, 0, .45)) : -2.2 + 2.7 * ei(seg(f, .45, .78)) - .2 * eo(seg(f, .78, 1))); };
const ram = sailStage({ xf: lt => ramX(lt), endf: lt => 8.9 + Math.floor(lt / 3.2) * .5 + .5 * seg((lt / 3.2) % 1, .75, .8), lng: [],
  cam: (lt, s) => [[0, [22, 3, 14], [6, .4, 0], 30], [s.d + .5, [26, 3.5, 12], [8, .4, 0], 30]] });
const bub = bubbleStage({ on: (lt, s) => seg(lt, r(13, 12), r(13, 12) + 1), cam: (lt, s) => [[0, [3, -1.1, 6.5], [0, -.5, 1.7], 40], [s.d + .5, [-2, -.9, 6], [-1, -.4, 1.7], 40]] });
const draft = draftStage({ k: (lt, s) => ({ deep: eio(seg(lt, r(18, 16), r(18, 16) + 1.5)) * (1 - eio(seg(lt, r(19, 16) + .5, r(19, 16) + 2))), bottom: lerp(-4, -1.4, eio(seg(lt, r(19, 16), r(19, 16) + 2))) }),
  cam: (lt, s) => [[0, [0, -.6, 24], [0, -.6, 0], 32], [s.d + .5, [2, -.6, 22], [1, -.6, 0], 32]] });
function sTanks(g, lt, s) { draw3(g, 'tk09', tanks, lt, s);
  if (lt > r(1, 0)) topTitle(g, 'ЦИСТЕРНЫ', lt, r(1, 0), r(4, 0), { y: 150 });
  if (lt > r(2, 0) && lt < r(4, 0)) caption(g, 'баки с водой в носу, в корме и вдоль бортов', lt, r(2, 0), r(4, 0));
  if (lt > r(3, 0) && lt < r(5, 0)) chip(g, 'насосы гоняют воду туда-обратно', W / 2, 260, eo(seg(lt, r(3, 0), r(3, 0) + .4)) * (1 - seg(lt, r(5, 0) - .2, r(5, 0))));
  if (lt > r(5, 0)) badge(g, 'не давит, а бьёт с размаха', W / 2, 150, eo(seg(lt, r(5, 0), r(5, 0) + .4)), { size: 54 }); }
function sRam(g, lt, s) { draw3(g, 'rm09', ram, lt, s); const f = (lt / 3.2) % 1;
  if (f > .74 && f < .9) { g.save(); g.globalAlpha = 1 - seg(f, .74, .9); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); txt(g, 'БУМ!', W / 2 + 300, 400, { size: 120, weight: 700, align: 'center', color: C.y, alpha: 1 - seg(f, .76, .9) }); }
  const ph = f < .45 ? 'отошёл' : f < .76 ? 'разогнался' : 'ударил'; if (lt > r(9, 7)) badge(g, ph, W / 2, 150, 1, { size: 56, bg: 'rgba(6,14,28,.85)', color: '#fff' });
  else caption(g, 'отходит назад и с ходу налетает на лёд', lt, .3, r(9, 7), { y: 150 });
  if (lt > r(11, 7)) caption(g, 'как баран, который бодает ворота', lt, r(11, 7), s.d + 1); }
function sBub(g, lt, s) { draw3(g, 'bb09', bub, lt, s);
  topTitle(g, 'ВОЗДУХ ВДОЛЬ БОРТА', lt, r(13, 12), s.d + 1, { y: 150, size: 64 });
  if (lt > r(14, 12)) caption(g, 'лёд не прилипает к обшивке', lt, r(14, 12), r(15, 12));
  if (lt > r(15, 12)) caption(g, 'трение падает — идти легче', lt, r(15, 12), s.d + 1); }
function sDraft(g, lt, s) { const st = draw3(g, 'dr09', draft, lt, s);
  const [x, y0] = proj3(st, -4, 0, 1.8), [, yk] = proj3(st, -4, -.9 - .2 * eio(seg(lt, r(18, 16), r(18, 16) + 1.5)) * (1 - eio(seg(lt, r(19, 16) + .5, r(19, 16) + 2))), 1.8);
  if (lt > r(17, 16)) { const a = eo(seg(lt, r(17, 16), r(17, 16) + .4)); g.save(); g.globalAlpha = a; g.strokeStyle = C.y; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, yk); g.stroke(); g.restore();
    const d = 8.5 + 2 * clamp((yk - y0) / Math.max(1, (yk - y0)) * 0 + eio(seg(lt, r(18, 16), r(18, 16) + 1.5)) * (1 - eio(seg(lt, r(19, 16) + .5, r(19, 16) + 2))));
    txt(g, d.toFixed(1).replace('.', ',') + ' м', x + 30, (y0 + yk) / 2 + 20, { size: 64, weight: 700, align: 'left', color: C.y, alpha: a }); }
  topTitle(g, 'ОСАДКА МЕНЯЕТСЯ', lt, .1, r(19, 16), { y: 150, size: 64 });
  if (lt > r(19, 16)) caption(g, 'открытое море и мелкие устья сибирских рек', lt, r(19, 16), r(21, 16), { y: 150 });
  if (lt > r(21, 16)) badge(g, 'один ледокол вместо двух', W / 2, 150, eo(seg(lt, r(21, 16), r(21, 16) + .4)), { size: 54 }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sTanks },
  { t0: T[7], type: 'custom', fn: sRam },
  { t0: T[12], type: 'custom', fn: sBub },
  { t0: T[16], type: 'custom', fn: sDraft },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_drift_ice": "assets/img/px_drift_ice.jpg", "l50_ice": "assets/img/l50_ice.jpg", "ob_pier": "assets/img/ob_pier.jpg", "taymyr_ice": "assets/img/taymyr_ice.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"px_bubbles": "assets/vid/px_bubbles.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 3.15, "src": "px_drift_ice", "fi": 0},
  {"t0": 14.73, "t1": 18.97, "src": "l50_ice"},
  {"t0": 40.97, "t1": 44.57, "src": "px_bubbles", "vid": true},
  {"t0": 57.95, "t1": 63.33, "src": "ob_pier", "cap": "Обская губа — мелководье", "fo": 0},
  {"t0": 62.63, "t1": 67.52, "src": "taymyr_ice", "cap": "мелкосидящий ледокол «Таймыр»", "fo": 0}
]);
