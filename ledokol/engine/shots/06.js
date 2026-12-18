// Блок 06 — три винта, 60 МВт; «Ермак» на угле против семи лет без заправки
(() => {
const T = TS['06'], r = r_('06');
const prop = propStage({ house: (lt) => lt > r(1, 0), cam: (lt, s) => [[0, [-3.5, -.4, 6], [-8.2, -.6, 0], 32], [r(1, 0), [-5.5, -.6, 6.5], [-8.8, -.8, .9], 32], [r(3, 0), [-4, .2, 7], [-8.2, -.5, 0], 30], [r(5, 0), [-3, 0, 8], [-8.2, -.5, 0], 30]] });
const months = THREE => { const scene = new THREE.Scene(), camera = newCam(THREE, 30); blueprintStudio(THREE, scene);
  const n = 84, inst = new THREE.InstancedMesh(new (window.T3.RoundedBoxGeometry)(.8, .8, .8, 2, .1), new THREE.MeshStandardMaterial({ color: 0x3ddc84, emissive: 0x1a7a40, emissiveIntensity: .5, roughness: .4 }), n); scene.add(inst);
  const coal = box(THREE, .8, .8, .8, new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: .9 }), .1); scene.add(coal);
  const m4 = new THREE.Matrix4();
  return { scene, camera, bloom: [.6, .5, .85], update: (lt, s) => { const k = s.kk(lt);
    coal.position.set(-8.5, -.9, 0); coal.scale.setScalar(.001 + .999 * back(clamp(k.coal)));
    for (let i = 0; i < n; i++) { const a = back(clamp(k.u * n * 1.05 - i)); m4.compose(new THREE.Vector3(-6 + (i % 12) * 1.0, -.9 + Math.floor(i / 12) * 1.0, 0), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1).multiplyScalar(.001 + .999 * clamp(a))); inst.setMatrixAt(i, m4); }
    inst.instanceMatrix.needsUpdate = true;
    camKeys(camera, lt, [[0, [-1.5, .6, 17], [-1.5, .3, 0], 34], [s.d + .5, [-1, .8, 18], [-1, .4, 0], 34]]); } }; };
const full = sailStage({ speed: .3, cam: (lt, s, x) => follow(x, [[0, [24, 6, -14], [0, .5, 0], 30], [s.d + .5, [14, 4, -18], [-2, .5, 0], 30]]) });
function sProp(g, lt, s) { const st = draw3(g, 'pr06', prop, lt, s);
  topTitle(g, 'ТРИ ВИНТА', lt, .1, r(1, 0), { y: 150 });
  if (lt > r(1, 0)) chip(g, 'Ø больше 6 м — как двухэтажный дом', W / 2, 150, eo(seg(lt, r(1, 0), r(1, 0) + .4)) * (1 - seg(lt, r(2, 0) - .2, r(2, 0))));
  if (lt > r(2, 0)) chip(g, '≈ 60 тонн каждый', W / 2, 150, eo(seg(lt, r(2, 0), r(2, 0) + .4)) * (1 - seg(lt, r(3, 0) - .2, r(3, 0))));
  if (lt > r(3, 0)) bigNum(g, W / 2, 230, 60, lt, r(3, 0), { size: 150, unit: ' МВт', dur: 1 });
  if (lt > r(4, 0)) badge(g, '≈ 600 легковых машин в пол', W / 2, 950, eo(seg(lt, r(4, 0), r(4, 0) + .4)), { size: 54 }); }
function sFuel(g, lt, s) {
  s.kk = l => ({ coal: seg(l, r(6, 5), r(6, 5) + .5), u: seg(l, r(8, 5), r(9, 5) + 1) });
  const st = draw3(g, 'mo06', months, lt, s);
  if (lt > r(6, 5)) { const [x, y] = proj3(st, -8.5, 0, 0); txt(g, 'уголь «Ермака»', x, y - 30, { size: 46, align: 'center', alpha: eo(seg(lt, r(6, 5), r(6, 5) + .4)) });
    txt(g, '≈ 1 месяц', x, y + 160, { size: 60, weight: 700, align: 'center', color: '#c9d4e6', alpha: eo(seg(lt, r(7, 5), r(7, 5) + .4)) }); }
  if (lt > r(8, 5)) { txt(g, 'топливо «Арктики»', 1130, 260, { size: 50, align: 'center', color: C.g, alpha: eo(seg(lt, r(8, 5), r(8, 5) + .4)) });
    bigNum(g, 1130, 860, 7, lt, r(8, 5) + .3, { size: 110, unit: ' лет', dur: 1.4, color: C.g }); }
  if (lt > r(9, 5)) kinetic(g, 'СЕМЬ ЛЕТ!', W / 2, 560, lt, r(9, 5), r(10, 5), { size: 160, align: 'center', color: C.y, spacing: 6 }); }
function sFull(g, lt, s) { draw3(g, 'fu06', full, lt, s); caption(g, 'до ближайшего порта — неделя пути', lt, r(11, 10), s.d + 1); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sProp },
  { t0: T[5], type: 'custom', fn: sFuel },
  { t0: T[10], type: 'custom', fn: sFull },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"px_ib_nuclear": "assets/img/px_ib_nuclear.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 29.45, "t1": 38.08, "src": "px_ib_nuclear", "fo": 0}
]);
