// Готовые 3D-«площадки» ролика про ледокол. Каждая функция возвращает build(THREE) для draw3.
// cam(lt, s) -> ключи камеры; s.k — номер варианта плана внутри блока.

// ---------- общий набор: ночь, лёд, ледокол, газовозы ----------
function arcticSet(THREE, o = {}) {
  const scene = new THREE.Scene(), camera = newCam(THREE, o.fov || 30);
  const sky = polarSky(THREE, scene, { sh: o.sh || 18, target: o.target || [0, 0, 0], moon: o.moon || .5, hemi: o.hemi || .22, aurora: o.aurora, aurPos: o.aurPos, aurRot: o.aurRot });
  const ice = o.noIce ? null : iceField(THREE, scene, { w: o.w || 1.9, span: o.span || 160 });
  const ib = makeIcebreaker(THREE, { search: o.search }); scene.add(ib.group);
  const lngs = (o.lng || []).map(x => { const l = makeLNG(THREE); l.group.position.set(x, 0, 0); scene.add(l.group); return l; });
  return { scene, camera, sky, ice, ib, lngs };
}

// Главная «ходовая» сцена: ледокол идёт по льду, за ним канал (и караван).
// o: speed, x0, lng: [смещения газовозов], cam(lt,s) -> keys, w, extra(set, lt, s)
function sailStage(o = {}) { return THREE => {
  const A = arcticSet(THREE, o);
  if (o.init) o.init(THREE, A);
  return { scene: A.scene, camera: A.camera, bloom: o.bloom || [.75, .5, .88], exposure: o.exposure || 1.0, A, update: (lt, s) => {
    A.sky.update(lt);
    const x = o.xf ? o.xf(lt, s) : (o.x0 || 0) + lt * (o.speed === undefined ? .35 : o.speed);
    A.ib.group.position.x = x; A.ib.group.position.y = Math.sin(lt * .7) * .01; A.ib.group.visible = !o.noIb;
    A.ib.group.userData.radar && (A.ib.group.userData.radar.rotation.y = lt * 2);
    A.lngs.forEach((l, i) => { l.group.position.x = x + (o.lng[i] || 0); });
    if (A.ice) A.ice.set(o.endf ? o.endf(lt, s, x) : x + 8.9, lt, o.ch ? o.ch(lt, s, x) : {});
    if (o.extra) o.extra(A, lt, s, x);
    camKeys(A.camera, lt, o.cam(lt, s, x), o.drift === undefined ? 1 : o.drift);
  } };
}; }

// камера, «привязанная» к ледоколу: смещения относительно его x
const follow = (x, keys) => keys.map(([t, p, q, f]) => [t, [p[0] + x, p[1], p[2]], [q[0] + x, q[1], q[2]], f]);

