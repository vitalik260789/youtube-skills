// Блок 08 — главная хитрость: нос-«ложка» заползает на лёд и проламывает его весом
(() => {
const T = TS['08'], r = r_('08');
const wall = sailStage({ xf: lt => -3 + Math.min(lt, 6) * .3, endf: () => 9, cam: (lt, s, x) => [[0, [26, 1.2, 9], [8, .4, 0], 30], [s.d + .5, [22, 1.5, 12], [6, .5, 0], 30]] });
const climbSlow = climbStage({ cycle: 1e9, cam: (lt, s, x) => [[0, [12, 1.2, 9], [8.6, -.1, 0], 32], [s.d + .5, [11, .5, 7], [8.2, -.3, 0], 34]] });
const climb = climbStage({ cycle: 3.4, cam: (lt, s, x) => [[0, [x + 7, .6, 14], [x + 7.5, -.1, 0], 32], [s.d + .5, [x + 8, 1, 16], [x + 8, 0, 0], 32]] });
const top = sailStage({ speed: .4, lng: [-40], cam: (lt, s, x) => follow(x, [[0, [10, 40, 6], [6, 0, 0], 30], [s.d + .5, [0, 34, 10], [-4, 0, 0], 30]]) });
function sWall(g, lt, s) { draw3(g, 'w08', wall, lt, s);
  if (lt > r(2, 0)) badge(g, '≈ 3 м льда в лоб не пробить', W / 2, 160, eo(seg(lt, r(2, 0), r(2, 0) + .4)), { size: 54 });
  if (lt > r(3, 0)) kinetic(g, 'НУЖНА ХИТРОСТЬ', W / 2, 930, lt, r(3, 0), undefined, { size: 90, align: 'center', color: '#fff', spacing: 4 }); }
function sBow(g, lt, s) { const st = draw3(g, 'bs08', climbSlow, lt, s);
  if (lt < r(6, 4)) chip(g, 'придумали больше 150 лет назад', W / 2, 150, eo(seg(lt, .2, .6)) * (1 - seg(lt, r(6, 4) - .3, r(6, 4))));
  if (lt > r(7, 4)) { tag3(g, st, [8.4, .4, 0], 'нос-«ложка»', lt, r(7, 4), s.d + 1, { dx: -160, dy: -120 }); badge(g, 'нос скошен, как ложка', W / 2, 150, eo(seg(lt, r(7, 4), r(7, 4) + .4)), { size: 54 }); } }
function sClimb(g, lt, s) { const st = draw3(g, 'c08', climb, lt, s), S = st.st;
  const x = S.x, [bx, by] = proj3(st, x + 7.2, 1.2, 1.8), [ix, iy] = proj3(st, x + 9.5, .05, 1.8);
  const push = S.phase > .2 && S.phase < .6 ? 1 : 0; if (push) arrow(g, ix, iy - 260, ix, iy - 30, 1, C.y, 10);
  if (lt > r(10, 8)) badge(g, 'десятки тысяч тонн', W / 2, 150, eo(seg(lt, r(10, 8), r(10, 8) + .4)), { size: 54 });
  else caption(g, 'нос поднимается · корма опускается', lt, r(9, 8), r(10, 8), { y: 150 });
  if (S.phase > .45 && S.phase < .65) txt(g, 'ТРЕСК!', ix, iy - 300, { size: 90, weight: 700, align: 'center', color: '#bfe6ff', alpha: 1 - seg(S.phase, .5, .65) });
  if (lt > r(12, 8)) caption(g, 'сполз · прошёл пару метров · снова заполз', lt, r(12, 8), s.d + 1); }
function sTop(g, lt, s) { draw3(g, 't08', top, lt, s); dim3(g, .25);
  kinetic(g, 'НЕ РЕЖЕТ, А ДАВИТ', W / 2, 500, lt, .1, undefined, { size: 130, align: 'center', color: C.y, spacing: 6 });
  if (lt > r(15, 14)) txt(g, 'важен не только мотор, но и вес', W / 2, 620, { size: 58, align: 'center', alpha: eo(seg(lt, r(15, 14), r(15, 14) + .4)) }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sWall },
  { t0: T[4], type: 'custom', fn: sBow },
  { t0: T[8], type: 'custom', fn: sClimb },
  { t0: T[14], type: 'custom', fn: sTop },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_thick_ice": "assets/img/px_thick_ice.jpg", "bow_crack": "assets/img/bow_crack.jpg", "px_expedition": "assets/img/px_expedition.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 3.93, "t1": 7.51, "src": "px_thick_ice"},
  {"t0": 27.75, "t1": 30.75, "src": "bow_crack", "cap": "лёд трескается под носом"},
  {"t0": 34.01, "t1": 41.37, "src": "px_expedition", "fo": 0}
]);
