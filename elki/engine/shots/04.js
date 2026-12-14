// Блок 04 — мегаватт в чайниках; ватт и киловатт-час
(() => {
const T = TS['04'];
const r = (i, b) => T[i] - T[b];
function kettleSteam(THREE, scene, n = 140) {
  const R = rng(12), p = new Float32Array(n * 3), base = []; for (let i = 0; i < n; i++) base.push([R(), R(), R()]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.PointsMaterial({ size: 1.1, map: G3.dot, transparent: true, opacity: 0, depthWrite: false, color: 0xe8eef8 }); const pts = new THREE.Points(geo, m); scene.add(pts);
  return (on, lt, x0, y0) => { m.opacity = .14 * on; for (let i = 0; i < n; i++) { const b = base[i], k = (b[0] + lt * .35) % 1; p.set([x0 + k * .8 + (b[1] - .5) * (.15 + 1.1 * k), y0 + k * 2.6 + Math.sin(lt * 2 + b[2] * 6) * .1 * k, (b[2] - .5) * (.15 + 1.0 * k)], i * 3); } geo.attributes.position.needsUpdate = true; };
}
function kettleStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 34);
  const key = studio(THREE, scene, { ki: 140, ri: .25, far: 140, near: 20 });
  const hero = makeKettle(THREE); hero.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(hero);
  const steam = kettleSteam(THREE, scene);
  // поле одинаковых чайников (упрощённые: корпус + подставка)
  const b0 = lathe(THREE, [[0, 0], [.62, 0], [.66, .04], [.68, .2], [.64, .8], [.56, 1.25], [.5, 1.32], [.46, 1.34], [0, 1.36]], 24).toNonIndexed();
  const sp = new THREE.CylinderGeometry(.06, .16, .5, 12).toNonIndexed(); sp.rotateZ(-1.0); sp.translate(.72, 1.05, 0);
  const hd = new THREE.TorusGeometry(.42, .07, 8, 20, Math.PI * 1.1).toNonIndexed(); hd.rotateZ(Math.PI * .45); hd.translate(-.62, .72, 0);
  const bodyG = window.T3.mergeGeometries([b0, sp, hd].map(x => { x.deleteAttribute('uv'); return x; }));
  const N = 60 * 60, step = 2.1, cells = [];
  for (let i = 0; i < 60; i++) for (let j = 0; j < 60; j++) { const x = (i - 30) * step, z = (j - 30) * step; if (i === 30 && j === 30) continue; cells.push([x, z, Math.hypot(x, z * 1.3)]); }
  cells.sort((a, b) => a[2] - b[2]);
  const im = new THREE.InstancedMesh(bodyG, new THREE.MeshStandardMaterial({ color: 0xdde3ea, roughness: .3 }), cells.length);
  const leds = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 1.4, 3.5), toneMapped: false }), cells.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), R = rng(5);
  cells.forEach(([x, z], i) => { q.setFromAxisAngle(up, R() * .6 - .3); m4.compose(new THREE.Vector3(x, .07, z), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m4);
    m4.makeTranslation(x - .3, .03, z + .62); leds.setMatrixAt(i, m4); });
  im.castShadow = false; im.receiveShadow = false; im.count = 0; leds.count = 0; scene.add(im); scene.add(leds);
  return { scene, camera, bloom: [.7, .45, .97], update: (lt, s) => {
    const t = i => r(i, 0);
    const on = lt > t(5) ? 1 : 0; hero.rotation.y = -.6 + lt * .06;
    steam(eo(seg(lt, t(5), t(5) + 1)), lt, .9, 1.25);
    const k = Math.floor(lerp(0, cells.length, Math.pow(eio(seg(lt, t(9), t(11) + 1)), 2.2))); im.count = k; leds.count = k;
    const mid = (t(4) + t(9)) / 2;
    camKeys(camera, lt, [[0, [0, 2.4, 9], [0, .8, 0], 30], [t(4), [2.8, 1.8, 4.6], [0, .75, 0], 34], [mid, [-2.6, 1.6, 4.2], [0, .8, 0], 34], [t(9), [-1.5, 3, 6], [0, .7, 0], 34],
      [t(10), [-6, 14, 22], [0, 0, 0], 36], [t(12) + 2, [-18, 40, 50], [0, 0, -10], 38], [s.d + .5, [-20, 44, 54], [0, 0, -12], 38]]);
  } };
}
function kettles(g, lt, s) {
  const t = i => r(i, 0);
  draw3(g, 'kett04', kettleStage, lt, s);
  if (lt < t(3)) { g.fillStyle = 'rgba(4,10,22,.55)'; g.fillRect(0, 0, W, H); kinetic(g, '1 100 МВт', W / 2, 520, lt, t(1), undefined, { size: 200, align: 'center', color: C.y, spacing: 6 });
    txt(g, 'это много или мало?', W / 2, 660, { size: 56, align: 'center', alpha: eo(seg(lt, t(2), t(2) + .4)) }); return; }
  const many = seg(lt, t(9), t(9) + .4);
  if (lt < t(9) + .4) { g.save(); g.globalAlpha = 1 - many;
    badge(g, '≈ 2 000 Вт = 2 кВт', W / 2, 900, eo(seg(lt, t(5), t(5) + .4)), { size: 54 });
    txt(g, 'один из самых прожорливых приборов дома', W / 2, 160, { size: 46, align: 'center', color: C.dim, alpha: eo(seg(lt, t(7), t(7) + .4)) });
    if (lt > t(8)) badge(g, '1 МВт = 1 000 кВт', W / 2, 260, eo(seg(lt, t(8), t(8) + .4)), { size: 50, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    g.restore(); }
  if (lt > t(9)) {
    badge(g, '1 МВт = 500 чайников', W / 2, 140, eo(seg(lt, t(9) + .3, t(9) + .7)) * (1 - seg(lt, t(10), t(10) + .3)), { size: 50 });
    if (lt > t(10)) { const a = seg(lt, t(10), t(10) + .4); const gr = g.createRadialGradient(W / 2, 640, 100, W / 2, 640, 900); gr.addColorStop(0, `rgba(4,10,22,${.7 * a})`); gr.addColorStop(1, `rgba(4,10,22,${.15 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      bigNum(g, W / 2, 600, 550000, lt, t(10), { size: 190, dur: 1.6 }); txt(g, 'чайников кипят одновременно', W / 2, 720, { size: 60, align: 'center', alpha: eo(seg(lt, t(10) + .6, t(10) + 1)) });
      txt(g, 'и так круглые сутки', W / 2, 810, { size: 48, align: 'center', color: C.dim, alpha: eo(seg(lt, t(11) + 1, t(11) + 1.4)) }); }
  }
}
function kwhStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  studio(THREE, scene, { ki: 120, ri: .25 });
  const k = makeKettle(THREE); k.traverse(o => { if (o.isMesh) o.castShadow = true; }); k.position.set(-2.2, 0, 0); scene.add(k);
  const steam = kettleSteam(THREE, scene);
  return { scene, camera, bloom: [.7, .45, .97], update: (lt, s) => { const t = i => r(i, 13);
    k.rotation.y = -.4 + lt * .05; steam(eo(seg(lt, t(18), t(18) + 1)), lt, -2.2 + .9, 1.25);
    camKeys(camera, lt, [[0, [0, 4, 14], [0, 2.4, 0], 30], [s.d + .5, [.8, 3.6, 13], [0, 2.4, 0], 30]]); } };
}
function kwh(g, lt, s) {
  draw3(g, 'kwh04', kwhStage, lt, s);
  const t = i => r(i, 13);
  kinetic(g, 'ВАТТ  И  КИЛОВАТТ-ЧАС', W / 2, 170, lt, t(14), undefined, { size: 76, align: 'center', color: C.y, spacing: 4 });
  card(g, 520, 470, 760, 300, eo(seg(lt, t(15), t(15) + .4)), {}, g2 => { ltxt(g2, 'Вт', 0, -70, 90, C.b, 700); ltxt(g2, 'как сильно прибор тянет', 0, 30, 40); ltxt(g2, 'прямо сейчас', 0, 85, 40, C.dim); });
  card(g, 1400, 470, 760, 300, eo(seg(lt, t(16), t(16) + .4)), {}, g2 => { ltxt(g2, 'кВт·ч', 0, -70, 90, C.y, 700); ltxt(g2, 'сколько он съел', 0, 30, 40); ltxt(g2, 'за время', 0, 85, 40, C.dim); });
  const ka = eo(seg(lt, t(18), t(18) + .5));
  if (ka > 0) { g.save(); g.globalAlpha = ka;
    // часы на полчаса
    const cx = 960, cy = 840, p = clamp(seg(lt, t(18) + .4, t(18) + 2.4)) * .5; g.strokeStyle = '#c9d4e6'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, 80, 0, 7); g.stroke();
    g.fillStyle = 'rgba(255,200,61,.35)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 74, -Math.PI / 2, -Math.PI / 2 + p * 2 * Math.PI); g.fill();
    ltxt(g, '30 мин', cx, cy + 120, 34, C.dim, 500);
    ltxt(g, '= 1 кВт·ч', 1340, 850, 90, C.y, 700); g.restore(); }
  if (lt > t(19)) badge(g, 'именно кВт·ч приходят в квитанции', W / 2, 1020, eo(seg(lt, t(19), t(19) + .4)) * (1 - seg(lt, t(20), t(20) + .3)), { size: 40, bg: 'rgba(40,60,90,.95)', color: '#fff' });
  if (lt > t(21)) badge(g, 'запомнили: чайник полчаса = 1 кВт·ч', W / 2, 1020, eo(seg(lt, t(21), t(21) + .4)), { size: 44 });
}
window.SEG = { vid: { kettlev: 'assets/vid/kettle_v.webm' }, img: {  kettle: 'assets/img/kettle.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .35, fn: kettles },
  { t0: T[13], type: 'custom', trans: .35, fn: kwh },
], inserts: [{ t0: T[12] - .3, t1: T[13] + .6, src: 'kettlev', vid: true, start: 1 }, { t0: T[3] + .2, t1: Math.max(T[5], T[3] + 3.4), src: 'kettle', fit: true, cap: 'обычный электрочайник' }] };
})();
