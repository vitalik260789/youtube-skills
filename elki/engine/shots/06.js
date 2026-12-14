// Блок 06 — история: свечи на ёлке и первая электрическая ёлка 1882 года
(() => {
const T = TS['06'];
const r = (i, b) => T[i] - T[b];
function introStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  nightWorld(THREE, scene, { fog: .03, sh: 20, moon: .8 });
  const hero = makeFir(THREE, 4, { lights: 1, snow: true, seed: 11, noLights: true }); scene.add(hero.group);
  const pts = []; const R = rng(21); for (let i = 0; i < 400; i++) { const a = R() * 6.28, rr = 5 + R() * 40, x = Math.cos(a) * rr, z = Math.sin(a) * rr - 6; if (z > -3 && Math.abs(x) < 9) continue; pts.push([x, z, 2 + R() * 3]); }
  const forest = makeForest(THREE, scene, pts, { per: 1, seed: 6 }); const snow = snowfall(THREE, scene, 3000, [30, 15, 30], [0, 0, 2]);
  return { scene, camera, bloom: [.6, .5, .9], update: (lt, s) => { snow(lt); forest(() => 0, lt);
    camKeys(camera, lt, [[0, [3, 3.5, 16], [0, 2.4, 0], 30], [s.d + .5, [1.5, 2.6, 9], [0, 2.1, 0], 32]]); } };
}
function fireStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  scene.background = new THREE.Color(0x0d0705); scene.fog = new THREE.Fog(0x0d0705, 8, 22); scene.environment = G3.room; scene.environmentIntensity = .06;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0x3a2214, roughness: .55, roughnessMap: noiseTex(THREE, 256, 120, 60, 31) })); floor.material.roughnessMap.repeat.set(12, 12); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), new THREE.MeshStandardMaterial({ color: 0x3b2a22, roughness: .9 })); wall.position.set(0, 10, -4); wall.receiveShadow = true; scene.add(wall);
  scene.add(new THREE.HemisphereLight(0x402818, 0x0a0503, .25));
  const tree = makeFir(THREE, 3.6, { lights: 1, seed: 14, noLights: true, color: 0x123a22 }); tree.group.position.set(-1.2, 0, 0); scene.add(tree.group);
  // свечи: столбик + язычок пламени (точка) на ветках
  const R = rng(4), cand = [], wax = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: .5 });
  for (let i = 0; i < 22; i++) { const k = .08 + R() * .78, y = 3.6 * (.14 + k * .8), rr = 3.6 * .38 * (1 - k * .9) * .95, a = R() * Math.PI * 1.4 - Math.PI * .2;
    const x = -1.2 + Math.sin(a) * rr, z = Math.cos(a) * rr; const c = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .16, 10), wax); c.position.set(x, y, z); scene.add(c); cand.push([x, y + .14, z]); }
  const fp = new Float32Array(cand.length * 3); cand.forEach((c, i) => fp.set(c, i * 3));
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3));
  const fm = new THREE.PointsMaterial({ size: .22, map: G3.dot, color: new THREE.Color(3, 1.7, .5), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); scene.add(new THREE.Points(fg, fm));
  const warm = [0, 1, 2].map(i => { const L = new THREE.PointLight(0xff9a40, 4, 7, 2); L.position.set(-1.2 + (i - 1) * .9, 1.2 + i * .8, 1); L.castShadow = i === 1; scene.add(L); return L; });
  // ведро воды
  const bucket = new THREE.Group();
  const bm = new THREE.MeshStandardMaterial({ color: 0x8f98a6, metalness: 1, roughness: .35, side: THREE.DoubleSide });
  bucket.add(new THREE.Mesh(lathe(THREE, [[0, 0], [.32, 0], [.42, .62], [.44, .64]], 48), bm));
  const water = new THREE.Mesh(new THREE.CircleGeometry(.41, 48), new THREE.MeshPhysicalMaterial({ color: 0x1d4f8a, roughness: .05, metalness: 0, clearcoat: 1 })); water.rotation.x = -Math.PI / 2; water.position.y = .55; bucket.add(water);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.44, .012, 8, 48, Math.PI), bm); handle.position.y = .64; bucket.add(handle);
  bucket.traverse(o => { if (o.isMesh) o.castShadow = true; }); bucket.position.set(1.4, 0, .6); scene.add(bucket);
  return { scene, camera, bloom: [.9, .5, .85], update: (lt, s) => {
    fm.size = .2 + .03 * Math.sin(lt * 17); warm.forEach((L, i) => L.intensity = 3.2 + .8 * Math.sin(lt * (11 + i * 3) + i) + .4 * Math.sin(lt * 23 + i));
    const b = eo(seg(lt, r(6, 5) + .3, r(6, 5) + .8)); bucket.scale.setScalar(Math.max(.001, b));
    camKeys(camera, lt, [[0, [-.6, 2.4, 9], [-1, 2, 0], 32], [r(6, 5), [.6, 2, 9], [-.2, 1.7, 0], 32], [s.d + .5, [1.2, 1.8, 8.6], [.2, 1.5, 0], 32]]); } };
}
function johnsonStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  studio(THREE, scene, { ki: 120, ri: .3, bg: 0x0a1222 });
  const tree = makeFir(THREE, 3.4, { lights: 80, old: true, pal: [0xff3030, 0xfff4e0, 0x3b7cff], seed: 1882, glow: 2 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, .18, 64), new THREE.MeshStandardMaterial({ color: 0x5a3a24, roughness: .45, metalness: .1 })); base.position.y = .09; base.castShadow = base.receiveShadow = true;
  const rig = new THREE.Group(); rig.add(base); tree.group.position.y = .18; rig.add(tree.group); rig.position.set(2.4, 0, 0); scene.add(rig);
  return { scene, camera, bloom: [.6, .4, .93], update: (lt, s) => { const t = i => r(i, 7);
    const vis = eo(seg(lt, t(8) - .3, t(8) + .5)); rig.scale.setScalar(Math.max(.001, vis));
    const on = eo(seg(lt, t(9), t(9) + 1.2)); tree.setLights(on, lt, on);
    rig.rotation.y = lt > t(11) ? (lt - t(11)) * .9 : 0;
    camKeys(camera, lt, [[0, [0, 2.4, 11], [1.2, 1.7, 0], 30], [s.d + .5, [.6, 2.2, 10], [1.4, 1.7, 0], 30]]); } };
}
function todayStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  studio(THREE, scene, { ki: 90, ri: .3, bg: 0x0a1222 });
  const a = makeFir(THREE, 3, { lights: 80, old: true, pal: [0xff3030, 0xfff4e0, 0x3b7cff], seed: 1882, glow: 3 }); a.group.position.set(-4.2, 0, -1); scene.add(a.group);
  const b = makeFir(THREE, 3, { lights: 300, seed: 9, glow: 4 }); b.group.position.set(4.2, 0, -1); scene.add(b.group);
  return { scene, camera, bloom: [.6, .4, .93], update: (lt, s) => { const t = i => r(i, 14);
    a.setLights(1, lt, 1); b.setLights(eo(seg(lt, t(16), t(16) + .8)), lt, eo(seg(lt, t(16), t(16) + 1.5)));
    camKeys(camera, lt, [[0, [0, 2.6, 13], [0, 1.6, 0], 34], [s.d + .5, [0, 2.2, 11.5], [0, 1.6, 0], 34]]); } };
}
function intro(g, lt, s) {
  draw3(g, 'intro06', introStage, lt, s); g.fillStyle = 'rgba(4,10,22,.35)'; g.fillRect(0, 0, W, H);
  kinetic(g, 'НАКОНЕЦ — К ЁЛКАМ', W / 2, 460, lt, .05, undefined, { size: 120, align: 'center', color: C.y, spacing: 6 });
  txt(g, 'но сначала — немного истории', W / 2, 600, { size: 56, align: 'center', alpha: eo(seg(lt, r(1, 0), r(1, 0) + .4)) });
}
function flame(g, x, y, s, lt, i) { const f = 1 + .12 * Math.sin(lt * 17 + i * 3); glow(g, x, y - 10 * s, 40 * s, 'rgba(255,170,60,.6)');
  g.fillStyle = '#ffd36b'; g.beginPath(); g.ellipse(x, y - 10 * s, 6 * s, 14 * s * f, 0, 0, 7); g.fill(); g.fillStyle = '#f4efe6'; g.fillRect(x - 4 * s, y, 8 * s, 22 * s); }
