// Блок 15 — финал: подписка, лайк, вопрос в комментарии, с Новым годом
(() => {
const T = TS['15'];
function finStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  nightWorld(THREE, scene, { fog: .03, sh: 20, moon: .6 });
  const tr = makeFir(THREE, 4, { lights: 180, snow: true, seed: 15 }); scene.add(tr.group);
  const pts = []; const R = rng(5); for (let i = 0; i < 300; i++) { const a = R() * 6.28, rr = 8 + R() * 40, x = Math.cos(a) * rr, z = Math.sin(a) * rr - 8; if (z > -4 && Math.abs(x) < 10) continue; pts.push([x, z, 2 + R() * 3]); }
  const forest = makeForest(THREE, scene, pts, { per: 6, size: .6, seed: 6 }); const snow = snowfall(THREE, scene, 3000, [30, 15, 30], [0, 0, 2]);
  return { scene, camera, bloom: [.85, .5, .82], update: (lt, s) => { snow(lt); tr.setLights(1, lt, 1); forest(() => eo(seg(lt, 1, 4)), lt); tr.group.rotation.y = lt * .05;
    camKeys(camera, lt, [[0, [4, 2.5, 10], [3.2, 2.2, 0], 32], [s.d + .5, [6, 3, 12], [4.4, 2.6, 0], 32]]); } };
}
function finale(g, lt, s) {
  draw3(g, 'fin15', finStage, lt, s); topGarland(g, lt, eo(seg(lt, .2, .8)));
  { const gr = g.createLinearGradient(700, 0, W, 0); gr.addColorStop(0, 'rgba(4,10,22,0)'); gr.addColorStop(.3, 'rgba(4,10,22,.6)'); gr.addColorStop(1, 'rgba(4,10,22,.75)'); g.fillStyle = gr; g.fillRect(700, 0, W - 700, H); }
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
