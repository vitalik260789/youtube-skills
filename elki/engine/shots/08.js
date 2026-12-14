// Блок 08 — расчёт 1: сколько ёлок одновременно
(() => {
const T = TS['08'];
const r = (i, b) => T[i] - T[b];
function fieldStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 34);
  nightWorld(THREE, scene, { fog: .006, sh: 60, moon: .5, hemi: .35, gsize: 900 });
  const pts = [], R = rng(31); for (let i = -40; i < 40; i++) for (let j = 0; j < 70; j++) pts.push([i * 3.2 + (R() - .5) * 1.6, -j * 3.2 + (R() - .5) * 1.6, 1.6 + R() * .8]);
  const ord = pts.map(([x, z]) => Math.hypot(x, z + 10) / 170 + rng(1)() * 0);
  const forest = makeForest(THREE, scene, pts, { per: 6, size: .7, seed: 8 }); const snow = snowfall(THREE, scene, 2000, [60, 25, 60], [0, 0, -10]);
  return { scene, camera, bloom: [.9, .5, .78], update: (lt, s) => { const t = i => r(i, 0); snow(lt);
    const p = eo(seg(lt, t(6), t(6) + 2.5)) * 1.05; forest(i => clamp((p - ord[i]) / .05), lt);
    camKeys(camera, lt, [[0, [0, 3, 14], [0, 3, -30], 34], [t(6), [0, 6, 12], [0, 2, -40], 36], [s.d + .5, [0, 40, 40], [0, 0, -70], 40]]); } };
}
function calc(g, lt, s) {
  draw3(g, 'field08', fieldStage, lt, s); veil(g, .75);
  badge(g, 'РАСЧЁТ №1 · одновременно, в одну секунду', W / 2, 110, eo(seg(lt, .05, .5)), { size: 44 });
  const t = i => r(i, 0);
  formula(g, [['1 100 МВт', t(2)], ['=', t(3), C.dim], ['1 100 000 000 Вт', t(3) + .2, '#fff']], W / 2, 270, lt, 72);
  if (lt > t(4)) formula(g, [['÷ 10 Вт', t(4), '#8fd0ff'], ['на одну ёлку', t(4) + .3, C.dim]], W / 2, 380, lt, 60);
  if (lt > t(6)) { bigNum(g, W / 2, 600, 110000000, lt, t(6), { size: 150, dur: 1.6 });
    txt(g, 'ёлок одновременно', W / 2, 680, { size: 50, align: 'center', color: C.y, alpha: eo(seg(lt, t(7), t(7) + .3)) }); }
}
function veil(g, a, y1 = 620) { const gr = g.createLinearGradient(0, 0, 0, y1 + 300); gr.addColorStop(0, `rgba(4,10,22,${a})`); gr.addColorStop(1, 'rgba(4,10,22,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, y1 + 300); }
const inRu = ([lo, la]) => lo > 27 && lo < 180 && la > 45 && la < 78 && !(lo < 60 && la < 50) && !(lo > 75 && la < 50) && !(lo > 120 && la < 42);
function ruStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  scene.background = new THREE.Color(0x030814); scene.environment = G3.room; scene.environmentIntensity = .2;
  const sun = new THREE.DirectionalLight(0x9fb8ff, .8); sun.position.set(-10, 6, 10); scene.add(sun);
  const st = new Float32Array(3000 * 3), R = rng(3); for (let i = 0; i < 3000; i++) { const v = [R() - .5, R() - .5, R() - .5], l = Math.hypot(...v) || 1; st.set(v.map(x => x / l * 300), i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(st, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: .8, color: 0x8899bb })));
  const glb = makeGlobe(THREE, scene, 5);
  return { scene, camera, bloom: [.9, .5, .7], update: (lt, s) => { const t = i => r(i, 8);
    const old = eo(seg(lt, t(14), t(15)));
    glb.set(eo(seg(lt, .2, 1.6)) * (1 - old * (1 - 1 / 8)), lt, old > .5 ? BULB_OLD : BULB, inRu);
    glb.grp.rotation.set(0, Math.PI + .2 + lt * .01, 0);
    camKeys(camera, lt, [[0, [0, 9, 12], [0, 2.8, 0], 30], [s.d + .5, [0, 8, 11], [0, 2.8, 0], 30]]); } };
}
function russia(g, lt, s) {
  draw3(g, 'ru08', ruStage, lt, s);
  const t = i => r(i, 8);
  const old = eo(seg(lt, t(14), t(15)));
  badge(g, '110 млн ёлок', 360, 140, eo(seg(lt, 0, .4)) * (1 - old), { size: 54 });
  if (lt > t(9)) card(g, 1560, 170, 620, 170, eo(seg(lt, t(9), t(9) + .4)), {}, g2 => { ltxt(g2, 'в России живёт', 0, -35, 38, C.dim, 500); ltxt(g2, '≈ 146 млн человек', 0, 30, 54, '#fff', 700); });
  const pa = eo(seg(lt, t(10), t(10) + .4)) * (1 - old);
  if (pa > 0) { g.save(); g.globalAlpha = pa; g.fillStyle = 'rgba(6,14,28,.9)'; rrect(g, 520, 670, 780, 420, 24); g.fill(); for (let i = 0; i < 4; i++) { person(g, 640 + i * 180, 1000, 150); if (i < 3) tree(g, 640 + i * 180, 830, 130, 1, lt, { lights: 12, seed: i }); }
    txt(g, 'ёлка у трёх из четырёх', 910, 1060, { size: 44, align: 'center', color: C.y }); g.restore(); }
  if (old > 0) { badge(g, 'старые лампы: 1,1 млрд ÷ 80 ≈ 14 млн', 640, 140, old, { size: 50, bg: '#ffb347' });
    if (lt > t(16)) badge(g, 'разница в 8 раз — вот что значат светодиоды', W / 2, 1000, eo(seg(lt, t(16), t(16) + .4)), { size: 46, bg: 'rgba(40,60,90,.95)', color: '#fff' }); }
}
window.SEG = { img: { redsq: 'assets/img/redsquare_tree.jpg', }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: calc },
  { t0: T[8], type: 'custom', trans: .35, fn: russia },
], inserts: [{ t0: T[11], t1: T[11] + 3.4, src: 'redsq', cap: 'ёлка на Красной площади' }] };
})();