// ---------- порт Мурманска ночью: открытая вода, причал, огни города на сопках ----------
function portStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  const sky = polarSky(THREE, scene, { sh: 24, moon: .35, hemi: .25, fog: .004, aurPos: [-200, 240, -700] });
  // вода с мелкой рябью
  const wg = new THREE.PlaneGeometry(800, 800, 200, 200); wg.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({ color: 0x061322, roughness: .18, metalness: .7, envMapIntensity: .5 })); water.receiveShadow = true; scene.add(water);
  const wp = wg.attributes.position, base = Float32Array.from(wp.array);
  // причал и краны
  const pier = box(THREE, 40, .5, 4, new THREE.MeshStandardMaterial({ color: 0x4d5560, roughness: .85 }), .05); pier.position.set(-2, .1, -4.6); scene.add(pier);
  const yel = new THREE.MeshStandardMaterial({ color: 0xd9a400, roughness: .5 });
  for (let i = 0; i < 3; i++) { const c = new THREE.Group(); const t = box(THREE, .3, 3.2, .3, yel, .02); t.position.y = 1.6; c.add(t); const b = box(THREE, 3.6, .2, .2, yel, .02); b.position.set(1.1, 3.1, 0); b.rotation.z = .2; c.add(b); c.position.set(-14 + i * 9, .3, -5.6); c.rotation.y = .6 + i * .3; scene.add(c); }
  const lampM = glowMat(THREE, 4, 2.6, 1.2);
  for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.6), new THREE.MeshStandardMaterial({ color: 0x333 })); p.position.set(-20 + i * 4.4, 1.15, -3.2); scene.add(p);
    const l = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), lampM); l.position.set(-20 + i * 4.4, 1.95, -3.2); scene.add(l); }
  for (let i = 0; i < 4; i++) { const L = new THREE.PointLight(0xffb060, 6, 14, 2); L.position.set(-18 + i * 11, 2.5, -2.6); scene.add(L); }
  // сопки с огнями города
  const R = rng(12), hills = new THREE.Group();
  for (let i = 0; i < 7; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(30 + R() * 20, 32, 16), new THREE.MeshStandardMaterial({ color: 0x18222f, roughness: 1 }));
    h.scale.y = .28 + R() * .12; h.position.set(-120 + i * 45, -4, -95 - R() * 30); hills.add(h); }
  scene.add(hills);
  const n = 3200, lp = new Float32Array(n * 3), lc = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const x = -150 + R() * 300, z = -70 - R() * 40, y = Math.max(.5, (1 - Math.abs(z + 70) / 50) * 10 * R() + R() * 4);
    lp.set([x, y, z], i * 3); const w = R(); const c = w < .7 ? [2.2, 1.5, .7] : w < .9 ? [1.6, 1.8, 2.2] : [2.6, 2.2, 1.6]; lc.set(c.map(v => v * (.4 + R() * .6)), i * 3); }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); cg.setAttribute('color', new THREE.BufferAttribute(lc, 3));
  scene.add(new THREE.Points(cg, new THREE.PointsMaterial({ size: .5, map: G3.dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  const ib = makeIcebreaker(THREE, { search: 0 }); scene.add(ib.group);
  const sisters = (o.sisters || []).map(([x, z, r]) => { const s2 = makeIcebreaker(THREE, { search: 0, deckLight: 1.5 }); s2.group.position.set(x, 0, z); s2.group.rotation.y = r || 0; scene.add(s2.group); return s2; });
  return { scene, camera, bloom: [.9, .5, .8], exposure: 1.05, update: (lt, s) => {
    sky.update(lt);
    for (let i = 0; i < wp.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; wp.setY(i, Math.sin(x * .9 + lt * 1.3) * .025 + Math.cos(z * .7 + lt) * .02); }
    wp.needsUpdate = true; wg.computeVertexNormals();
    const st = o.ship ? o.ship(lt, s) : { x: 0, z: 0, r: 0 };
    ib.group.position.set(st.x, 0, st.z); ib.group.rotation.y = st.r || 0;
    ib.group.userData.radar.rotation.y = lt * 2;
    camKeys(camera, lt, o.cam(lt, s, st));
  } };
}; }

// ---------- боковой разрез: ледокол наползает на лёд и проламывает его весом ----------
// o.cycle — длина цикла (с), o.cam(lt,s,x)
function climbStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  seaCut(THREE, scene, { wallZ: -3.2 });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(200, 30), new THREE.MeshBasicMaterial({ color: 0x0a1428, fog: false })); sky.position.set(0, 15, -3.21); scene.add(sky);
  const ib = makeIcebreaker(THREE, { search: .6 }); scene.add(ib.group);
  const P = 1.25, N = 40, x0 = 8.4; // длина плиты, число плит, где начинается лёд
  const im = new THREE.MeshStandardMaterial({ color: 0xbcd3ea, roughness: .45, emissive: 0x0c2c48, emissiveIntensity: .35 });
  const slabs = []; for (let i = 0; i < N; i++) { const pair = [0, 1].map(h => { const b = box(THREE, P / 2 - .01, .28, 6, im, .02); scene.add(b); return b; }); slabs.push(pair); }
  const crackM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 3, 4), toneMapped: false, transparent: true });
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(.05, .3), crackM); scene.add(crack);
  const st = { x: 0, pitch: 0, y: 0, phase: 0, i: 0 };
  return { scene, camera, bloom: [.6, .5, .9], exposure: 1.1, st, update: (lt, s) => {
    const cyc = (o.cycle || 3.2), c = lt / cyc, i = Math.floor(c), f = c - i;
    const up = eo(seg(f, 0, .45)), brk = seg(f, .45, .6), down = eio(seg(f, .52, .8));
    st.i = i; st.phase = f; st.x = (i + .55 * up + .45 * eio(seg(f, .6, 1))) * P;
    st.pitch = .085 * up * (1 - down); st.y = .32 * up * (1 - down);
    ib.group.position.set(st.x, st.y - .05, 0); ib.group.rotation.z = st.pitch;
    ib.props.forEach(p => p.rotation.z = lt * 6);
    for (let j = 0; j < N; j++) {
      const ex = x0 + j * P, [a, b] = slabs[j];
      let k = j < i ? 1 : j === i ? brk : 0, age = j < i ? (i - j) + f : f - .45;
      const fall = clamp(age / 2.5), rot = .45 * eo(k) + fall * .3, dy = -.15 * eo(k) - fall * 1.2;
      a.position.set(ex + P * .25, -.11 + dy, -1.2 + 0); a.rotation.z = -rot; b.position.set(ex + P * .75, -.11 + dy * .7, -1.2); b.rotation.z = rot * .8;
      a.visible = b.visible = fall < 1;
    }
    crack.position.set(x0 + i * P + P / 2, -.1, 1.82); crackM.opacity = brk > 0 && brk < 1 ? 1 - brk : 0;
    camKeys(camera, lt, o.cam(lt, s, st.x));
  } };
}; }

// ---------- «прозрачный» корпус: для разрезов (реакторы, отсеки, цистерны) ----------
function ghostShip(THREE, scene, o = {}) {
  const H = hullGeometry(THREE, { L: 17.3, B: 3.4, D: .78, T: .9, bow: 6, stern: 1.6, spoon: 1.3, bowPow: 1.3, redY: -.02 });
  const m = new THREE.MeshPhysicalMaterial({ color: 0x5f8fd0, transparent: true, opacity: o.opacity || .13, roughness: .2, metalness: 0, side: THREE.DoubleSide, depthWrite: false });
  const hull = new THREE.Mesh(H.hull, m); scene.add(hull);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(H.hull, 25), new THREE.LineBasicMaterial({ color: 0x7fb6ff, transparent: true, opacity: .35 })); scene.add(edges);
  // контур по сечениям — «чертёж»
  const lm = new THREE.LineBasicMaterial({ color: 0x5fa0ff, transparent: true, opacity: .25 });
  for (let i = 0; i <= 18; i++) { const x = -8.6 + i * .96, b = H.half(x), k = H.keel(x), d = H.sheer(x), pts = [];
    for (let j = 0; j <= 24; j++) { const th = Math.PI * j / 24, c = Math.cos(th), sn = Math.sin(th); pts.push(new THREE.Vector3(x, d - (d - k) * Math.pow(sn, .5), b * Math.sign(c) * Math.pow(Math.abs(c), .5))); }
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm)); }
  const deck = new THREE.Mesh(H.deck, new THREE.MeshStandardMaterial({ color: 0x2a4a78, transparent: true, opacity: .25, depthWrite: false, side: THREE.DoubleSide })); scene.add(deck);
  // надстройка-призрак
  const sm = new THREE.MeshStandardMaterial({ color: 0xdfe8f5, transparent: true, opacity: .05, depthWrite: false });
  const sup = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.5, 3), sm); sup.position.set(1.7, 1.55, 0); scene.add(sup);
  const se = new THREE.LineSegments(new THREE.EdgesGeometry(sup.geometry), new THREE.LineBasicMaterial({ color: 0xcfe0ff, transparent: true, opacity: .3 })); se.position.copy(sup.position); scene.add(se);
  return { H, hull, m };
}

