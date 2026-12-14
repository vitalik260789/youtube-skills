// Блок 01 — хук: сколько ёлок зажжёт одна станция + интро канала
(() => {
const T = TS['01'];
function hookStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 38);
  nightWorld(THREE, scene, { fog: .012, sh: 12 });
  const hero = makeFir(THREE, 4, { lights: 160, snow: true, seed: 3 }); scene.add(hero.group);
  // лес кольцами вокруг героя
  const R = rng(5), pts = [];
  for (let i = 0; i < 1400; i++) { const ring = i < 30 ? 1 : i < 220 ? 2 : 3; const rr = ring === 1 ? 6 + R() * 8 : ring === 2 ? 14 + R() * 26 : 40 + R() * 110; const a = R() * 6.283;
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr - (ring === 3 ? 20 : 0), 2.2 + R() * 2.5, ring, R()]); }
  const forest = makeForest(THREE, scene, pts, { per: 9, size: .9 });
  const snow = snowfall(THREE, scene, 2500, [40, 18, 40], [0, 0, 0]);
  return { scene, camera, bloom: [1.0, .6, .75], update: lt => {
    hero.setLights(eo(seg(lt, .25, 1.4)), lt, eo(seg(lt, .25, 1.6)));
    const need = [0, T[1], T[2], T[3]];
    forest(i => { const p = pts[i]; return eo(seg(lt, need[p[3]] + p[4] * .8, need[p[3]] + .3 + p[4] * .8)); }, lt);
    snow(lt);
    camKeys(camera, lt, [[0, [2.2, 1.4, 7.5], [0, 2.3, 0], 40], [T[1] - .2, [1.2, 2, 9.5], [0, 2.4, 0], 40], [T[2] - .2, [0, 5, 26], [0, 2, 0], 38], [T[3] - .2, [0, 18, 60], [0, 0, -10], 36], [T[4] + .5, [0, 40, 115], [0, 0, -25], 34]]);
  } };
}
function hook(g, lt) {
  draw3(g, 'hook', hookStage, lt);
  kinetic(g, 'СКОЛЬКО ЁЛОК', W / 2, 150, lt, .1, undefined, { size: 96, align: 'center', color: '#fff', spacing: 5 });
  kinetic(g, 'ЗАЖЖЁТ ОДНА АТОМНАЯ СТАНЦИЯ?', W / 2, 250, lt, .6, undefined, { size: 64, align: 'center', color: C.y, spacing: 3 });
  [['100?', T[1], 360], ['1 000?', T[2], 960], ['1 000 000?', T[3], 1560]].forEach(([s, t0, x]) => {
    const a = back(seg(lt, t0, t0 + .45)); if (a > 0) badge(g, s, x, 400, a, { size: 64 }); });
}
function honest(g, lt, s) {
  photoBg(g, 'laes', lt, s.d + 1, { from: [1.05, .5, .55, 0], to: [1.2, .48, .5, 0] }, { dark: .35 });
  snow(g, lt, .6);
  caption(g, 'считаем честно, по шагам', lt, .2, s.d + 1, { size: 54, y: H - 140 });
}
function globeStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  scene.background = new THREE.Color(0x040a18); scene.environment = G3.room; scene.environmentIntensity = .15;
  const sun = new THREE.DirectionalLight(0x9ec0ff, 1.6); sun.position.set(-10, 6, 8); scene.add(sun);
  // звёзды
  const R = rng(3), sp = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { const a = R() * 6.28, b = Math.acos(R() * 2 - 1), r = 300; sp.set([r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: .8, color: 0x9fb0d0 })));
  const gl = makeGlobe(THREE, scene, 5);
  return { scene, camera, bloom: [1.1, .5, .6], update: (lt, s) => {
    gl.grp.rotation.y = -1.2 + lt * .12; gl.grp.rotation.x = .35;
    gl.set(eo(seg(lt, .3, s.d - .3)), lt);
    camKeys(camera, lt, [[0, [0, 2, 26], [0, 0, 0], 30], [s.d + .5, [0, 1, 17], [0, .3, 0], 30]]);
  } };
}
function planet(g, lt, s) {
  draw3(g, 'globe', globeStage, lt, s);
  kinetic(g, 'ЁЛКА КАЖДОМУ ЧЕЛОВЕКУ', W / 2, 150, lt, .2, undefined, { size: 80, align: 'center', color: '#fff', spacing: 4 });
  kinetic(g, 'НА ПЛАНЕТЕ?', W / 2, 1000, lt, .8, undefined, { size: 80, align: 'center', color: C.y, spacing: 4 });
}
window.SEG = { vid: { riverv: 'assets/vid/river_lights_v.webm' }, img: {  laes: 'assets/img/npp_night.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: 0, fn: hook },
  { t0: T[4], type: 'custom', trans: .3, fn: honest },
  { t0: T[6], type: 'custom', trans: .3, fn: planet },
  { t0: T[7], type: 'channel', trans: .3, k: { on: .1, title: .3, sub: 1.0, click: 1.7, go: 2.6 } },
], inserts: [{ t0: T[6], t1: T[6] + 4, src: 'riverv', vid: true, start: 1 }], init: () => { const s = SHOTS[3]; s.k.go = Math.max(2.2, s.d - .9); } };
})();
