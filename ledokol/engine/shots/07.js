// Блок 07 — безопасно ли жить рядом с реакторами; РИТМ-200 на суше в Якутии
(() => {
const T = TS['07'], r = r_('07');
const chain = plantChainStage({ k: (lt, s) => ({ r: 1, l1: 1, st: 1, tu: 1, el: 1, mo: 1, sh1: seg(lt, r(5, 0), r(5, 0) + .6), sh2: seg(lt, r(5, 0) + 1, r(5, 0) + 1.6) }),
  cam: (lt, s) => [[0, [6, 8, 18], [-1, 0, 0], 30], [r(4, 0), [2.5, 3, 7], [-.6, 0, 0], 32], [r(6, 0), [3, 4.5, 9], [-.6, 0, 0], 32], [s.d + .5, [4, 5, 11], [-1, 0, 0], 30]] });
const sail = sailStage({ speed: .35, lng: [-40], cam: (lt, s, x) => follow(x, [[0, [-30, 16, 30], [0, 0, 0], 28], [s.d + .5, [-20, 10, 26], [0, 0, 0], 28]]) });
const tundra = tundraPlantStage({ cam: (lt, s) => [[0, [26, 10, 34], [0, 2, 0], 30], [s.d + .5, [14, 5, 22], [0, 2, 0], 32]] });
function sSafe(g, lt, s) { const st = draw3(g, 'sf07', chain, lt, s);
  if (lt < r(3, 0)) { dim3(g, .45); kinetic(g, 'А НЕ ОПАСНО?', W / 2, 520, lt, r(1, 0) - .1, r(3, 0), { size: 130, align: 'center', color: C.y, spacing: 6 });
    txt(g, 'полгода — в паре десятков метров от реакторов', W / 2, 640, { size: 50, align: 'center', alpha: eo(seg(lt, r(2, 0), r(2, 0) + .4)) * (1 - seg(lt, r(3, 0) - .3, r(3, 0))) }); }
  tag3(g, st, [-.6, .9, -1.1], 'отдельный защищённый отсек', lt, r(4, 0), r(5, 0) + .2, { dx: 150, dy: -110 });
  tag3(g, st, [-.6, .7, 1.2], 'сталь', lt, r(5, 0) + .3, r(6, 0), { dx: 150, dy: -90 }); tag3(g, st, [-.6, -.8, 1.35], 'бетон', lt, r(5, 0) + 1.2, r(6, 0), { dx: 150, dy: 90 });
  if (lt > r(6, 0)) chip(g, 'у каждого дозиметр · каждая доза записана', W / 2, 150, eo(seg(lt, r(6, 0), r(6, 0) + .4))); }
function sYears(g, lt, s) { draw3(g, 'y07', sail, lt, s); dim3(g, .3); bigNum(g, W / 2, 560, 60, lt, .2, { size: 220, unit: '+ лет', dur: 1.4 });
  txt(g, 'атомные ледоколы в Арктике', W / 2, 670, { size: 56, align: 'center', alpha: eo(seg(lt, .6, 1)) }); }
function sTundra(g, lt, s) { draw3(g, 't07', tundra, lt, s);
  if (lt < r(10, 8)) topTitle(g, 'ЛЮБОПЫТНАЯ ДЕТАЛЬ', lt, .1, r(10, 8), { y: 150 });
  if (lt > r(10, 8)) chapterCard(g, 'Якутия', 'малая АЭС на базе «РИТМ-200» · строится', lt, r(12, 8) - r(10, 8) + 10);
  if (lt > r(11, 8)) caption(g, 'тот же реактор — свет и тепло для посёлка', lt, r(11, 8), r(12, 8), { y: 150 });
  if (lt > r(12, 8)) caption(g, 'об этом — отдельный ролик на канале', lt, r(12, 8), s.d + 1, { y: 150, color: C.y }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sSafe },
  { t0: T[7], type: 'custom', fn: sYears },
  { t0: T[8], type: 'custom', fn: sTundra },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_core": "assets/img/px_core.jpg", "dosimeter": "assets/img/dosimeter.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"px_taiga": "assets/vid/px_taiga.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 3.97, "t1": 7.81, "src": "px_core"},
  {"t0": 15.79, "t1": 18.79, "src": "dosimeter", "cap": "дозиметр"},
  {"t0": 31.93, "t1": 35.21, "src": "px_taiga", "vid": true, "cap": "Якутия"}
]);
