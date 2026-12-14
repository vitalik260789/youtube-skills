// Блок 13 — бонус: одна таблетка урана
(() => {
const T = TS['13'];
const r = (i, b) => T[i] - T[b];
function pelletStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 28);
  studio(THREE, scene, { ki: 90, ri: .5, bg: 0x081428 });
  const m = new THREE.MeshPhysicalMaterial({ color: 0x6a645c, roughness: .4, metalness: .3, clearcoat: .4, roughnessMap: noiseTex(THREE, 128, 140, 80, 5) });
  const pl = new THREE.Group(); const body = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .8, 64), m); body.castShadow = true; pl.add(body);
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .82, 24), new THREE.MeshStandardMaterial({ color: 0x050505 })); pl.add(hole);
  pl.position.set(0, .45, 0); scene.add(pl);
  const L = new THREE.PointLight(0x60ff9a, 3, 5, 2); L.position.set(0, .5, 1); scene.add(L);
  return { scene, camera, bloom: [.8, .5, .85], update: (lt, s) => { pl.rotation.set(.35, lt * .5, .15); pl.position.y = .55 + Math.sin(lt * 1.2) * .05;
    camKeys(camera, lt, s.k || [[0, [1.3, 1.6, 5.5], [1.3, .6, 0], 28], [s.d + .5, [1.2, 1.4, 5], [1.2, .6, 0], 28]]); } };
}
function pellet(g, lt, s) {
  const t = i => r(i, 3);
  draw3(g, 'pel13', pelletStage, lt, s);
  txt(g, '1 таблетка', 420, 760, { size: 56, align: 'center', weight: 700 });
  formula(g, [['> 1 000 кВт·ч', 0, '#fff'], ['за всё время в реакторе', .4, C.dim]], 1220, 360, lt, 60);
  if (lt > t(4)) formula(g, [['÷ 1,8 кВт·ч', t(4), '#8fd0ff'], ['ёлка за праздник', t(4) + .3, C.dim]], 1220, 480, lt, 56);
  if (lt > t(5)) { bigNum(g, 1220, 680, 500, lt, t(5), { size: 170, unit: '+', dur: 1.2 }); txt(g, 'Новых годов подряд', 1220, 780, { size: 56, align: 'center', color: C.y, alpha: eo(seg(lt, t(5) + .5, t(5) + .9)) }); }
  if (lt > t(6)) caption(g, 'из кусочка размером с ноготь', lt, t(6), s.d + 1, { y: 960, size: 48 });
}
window.SEG = { img: { peld: 'assets/img/pellets_display.jpg',  pel: 'assets/img/fuel_pellets.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: (g, lt, s) => { draw3(g, 'pel13i', pelletStage, lt, Object.assign({}, s, { k: [[0, [0, 1.2, 6], [0, .3, 0], 28], [s.d + .5, [0, 1.6, 4.5], [0, .5, 0], 28]] })); dim3(g, .35); kinetic(g, 'БОНУС', W / 2, 300, lt, .05, undefined, { size: 160, align: 'center', color: C.y, spacing: 10 }); txt(g, 'одна таблетка урана', W / 2, 410, { size: 60, align: 'center', alpha: eo(seg(lt, .5, .9)) }); } },
  { t0: T[1], type: 'photo', src: 'pel', trans: .35, cam: { from: [1.0, .65, .4, 0], to: [1.25, .68, .38, 0] }, labels: [{ text: 'топливные таблетки: несколько граммов каждая', t0: .4 }] },
  { t0: T[3], type: 'custom', trans: .35, fn: pellet },
], inserts: [{ t0: T[6], t1: T[6] + 3.4, src: 'peld', cap: 'топливные таблетки в музее станции' }] };
})();