function fire(g, lt, s) {
  draw3(g, 'fire06', fireStage, lt, s);
  const a = eo(seg(lt, .2, .6)); txt(g, 'живой огонь на сухой хвое', 1380, 250, { size: 56, align: 'center', color: '#ffb37a', alpha: a });
  const b = eo(seg(lt, r(6, 5) + .3, r(6, 5) + .8)); if (b > 0) txt(g, 'рядом держали ведро воды', 1380, 960, { size: 48, align: 'center', alpha: b });
}
function johnson(g, lt, s) {
  draw3(g, 'john06', johnsonStage, lt, s);
  const t = i => r(i, 7);
  const ba = eo(seg(lt, 0, .5)) * (1 - seg(lt, t(8) - .3, t(8)));
  if (ba > 0) iconBulb(g, W / 2, H / 2 - 40, 170, ba * eo(seg(lt, .3, .8)));
  if (lt > t(8) - .3) {
    card(g, 560, 330, 900, 300, eo(seg(lt, t(8), t(8) + .5)), {}, g2 => { ltxt(g2, 'Нью-Йорк, декабрь 1882', 0, -80, 52, C.y, 700);
      ltxt(g2, 'Эдвард Джонсон', 0, 0, 64, '#fff', 700); ltxt(g2, 'коллега и партнёр Томаса Эдисона', 0, 75, 38, C.dim, 500); });
    // ёлка с 80 лампочками красными, белыми, синими — вращается
    if (lt > t(10)) { ['#ff4d4d', '#ffffff', '#3b9cff'].forEach((c, i) => { const a = back(seg(lt, t(10) + i * .3, t(10) + i * .3 + .4)); if (a <= 0) return; glow(g, 360 + i * 200, 640, 60 * a, hexa(c, .5)); ball(g, 360 + i * 200, 640, 34 * a, '#fff', c, '#222'); }); }
    bigNum(g, 560, 820, 80, lt, t(9), { size: 140, unit: ' лампочек', dur: 1.2 });
    if (lt > t(12)) badge(g, 'о ней писали в газетах', 560, 940, eo(seg(lt, t(12), t(12) + .4)) * (1 - seg(lt, t(13), t(13) + .3)), { size: 42, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    if (lt > t(13)) badge(g, 'первая электрическая ёлка', 560, 940, eo(seg(lt, t(13), t(13) + .4)), { size: 46 });
  }
}
function today(g, lt, s) {
  draw3(g, 'today06', todayStage, lt, s);
  const t = i => r(i, 14);
  card(g, 560, 300, 700, 330, eo(seg(lt, 0, .4)), {}, g2 => { ltxt(g2, '1882', 0, -110, 56, C.dim, 700); ltxt(g2, '80 лампочек', 0, -10, 74, '#fff', 700); ltxt(g2, 'диковинка для богатых', 0, 90, 42, C.o, 600); });
  card(g, 1360, 300, 700, 330, eo(seg(lt, t(16), t(16) + .4)), {}, g2 => { ltxt(g2, 'сегодня', 0, -110, 56, C.dim, 700); ltxt(g2, 'гирлянда', 0, -10, 74, '#fff', 700); ltxt(g2, 'как чашка кофе', 0, 90, 42, C.g, 600); });
  const q = eo(seg(lt, t(17), t(17) + .4)); if (q > 0) kinetic(g, 'А СКОЛЬКО ОНА ЕСТ?', W / 2, 900, lt, t(17), undefined, { size: 100, align: 'center', color: C.y, spacing: 5 });
}
window.SEG = { img: { candles: 'assets/img/candles.jpg', home: 'assets/img/home_tree.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: intro },
  { t0: T[2], type: 'photo', src: 'candles', trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.15, .55, .45, 0] }, labels: [{ text: 'свечи на ёлке', t0: .4 }] },
  { t0: T[5], type: 'custom', trans: .35, fn: fire },
  { t0: T[7], type: 'custom', trans: .35, fn: johnson },
  { t0: T[14], type: 'custom', trans: .35, fn: today },
], inserts: [{ t0: T[16] - .2, t1: Math.max(T[17], T[16] + 3.2), src: 'home', fit: true }] };
})();
