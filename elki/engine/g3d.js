// 3D-сцены на Three.js: рендер в отдельный WebGL-холст, потом кадр кладётся на общий 2D-холст,
// а надписи и цифры рисуются поверх уже в 2D. Всё зависит только от времени (lt), без случайностей без зерна.
const G3 = { stages: {}, r: null };

function g3() {
  if (G3.r) return G3;
  const { THREE, RoomEnvironment } = window.T3;
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  r.setPixelRatio(1); r.setSize(W, H, false);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  G3.r = r;
  const pm = new THREE.PMREMGenerator(r);
  G3.room = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  G3.dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  return G3;
}

// stage: build(THREE) -> { scene, camera, update(lt, s), bloom?: [strength, radius, threshold], exposure? }
function stage3(key, build) {
  let st = G3.stages[key];
  if (st) return st;
  const { THREE, EffectComposer, RenderPass, UnrealBloomPass, OutputPass } = window.T3; g3();
  st = build(THREE);
  const comp = new EffectComposer(G3.r);
  comp.setPixelRatio(1); comp.setSize(W, H);
  comp.addPass(new RenderPass(st.scene, st.camera));
  const b = st.bloom || [.8, .55, .8];
  comp.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), b[0], b[1], b[2]));
  comp.addPass(new OutputPass());
  st.comp = comp; G3.stages[key] = st; return st;
}
function draw3(g, key, build, lt, s) {
  const st = stage3(key, build);
  G3.r.toneMappingExposure = st.exposure || 1;
  st.update(lt, s || {});
  st.comp.render();
  g.drawImage(G3.r.domElement, 0, 0);
  return st;
}

// ---------- камера ----------
// ключи: [t, [x,y,z], [tx,ty,tz], fov?] — плавный разгон/торможение между ключами + лёгкий «операторский» дрейф
function camKeys(cam, lt, keys, drift = 1) {
  let a = keys[0], b = keys[0], k = 0;
  if (lt >= keys[keys.length - 1][0]) a = b = keys[keys.length - 1];
  else for (let i = 0; i < keys.length - 1; i++) if (lt >= keys[i][0] && lt < keys[i + 1][0]) { a = keys[i]; b = keys[i + 1]; k = eio((lt - a[0]) / (b[0] - a[0])); break; }
  const L = (u, v) => [lerp(u[0], v[0], k), lerp(u[1], v[1], k), lerp(u[2], v[2], k)];
  const p = L(a[1], b[1]), t = L(a[2], b[2]);
  const dx = Math.sin(lt * .37) * .5 + Math.sin(lt * .91 + 1) * .25, dy = Math.sin(lt * .53 + 2) * .3;
  cam.position.set(p[0] + dx * .04 * drift, p[1] + dy * .04 * drift, p[2]);
  cam.lookAt(t[0] + dx * .02 * drift, t[1] + dy * .02 * drift, t[2]);
  const f = lerp(a[3] || cam.userData.fov0 || 35, b[3] || cam.userData.fov0 || 35, k); cam.fov = f; cam.updateProjectionMatrix();
}
function newCam(THREE, fov = 35) { const c = new THREE.PerspectiveCamera(fov, W / H, .05, 4000); c.userData.fov0 = fov; return c; }

// ---------- шум и текстуры ----------
function noiseTex(THREE, size = 256, base = 128, amp = 60, seed = 1) {
  const R = rng(seed), d = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) { const v = base + (R() - .5) * amp; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}

