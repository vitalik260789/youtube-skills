// Блок 12 — газовозы-почти-ледоколы: идут кормой вперёд; канал уже газовоза
(() => {
const T = TS['12'], r = r_('12');
const solo = sailStage({ noIb: true, speed: .3, lng: [0], w: 2.6, endf: (lt, s, x) => x + 15.2, extra: (A, lt, s, x) => { const l = A.lngs[0].group; const k = eio(seg(lt, r(3, 0), r(3, 0) + 2.5)); l.rotation.y = Math.PI * k; },
  cam: (lt, s, x) => follow(x, [[0, [30, 10, 34], [0, 1, 0], 30], [r(3, 0), [20, 14, 30], [0, 1, 0], 30], [r(4, 0), [-26, 3, 10], [-14, -.3, 0], 30], [s.d + .5, [-30, 4, 14], [-12, 0, 0], 30]]) });
const conv = sailStage({ speed: .35, lng: [-26, -60], cam: (lt, s, x) => follow(x, [[0, [-8, 7, 14], [-26, 1, 0], 30], [s.d + .5, [-14, 8, 16], [-32, 1, 0], 30]]) });
const top = sailStage({ speed: .3, lng: [-26], cam: (lt, s, x) => follow(x, [[0, [-8, 38, .5], [-8, 0, 0], 32], [s.d + .5, [-10, 34, .5], [-10, 0, 0], 32]]) });
function sSolo(g, lt, s) { draw3(g, 'so12', solo, lt, s);
  if (lt < r(2, 0)) topTitle(g, 'САМИ ПОЧТИ ЛЕДОКОЛЫ', lt, r(1, 0) - .3, r(2, 0) + .3, { y: 150 });
  if (lt > r(2, 0) && lt < r(3, 0) + .3) chip(g, '≈ 300 м · сам идёт через 1,5 м льда', W / 2, 150, eo(seg(lt, r(2, 0), r(2, 0) + .4)) * (1 - seg(lt, r(3, 0), r(3, 0) + .3)));
  if (lt > r(3, 0)) badge(g, 'в тяжёлом льду — кормой вперёд', W / 2, 150, eo(seg(lt, r(3, 0), r(3, 0) + .4)), { size: 54 });
  if (lt > r(4, 0)) caption(g, 'поворотные винты · корма для ломания льда', lt, r(4, 0), r(6, 0));
  if (lt > r(6, 0)) caption(g, 'звучит как шутка, но это так', lt, r(6, 0), s.d + 1); }
function sConv(g, lt, s) { draw3(g, 'cv12', conv, lt, s);
  if (lt < r(9, 7)) caption(g, 'зимой лёд толще — без ледокола никак', lt, .3, r(9, 7));
  if (lt > r(9, 7)) chip(g, 'по готовому каналу — лёд до 2 м', W / 2, 150, eo(seg(lt, r(9, 7), r(9, 7) + .4))); }
function sTop(g, lt, s) { const st = draw3(g, 'tp12', top, lt, s), x = st.A.ib.group.position.x;
  if (lt < r(12, 10)) topTitle(g, 'ПОДВОХ', lt, .1, r(12, 10), { y: 150 });
  if (lt > r(12, 10)) kinetic(g, 'ГАЗОВОЗ ШИРЕ ЛЕДОКОЛА', W / 2, 150, lt, r(12, 10), undefined, { size: 76, align: 'center', color: C.y, spacing: 4 });
  const a = eo(seg(lt, r(13, 10), r(13, 10) + .5));
  dim3d(g, st, [x - 1, .5, -1.7], [x - 1, .5, 1.7], '34 м', a, { dx: 120, dy: 0 }); dim3d(g, st, [x - 22, .5, -2.5], [x - 22, .5, 2.5], '≈ 50 м', eo(seg(lt, r(13, 10) + 1, r(13, 10) + 1.5)), { dx: 140, dy: 0, color: '#ff8a7a' });
  if (lt > r(14, 10)) caption(g, 'канал уже корабля, который по нему идёт', lt, r(14, 10), r(15, 10));
  if (lt > r(15, 10)) caption(g, 'края канала газовоз доламывает сам', lt, r(15, 10), r(16, 10));
  if (lt > r(16, 10)) caption(g, 'капитаны всё время на связи', lt, r(16, 10), s.d + 1); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sSolo },
  { t0: T[7], type: 'custom', fn: sConv },
  { t0: T[10], type: 'custom', fn: sTop },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_lng_carrier": "assets/img/px_lng_carrier.jpg", "px_bridge_radar": "assets/img/px_bridge_radar.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 9.81, "src": "px_lng_carrier", "cap": "газовоз", "fi": 0},
  {"t0": 47.45, "t1": 52.58, "src": "px_bridge_radar", "fo": 0}
]);