// тёмная «чертёжная» студия для разрезов
function blueprintStudio(THREE, scene, o = {}) {
  scene.background = new THREE.Color(o.bg || 0x06101f); scene.fog = new THREE.Fog(o.bg || 0x06101f, o.near || 30, o.far || 80);
  scene.environment = G3.room; scene.environmentIntensity = .45;
  const key = new THREE.DirectionalLight(0xffe7c8, 2.2); key.position.set(-8, 14, 10); scene.add(key);
  const rim = new THREE.DirectionalLight(0x6aa0ff, 1.6); rim.position.set(8, 5, -10); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0x3a5a90, 0x081020, .6));
  const grid = new THREE.GridHelper(80, 80, 0x1d3a66, 0x10213d); grid.position.y = -1.4; grid.material.transparent = true; grid.material.opacity = .5; scene.add(grid);
  return key;
}

// реакторная установка → турбины → генераторы → моторы → винты (внутри призрачного корпуса)
function plantChainStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  blueprintStudio(THREE, scene); ghostShip(THREE, scene, { opacity: .1 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa7b8, metalness: .9, roughness: .3 });
  const grp = new THREE.Group(); scene.add(grp);
  // два реактора
  const coreM = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.2, .3), toneMapped: false });
  const reactors = [-.55, .55].map(z => { const g = new THREE.Group(); const v = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, 1.1, 40), new THREE.MeshStandardMaterial({ color: 0x8a96a6, metalness: .9, roughness: .25, transparent: true, opacity: .55 }));
    g.add(v); const c = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .5, 32), coreM); c.position.y = -.15; g.add(c);
    const top = new THREE.Mesh(new THREE.SphereGeometry(.32, 32, 12, 0, 6.3, 0, Math.PI / 2), v.material); top.position.y = .55; g.add(top);
    g.position.set(-.6, -.1, z); grp.add(g); return g; });
  const coreL = new THREE.PointLight(0xff7a30, 0, 4, 2); coreL.position.set(-.6, -.2, 0); grp.add(coreL);
  const shM = [new THREE.MeshStandardMaterial({ color: 0x9fb2c8, metalness: .8, roughness: .3, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xb8b0a0, roughness: .9, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })];
  [[1.1, 1.4, 2.2], [1.5, 1.7, 2.7]].forEach(([w, h, d], i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), shM[i]); b.position.set(-.6, 0, 0); grp.add(b); });
  // парогенераторы
  const sgs = [-.55, .55].map(z => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .9, 24), metal); m.position.set(-1.25, 0, z); grp.add(m); return m; });
  // турбины и генераторы
  const turb = [-.55, .55].map(z => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, 1.3, 32), new THREE.MeshStandardMaterial({ color: 0x5f7a9a, metalness: .8, roughness: .35 })); m.rotation.z = Math.PI / 2; m.position.set(-3.3, -.2, z); grp.add(m); return m; });
  const gens = [-.55, .55].map(z => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .7, 32), new THREE.MeshStandardMaterial({ color: 0x3a6e4a, metalness: .6, roughness: .4 })); m.rotation.z = Math.PI / 2; m.position.set(-4.4, -.2, z); grp.add(m); return m; });
  // моторы и валы
  const motors = [-1.05, 0, 1.05].map(z => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .55, 32), new THREE.MeshStandardMaterial({ color: 0x2f5fa8, metalness: .6, roughness: .35 })); m.rotation.z = Math.PI / 2; m.position.set(-6.3, -.45, z); grp.add(m); return m; });
  [-1.05, 0, 1.05].forEach(z => { const sh = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.5, 12), metal); sh.rotation.z = Math.PI / 2; sh.position.set(-7.3, -.52, z); grp.add(sh); });
  const props = [-1.05, 0, 1.05].map(z => { const p = makePropeller(THREE, .31, 4); p.position.set(-8.05, -.55, z); p.rotation.y = Math.PI / 2; grp.add(p); return p; });
  // потоки: частицы по ломаным
  const flow = (pts, color, n = 70, size = .14) => { const v = pts.map(p => new THREE.Vector3(...p)), cur = new THREE.CatmullRomCurve3(v, false, 'catmullrom', .1);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(cur, 120, .035, 8), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .6, transparent: true, opacity: 0 })); grp.add(tube);
    const pp = new Float32Array(n * 3), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    const pm = new THREE.PointsMaterial({ size, map: G3.dot, color: new THREE.Color(color).multiplyScalar(3), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 });
    grp.add(new THREE.Points(g, pm));
    return (a, lt, sp = .25) => { tube.material.opacity = a * .55; pm.opacity = a; for (let i = 0; i < n; i++) { const p = cur.getPointAt(((i / n) + lt * sp) % 1); pp.set([p.x, p.y, p.z], i * 3); } g.attributes.position.needsUpdate = true; };
  };
  const loop1 = flow([[-.6, .35, -.55], [-1.25, .35, -.55], [-1.25, -.35, -.55], [-.6, -.45, -.55], [-.6, .35, -.55]], 0xff5a3a, 40);
  const loop1b = flow([[-.6, .35, .55], [-1.25, .35, .55], [-1.25, -.35, .55], [-.6, -.45, .55], [-.6, .35, .55]], 0xff5a3a, 40);
  const steam = flow([[-1.25, .45, -.55], [-1.6, .55, -.55], [-2.6, .55, -.55], [-2.8, -.05, -.55]], 0xe8eef8, 50, .2);
  const steamb = flow([[-1.25, .45, .55], [-1.6, .55, .55], [-2.6, .55, .55], [-2.8, -.05, .55]], 0xe8eef8, 50, .2);
  const elec = [-1.05, 0, 1.05].map(z => flow([[-4.75, -.2, z * .5], [-5.4, .1, z * .7], [-6.0, -.25, z]], 0xffc83d, 30, .16));
  return { scene, camera, bloom: [.9, .5, .7], exposure: 1.1, update: (lt, s) => {
    const k = o.k ? o.k(lt, s) : { r: 1, l1: 1, st: 1, tu: 1, el: 1, mo: 1 };
    coreM.color.setRGB(3 * k.r + .2, 1.2 * k.r + .1, .3 * k.r); coreL.intensity = 4 * k.r; shM[0].opacity = .45 * (k.sh1 || 0); shM[1].opacity = .3 * (k.sh2 || 0);
    loop1(k.l1, lt, .35); loop1b(k.l1, lt + .5, .35); steam(k.st, lt, .3); steamb(k.st, lt + .3, .3);
    turb.forEach(t => t.rotation.x = lt * 8 * k.tu); gens.forEach(t => t.rotation.x = lt * 8 * k.tu);
    elec.forEach((e, i) => e(k.el, lt + i * .3, .45)); motors.forEach(m => m.rotation.x = lt * 6 * k.mo); props.forEach(p => p.rotation.z = lt * 4 * k.mo);
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- винты под водой (сравнение с двухэтажным домом) ----------
function propStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  scene.background = new THREE.Color(0x041526); scene.fog = new THREE.FogExp2(0x062038, .09); scene.environment = G3.room; scene.environmentIntensity = .5;
  const key = new THREE.SpotLight(0xbfe0ff, 80, 30, .7, .6, 1.5); key.position.set(-2, 6, 6); key.castShadow = true; scene.add(key, key.target); key.target.position.set(-8, -.5, 0);
  scene.add(new THREE.HemisphereLight(0x5a9ad0, 0x02060c, .8));
  const ib = makeIcebreaker(THREE, { search: 0, deckLight: 0 }); scene.add(ib.group);
  // лучи света сверху (светлые плоскости)
  const rm = new THREE.MeshBasicMaterial({ color: 0x6fb6ff, transparent: true, opacity: .06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(.4, 8), rm); r.position.set(-10 + i * 1.3, 0, -1.5 + i * .4); r.rotation.z = .25; scene.add(r); }
  // дом для масштаба (6 м ≈ 0.6)
  const house = makeHouse(THREE); house.scale.setScalar(.135); house.position.set(-9.3, -1.25, 1.9); house.rotation.y = -Math.PI / 2 + .3; scene.add(house);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0x0a2236, roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.25; scene.add(floor);
  const bub = (() => { const n = 400, p = new Float32Array(n * 3), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const R = rng(4), b = []; for (let i = 0; i < n; i++) b.push([R(), R(), R()]);
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: .05, map: G3.dot, color: 0xcfe8ff, transparent: true, depthWrite: false, opacity: .7 })));
    return lt => { for (let i = 0; i < n; i++) { const c = b[i], k = (c[0] + lt * .3) % 1, z = [-1.05, 0, 1.05][i % 3], a = c[1] * 6.28 + lt * 3; p.set([-8.3 - k * 3, -.55 + Math.sin(a) * .35 * (1 + k), z + Math.cos(a) * .35 * (1 + k)], i * 3); } g.attributes.position.needsUpdate = true; }; })();
  return { scene, camera, bloom: [.7, .5, .85], exposure: 1.1, update: (lt, s) => {
    ib.props.forEach((p, i) => p.rotation.z = lt * (o.spin === undefined ? 3 : o.spin) + i); bub(lt);
    house.visible = !!(o.house && o.house(lt, s));
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- отсеки корабля (жизнь на борту) ----------
function decksStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  blueprintStudio(THREE, scene); ghostShip(THREE, scene, { opacity: .1 });
  const rooms = (o.rooms || []).map(([x, y, z, w, h, d, c]) => { const m = box(THREE, w, h, d, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .25, roughness: .5, transparent: true, opacity: .9 }), .03); m.position.set(x, y, z); scene.add(m); return m; });
  return { scene, camera, bloom: [.7, .5, .8], exposure: 1.1, rooms, update: (lt, s) => {
    rooms.forEach((r, i) => { const a = o.show ? o.show(i, lt, s) : 1; r.scale.setScalar(.001 + .999 * back(clamp(a))); r.material.emissiveIntensity = .25 + .9 * (o.hi ? o.hi(i, lt, s) : 0); });
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- цистерны: корабль раскачивается, вода бегает между баками ----------
function tanksStage(o = {}) { return THREE => {
  const A = arcticSet(THREE, { lng: [], search: .5, w: 1.9 });
  const scene = A.scene;
  const wm = new THREE.MeshStandardMaterial({ color: 0x2f8cff, emissive: 0x1a5cc0, emissiveIntensity: .8, transparent: true, opacity: .85 });
  const fm = new THREE.MeshStandardMaterial({ color: 0xcfe0ff, transparent: true, opacity: .18, depthWrite: false });
  const tanks = [[6.4, 0, .9, 2.2], [-6.6, 0, .9, 2.2], [0, 1.25, 6, .5], [0, -1.25, 6, .5]].map(([x, z, lx, lz]) => {
    const f = new THREE.Mesh(new THREE.BoxGeometry(lx, .7, lz), fm); f.position.set(x, -.1, z); A.ib.group.add(f);
    const w = new THREE.Mesh(new THREE.BoxGeometry(lx * .96, .68, lz * .96), wm); w.position.set(x, -.1, z); A.ib.group.add(w); return w; });
  return { scene, camera: A.camera, bloom: [.75, .5, .88], A, update: (lt, s) => {
    A.sky.update(lt); const x = (o.x0 || 0); A.ib.group.position.x = x; A.ice.set(x + 8.9, lt);
    const ph = lt * (o.rate || 1.4), roll = Math.sin(ph) * .07 * (o.amp ? o.amp(lt, s) : 1), pitch = Math.sin(ph + 1.6) * .025 * (o.amp ? o.amp(lt, s) : 1);
    A.ib.group.rotation.x = roll; A.ib.group.rotation.z = pitch;
    const lv = [.5 + .5 * Math.sin(ph + 1.6 + 2.6), .5 - .5 * Math.sin(ph + 1.6 + 2.6), .5 - .5 * Math.sin(ph + 2.6), .5 + .5 * Math.sin(ph + 2.6)];
    tanks.forEach((t, i) => { const h = .08 + .9 * lv[i]; t.scale.y = h; t.position.y = -.1 - .34 + .34 * h; });
    camKeys(A.camera, lt, o.cam(lt, s, x));
  } };
}; }

// ---------- карта льда: вид сверху на поле с разводьями, маршрут по ним ----------
function iceMapStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  scene.background = new THREE.Color(0x040a16); scene.environment = G3.room; scene.environmentIntensity = .4;
  scene.add(new THREE.HemisphereLight(0xdde8ff, 0x0a1020, 1.1)); const d = new THREE.DirectionalLight(0xffffff, 1.2); d.position.set(5, 10, 3); scene.add(d);
  // текстура: типы льда цветом + тёмные разводья
  const S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d');
  const R = rng(21), blobs = []; for (let i = 0; i < 90; i++) blobs.push([R() * S, R() * S, 60 + R() * 160, R()]);
  const real = x2 => { x.fillStyle = '#dfe9f5'; x.fillRect(0, 0, S, S); blobs.forEach(([bx, by, r, t]) => { x.fillStyle = t < .4 ? '#f4f7fb' : t < .75 ? '#c9d9ea' : '#b4c8de'; x.beginPath(); x.ellipse(bx, by, r, r * .7, t * 6, 0, 7); x.fill(); }); };
  const colored = () => { x.fillStyle = '#5aa0e0'; x.fillRect(0, 0, S, S); blobs.forEach(([bx, by, r, t]) => { x.fillStyle = t < .4 ? '#9a4bd6' : t < .75 ? '#3e7fd8' : '#7fd0ff'; x.beginPath(); x.ellipse(bx, by, r, r * .7, t * 6, 0, 7); x.fill(); }); };
  const leads = []; for (let i = 0; i < 14; i++) { const p = []; let px = R() * S, py = R() * S, a = R() * 6.28; for (let k = 0; k < 18; k++) { p.push([px, py]); a += (R() - .5) * .7; px += Math.cos(a) * 40; py += Math.sin(a) * 40; } leads.push([p, 3 + R() * 9]); }
  // главное разводье, по которому пойдёт маршрут
  const main = []; for (let k = 0; k <= 30; k++) { const t = k / 30; main.push([80 + t * 860, 860 - t * 700 + Math.sin(t * 9) * 70 + Math.sin(t * 3.1) * 60]); }
  leads.push([main, 12]);
  const drawLeads = () => { x.strokeStyle = '#0a1422'; x.lineCap = 'round'; leads.forEach(([p, w]) => { x.lineWidth = w; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }); };
  real(); drawLeads(); const t1 = new THREE.CanvasTexture(cv); t1.colorSpace = THREE.SRGBColorSpace;
  const cv2 = document.createElement('canvas'); cv2.width = cv2.height = S; const xs = x; // второй вариант — «карта» цветом
  const x2c = cv2.getContext('2d'); colored(); drawLeads(); x2c.drawImage(cv, 0, 0); const t2 = new THREE.CanvasTexture(cv2); t2.colorSpace = THREE.SRGBColorSpace;
  real(); drawLeads(); t1.needsUpdate = true;
  const m1 = new THREE.MeshBasicMaterial({ map: t1, color: 0x9aa8b8 }), m2 = new THREE.MeshBasicMaterial({ map: t2, color: 0xb0b0b0, transparent: true, opacity: 0 });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), m1); pl.rotation.x = -Math.PI / 2; scene.add(pl);
  const pl2 = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), m2); pl2.rotation.x = -Math.PI / 2; pl2.position.y = .01; scene.add(pl2);
  // маршрут — трубка над главным разводьем
  const toW = ([a, b]) => new THREE.Vector3(a / S * 20 - 10, .06, b / S * 20 - 10);
  const curve = new THREE.CatmullRomCurve3(main.map(toW)); const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 300, .06, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, .4), toneMapped: false })); scene.add(tube);
  const straight = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(toW(main[0]), toW(main[main.length - 1])), 10, .04, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, .4, .3), toneMapped: false, transparent: true, opacity: 0 })); scene.add(straight);
  const ship = new THREE.Mesh(new THREE.ConeGeometry(.18, .5, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3, 1), toneMapped: false })); ship.rotation.z = -Math.PI / 2; scene.add(ship);
  // спутник
  const sat = new THREE.Group(); const sb = box(THREE, .5, .5, .7, new THREE.MeshStandardMaterial({ color: 0xd0a040, metalness: .8, roughness: .3 }), .03); sat.add(sb);
  for (const s2 of [1, -1]) { const p = box(THREE, .05, .5, 1.6, new THREE.MeshStandardMaterial({ color: 0x1b3a8a, metalness: .5, roughness: .3, emissive: 0x0a1a50 }), .01); p.position.z = s2 * 1.2; sat.add(p); }
  scene.add(sat);
  return { scene, camera, bloom: [.5, .4, .97], curve, update: (lt, s) => {
    const k = o.k ? o.k(lt, s) : {};
    m2.opacity = k.map || 0; drawTube(tube, k.route || 0); straight.material.opacity = k.straight || 0;
    const p = curve.getPointAt(clamp(k.ship || 0)), p2 = curve.getPointAt(clamp((k.ship || 0) + .01)); ship.position.copy(p).setY(.2); ship.rotation.y = Math.atan2(-(p2.z - p.z), p2.x - p.x); ship.visible = (k.ship || 0) > 0;
    sat.position.set(-6 + lt * .4, 6, -4); sat.rotation.y = lt * .2; sat.visible = !!k.sat;
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- Сабетта: завод СПГ ночью, резервуары, факелы ----------
function sabettaStage(o = {}) { return THREE => {
  const A = arcticSet(THREE, { lng: [], search: .6, aurPos: [100, 240, -600] });
  const scene = A.scene, R = rng(31);
  const tm = new THREE.MeshStandardMaterial({ color: 0xd9dee5, roughness: .5, metalness: .2 });
  for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 4, 48), tm); t.position.set(30 + i * 9, 2, -30); t.castShadow = true; scene.add(t);
    const d = new THREE.Mesh(new THREE.SphereGeometry(4, 48, 12, 0, 6.3, 0, .5), tm); d.position.set(30 + i * 9, 3.2, -30); scene.add(d); }
  const pipe = new THREE.MeshStandardMaterial({ color: 0x8a96a6, metalness: .8, roughness: .4 });
  for (let i = 0; i < 60; i++) { const b = box(THREE, .6 + R() * 1.5, 1 + R() * 5, .6 + R() * 1.5, pipe, .03); b.position.set(10 + R() * 50, b.geometry.parameters ? 1 : 1, -45 - R() * 25); b.position.y = .5 + R() * 2; scene.add(b); }
  const lights = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) lights.set([5 + R() * 70, .5 + R() * 8, -20 - R() * 50], i * 3);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lights, 3));
  scene.add(new THREE.Points(lg, new THREE.PointsMaterial({ size: .35, map: G3.dot, color: new THREE.Color(2.6, 1.8, .8), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  const flames = [[20, -55], [60, -60]].map(([x, z]) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(.2, .3, 14, 12), pipe); st.position.set(x, 7, z); scene.add(st);
    const f = new THREE.Mesh(new THREE.ConeGeometry(.8, 3, 16), glowMat(THREE, 5, 2.2, .4)); f.position.set(x, 15.5, z); scene.add(f); const L = new THREE.PointLight(0xff8a30, 30, 60, 2); L.position.set(x, 16, z); scene.add(L); return [f, L]; });
  const jetty = box(THREE, 20, .4, 3, new THREE.MeshStandardMaterial({ color: 0x555d68, roughness: .8 }), .05); jetty.position.set(25, .2, -12); scene.add(jetty);
  const lng = makeLNG(THREE); lng.group.position.set(25, 0, -7.5); scene.add(lng.group);
  return { scene, camera: A.camera, bloom: [.9, .5, .8], A, update: (lt, s) => {
    A.sky.update(lt); const st = o.ship ? o.ship(lt, s) : { x: 0 }; A.ib.group.position.x = st.x; A.ice.set(st.x + 8.9, lt);
    flames.forEach(([f, L], i) => { f.scale.set(1 + .1 * Math.sin(lt * 9 + i), 1 + .2 * Math.sin(lt * 7 + i), 1); L.intensity = 26 + 6 * Math.sin(lt * 11 + i); });
    camKeys(A.camera, lt, o.cam(lt, s, st.x));
  } };
}; }