// ---------- ночь со снегом: небо, туман, луна, земля ----------
function nightWorld(THREE, scene, o = {}) {
  const sky = o.sky || 0x0b1a33;
  scene.background = new THREE.Color(sky); scene.fog = new THREE.FogExp2(sky, o.fog || .018);
  scene.environment = G3.room; scene.environmentIntensity = o.env || .12;
  const moon = new THREE.DirectionalLight(0x9fb8ff, o.moon || 1.1); moon.position.set(-30, 40, 20); moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048); const sc = moon.shadow.camera; sc.left = sc.bottom = -(o.sh || 25); sc.right = sc.top = (o.sh || 25); sc.near = 1; sc.far = 150; moon.shadow.bias = -.0005; moon.shadow.radius = 4;
  scene.add(moon); scene.add(new THREE.HemisphereLight(0x3a5a9a, 0x1a2030, o.hemi || .55));
  if (o.ground !== false) {
    const gsz = o.gsize || 400, g = new THREE.PlaneGeometry(gsz, gsz, 160, 160); g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, Math.sin(x * .15) * .25 + Math.cos(z * .11 + 1) * .3 + Math.sin(x * .7 + z * .5) * .05); }
    g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ color: 0xc9d6ea, roughness: .92, metalness: 0, roughnessMap: noiseTex(THREE, 256, 200, 80, 3) });
    m.roughnessMap.repeat.set(40, 40);
    const ground = new THREE.Mesh(g, m); ground.receiveShadow = true; scene.add(ground);
  }
  return moon;
}
// падающий снег: Points, анимация по времени
function snowfall(THREE, scene, n = 3000, box = [60, 30, 60], center = [0, 0, 0]) {
  const R = rng(77), p = new Float32Array(n * 3), base = [];
  for (let i = 0; i < n; i++) base.push([R() * box[0] - box[0] / 2, R() * box[1], R() * box[2] - box[2] / 2, .6 + R() * .8, R() * 6.28]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const mat = new THREE.PointsMaterial({ size: .09, map: G3.dot, transparent: true, depthWrite: false, color: 0xe8f0ff, opacity: .9 });
  const pts = new THREE.Points(geo, mat); pts.position.set(...center); scene.add(pts);
  return lt => { for (let i = 0; i < n; i++) { const b = base[i]; p[i * 3] = b[0] + Math.sin(lt * .7 + b[4]) * .4; p[i * 3 + 1] = ((b[1] - lt * b[3]) % box[1] + box[1]) % box[1]; p[i * 3 + 2] = b[2] + Math.cos(lt * .5 + b[4]) * .3; }
    geo.attributes.position.needsUpdate = true; };
}

// ---------- ёлка ----------
const BULB = [0xff3b3b, 0xffc83d, 0x3ddc84, 0x3b9cff, 0xff6ad5, 0xfff3d6];
const BULB_OLD = [0xffa94d, 0xff5a3a, 0xffd36b, 0x7fd0ff, 0x9cff8a];
function firGeometry(THREE, h, seed = 1, seg = 40) {
  const R = rng(seed), parts = [];
  const tiers = 7;
  for (let i = 0; i < tiers; i++) {
    const k = i / tiers, r = h * .36 * (1 - k * .82), ch = h * .26 * (1 - k * .35), y = h * .1 + k * h * .74;
    const c = new THREE.ConeGeometry(r, ch, seg, 3, true); const pos = c.attributes.position;
    for (let j = 0; j < pos.count; j++) { const x = pos.getX(j), yy = pos.getY(j), z = pos.getZ(j); const a = Math.atan2(z, x);
      const jag = 1 + .13 * Math.sin(a * 11 + i) + .07 * Math.sin(a * 23 + R() * 6) - (yy < -ch * .45 ? .04 * Math.sin(a * 37) : 0);
      pos.setX(j, x * jag); pos.setZ(j, z * jag); pos.setY(j, yy - (yy < -ch * .45 ? Math.abs(Math.sin(a * 11)) * ch * .12 : 0)); }
    c.translate(0, y + ch / 2, 0); c.computeVertexNormals(); parts.push(c);
  }
  return window.T3.mergeGeometries(parts);
}
// возвращает { group, setLights(on, lt, seq) }
function makeFir(THREE, h = 4, o = {}) {
  const grp = new THREE.Group();
  const needle = new THREE.MeshStandardMaterial({ color: o.color || 0x1b5a34, roughness: .78, metalness: 0, side: THREE.DoubleSide, roughnessMap: noiseTex(THREE, 128, 190, 90, o.seed || 2) });
  const fir = new THREE.Mesh(firGeometry(THREE, h, o.seed || 1, o.seg || 40), needle); fir.castShadow = true; fir.receiveShadow = true; grp.add(fir);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(h * .035, h * .05, h * .16, 16), new THREE.MeshStandardMaterial({ color: 0x4a3020, roughness: .9 }));
  trunk.position.y = h * .07; trunk.castShadow = true; grp.add(trunk);
  if (o.snow) { const sn = new THREE.Mesh(firGeometry(THREE, h * 1.01, (o.seed || 1) + 9, o.seg || 40), new THREE.MeshStandardMaterial({ color: 0xe8f0fb, roughness: .95, transparent: true, opacity: .16 }));
    sn.position.y = h * .012; sn.scale.set(.98, 1, .98); grp.add(sn); }
  // звезда
  const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? h * .028 : h * .07, a = Math.PI / 2 + i * Math.PI / 5; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const starMat = new THREE.MeshStandardMaterial({ color: 0xffd54a, metalness: 1, roughness: .25, emissive: 0xffb000, emissiveIntensity: 0 });
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: h * .02, bevelEnabled: true, bevelThickness: h * .006, bevelSize: h * .005, bevelSegments: 2 }), starMat);
  star.position.set(0, h * 1.01, 0); grp.add(star);
  // огоньки по спирали
  const n = o.lights || 120, pal = o.pal || (o.old ? BULB_OLD : BULB);
  const bulbGeo = new THREE.SphereGeometry(h * (o.old ? .016 : .011), 10, 8);
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, n); const m4 = new THREE.Matrix4(), col = new THREE.Color();
  const turns = o.turns || 6.5;
  for (let i = 0; i < n; i++) { const k = i / n, y = h * (.12 + k * .82), rr = h * .38 * (1 - k * .9) * 1.02, a = k * Math.PI * 2 * turns + (o.seed || 0);
    m4.makeTranslation(Math.cos(a) * rr, y - Math.sin(a * 3) * h * .01, Math.sin(a) * rr); bulbs.setMatrixAt(i, m4); bulbs.setColorAt(i, col.set(pal[i % pal.length])); }
  grp.add(bulbs);
  // цветной отсвет на хвое и снегу
  const glowL = (o.noLights ? [] : [0xffa060, 0x6a9cff, 0xff6070]).map((c, i) => { const L = new THREE.PointLight(c, 0, h * 2.2, 2); L.position.set(Math.cos(i * 2.1) * h * .45, h * (.3 + i * .2), Math.sin(i * 2.1) * h * .45); grp.add(L); return L; });
  const setLights = (on, lt = 0, seq = 1) => {
    for (let i = 0; i < n; i++) { const lit = clamp(on) * clamp(seq * n - i) * (o.old ? 1 : .78 + .22 * Math.sin(lt * 3 + i * 1.7));
      col.set(pal[i % pal.length]).multiplyScalar(lit > .02 ? 2.6 * lit + .15 : .08); bulbs.setColorAt(i, col); }
    bulbs.instanceColor.needsUpdate = true;
    glowL.forEach(L => L.intensity = clamp(on) * (o.glow || 6) * h / 4);
    starMat.emissiveIntensity = clamp(on) * 3;
  };
  setLights(0);
  return { group: grp, setLights, h };
}

