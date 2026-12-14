// Блок 02 — откуда в гирлянде ток; ссылка на прошлый ролик; игра «напишите догадку»
(() => {
const T = TS['02'];
const r = (i, b) => T[i] - T[b];
function plug(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#e8edf5'; rrect(g, -70, -60, 120, 120, 26); g.fill();
  g.fillStyle = '#c3ccd9'; g.fillRect(50, -14, 60, 28); g.fillStyle = '#9aa9bd'; g.fillRect(-170, -12, 100, 24); // провод
  g.fillStyle = '#b8c0cc'; g.fillRect(50, -40, 70, 12); g.fillRect(50, 28, 70, 12); g.restore(); }
function roomStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  scene.background = new THREE.Color(0x120c0a); scene.environment = G3.room; scene.environmentIntensity = .25;
  const lamp = new THREE.SpotLight(0xffc890, 60, 20, .7, .7, 1.5); lamp.position.set(-3, 3.2, 2.5); lamp.target.position.set(0, .4, -1); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.radius = 5; scene.add(lamp, lamp.target);
  scene.add(new THREE.HemisphereLight(0x5a6a90, 0x2a1a10, .35));
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshStandardMaterial({ color: 0x3a4a66, roughness: .85, roughnessMap: noiseTex(THREE, 256, 200, 50, 4) })); wall.position.set(0, 3, -1); wall.receiveShadow = true; scene.add(wall);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshStandardMaterial({ color: 0x5a3a24, roughness: .55, roughnessMap: noiseTex(THREE, 256, 140, 70, 6) })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const RB = window.T3.RoundedBoxGeometry, white = new THREE.MeshPhysicalMaterial({ color: 0xeef0f2, roughness: .35, clearcoat: .5 });
  const plate = new THREE.Mesh(new RB(.42, .42, .06, 3, .04), white); plate.position.set(1.0, .45, -.97); plate.castShadow = true; scene.add(plate);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .04, 48), new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: .4 })); cup.rotation.x = Math.PI / 2; cup.position.set(1.0, .45, -.93); scene.add(cup);
  for (const dx of [-.06, .06]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .02, 16), new THREE.MeshBasicMaterial({ color: 0x050505 })); h.rotation.x = Math.PI / 2; h.position.set(1.0 + dx, .45, -.91); scene.add(h); }
  const plug = new THREE.Group(); const pb = new THREE.Mesh(new RB(.16, .16, .14, 3, .04), new THREE.MeshStandardMaterial({ color: 0x1d2228, roughness: .45 })); plug.add(pb);
  for (const dx of [-.06, .06]) { const pr = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .12, 16), new THREE.MeshStandardMaterial({ color: 0xc9cfd6, metalness: 1, roughness: .25 })); pr.rotation.x = Math.PI / 2; pr.position.set(dx, 0, -.12); plug.add(pr); }
  plug.castShadow = true; scene.add(plug);
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x1a3a22, roughness: .6 }); let cable = null;
  const tree = makeFir(THREE, 2.1, { lights: 130, seed: 5 }); tree.group.position.set(-1.5, 0, -.25); scene.add(tree.group);
  const flash = new THREE.PointLight(0xffe0a0, 0, 2, 2); flash.position.set(1, .45, -.7); scene.add(flash);
  return { scene, camera, bloom: [.8, .5, .93], update: lt => {
    const ins = eio(seg(lt, r(1, 0), r(1, 0) + 1.1)), z = lerp(-.25, -.83, ins);
    plug.position.set(1.0, .45, z);
    if (cable) { scene.remove(cable); cable.geometry.dispose(); }
    const pts = [new THREE.Vector3(1.0, .45, z + .07), new THREE.Vector3(.95, .3, z + .35), new THREE.Vector3(.6, .02, .1), new THREE.Vector3(-.4, .02, .2), new THREE.Vector3(-1.3, .1, -.1)];
    cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .012, 6), cableMat); cable.castShadow = true; scene.add(cable);
    const on = lt > r(2, 0) ? eo(seg(lt, r(2, 0), r(2, 0) + .8)) : 0;
    tree.setLights(on, lt, eo(seg(lt, r(2, 0), r(2, 0) + 1.2)));
    flash.intensity = lt > r(2, 0) ? 1.6 * (1 - seg(lt, r(2, 0), r(2, 0) + .25)) : 0;
    camKeys(camera, lt, [[0, [1.9, .9, 1.3], [1.0, .45, -.9], 40], [r(2, 0) - .1, [1.6, .75, .9], [1.0, .45, -.9], 44], [r(2, 0) + 1.6, [.6, 1.3, 3.6], [-.4, .9, -.6], 34], [r(5, 0), [-.2, 1.5, 4.4], [-.9, 1.1, -.6], 32]]);
  } };
}
function socketScene(g, lt, s) {
  draw3(g, 'room', roomStage, lt, s);
  if (lt > r(2, 0) && lt < r(2, 0) + .6) txt(g, 'ЩЁЛК!', 1500, 380, { size: 90, weight: 700, align: 'center', color: C.y, alpha: 1 - seg(lt, r(2, 0), r(2, 0) + .6) });
  if (lt > r(3, 0)) { const a = eo(seg(lt, r(3, 0), r(3, 0) + .4)); g.fillStyle = `rgba(4,10,22,${.5 * a})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'А ОТКУДА ТОК?', W / 2, 300, lt, r(3, 0), undefined, { size: 120, align: 'center', color: C.y, spacing: 6 });
    txt(g, 'он не живёт в розетке', W / 2, 400, { size: 52, align: 'center', alpha: eo(seg(lt, r(4, 0), r(4, 0) + .4)) }); }
}
function routeStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 34);
  nightWorld(THREE, scene, { fog: .008, sh: 60, gsize: 700, moon: .55, hemi: .35 });
  const house = makeHouse(THREE); house.position.set(0, 0, 0); house.rotation.y = -.5; scene.add(house);
  const fir = makeFir(THREE, 3, { lights: 90, seed: 8, noLights: true }); fir.group.position.set(3.4, 0, 1.5); fir.setLights(1, 0); scene.add(fir.group);
  // линия: опоры от дома к станции вдоль -x
  const xs = []; for (let x = -14; x > -190; x -= 26) xs.push(x);
  const wm = new THREE.MeshStandardMaterial({ color: 0x2a2f38, roughness: .5, metalness: 1 }), arms = [];
  xs.forEach((x, i) => { const p = makePylon(THREE, 11); p.position.set(x, 0, Math.sin(i * .6) * 2); p.rotation.y = Math.PI / 2; scene.add(p); arms.push(p.userData.arms.map(([ax, ay]) => new THREE.Vector3(x, ay, p.position.z + ax))); });
  for (let i = 0; i < xs.length - 1; i++) for (let k = 0; k < 4; k++) scene.add(wire(THREE, arms[i][k], arms[i + 1][k], 1.6, wm));
  for (let k = 0; k < 2; k++) scene.add(wire(THREE, arms[0][k], new THREE.Vector3(-2, 2.6, 0), 1, wm));
  // подстанция
  const sub = new THREE.Group(); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new (window.T3.RoundedBoxGeometry)(2, 2.4, 1.6, 2, .08), new THREE.MeshStandardMaterial({ color: 0x8e99a8, roughness: .6, metalness: .3 })); b.position.set((i % 3) * 3.2, 1.2, Math.floor(i / 3) * 3.4); b.castShadow = true; sub.add(b); }
  sub.position.set(-72, 0, 10); scene.add(sub);
  const plant = makePlant(THREE, 2.2); plant.position.set(-215, 0, -6); scene.add(plant);
  const steam = makeSteam(THREE, scene, -228, 27, -12.6, 2.2);
  // бегущие импульсы тока по линии (от станции к дому)
  const n = 60, pp = new Float32Array(n * 3), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ size: 1.1, map: G3.dot, color: new THREE.Color(3, 2.2, .6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  const snow = snowfall(THREE, scene, 2500, [60, 25, 60]);
  return { scene, camera, bloom: [1.0, .6, .75], exposure: 1.1, update: (lt, s) => {
    for (let i = 0; i < n; i++) { const k = ((i / n) + lt * .08) % 1, seg = (1 - k) * (xs.length - 1), a = Math.floor(seg), f = seg - a, j = i % 2;
      const A = arms[Math.min(a, xs.length - 1)][j], B = arms[Math.min(a + 1, xs.length - 1)][j];
      pp.set([lerp(A.x, B.x, f), lerp(A.y, B.y, f) - Math.sin(f * Math.PI) * 1.6, lerp(A.z, B.z, f)], i * 3); }
    pg.attributes.position.needsUpdate = true; steam(lt);
    const sp = snow; sp(lt);
    const d = s.d;
    camKeys(camera, lt, [[0, [9, 3, 12], [0, 2, 0], 36], [d * .22, [-6, 9, 14], [-30, 6, 0], 34], [d * .55, [-90, 16, 22], [-130, 8, 0], 32], [d * .8, [-160, 14, 30], [-215, 10, -6], 32], [d + .5, [-175, 20, 42], [-215, 12, -6], 30]]);
  } };
}
function routeScene(g, lt, s) {
  draw3(g, 'route', routeStage, lt, s);
  const items = [['ваш дом', .1], ['провода', r(6, 5)], ['подстанция', r(6, 5) + 1.2], ['ЛЭП, сотни километров', r(6, 5) + 2.4], ['электростанция', r(7, 5)]];
  let cur = null; items.forEach(it => { if (lt >= it[1]) cur = it; });
  if (cur) caption(g, cur[0], lt, cur[1], cur[1] + 30, { y: H - 110, size: 48 });
  const types = [['газовая', r(8, 5)], ['угольная', r(8, 5) + .7], ['гидро', r(8, 5) + 1.4], ['атомная', r(9, 5)]];
  types.forEach(([s2, t0], i) => { const a = back(seg(lt, t0, t0 + .4)); if (a <= 0) return; const last = i === 3;
    badge(g, s2, 360 + i * 400, 130, a * (last ? 1 : 1 - .6 * seg(lt, r(9, 5), r(9, 5) + .4)), { size: last ? 58 : 44, bg: last ? C.y : 'rgba(10,20,40,.9)', color: last ? '#1a1300' : '#fff' }); });
}
function prevVideo(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a' });
  const im = IMG.prev, mv = eio(seg(lt, r(11, 10) + .3, r(11, 10) + 1.3));
  const w = lerp(1100, 520, mv), h = w * 9 / 16, x = lerp(W / 2, W - 330, mv), y = lerp(H / 2 - 40, 250, mv);
  photoCard(g, im, x, y, w, h, eo(seg(lt, 0, .5)), 'Как устроена атомная станция');
  txt(g, 'реактор, контуры, турбина', W / 2 - 260 * mv, lerp(960, 640, mv), { size: 48, align: 'center', color: C.dim, alpha: eo(seg(lt, .6, 1)) * (1 - seg(lt, r(12, 10) - .5, r(12, 10))) });
  if (lt > r(11, 10)) txt(g, 'ссылка в описании ↗', 560, 620, { size: 60, align: 'center', color: C.y, alpha: eo(seg(lt, r(11, 10) + 1, r(11, 10) + 1.4)) });
}
function rowStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  nightWorld(THREE, scene, { fog: .02, sh: 14 });
  const trees = []; for (let i = 0; i < 14; i++) { const f = makeFir(THREE, 2.6 + (i % 3) * .3, { lights: 70, seed: i + 2, noLights: i % 4 !== 0 }); f.group.position.set(-13 + i * 2.1, 0, (i % 2) * -2.4); f.group.rotation.y = i; scene.add(f.group); trees.push(f); }
  const snow = snowfall(THREE, scene, 2000, [40, 15, 30]);
  return { scene, camera, bloom: [1.0, .6, .75], update: (lt, s) => {
    trees.forEach((f, i) => f.setLights(eo(seg(lt, .2 + i * .18, .6 + i * .18)), lt)); snow(lt);
    camKeys(camera, lt, [[0, [-10, 2.4, 9], [-6, 1.6, -1], 34], [s.d + .5, [8, 3, 10], [4, 1.6, -1], 30]]);
  } };
}
function todayScene(g, lt, s) {
  draw3(g, 'row', rowStage, lt, s);
  kinetic(g, 'СЕГОДНЯ', W / 2, 200, lt, .1, undefined, { size: 80, align: 'center', color: '#fff', spacing: 5 });
  kinetic(g, 'ПРОСТО СЧИТАЕМ ЁЛКИ', W / 2, 320, lt, r(13, 12), undefined, { size: 110, align: 'center', color: C.y, spacing: 5 });
}
function gameScene(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  kinetic(g, 'ДАВАЙТЕ СЫГРАЕМ', W / 2, 190, lt, .05, undefined, { size: 96, align: 'center', color: C.y, spacing: 5 });
  // окно комментария
  const a = eo(seg(lt, r(15, 14), r(15, 14) + .5)); if (a <= 0) return;
  card(g, W / 2, 560, 1300, 420, a, {}, g2 => {
    g2.fillStyle = '#3b9cff'; g2.beginPath(); g2.arc(-560, -120, 44, 0, 7); g2.fill(); ltxt(g2, 'Вы', -560, -120, 30, '#fff', 700);
    ltxt(g2, 'Ваша догадка: сколько ёлок за год?', -490, -120, 44, C.ink, 600, 'left');
    const guesses = [['тысяча?', r(16, 14)], ['миллион?', r(17, 14)], ['миллиард?', r(18, 14)]];
    guesses.forEach(([s2, t0], i) => { const b = back(seg(lt, t0, t0 + .4)); if (b <= 0) return; g2.save(); g2.translate(-340 + i * 360, 40); g2.scale(b, b);
      g2.fillStyle = 'rgba(255,200,61,.15)'; rrect(g2, -160, -50, 320, 100, 50); g2.fill(); g2.strokeStyle = C.y; g2.lineWidth = 3; g2.stroke(); ltxt(g2, s2, 0, 2, 50, C.y, 700); g2.restore(); });
    const c = eo(seg(lt, r(19, 14), r(19, 14) + .4)); if (c > 0) { g2.globalAlpha *= c; ltxt(g2, 'в конце сверимся, кто был ближе!', 0, 150, 40, C.dim, 500); }
  });
}
window.SEG = { img: { subst: 'assets/img/substation_winter.jpg',  prev: 'assets/img/prev_video.jpg', lep: 'assets/img/lep.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: 0, fn: socketScene },
  { t0: T[5], type: 'custom', trans: .35, fn: routeScene },
  { t0: T[10], type: 'custom', trans: .35, fn: prevVideo },
  { t0: T[12], type: 'custom', trans: .35, fn: todayScene },
  { t0: T[14], type: 'custom', trans: .35, fn: gameScene },
], inserts: [{ t0: T[6] + .3, t1: T[6] + 3.7, src: 'subst', cap: 'подстанция' }, ] };
})();