// ---------- глобус: Арктика сверху и маршрут рейса ----------
function routeGlobeStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  scene.background = new THREE.Color(0x030812);
  const sun = new THREE.DirectionalLight(0xffffff, 1.2); sun.position.set(10, 10, 10); scene.add(sun); scene.add(new THREE.AmbientLight(0x6080c0, .5));
  const R = 5, gl = makeGlobe(THREE, scene, R); gl.grp.rotation.y = o.rotY === undefined ? -2.44 : o.rotY;
  const stars = new Float32Array(2000 * 3), rr = rng(3); for (let i = 0; i < 2000; i++) { const a = rr() * 6.28, b = Math.acos(rr() * 2 - 1); stars.set([Math.sin(b) * Math.cos(a) * 200, Math.cos(b) * 200, Math.sin(b) * Math.sin(a) * 200], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(stars, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.5, sizeAttenuation: false, color: 0x9fb4d8 })));
  // ледяная шапка
  const capM = new THREE.MeshStandardMaterial({ color: 0xdfeeff, transparent: true, opacity: .55, roughness: .6, depthWrite: false });
  const cap = new THREE.Mesh(new THREE.SphereGeometry(R * 1.003, 96, 32, 0, 6.3, 0, .38), capM); gl.grp.add(cap);
  const rt = arcLine(THREE, ROUTE, R, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.3, .4), toneMapped: false }), .035); gl.grp.add(rt.mesh);
  const mk = (lo, la, c) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.13, 16, 12), glowMat(THREE, ...c)); m.position.copy(geo3(THREE, lo, la, R * 1.015)); gl.grp.add(m); return m; };
  const mur = mk(33.1, 68.97, [4, 3, 1]), sab = mk(72.1, 71.27, [1, 3, 4]);
  const ship = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 12), glowMat(THREE, 5, 5, 4)); gl.grp.add(ship);
  const cur = o.current ? arcLine(THREE, [[-40, 50], [-20, 58], [0, 64], [15, 69], [30, 71], [36, 70]], R, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.5, 1.2, .3), toneMapped: false }), .02) : null; if (cur) gl.grp.add(cur.mesh);
  return { scene, camera, bloom: [1, .5, .6], gl, update: (lt, s) => {
    const k = o.k ? o.k(lt, s) : {}; if (cur) drawTube(cur.mesh, k.current || 0);
    gl.set(1, lt, [0xffe0a0, 0xfff3d6]);
    drawTube(rt.mesh, k.route || 0); ship.visible = (k.ship || 0) > 0; if (ship.visible) ship.position.copy(rt.curve.getPointAt(clamp(k.ship)));
    sab.visible = (k.route || 0) > .95;
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- небольшая станция в тундре (РИТМ-200 на суше) ----------
function tundraPlantStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  nightWorld(THREE, scene, { fog: .012, sh: 30, moon: .8 });
  const plant = new THREE.Group(); const conc = new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: .85 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 3.5, 48), conc); body.position.y = 1.75; plant.add(body);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2, 48, 16, 0, 6.3, 0, Math.PI / 2), conc); dome.position.y = 3.5; plant.add(dome);
  const hall = box(THREE, 6, 2.4, 3, new THREE.MeshStandardMaterial({ color: 0x8e99a8, roughness: .7 }), .1); hall.position.set(5, 1.2, 0); plant.add(hall);
  for (let i = 0; i < 8; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.35, .2), glowMat(THREE, 3, 2.2, 1.2)); w.position.set(2.6 + i * .6, 1.6, 1.51); plant.add(w); }
  plant.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); scene.add(plant);
  // посёлок с окнами
  const town = new THREE.Group(); for (let i = 0; i < 10; i++) { const h = makeHouse(THREE); h.scale.setScalar(.7); h.position.set(-14 + (i % 5) * 4, 0, 10 + Math.floor(i / 5) * 5); h.rotation.y = .3; town.add(h); } scene.add(town);
  const pyl = []; for (let i = 0; i < 4; i++) { const p = makePylon(THREE, 6); p.position.set(4 - i * 5, 0, 5 + i * 1.5); scene.add(p); pyl.push(p); }
  const snow = snowfall(THREE, scene, 1500, [60, 20, 60]);
  return { scene, camera, bloom: [.9, .5, .8], update: (lt, s) => { snow(lt); camKeys(camera, lt, o.cam(lt, s)); } };
}; }