// лес: много ёлок одним InstancedMesh + огоньки точками. on(i) => 0..1
function makeForest(THREE, scene, pts, o = {}) {
  const geo = firGeometry(THREE, 1, 5, 14);
  const mat = new THREE.MeshStandardMaterial({ color: 0x1a5232, roughness: .8, side: THREE.DoubleSide });
  const inst = new THREE.InstancedMesh(geo, mat, pts.length); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const per = o.per || 10, lp = new Float32Array(pts.length * per * 3), lc = new Float32Array(pts.length * per * 3), base = [];
  const R = rng(o.seed || 4);
  pts.forEach(([x, z, s], i) => { q.setFromAxisAngle(up, R() * 6.28); sv.set(s, s * (.9 + R() * .25), s); m4.compose(new THREE.Vector3(x, 0, z), q, sv); inst.setMatrixAt(i, m4);
    for (let j = 0; j < per; j++) { const k = j / per, a = k * 6.28 * 3 + R() * 6, rr = .36 * (1 - k * .85) * s; const b = (i * per + j) * 3;
      lp[b] = x + Math.cos(a) * rr; lp[b + 1] = (.15 + k * .8) * s * 1.05; lp[b + 2] = z + Math.sin(a) * rr; base.push(BULB[(i + j) % BULB.length]); } });
  inst.castShadow = true; inst.receiveShadow = true; scene.add(inst);
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(lp, 3)); g2.setAttribute('color', new THREE.BufferAttribute(lc, 3));
  const pm = new THREE.PointsMaterial({ size: o.size || .16, map: G3.dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  scene.add(new THREE.Points(g2, pm));
  const c = new THREE.Color();
  return (onFn, lt) => { for (let i = 0; i < pts.length; i++) { const on = onFn(i); for (let j = 0; j < per; j++) { const b = (i * per + j) * 3, tw = .75 + .25 * Math.sin(lt * 3 + i + j * 1.3);
      c.set(base[i * per + j]).multiplyScalar(on * tw * 5); lc[b] = c.r; lc[b + 1] = c.g; lc[b + 2] = c.b; } }
    g2.attributes.color.needsUpdate = true; };
}

// ---------- предметы ----------
function lathe(THREE, prof, seg = 64) { return new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), seg); }
// градирня + реакторное здание
function makePlant(THREE, s = 1) {
  const g = new THREE.Group(), conc = new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: .85, roughnessMap: noiseTex(THREE, 128, 200, 70, 8) });
  const prof = []; for (let i = 0; i <= 24; i++) { const k = i / 24, y = k * 12; prof.push([4.2 - 2.1 * Math.sin(k * Math.PI * .8) + k * .6, y]); }
  const tower = new THREE.Mesh(lathe(THREE, prof, 64), Object.assign(conc.clone(), { side: THREE.DoubleSide })); tower.position.set(-6, 0, -3); tower.castShadow = tower.receiveShadow = true; g.add(tower);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 4.5, 64), conc); body.position.set(3, 2.25, 0); body.castShadow = body.receiveShadow = true; g.add(body);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.4, 64, 24, 0, 6.29, 0, Math.PI / 2), conc); dome.position.set(3, 4.5, 0); dome.castShadow = true; g.add(dome);
  const hall = new THREE.Mesh(new (window.T3.RoundedBoxGeometry)(7, 3.2, 3.2, 3, .15), new THREE.MeshStandardMaterial({ color: 0x8e99a8, roughness: .7 })); hall.position.set(8.5, 1.6, 1); hall.castShadow = hall.receiveShadow = true; g.add(hall);
  // окна-огоньки на машзале
  for (let i = 0; i < 10; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.35, .2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, 1.2), toneMapped: false })); w.position.set(5.6 + i * .6, 2.3, 2.61); g.add(w); }
  const red = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, .3, .2), toneMapped: false })); red.position.set(-6, 12.6, -3); g.add(red);
  g.scale.setScalar(s); return g;
}
// пар над градирней
function makeSteam(THREE, scene, x, y, z, s = 1) {
  const n = 90, R = rng(31), p = new Float32Array(n * 3), base = [];
  for (let i = 0; i < n; i++) base.push([R(), R(), R(), R()]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 3.2 * s, map: G3.dot, transparent: true, opacity: .28, depthWrite: false, color: 0xc8d4e8 })); scene.add(pts);
  return lt => { for (let i = 0; i < n; i++) { const b = base[i], k = (b[0] + lt * .06) % 1; p[i * 3] = x + (b[1] - .5) * 3 * s + k * 6 * s; p[i * 3 + 1] = y + k * 14 * s; p[i * 3 + 2] = z + (b[2] - .5) * 3 * s; } geo.attributes.position.needsUpdate = true; };
}
// опора ЛЭП
function makePylon(THREE, h = 8) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x8b95a3, roughness: .5, metalness: 1 });
  const bar = (x1, y1, z1, x2, y2, z2, r = .06) => { const a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2), d = b.clone().sub(a);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); c.castShadow = true; g.add(c); };
  const w0 = h * .18, w1 = h * .05;
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) bar(sx * w0, 0, sz * w0, sx * w1, h, sz * w1, .07);
  for (let i = 0; i < 6; i++) { const y0 = i * h / 6, y1 = (i + 1) * h / 6, a = lerp(w0, w1, i / 6), b = lerp(w0, w1, (i + 1) / 6);
    for (const s of [1, -1]) { bar(-a, y0, s * a, b, y1, s * b, .035); bar(a, y0, s * a, -b, y1, s * b, .035); bar(s * a, y0, -a, s * b, y1, b, .035); } }
  bar(-h * .32, h * .82, 0, h * .32, h * .82, 0, .06); bar(-h * .24, h * .95, 0, h * .24, h * .95, 0, .05);
  g.userData.arms = [[-h * .3, h * .8], [h * .3, h * .8], [-h * .22, h * .93], [h * .22, h * .93]];
  return g;
}
// провисающий провод между точками
function wire(THREE, a, b, sag, mat) { const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24; pts.push(new THREE.Vector3(lerp(a.x, b.x, k), lerp(a.y, b.y, k) - Math.sin(k * Math.PI) * sag, lerp(a.z, b.z, k))); }
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .025, 5), mat); }
// дом с окнами и гирляндой по крыше
function makeHouse(THREE, o = {}) {
  const g = new THREE.Group();
  const wall = new THREE.MeshStandardMaterial({ color: o.wall || 0x6b5a4c, roughness: .9 });
  const body = new THREE.Mesh(new (window.T3.RoundedBoxGeometry)(4, 2.6, 3.2, 2, .06), wall); body.position.y = 1.3; body.castShadow = body.receiveShadow = true; g.add(body);
  const roofS = new THREE.Shape(); roofS.moveTo(-2.3, 0); roofS.lineTo(0, 1.7); roofS.lineTo(2.3, 0); roofS.lineTo(-2.3, 0);
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofS, { depth: 3.6, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0xdfe8f5, roughness: .95 })); roof.position.set(0, 2.6, -1.8); roof.castShadow = true; g.add(roof);
  const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, .85, .4), toneMapped: false });
  [[-1.1, 1.5], [1.1, 1.5]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(.8, .7), winMat); w.position.set(x, y, 1.61); g.add(w); });
  const door = new THREE.Mesh(new THREE.PlaneGeometry(.7, 1.3), new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: .8 })); door.position.set(0, .65, 1.611); g.add(door);
  const wl = new THREE.PointLight(0xffb060, 3, 6, 2); wl.position.set(0, 1.5, 2.4); g.add(wl);
  // гирлянда по краю крыши
  const n = 26, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const k = i / (n - 1), x = lerp(-2.3, 2.3, k), y = 2.6 + (1 - Math.abs(k - .5) * 2) * 1.7; pos.set([x, y + .05, 1.85], i * 3); const c = new THREE.Color(BULB[i % 6]).multiplyScalar(2.2); col.set([c.r, c.g, c.b], i * 3); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); lg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.add(new THREE.Points(lg, new THREE.PointsMaterial({ size: .32, map: G3.dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  return g;
}
// электрочайник
function makeKettle(THREE, o = {}) {
  const g = new THREE.Group();
  const shell = new THREE.MeshPhysicalMaterial({ color: o.color || 0xcfd5dc, roughness: .28, metalness: 0, clearcoat: .8, clearcoatRoughness: .2, roughnessMap: noiseTex(THREE, 128, 120, 40, 12) });
  const body = new THREE.Mesh(lathe(THREE, [[0, 0], [.62, 0], [.66, .04], [.68, .2], [.64, .8], [.56, 1.25], [.5, 1.32], [.46, 1.34], [0, 1.36]], 64), shell); body.castShadow = body.receiveShadow = true; g.add(body);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.72, .74, .14, 64), new THREE.MeshStandardMaterial({ color: 0x22262c, roughness: .4 })); base.position.y = -.07; g.add(base);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.42, .07, 16, 48, Math.PI * 1.1), shell); handle.position.set(-.62, .72, 0); handle.rotation.z = Math.PI * .45; g.add(handle);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(.06, .16, .5, 24), shell); spout.position.set(.72, 1.05, 0); spout.rotation.z = -1.0; g.add(spout);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(.3, .32, .06, 48), shell); lid.position.y = 1.37; g.add(lid);
  const win = new THREE.Mesh(new THREE.BoxGeometry(.06, .7, .2), new THREE.MeshStandardMaterial({ color: 0x5ea8ff, roughness: .1, metalness: .2, emissive: 0x0a2850 })); win.position.set(.6, .65, 0); win.rotation.z = .06; g.add(win);
  const led = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(.4, 1.2, 3), toneMapped: false })); led.position.set(-.3, .02, .62); g.add(led);
  return g;
}
// многоэтажка с окнами (InstancedMesh окон), p — доля горящих
function makeBlock(THREE, w, h, d, seed = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new (window.T3.RoundedBoxGeometry)(w, h, d, 2, .08), new THREE.MeshStandardMaterial({ color: 0x5d6675, roughness: .9, roughnessMap: noiseTex(THREE, 128, 200, 60, seed) }));
  body.position.y = h / 2; body.castShadow = body.receiveShadow = true; g.add(body);
  const cols = Math.max(3, Math.round(w / .9)), rows = Math.max(3, Math.round(h / .9)), n = cols * rows;
  const wm = new THREE.InstancedMesh(new THREE.PlaneGeometry(.42, .5), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), n);
  const m4 = new THREE.Matrix4(), R = rng(seed), ord = [], c = new THREE.Color();
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const i = r * cols + k; m4.makeTranslation(-w / 2 + (k + .5) * w / cols, .5 + r * (h - .7) / rows + .3, d / 2 + .01); wm.setMatrixAt(i, m4); ord.push(R()); wm.setColorAt(i, c.set(0x0f1622)); }
  g.add(wm);
  g.userData.set = p => { for (let i = 0; i < n; i++) { const on = clamp((p - ord[i] * .95) / .05); if (on > 0) c.setRGB(lerp(.06, 1.25, on), lerp(.08, .8 + ord[i] * .25, on), lerp(.12, .35, on)); else c.set(0x0f1622); wm.setColorAt(i, c); } wm.instanceColor.needsUpdate = true; };
  return g;
}
// земной шар ночью: точки-огни из WORLD_DOTS
function makeGlobe(THREE, scene, r = 5) {
  const ocean = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), new THREE.MeshStandardMaterial({ color: 0x0a1f40, roughness: .45, metalness: 0 })); scene.add(ocean);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(r * 1.06, 64, 48), new THREE.ShaderMaterial({ transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vN; void main(){ float k = pow(.75 - dot(vN, vec3(0,0,1.)), 3.); gl_FragColor = vec4(.3,.6,1.,1.)*k*1.4; }' })); scene.add(atm);
  const n = WORLD_DOTS.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), land = new Float32Array(n * 3);
  WORLD_DOTS.forEach(([lo, la], i) => { const phi = (90 - la) * Math.PI / 180, th = (lo + 180) * Math.PI / 180, rr = r * 1.004;
    pos.set([-rr * Math.sin(phi) * Math.cos(th), rr * Math.cos(phi), rr * Math.sin(phi) * Math.sin(th)], i * 3); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); lg.setAttribute('color', new THREE.BufferAttribute(land, 3));
  for (let i = 0; i < n; i++) land.set([.12, .2, .32], i * 3);
  const grp = new THREE.Group(); grp.add(ocean); grp.add(new THREE.Points(lg, new THREE.PointsMaterial({ size: .07 * r / 5, vertexColors: true })));
  grp.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: .16 * r / 5, map: G3.dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  scene.add(grp); scene.remove(ocean); grp.add(atm);
  const R = rng(9), ord = WORLD_DOTS.map(() => R()), c = new THREE.Color();
  return { grp, set: (p, lt, pal = BULB, flt) => { for (let i = 0; i < n; i++) { const on = (flt && !flt(WORLD_DOTS[i], ord[i])) ? 0 : clamp((p - ord[i]) / .04) * (.75 + .25 * Math.sin(lt * 3 + i)); c.set(pal[i % pal.length]).multiplyScalar(on * 2); col.set([c.r, c.g, c.b], i * 3); } geo.attributes.color.needsUpdate = true; } };
}
// тёмная «студия» для инфографики: пол-зеркало, дымка, мягкий свет сверху
function studio(THREE, scene, o = {}) {
  scene.background = new THREE.Color(o.bg || 0x081428); scene.fog = new THREE.Fog(o.bg || 0x081428, o.near || 12, o.far || 40);
  scene.environment = G3.room; scene.environmentIntensity = o.env || .35;
  const key = new THREE.SpotLight(o.key || 0xffe2b0, o.ki || 120, 60, .55, .6, 1.6); key.position.set(-6, 12, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; scene.add(key); scene.add(key.target);
  const rim = new THREE.DirectionalLight(o.rim || 0x6aa0ff, o.ri || 1.4); rim.position.set(6, 5, -8); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0x2a4a80, 0x0a0f1a, .5));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: o.floor || 0x0c1830, roughness: .85, metalness: 0, roughnessMap: noiseTex(THREE, 256, 100, 50, 21) }));
  floor.material.roughnessMap.repeat.set(30, 30); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  return key;
}

