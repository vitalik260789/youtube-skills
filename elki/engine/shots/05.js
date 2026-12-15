// Блок 05 — сколько семей кормит один блок; честно про город
(() => {
const T = TS['05'];
const r = (i, b) => T[i] - T[b];
function homes(g, lt, s) {
  photoBg(g, 'block', lt, s.d + 1, { from: [1.02, .5, .5, 0], to: [1.16, .5, .45, 0] }, { dark: .15 });
  badge(g, 'сколько квартир прокормит один блок?', W / 2, 130, eo(seg(lt, r(1, 0), r(1, 0) + .4)), { size: 50, bg: 'rgba(4,10,22,.85)', color: '#fff' });
}
function cityNight(THREE, o = {}) {
  const scene = new THREE.Scene(), camera = newCam(THREE, o.fov || 34);
  nightWorld(THREE, scene, { fog: o.fog || .02, sh: 45, moon: .5, hemi: .35, gsize: 600 });
  const city = makeCity(THREE, scene, { nx: 8, nz: 8, step: 10, seed: o.seed || 7 });
  const snow = snowfall(THREE, scene, 2500, [70, 30, 70], o.snowAt || [0, 0, -10]);
  return { scene, camera, city, snow };
}
function familyStage(THREE) {
  const c = cityNight(THREE, { fog: .022 }); c.city.set(.7);
  return { scene: c.scene, camera: c.camera, bloom: [.7, .45, .9], update: (lt, s) => { c.snow(lt);
    camKeys(c.camera, lt, [[0, [-6, 9, 34], [2, 6, -20], 34], [s.d + .5, [4, 11, 26], [4, 6, -26], 34]]); } };
}
function yearStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  nightWorld(THREE, scene, { fog: .012, sh: 40, moon: .6, hemi: .4 });
  const plant = makePlant(THREE, 1.6); scene.add(plant); const steam = makeSteam(THREE, scene, -9.6, 19.5, -4.8, 1.6);
  const fl = new THREE.SpotLight(0xffd9a0, 120, 80, .5, .7, 1.5); fl.position.set(18, 16, 22); fl.target.position.set(4, 4, 0); scene.add(fl); scene.add(fl.target);
  const snow = snowfall(THREE, scene, 2500, [60, 25, 60], [0, 0, 10]);
  return { scene, camera, bloom: [.8, .5, .82], update: (lt, s) => { steam(lt); snow(lt);
    camKeys(camera, lt, [[0, [-30, 6, 40], [2, 9, 0], 30], [s.d + .5, [-48, 18, 34], [2, 8, 0], 30]]); } };
}
function divideStage(THREE) {
  const c = cityNight(THREE, { fog: .012, seed: 9 });
  return { scene: c.scene, camera: c.camera, bloom: [.7, .45, .9], update: (lt, s) => { const t = i => r(i, 16); c.snow(lt);
    c.city.set(eo(seg(lt, t(17), t(18) + 1.5)));
    camKeys(c.camera, lt, [[0, [0, 12, 30], [0, 8, -20], 36], [s.d + .5, [-10, 60, 50], [0, 0, -34], 40]]); } };
}
function veil(g, a, y0 = 0, y1 = 620) { const gr = g.createLinearGradient(0, y0, 0, y1 + 300); gr.addColorStop(0, `rgba(4,10,22,${a})`); gr.addColorStop(1, 'rgba(4,10,22,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, y1 + 300); }
function family(g, lt, s) {
  draw3(g, 'fam05', familyStage, lt, s); g.fillStyle = 'rgba(4,10,22,.45)'; g.fillRect(0, 0, W, H);
  const t = i => r(i, 2);
  txt(g, 'по данным Высшей школы экономики', W / 2, 170, { size: 44, align: 'center', color: C.dim, alpha: eo(seg(lt, 0, .4)) });
  txt(g, 'обычная семья в месяц', W / 2, 300, { size: 56, align: 'center', alpha: eo(seg(lt, t(3), t(3) + .4)) });
  bigNum(g, W / 2, 470, 206, lt, t(3) + .2, { size: 190, unit: ' кВт·ч' });
  ['свет', 'холодильник', 'стиралка', 'телевизор', 'чайник'].forEach((w, i) => badge(g, w, 360 + i * 300, 640, eo(seg(lt, t(4) + i * .35, t(4) + i * .35 + .35)), { size: 40, bg: 'rgba(40,60,90,.95)', color: '#fff' }));
  const ya = eo(seg(lt, t(6), t(6) + .5));
  if (ya > 0) formula(g, [['206', t(6)], ['× 12 мес', t(6) + .3, C.dim], ['≈ 2 470 кВт·ч в год', t(6) + .8, C.y]], W / 2, 860, lt, 74);
}
function year(g, lt, s) {
  draw3(g, 'year05', yearStage, lt, s); g.fillStyle = 'rgba(4,10,22,.55)'; g.fillRect(0, 0, W, H);
  const t = i => r(i, 7);
  kinetic(g, 'А СКОЛЬКО ДАЁТ БЛОК ЗА ГОД?', W / 2, 160, lt, 0, undefined, { size: 76, align: 'center', color: C.y, spacing: 3 });
  // теоретически
  const ta = eo(seg(lt, t(9), t(9) + .5));
  if (ta > 0) { formula(g, [['1 100 МВт', t(9)], ['× 8 760 ч', t(9) + .4, C.dim], ['≈ 9,6 млрд кВт·ч', t(9) + 1, '#fff']], W / 2, 380, lt, 70);
    txt(g, 'если без единой остановки', W / 2, 460, { size: 40, align: 'center', color: C.dim, alpha: ta }); }
  strike(g, 380, 360, 1540, 360, eo(seg(lt, t(10), t(10) + .4)));
  const pa = eo(seg(lt, t(11), t(11) + .4));
  if (pa > 0) badge(g, 'раз в год-полтора: перегрузка топлива и ремонт', W / 2, 560, pa, { size: 42, bg: 'rgba(255,138,61,.3)', color: '#ffd7bd' });
  const ra = eo(seg(lt, t(13), t(13) + .5));
  if (ra > 0) card(g, W / 2, 800, 1300, 260, ra, {}, g2 => { ltxt(g2, 'первый блок в Нововоронеже за 10 лет:', 0, -70, 42, C.dim, 500);
    ltxt(g2, '79 млрд кВт·ч', 0, 10, 96, '#fff', 700); const b = eo(seg(lt, t(14), t(14) + .4)); g2.globalAlpha *= b; ltxt(g2, '≈ 8 млрд кВт·ч в год', 0, 92, 56, C.y, 700); });
}
function divide(g, lt, s) {
  draw3(g, 'div05', divideStage, lt, s); veil(g, .8);
  const t = i => r(i, 16);
  formula(g, [['8 млрд', 0], ['÷ 2 470', .4, C.dim], ['≈', .9, C.dim]], W / 2, 180, lt, 80);
  if (lt > t(17)) { bigNum(g, W / 2, 360, 3200000, lt, t(17), { size: 160, dur: 1.4 }); txt(g, 'семей', W / 2, 460, { size: 60, align: 'center', alpha: eo(seg(lt, t(17) + .5, t(17) + .9)) }); }
  if (lt > t(19)) badge(g, 'от одного-единственного блока', W / 2, 560, eo(seg(lt, t(19), t(19) + .4)), { size: 46 });
}
const CITY_ITEMS = [['дома', 1], ['завод', 0], ['метро', 0], ['дома', 1], ['больница', 0], ['магазины', 0], ['дома', 1], ['фонари', 0]];
function cityStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  studio(THREE, scene, { ki: 120, ri: .25 });
  const grey = new THREE.MeshStandardMaterial({ color: 0x7d8aa0, roughness: .7 }), RB = window.T3.RoundedBoxGeometry;
  const objs = CITY_ITEMS.map(([n, home], i) => { const g = new THREE.Group(), x = (i - 3.5) * 2.6;
    if (home) { const b = makeBlock(THREE, 1.8, 3.2, 1.4, 20 + i); b.userData.set(1); g.add(b); }
    else if (n === 'завод') { const b = new THREE.Mesh(new RB(2, 1.3, 1.6, 2, .05), grey); b.position.y = .65; g.add(b); const ch = new THREE.Mesh(new THREE.CylinderGeometry(.16, .22, 2.6, 24), grey); ch.position.set(.6, 1.3, -.3); g.add(ch); }
    else if (n === 'метро') { const b = new THREE.Mesh(new RB(1.8, .9, 1.4, 2, .05), grey); b.position.y = .45; g.add(b); const m = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .05), new THREE.MeshStandardMaterial({ color: 0x9a3a3a, roughness: .5 })); m.position.set(0, 1.25, .5); g.add(m); }
    else if (n === 'больница') { const b = new THREE.Mesh(new RB(2, 2.2, 1.5, 2, .05), grey); b.position.y = 1.1; g.add(b); const c1 = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .05), new THREE.MeshStandardMaterial({ color: 0x9a3a3a })); c1.position.set(0, 1.7, .78); g.add(c1); const c2 = c1.clone(); c2.rotation.z = Math.PI / 2; g.add(c2); }
    else if (n === 'магазины') { const b = new THREE.Mesh(new RB(2, 1, 1.5, 2, .05), grey); b.position.y = .5; g.add(b); }
    else { for (let k = 0; k < 3; k++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 2, 12), grey); p.position.set(-.7 + k * .7, 1, 0); g.add(p); const l = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), new THREE.MeshStandardMaterial({ color: 0x8090a0 })); l.position.set(-.7 + k * .7, 2.05, 0); g.add(l); } }
    g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); g.position.x = x; scene.add(g); return g; });
  const warm = new THREE.PointLight(0xffc04d, 0, 6, 2); scene.add(warm);
  return { scene, camera, objs, bloom: [.6, .45, .92], update: (lt, s) => { const t = i => r(i, 20);
    objs.forEach((o, i) => { const home = CITY_ITEMS[i][1], t0 = (home ? t(21) : t(23)) + (home ? 0 : i * .12), a = eo(seg(lt, t0, t0 + .5)); o.scale.setScalar(Math.max(.001, a)); o.position.y = (1 - a) * -.5; });
    camKeys(camera, lt, [[0, [0, 6, 20.5], [0, 1.1, 0], 34], [s.d + .5, [-1.2, 5.5, 19], [0, 1.2, 0], 34]]); } };
}
function city(g, lt, s) {
  const st = draw3(g, 'city05', cityStage, lt, s);
  const t = i => r(i, 20);
  topTitle(g, 'ЧЕСТНОЕ ПРЕДУПРЕЖДЕНИЕ', lt, .05, undefined, { size: 64 });
  CITY_ITEMS.forEach(([n, home], i) => { const t0 = (home ? t(21) : t(23)) + (home ? 0 : i * .12), a = eo(seg(lt, t0 + .2, t0 + .6)); if (a <= 0) return;
    const [x, y] = proj3(st, (i - 3.5) * 2.6, -.05, 1.2); ltxt(g, n, x, y + 50, 34, home ? C.y : C.dim, 600); });
  if (lt > t(24)) caption(g, 'серое — ещё не посчитано, и оно ест больше', lt, t(24), s.d + 1, { y: 960, size: 44 });
  const f = eo(seg(lt, t(25), t(25) + .4)), tr = eo(seg(lt, t(26), t(26) + .4));
  if (f > 0) { g.fillStyle = `rgba(4,10,22,${.8 * f})`; g.fillRect(0, 0, W, H);
    txt(g, '✗  «один блок освещает город на 8 млн человек»', W / 2, 440, { size: 54, align: 'center', color: C.r, alpha: f });
    txt(g, '✓  «один блок — домашний свет 3 млн семей»', W / 2, 600, { size: 58, align: 'center', color: C.g, alpha: tr }); }
}
window.SEG = { img: { famtree: 'assets/img/family_tree.jpg', street: 'assets/img/street_lights.jpg',  block: 'assets/img/block.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: homes },
  { t0: T[2], type: 'custom', trans: .35, fn: family },
  { t0: T[7], type: 'custom', trans: .35, fn: year },
  { t0: T[16], type: 'custom', trans: .35, fn: divide },
  { t0: T[20], type: 'custom', trans: .35, fn: city },
], inserts: [{ t0: T[4] + .1, t1: T[4] + 3.6, src: 'famtree' }, { t0: T[24], t1: T[25] + .3, src: 'street' }] };
})();