// ---------- борт крупно: ледовый пояс и шпангоуты ----------
function beltStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  blueprintStudio(THREE, scene);
  const plate = new THREE.MeshStandardMaterial({ color: 0x3a414b, metalness: .7, roughness: .35, transparent: true, opacity: .55, side: THREE.DoubleSide });
  const belt = new THREE.MeshStandardMaterial({ color: 0xffc83d, metalness: .6, roughness: .35, emissive: 0x6a4a00, emissiveIntensity: .3 });
  const frame = new THREE.MeshStandardMaterial({ color: 0x9fb2c8, metalness: .8, roughness: .3 });
  const g = new THREE.Group(); scene.add(g);
  const sk = box(THREE, 10, 3, .06, plate, .01); sk.position.set(0, 0, 0); g.add(sk);
  const bt = box(THREE, 10, .9, .22, belt, .02); bt.position.set(0, -.1, .1); g.add(bt);
  const frames = []; for (let i = 0; i < 40; i++) { const f = box(THREE, .05, 3, .35, frame, .01); f.position.set(-4.9 + i * .25, 0, -.2); g.add(f); frames.push(f); }
  const str = box(THREE, 10, .06, .3, frame, .01); str.position.set(0, .6, -.2); g.add(str); const str2 = str.clone(); str2.position.y = -.8; g.add(str2);
  // льдина, бьющая в пояс
  const floe = box(THREE, 2.4, .35, 2, new THREE.MeshStandardMaterial({ color: 0xcfe2f5, roughness: .4, emissive: 0x0b2a46, emissiveIntensity: .3 }), .05); scene.add(floe);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(30, 10), new THREE.MeshStandardMaterial({ color: 0x0a3060, transparent: true, opacity: .35, depthWrite: false })); water.rotation.x = -Math.PI / 2; water.position.y = -.05; scene.add(water);
  return { scene, camera, bloom: [.7, .5, .8], update: (lt, s) => {
    const k = o.k ? o.k(lt, s) : {}; bt.scale.z = 1 + 1.5 * (k.thick || 0); frames.forEach((f, i) => f.visible = i < 40 * (k.frames === undefined ? 1 : k.frames));
    const hit = (lt % 2.2) / 2.2, h = eo(seg(hit, 0, .35)); floe.position.set(-1 + Math.sin(lt) * .5, -.12, lerp(3.5, 1.15, h) + eo(seg(hit, .35, 1)) * 1.6); floe.rotation.y = .3 + lt * .05;
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- осадка: боковой разрез, корабль садится глубже ----------
function draftStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  seaCut(THREE, scene, { wallZ: -3.2 });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(200, 30), new THREE.MeshBasicMaterial({ color: 0x0a1428, fog: false })); sky.position.set(0, 15, -3.21); scene.add(sky);
  const ib = makeIcebreaker(THREE, { search: .3 }); scene.add(ib.group);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(60, .3, 8), new THREE.MeshStandardMaterial({ color: 0x3a3226, roughness: 1 })); scene.add(bot);
  return { scene, camera, bloom: [.6, .5, .9], ib, update: (lt, s) => {
    const k = o.k ? o.k(lt, s) : {}; ib.group.position.y = -.2 * (k.deep || 0); bot.position.y = k.bottom === undefined ? -3 : k.bottom;
    ib.props.forEach(p => p.rotation.z = lt * 3);
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- пузырьки воздуха вдоль борта (вид под водой) ----------
function bubbleStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  scene.background = new THREE.Color(0x05182c); scene.fog = new THREE.FogExp2(0x072640, .08); scene.environment = G3.room; scene.environmentIntensity = .5;
  scene.add(new THREE.HemisphereLight(0x7ab8f0, 0x02060c, 1.1)); const d = new THREE.DirectionalLight(0xcfe8ff, 1.5); d.position.set(2, 10, 8); scene.add(d);
  const ib = makeIcebreaker(THREE, { search: 0, deckLight: 0 }); scene.add(ib.group);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x46637f, roughness: .7, side: THREE.DoubleSide, emissive: 0x10243a, emissiveIntensity: .3 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, -.25, 6); scene.add(ceil); // нижняя сторона льда рядом с бортом
  const n = 1400, p = new Float32Array(n * 3), gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(p, 3)); const R = rng(8), b = []; for (let i = 0; i < n; i++) b.push([R(), R(), R()]);
  const pm = new THREE.PointsMaterial({ size: .07, map: G3.dot, color: 0xe8f6ff, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending });
  scene.add(new THREE.Points(gg, pm));
  return { scene, camera, bloom: [.8, .5, .7], update: (lt, s) => {
    const on = o.on ? o.on(lt, s) : 1; pm.opacity = on;
    for (let i = 0; i < n; i++) { const c = b[i], k = (c[0] + lt * (.25 + c[2] * .2)) % 1, x = -6 + c[1] * 12; const y = -.85 + k * .7, z = 1.75 + k * .2 * Math.sin(c[2] * 9 + lt) + .05 * c[2];
      p.set([x + Math.sin(lt * 2 + i) * .03, y, z], i * 3); }
    gg.attributes.position.needsUpdate = true;
    camKeys(camera, lt, o.cam(lt, s));
  } };
}; }

