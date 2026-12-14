// Блок 03 — герой: один энергоблок ВВЭР-1200, 1200 МВт и 1100 в сеть
(() => {
const T = TS['03'];
const r = (i, b) => T[i] - T[b];
function hero(g, lt, s) {
  photoBg(g, 'unit', lt, s.d + 1, { from: [1.0, .7, .5, 0], to: [1.18, .74, .5, 0] }, {});
  const a1 = eo(seg(lt, r(1, 0), r(1, 0) + .5));
  badge(g, 'энергоблоки с реактором ВВЭР-1200', W / 2, 130, a1, { size: 48, bg: 'rgba(4,10,22,.85)', color: '#fff' });
  snow(g, lt, .5);
}
function plantStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  nightWorld(THREE, scene, { fog: .012, sh: 40, moon: .7, hemi: .4 });
  const plant = makePlant(THREE, 1.6); plant.position.set(0, 0, 0); scene.add(plant);
  const steam = makeSteam(THREE, scene, -9.6, 19.5, -4.8, 1.6);
  const fl = new THREE.SpotLight(0xffd9a0, 120, 80, .5, .7, 1.5); fl.position.set(18, 16, 22); fl.target.position.set(4, 4, 0); scene.add(fl); scene.add(fl.target);
  const pts = []; for (let i = 0; i < 70; i++) { const a = i * 2.4, rr = 26 + (i % 7) * 3; pts.push([Math.cos(a) * rr, Math.sin(a) * rr - 8, 2.2 + (i % 5) * .5]); }
  const forest = makeForest(THREE, scene, pts, { per: 1, seed: 3 });
  const snow = snowfall(THREE, scene, 2500, [60, 25, 60], [0, 0, 6]);
  return { scene, camera, bloom: [.9, .55, .8], update: (lt, s) => { steam(lt); snow(lt); forest(() => 0, lt);
    camKeys(camera, lt, [[0, [44, 9, 46], [2, 8, 0], 30], [s.d + .5, [22, 13, 58], [0, 8, 0], 30]]); } };
}
function first(g, lt, s) {
  draw3(g, 'plant03', plantStage, lt, s);
  const a = eo(seg(lt, 0, .5));
  const gr = g.createLinearGradient(0, 0, 900, 0); gr.addColorStop(0, `rgba(4,10,22,${.75 * a})`); gr.addColorStop(1, 'rgba(4,10,22,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1000, H);
  txt(g, 'первый такой блок', 110, 330, { size: 46, color: C.dim, alpha: a });
  txt(g, 'Нововоронежская', 110, 430, { size: 82, weight: 700, color: '#fff', alpha: eo(seg(lt, .15, .65)) });
  txt(g, 'станция', 110, 520, { size: 82, weight: 700, color: '#fff', alpha: eo(seg(lt, .2, .7)) });
  txt(g, 'пуск в 2016 году', 110, 620, { size: 60, weight: 700, color: C.y, alpha: eo(seg(lt, .4, .9)) });
  const a3 = back(seg(lt, r(4, 3), r(4, 3) + .5)); if (a3 > 0) badge(g, 'этим летом — 10 лет!', 420, 760, a3, { size: 60 });
}
function pieStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  studio(THREE, scene, { ki: 110, ri: .35 }); scene.children.forEach(o => { if (o.isMesh && o.geometry.type === 'PlaneGeometry') o.material.roughness = .75; });
  const R = 3, hgt = .7, cut = .08 * Math.PI * 2;
  const mBlue = new THREE.MeshPhysicalMaterial({ color: 0x1d5fae, roughness: .25, metalness: .1, clearcoat: 1, clearcoatRoughness: .15, roughnessMap: noiseTex(THREE, 128, 90, 30, 4) });
  const mOr = new THREE.MeshPhysicalMaterial({ color: 0xff7a2a, roughness: .3, clearcoat: 1, clearcoatRoughness: .2, emissive: 0x331000 });
  // CylinderGeometry: theta=0 направлен по +z; срез — сектор от 0 до cut
  const main = new THREE.Mesh(new THREE.CylinderGeometry(R, R, hgt, 128, 1, false, cut, Math.PI * 2 - cut), mBlue);
  const slice = new THREE.Mesh(new THREE.CylinderGeometry(R, R, hgt, 24, 1, false, 0, cut), mOr);
  const gm = new THREE.Group(); [main, slice].forEach(m => { m.castShadow = m.receiveShadow = true; gm.add(m); }); gm.position.y = hgt / 2 + .02; scene.add(gm);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R + .25, .025, 8, 160), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.3, .3), toneMapped: false })); ring.rotation.x = Math.PI / 2; ring.position.y = .03; scene.add(ring);
  const glow = new THREE.PointLight(0xff8a3d, 0, 8, 2); scene.add(glow);
  return { scene, camera, bloom: [.7, .5, .85], update: (lt, s) => {
    const full = eo(seg(lt, .3, 1.1)), bite = eio(seg(lt, r(8, 5), r(8, 5) + .9)), mid = cut / 2;
    gm.scale.set(.2 + .8 * full, full, .2 + .8 * full); gm.rotation.y = -.7 + lt * .03;
    const dx = Math.sin(mid) * 1.3 * bite, dz = Math.cos(mid) * 1.3 * bite; slice.position.set(dx, .9 * bite, dz);
    slice.rotation.set(0, 0, 0); mOr.color.setRGB(lerp(.114, 1, bite), lerp(.373, .48, bite), lerp(.682, .165, bite)); glow.intensity = 6 * bite; glow.position.set(dx * 1.5, 1.5, dz * 1.5); ring.scale.setScalar(.2 + .8 * full);
    camKeys(camera, lt, [[0, [.5, 9.5, 13.5], [3.6, -.3, 0], 32], [s.d + .5, [-1, 8.5, 13], [3.4, -.3, 0], 32]]);
  } };
}
function power(g, lt, s) {
  draw3(g, 'pie03', pieStage, lt, s);
  topTitle(g, 'МОЩНОСТЬ БЛОКА', lt, .05, undefined, { size: 60 });
  const full = eo(seg(lt, .3, 1.1));
  const big = lt < r(10, 5) ? '1 200' : '≈ 1 100';
  txt(g, big, 700, 270, { size: 120, weight: 700, align: 'center', color: '#fff', alpha: full });
  txt(g, 'мегаватт', 700, 340, { size: 46, align: 'center', color: C.dim, alpha: full });
  const na = eo(seg(lt, r(8, 5) + .4, r(8, 5) + .9));
  if (na > 0) { txt(g, 'станция ест сама:', 1560, 330, { size: 50, align: 'center', color: C.o, alpha: na });
    ['насосы', 'вентиляторы', 'системы управления'].forEach((w, i) => { const b = eo(seg(lt, r(9, 5) + i * .5, r(9, 5) + i * .5 + .4));
      badge(g, w, 1560, 440 + i * 110, b, { size: 40, bg: 'rgba(255,138,61,.25)', color: '#ffd7bd' }); }); }
  const sa = eo(seg(lt, r(10, 5), r(10, 5) + .5));
  if (sa > 0) { arrow(g, 1180, 860, 1420, 860, sa, C.y, 8); txt(g, 'в сеть, людям', 1620, 875, { size: 52, align: 'center', color: C.y, alpha: sa }); }
  const st = back(seg(lt, r(12, 5), r(12, 5) + .5));
  if (st > 0) { g.save(); g.translate(700, 990); g.rotate(-.04); badge(g, 'считаем с этой цифрой', 0, 0, st, { size: 46 }); g.restore(); }
}
window.SEG = { img: { ctrl: 'assets/img/control_room.jpg',  unit: 'assets/img/laes_winter.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: hero },
  { t0: T[3], type: 'custom', trans: .35, fn: first },
  { t0: T[5], type: 'custom', trans: .35, fn: power },
], inserts: [{ t0: T[9], t1: T[10] + .5, src: 'ctrl', cap: 'блочный щит управления' }] };
})();
