// Блок 05 — сердце корабля: два РИТМ-200, цепочка реактор → пар → турбины → ток → моторы → винты; «электричка»
(() => {
const T = TS['05'], r = r_('05');
const on = (lt, t) => eo(seg(lt, t, t + .6));
const chain = plantChainStage({ k: (lt, s) => ({ r: on(lt, r(1, 0)), l1: on(lt, r(6, 0)), st: on(lt, r(7, 0)), tu: on(lt, r(8, 0)), el: on(lt, r(9, 0)), mo: on(lt, r(10, 0)) }),
  cam: (lt, s) => [[0, [8, 9, 20], [-2, 0, 0], 30], [r(1, 0), [1.5, 3, 6], [-.8, 0, 0], 32], [r(4, 0), [-2, 6, 12], [-4, -.2, 0], 30], [r(6, 0), [.5, 2.5, 5], [-1, 0, 0], 32],
    [r(8, 0), [-2.5, 2.5, 5.5], [-3.8, -.2, 0], 32], [r(10, 0), [-5.5, 2.4, 5.5], [-7, -.4, 0], 32], [r(11, 0), [-1, 7, 15], [-3, 0, 0], 30], [s.d + .5, [-1, 8, 17], [-3, 0, 0], 30]] });
function sChain(g, lt, s) {
  const st = draw3(g, 'ch05', chain, lt, s);
  if (lt < r(1, 0) + .3) topTitle(g, 'СЕРДЦЕ КОРАБЛЯ', lt, .1, r(1, 0) + .3, { y: 150 });
  tag3(g, st, [-.6, .6, .55], 'два реактора «РИТМ-200»', lt, r(2, 0), r(4, 0), { dx: 160, dy: -120 });
  if (lt > r(3, 0) && lt < r(4, 0) + .3) badge(g, '175 МВт тепла — каждый', W / 2, 940, eo(seg(lt, r(3, 0), r(3, 0) + .4)) * (1 - seg(lt, r(4, 0), r(4, 0) + .3)), { size: 54 });
  if (lt > r(4, 0) && lt < r(6, 0)) { const [ax, ay] = proj3(st, -.6, 0, 0), [bx, by] = proj3(st, -8, -.5, 0);
    arrow(g, ax, ay, bx, by, eo(seg(lt, r(4, 0), r(4, 0) + .8)), C.r, 8); caption(g, 'реактор крутит винт напрямую?', lt, r(4, 0), r(6, 0), { y: 150 });
    strike(g, (ax + bx) / 2 - 160, (ay + by) / 2 - 100, (ax + bx) / 2 + 160, (ay + by) / 2 + 100, eo(seg(lt, r(5, 0), r(5, 0) + .3))); }
  const steps = [[[-.6, .5, -.55], 'реактор греет воду', r(6, 0), r(7, 0)], [[-1.25, .5, -.55], 'второй контур: пар', r(7, 0), r(8, 0)], [[-3.3, .1, -.55], 'турбины → генераторы', r(8, 0), r(9, 0) + .5],
    [[-5.4, .1, .5], 'электричество', r(9, 0), r(10, 0)], [[-6.3, -.2, 1.05], 'электромоторы → винты', r(10, 0), r(11, 0)]];
  steps.forEach(([p, t, a, b]) => tag3(g, st, p, t, lt, a, b, { dx: 140, dy: -130 }));
  if (lt > r(11, 0)) { kinetic(g, 'ЭТО ЭЛЕКТРИЧКА', W / 2, 170, lt, r(12, 0), undefined, { size: 90, align: 'center', color: C.y, spacing: 4 });
    if (lt > r(14, 0)) txt(g, 'которая везёт электростанцию с собой', W / 2, 270, { size: 54, align: 'center', alpha: eo(seg(lt, r(14, 0), r(14, 0) + .5)) }); }
}
window.SEG = { shots: [{ t0: 0, type: 'custom', trans: .3, fn: sChain }] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_genhall": "assets/img/px_genhall.jpg", "elektrichka": "assets/img/elektrichka.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 21.33, "t1": 24.33, "src": "px_genhall", "cap": "турбина и генератор"},
  {"t0": 31.63, "t1": 37.47, "src": "elektrichka", "cap": "колёса электрички крутят электромоторы"}
]);
