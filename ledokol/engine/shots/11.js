// Блок 11 — огни каравана; газ с Ямала; ледовые карты со спутников; маршрут по разводьям
(() => {
const T = TS['11'], r = r_('11');
const meet = sailStage({ speed: .3, lng: [60, 95], extra: (A, lt) => A.lngs.forEach((l, i) => { l.group.position.set(80 + i * 36, 0, 12 + i * 2); l.group.rotation.y = .15; }),
  cam: (lt, s, x) => follow(x, [[0, [-6, 4, 3], [40, 1, 6], 30], [s.d + .5, [-2, 3.6, 3], [50, 1, 8], 28]]) });
const globe = routeGlobeStage({ k: (lt, s) => ({ route: 1, ship: .98 }), cam: (lt, s) => [[0, [8, 8, 10], [2, 4, 1], 26], [s.d + .5, [7, 8.5, 8], [2, 4.2, 1], 24]] });
const map = iceMapStage({ k: (lt, s) => ({ sat: lt > r(11, 5) && lt < r(13, 5), map: eo(seg(lt, r(13, 5), r(13, 5) + 1)) * (1 - seg(lt, r(14, 5), r(14, 5) + 1)), route: eio(seg(lt, r(14, 5), r(14, 5) + 3)), ship: seg(lt, r(14, 5) + 1, s.d), straight: seg(lt, r(15, 5), r(15, 5) + .5) }),
  cam: (lt, s) => [[0, [0, 9, 9], [0, 0, 0], 36], [r(7, 5), [-3, 6, 4], [-2, 0, 0], 36], [r(11, 5), [0, 15, 9], [0, 0, 0], 40], [r(14, 5), [0, 18, 3], [0, 0, 0], 40], [s.d + .5, [0, 18, 2], [0, 0, 0], 40]] });
function sMeet(g, lt, s) { draw3(g, 'mt11', meet, lt, s);
  if (lt < r(2, 0)) caption(g, 'в темноте впереди — огни', lt, .4, r(2, 0));
  if (lt > r(1, 0)) kinetic(g, 'НАШ КАРАВАН', W / 2, 170, lt, r(1, 0), undefined, { size: 90, align: 'center', color: C.y, spacing: 5 });
  if (lt > r(2, 0)) caption(g, 'суда ждут, пока их проведут через лёд', lt, r(2, 0), s.d + 1); }
function sGlobe(g, lt, s) { draw3(g, 'gl11', globe, lt, s); chip(g, 'газовозы со сжиженным газом', W / 2, 150, eo(seg(lt, .1, .5)));
  if (lt > r(4, 2)) chapterCard(g, 'Ямал · Сабетта', 'порт отгрузки газа', lt, s.d + 2); }
function sMap(g, lt, s) { draw3(g, 'mp11', map, lt, s);
  if (lt < r(7, 5)) topTitle(g, 'КУДА ИДТИ?', lt, .1, r(7, 5), { y: 150 });
  if (lt > r(8, 5) && lt < r(10, 5)) badge(g, 'тёмные полосы — разводья', W / 2, 150, eo(seg(lt, r(8, 5), r(8, 5) + .4)) * (1 - seg(lt, r(10, 5) - .2, r(10, 5))), { size: 54 });
  if (lt > r(11, 5) && lt < r(13, 5)) chip(g, 'ледовые карты — по снимкам со спутников', W / 2, 150, eo(seg(lt, r(11, 5), r(11, 5) + .4)));
  if (lt > r(13, 5) && lt < r(14, 5) + .5) { const a = eo(seg(lt, r(13, 5), r(13, 5) + .6)) * (1 - seg(lt, r(14, 5), r(14, 5) + .5));
    [['молодой, тонкий', '#7fd0ff'], ['однолетний', '#3e7fd8'], ['старый, толстый', '#9a4bd6']].forEach(([t, c], i) => { g.save(); g.globalAlpha = a; g.fillStyle = c; rrect(g, 120, 300 + i * 90, 60, 50, 8); g.fill(); g.restore(); txt(g, t, 210, 340 + i * 90, { size: 44, alpha: a }); }); }
  if (lt > r(15, 5)) caption(g, 'объехать иногда быстрее, чем ломать в лоб', lt, r(15, 5), r(16, 5));
  if (lt > r(16, 5)) caption(g, 'как в пробке: короткая дорога — не всегда быстрая', lt, r(16, 5), s.d + 1); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sMeet },
  { t0: T[3], type: 'custom', fn: sGlobe },
  { t0: T[5], type: 'custom', fn: sMap },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_yamal": "assets/img/px_yamal.jpg", "satice": "assets/img/satice.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"px_lng": "assets/vid/px_lng.webm", "arctic_glint": "assets/vid/arctic_glint.webm", "px_floe_edge": "assets/vid/px_floe_edge.webm", "px_iceberg_top": "assets/vid/px_iceberg_top.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 7.25, "t1": 13.13, "src": "px_lng", "vid": true, "cap": "газовоз", "fo": 0},
  {"t0": 12.43, "t1": 19.99, "src": "px_yamal", "cap": "полуостров Ямал", "fo": 0},
  {"t0": 19.29, "t1": 27.65, "src": "arctic_glint", "vid": true, "cap": "Арктика из космоса", "fo": 0},
  {"t0": 26.95, "t1": 32.07, "src": "px_floe_edge", "vid": true, "cap": "разводье"},
  {"t0": 36.51, "t1": 41.97, "src": "satice", "cap": "морской лёд со спутника"},
  {"t0": 49.27, "t1": 57.41, "src": "px_iceberg_top", "vid": true, "fo": 0}
]);