// ---------- 2D-хелперы поверх 3D ----------
// размерная линия между двумя 3D-точками
function dim3d(g, st, a, b, s, alpha, o = {}) {
  if (alpha <= 0) return; const [x1, y1] = proj3(st, ...a), [x2, y2] = proj3(st, ...b), p = eo(clamp(alpha * 1.4));
  g.save(); g.globalAlpha = clamp(alpha); g.strokeStyle = o.color || C.y; g.lineWidth = 4; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 10;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  g.beginPath(); g.moveTo(lerp(mx, x1, p), lerp(my, y1, p)); g.lineTo(lerp(mx, x2, p), lerp(my, y2, p)); g.stroke();
  const an = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(an) * 16, ny = Math.cos(an) * 16;
  for (const [x, y] of [[x1, y1], [x2, y2]]) { g.beginPath(); g.moveTo(x - nx, y - ny); g.lineTo(x + nx, y + ny); g.stroke(); }
  g.restore(); badge(g, s, mx + (o.dx || 0), my + (o.dy === undefined ? -50 : o.dy), alpha, { size: o.size || 44 });
}
// подпись к 3D-точке
function tag3(g, st, p, s, lt, t0, t1, o = {}) { const [x, y, z] = proj3(st, ...p); if (z >= 1) return; if (o.dx === undefined && x > W * .6) o = Object.assign({}, o, { dx: -120 }); label(g, x, y, s, lt, t0, t1, o); }
// затемнение + карточки вопросов
function qList(g, items, lt, o = {}) {
  items.forEach(([s, t0], i) => { const a = eo(seg(lt, t0, t0 + .45)); if (a <= 0) return; const y = (o.y || 260) + i * (o.step || 150), x = W / 2 + (1 - a) * 80;
    const cur = i === items.length - 1 || lt < items[i + 1][1];
    g.save(); g.globalAlpha = a * (cur ? 1 : .55); g.fillStyle = 'rgba(6,14,28,.86)'; g.font = font(54, 700); const w = g.measureText(s).width;
    rrect(g, x - w / 2 - 110, y - 52, w + 180, 104, 22); g.fill(); g.strokeStyle = cur ? C.y : 'rgba(255,200,61,.35)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = C.y; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', x - w / 2 - 55, y + 2); g.fillStyle = C.ink; g.fillText(s, x + 35, y + 2); g.restore(); });
}
// плашка-счётчик в углу (например, «вахта 4 ч / отдых 8 ч»)
function chip(g, s, x, y, a, col = C.y) { badge(g, s, x, y, a, { size: 40, bg: 'rgba(6,14,28,.85)', color: col }); }
const r_ = b => (i, j) => TS[b][i] - TS[b][j];
