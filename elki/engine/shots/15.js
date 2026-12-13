// Блок 15 — финал: подписка, лайк, вопрос в комментарии, с Новым годом
(() => {
const T = TS['15'];
function finale(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  tree(g, 420, 1020, 760, 1, lt, { lights: 64 });
  snow(g, lt, .8); topGarland(g, lt, eo(seg(lt, .2, .8)));
  txt(g, 'вашей ёлке там места хватит', 1240, 300, { size: 56, align: 'center', alpha: eo(seg(lt, .4, .9)) * (1 - seg(lt, T[1] - .3, T[1])) });
  txt(g, 'с огромным запасом', 1240, 380, { size: 56, align: 'center', color: C.y, alpha: eo(seg(lt, 1, 1.4)) * (1 - seg(lt, T[1] - .3, T[1])) });
  const sa = eo(seg(lt, T[1], T[1] + .5));
  if (sa > 0) { const click = T[1] + 1.4, done = lt > click;
    g.save(); g.globalAlpha = sa; g.translate(1100, 360); const sc = lt > click && lt < click + .18 ? .94 : 1; g.scale(sc, sc);
    g.fillStyle = done ? '#3a4458' : '#e8312f'; rrect(g, -230, -46, 460, 92, 46); g.fill(); ltxt(g, done ? 'ВЫ ПОДПИСАНЫ ✓' : 'ПОДПИСАТЬСЯ', 0, 2, 42, '#fff', 700); g.restore();
    const like = T[1] + 2.4, lk = lt > like; g.save(); g.globalAlpha = sa; g.translate(1540, 360); const ls = lt > like && lt < like + .25 ? 1.2 : 1; g.scale(ls, ls);
    g.fillStyle = lk ? C.y : 'rgba(14,32,60,.92)'; rrect(g, -110, -46, 220, 92, 46); g.fill(); ltxt(g, '👍 ЛАЙК', 0, 2, 40, lk ? '#1a1300' : '#fff', 700); g.restore(); }
  if (lt > T[2]) card(g, 1320, 620, 900, 230, eo(seg(lt, T[2], T[2] + .4)), {}, g2 => { ltxt(g2, 'а у вас какая гирлянда?', 0, -50, 50, '#fff', 700); ltxt(g2, 'старая или светодиодная — пишите в комментариях', 0, 30, 32, C.dim, 500); });
  if (lt > T[3]) { kinetic(g, 'С НАСТУПАЮЩИМ!', 1320, 900, lt, T[3], undefined, { size: 110, align: 'center', color: C.y, spacing: 5 });
    txt(g, 'канал «Лампочка»', 1320, 990, { size: 44, align: 'center', color: '#fff3d0', alpha: eo(seg(lt, T[4], T[4] + .4)) }); }
}
window.SEG = { img: { ctree: 'assets/img/city_tree.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: finale },
], inserts: [{ t0: 0, t1: 3.6, src: 'ctree', fit: true }] };
})();