// экранные координаты точки сцены (для 2D-подписей над 3D-объектами)
function proj3(st, x, y, z) { const v = new window.T3.THREE.Vector3(x, y, z).project(st.camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
// ночной город из многоэтажек: set(p) — доля горящих окон
function makeCity(THREE, scene, o = {}) {
  const R = rng(o.seed || 7), blocks = [], nx = o.nx || 7, nz = o.nz || 7, step = o.step || 9;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (o.skip && o.skip(i, j)) continue;
    const w = 4 + R() * 3, h = 6 + R() * 16 * (o.hk || 1), d = 3 + R() * 2.5, b = makeBlock(THREE, w, h, d, 3 + i * nz + j);
    b.position.set((i - (nx - 1) / 2) * step + (R() - .5) * 2, 0, -(j) * step + (R() - .5) * 2); b.rotation.y = (R() - .5) * .15; scene.add(b); blocks.push(b); }
  const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(.18, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, .9), toneMapped: false }), nx * nz);
  const m4 = new THREE.Matrix4(); let k = 0;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { m4.makeTranslation((i - (nx - 1) / 2) * step + step / 2, 4, -j * step + 3); lamps.setMatrixAt(k++, m4); }
  scene.add(lamps);
  return { blocks, set: p => blocks.forEach(b => b.userData.set(p)) };
}
// 3D-столбик (для сравнений): set(k) — высота 0..1 от h
function makeBar(THREE, w, h, color, o = {}) {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color, roughness: .3, clearcoat: .8, emissive: color, emissiveIntensity: o.glow || .15 });
  const b = new THREE.Mesh(new (window.T3.RoundedBoxGeometry)(w, 1, w, 3, w * .08), m); b.castShadow = b.receiveShadow = true; g.add(b);
  g.userData.set = k => { k = Math.max(.002, k); b.scale.y = h * k; b.position.y = h * k / 2; g.userData.top = h * k; };
  g.userData.set(0); return g;
}
// лампа накаливания крупно: стекло + раскалённая нить
function makeBulb(THREE, s = 1) {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(lathe(THREE, [[0, 0], [.22, 0], [.24, .3], [.42, .7], [.5, 1.0], [.46, 1.3], [.3, 1.5], [0, 1.55]], 64),
    new THREE.MeshStandardMaterial({ color: 0xfff1d8, roughness: .05, metalness: 0, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide }));
  g.add(glass);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.22, .2, .42, 48), new THREE.MeshStandardMaterial({ color: 0xb8b0a0, metalness: 1, roughness: .3 })); base.position.y = -.2; g.add(base);
  const pts = []; for (let i = 0; i <= 60; i++) { const k = i / 60; pts.push(new THREE.Vector3(-.2 + .4 * k, 1.0 + Math.sin(k * Math.PI * 10) * .035, Math.cos(k * Math.PI * 10) * .035)); }
  const filMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.2, .7), toneMapped: false });
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, .008, 6), filMat));
  for (const x of [-.2, .2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, 1.0, 6), new THREE.MeshStandardMaterial({ color: 0x777777, metalness: 1 })); w.position.set(x, .5, 0); g.add(w); }
  const L = new THREE.PointLight(0xffa040, 0, 8, 2); L.position.y = 1; g.add(L);
  g.userData.set = on => { filMat.color.setRGB(4 * on + .05, 2.2 * on + .02, .7 * on); L.intensity = 6 * on; };
  g.scale.setScalar(s); return g;
}
// дом, обвешанный гирляндами по всем рёбрам: set(on, pal)
function makeLitHouse(THREE, o = {}) {
  const g = makeHouse(THREE, o);
  const P = [], add = (a, b, n) => { for (let i = 0; i <= n; i++) { const k = i / n; P.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]); } };
  const z = 1.62, zb = -1.62;
  add([-2, .05, z], [2, .05, z], 22); add([-2, 2.6, z], [2, 2.6, z], 22); add([-2, .05, z], [-2, 2.6, z], 14); add([2, .05, z], [2, 2.6, z], 14);
  add([2.02, .05, 1.6], [2.02, .05, -1.6], 16); add([2.02, 2.6, 1.6], [2.02, 2.6, -1.6], 16);
  add([-2.3, 2.62, 1.85], [0, 4.32, 1.85], 14); add([0, 4.32, 1.85], [2.3, 2.62, 1.85], 14); add([0, 4.32, 1.85], [0, 4.32, -1.8], 18);
  for (const [x, y] of [[-1.1, 1.5], [1.1, 1.5]]) { add([x - .45, y - .4, z + .01], [x + .45, y - .4, z + .01], 5); add([x - .45, y + .4, z + .01], [x + .45, y + .4, z + .01], 5); }
  const n = P.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3); P.forEach((p, i) => pos.set(p, i * 3));
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); lg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.add(new THREE.Points(lg, new THREE.PointsMaterial({ size: o.size || .26, map: G3.dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  const L = new THREE.PointLight(0xffc070, 0, 10, 2); L.position.set(0, 2, 3.5); g.add(L);
  const c = new THREE.Color();
  g.userData.set = (on, pal = BULB, lt = 0) => { for (let i = 0; i < n; i++) { c.set(pal[i % pal.length]).multiplyScalar(on * 2.2 * (.85 + .15 * Math.sin(lt * 3 + i))); col.set([c.r, c.g, c.b], i * 3); } lg.attributes.color.needsUpdate = true; L.intensity = on * (o.li || 4); L.color.set(pal[0]); };
  g.userData.set(0); return g;
}
// ---------- готовые сцены-фабрики (общие для блоков) ----------
// ночная станция: keys(lt, s) -> массив ключей камеры
function plantNightStage(keys) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  nightWorld(THREE, scene, { fog: .012, sh: 40, moon: .6, hemi: .4 });
  const plant = makePlant(THREE, 1.6); scene.add(plant); const steam = makeSteam(THREE, scene, -9.6, 19.5, -4.8, 1.6);
  const fl = new THREE.SpotLight(0xffd9a0, 120, 80, .5, .7, 1.5); fl.position.set(18, 16, 22); fl.target.position.set(4, 4, 0); scene.add(fl); scene.add(fl.target);
  const pts = []; for (let i = 0; i < 90; i++) { const a = i * 2.4, rr = 26 + (i % 7) * 3; pts.push([Math.cos(a) * rr, Math.sin(a) * rr - 8, 2.2 + (i % 5) * .5]); }
  const forest = makeForest(THREE, scene, pts, { per: 8, size: .5, seed: 3 });
  const snow = snowfall(THREE, scene, 2500, [60, 25, 60], [0, 0, 10]);
  return { scene, camera, bloom: [.8, .5, .82], update: (lt, s) => { steam(lt); snow(lt); forest(() => s.forestOn || 0, lt); camKeys(camera, lt, keys(lt, s)); } };
}; }
// поле ёлок, загорающихся волной: p(lt,s) 0..1
function forestFieldStage(p, keys, o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 34);
  nightWorld(THREE, scene, { fog: o.fog || .006, sh: 60, moon: .5, hemi: .35, gsize: 900 });
  const pts = [], R = rng(o.seed || 31); for (let i = -40; i < 40; i++) for (let j = 0; j < 70; j++) pts.push([i * 3.2 + (R() - .5) * 1.6, -j * 3.2 + (R() - .5) * 1.6, 1.6 + R() * .8]);
  const ord = pts.map(([x, z]) => Math.hypot(x, z + 10) / 170);
  const forest = makeForest(THREE, scene, pts, { per: 6, size: .7, seed: 8 }); const snow = snowfall(THREE, scene, 2000, [60, 25, 60], [0, 0, -10]);
  return { scene, camera, bloom: [.9, .5, .78], update: (lt, s) => { snow(lt); const k = p(lt, s) * 1.05; forest(i => clamp((k - ord[i]) / .05), lt); camKeys(camera, lt, keys(lt, s)); } };
}; }
// глобус ночью: p(lt) доля огней, flt — фильтр точек
function globeStage(p, o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  scene.background = new THREE.Color(0x030814); scene.environment = G3.room; scene.environmentIntensity = .2;
  const sun = new THREE.DirectionalLight(0x9fb8ff, .8); sun.position.set(-10, 6, 10); scene.add(sun);
  const st = new Float32Array(3000 * 3), R = rng(3); for (let i = 0; i < 3000; i++) { const v = [R() - .5, R() - .5, R() - .5], l = Math.hypot(...v) || 1; st.set(v.map(x => x / l * 300), i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(st, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: .8, color: 0x8899bb })));
  const glb = makeGlobe(THREE, scene, 5);
  return { scene, camera, bloom: [.9, .5, .7], update: (lt, s) => { glb.set(p(lt, s), lt, o.pal || BULB, o.flt);
    glb.grp.rotation.set(o.tilt || .35, (o.rot0 || 0) + lt * (o.spin || .06), 0);
    camKeys(camera, lt, o.keys ? o.keys(lt, s) : [[0, [0, 1, 17], [0, 0, 0], 30], [s.d + .5, [0, 1, 15], [0, 0, 0], 30]]); } };
}; }
// уютная комната с ёлкой и (по желанию) чайником
function roomTreeStage(o = {}) { return THREE => {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  scene.background = new THREE.Color(0x0c0a10); scene.fog = new THREE.Fog(0x0c0a10, 10, 26); scene.environment = G3.room; scene.environmentIntensity = .12;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: .7, roughnessMap: noiseTex(THREE, 256, 120, 60, 31) })); floor.material.roughnessMap.repeat.set(12, 12); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), new THREE.MeshStandardMaterial({ color: 0x2c3448, roughness: .9 })); wall.position.set(0, 10, -4); wall.receiveShadow = true; scene.add(wall);
  scene.add(new THREE.HemisphereLight(0x4060a0, 0x100804, .35));
  const tree = makeFir(THREE, 2.6, { lights: 160, seed: 12, glow: 3 }); tree.group.position.set(-1.8, 0, -1); scene.add(tree.group);
  const kettle = makeKettle(THREE); kettle.traverse(x => { if (x.isMesh) x.castShadow = true; }); kettle.position.set(2.2, 0, 0); scene.add(kettle);
  return { scene, camera, bloom: [.75, .45, .9], update: (lt, s) => { tree.setLights(1, lt, 1);
    const k = o.kettle ? o.kettle(lt, s) : 0; kettle.scale.setScalar(Math.max(.001, k)); kettle.rotation.y = -.5 + lt * .08;
    camKeys(camera, lt, o.keys ? o.keys(lt, s) : [[0, [0, 2, 9], [0, 1.4, 0], 32], [s.d + .5, [1, 1.8, 7.5], [0, 1.3, 0], 32]]); } };
}; }
function veil3(g, a, y1 = 620) { const gr = g.createLinearGradient(0, 0, 0, y1 + 300); gr.addColorStop(0, `rgba(4,10,22,${a})`); gr.addColorStop(1, 'rgba(4,10,22,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, y1 + 300); }
function dim3(g, a) { g.fillStyle = `rgba(4,10,22,${a})`; g.fillRect(0, 0, W, H); }
