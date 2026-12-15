// Набор 3D для ролика «Один рейс на атомном ледоколе»: полярная ночь, лёд с каналом, ледокол «Арктика», газовоз,
// порт, разрезы. Масштаб: 1 единица = 10 м. Ледокол идёт по +x, ватерлиния y = 0.
// Всё зависит только от времени (lt), случайности — только с зерном.

// ---------- корпус: сечения по длине ----------
// o: L, B, D (высота борта над ватерлинией), T (осадка), bow (длина носового скоса), stern, spoon (подъём киля в носу 0..1)
function hullGeometry(THREE, o) {
  const L = o.L, B = o.B, D = o.D, T = o.T, NS = o.ns || 64, NA = o.na || 24;
  const xb0 = L / 2 - o.bow, xs0 = -L / 2 + (o.stern || 1.5);
  const half = x => { // полуширина на палубе
    if (x > xb0) { const k = (x - xb0) / o.bow; return B / 2 * Math.max(.04, Math.sqrt(1 - Math.pow(k, o.bowPow || 1.8))); }
    if (x < xs0) { const k = (xs0 - x) / (o.stern || 1.5); return B / 2 * (1 - .14 * k * k); }
    return B / 2;
  };
  const keel = x => { // y днища
    if (x > xb0) { const k = (x - xb0) / o.bow; return -T + (T + D * .55) * Math.pow(k, o.spoon || 1.4); }
    if (x < xs0) { const k = (xs0 - x) / (o.stern || 1.5); return -T + T * .35 * k * k; }
    return -T;
  };
  const sheer = x => D + (x > xb0 ? .25 * Math.pow((x - xb0) / o.bow, 2) : 0); // палуба чуть поднимается к носу
  const pos = [], col = [], idx = [];
  const cRed = new THREE.Color(o.under || 0x7a1a18), cHull = new THREE.Color(o.color || 0x14171b), cBand = new THREE.Color(o.band || 0xd9dde2);
  for (let i = 0; i <= NS; i++) {
    const x = -L / 2 + L * i / NS, b = half(x), k = keel(x), d = sheer(x);
    const n = x > xb0 ? lerp(4, 2.2, (x - xb0) / o.bow) : 4; // нос — круглее, мидель — «кирпичом»
    for (let j = 0; j <= NA; j++) {
      const th = Math.PI * j / NA, c = Math.cos(th), s = Math.sin(th);
      const z = b * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), y = d - (d - k) * Math.pow(s, 2 / n);
      pos.push(x, y, z);
      const cc = y < (o.redY === undefined ? .14 : o.redY) ? cRed : (o.bandY !== undefined && Math.abs(y - o.bandY) < .06 ? cBand : cHull);
      col.push(cc.r, cc.g, cc.b);
    }
  }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NA; j++) {
    const a = i * (NA + 1) + j, b2 = a + NA + 1; idx.push(a, b2, a + 1, b2, b2 + 1, a + 1);
  }
  // транец (корма) веером
  const c0 = pos.length / 3; pos.push(-L / 2, sheer(-L / 2), 0); col.push(cHull.r, cHull.g, cHull.b);
  for (let j = 0; j < NA; j++) idx.push(c0, j + 1, j);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  // палуба
  const sh = new THREE.Shape(); const N2 = 60;
  for (let i = 0; i <= N2; i++) { const x = -L / 2 + L * i / N2; i ? sh.lineTo(x, half(x)) : sh.moveTo(x, half(x)); }
  for (let i = N2; i >= 0; i--) { const x = -L / 2 + L * i / N2; sh.lineTo(x, -half(x)); }
  const deck = new THREE.ShapeGeometry(sh); deck.rotateX(Math.PI / 2);
  const p = deck.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, sheer(p.getX(i)) - .005);
  deck.computeVertexNormals();
  return { hull: g, deck, half, keel, sheer, xb0 };
}

const WHITE = 0xe9edf1;
function box(THREE, w, h, d, mat, r = .04) { const m = new THREE.Mesh(new (window.T3.RoundedBoxGeometry)(w, h, d, 2, Math.min(r, w / 3, h / 3, d / 3)), mat); m.castShadow = true; m.receiveShadow = true; return m; }
function glowMat(THREE, r, g, b) { return new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), toneMapped: false }); }
// ряд светящихся окон на грани (x0..x1 по длине, y, z — борт)
function windowsRow(THREE, grp, x0, x1, y, z, n, w = .1, h = .07, mat, face = 1) {
  const geo = new THREE.PlaneGeometry(w, h);
  const inst = new THREE.InstancedMesh(geo, mat, n), m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), face > 0 ? 0 : Math.PI);
  for (let i = 0; i < n; i++) { m4.compose(new THREE.Vector3(lerp(x0, x1, (i + .5) / n), y, z), q, new THREE.Vector3(1, 1, 1)); inst.setMatrixAt(i, m4); }
  grp.add(inst); return inst;
}

// ---------- ледокол проекта 22220 «Арктика» ----------
// возвращает { group, hull, lights[], setSearch(k), props[] }
function makeIcebreaker(THREE, o = {}) {
  const grp = new THREE.Group(), L = 17.3, B = 3.4;
  const H = hullGeometry(THREE, { L, B, D: .78, T: .9, under: 0x9a2320, redY: .3, color: 0x353b44, bow: 6, stern: 1.6, spoon: 1.3, bowPow: 1.3, bandY: -9 });
  const hm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, metalness: .45, roughnessMap: noiseTex(THREE, 256, 120, 70, 41) });
  const hull = new THREE.Mesh(H.hull, hm); hull.castShadow = true; hull.receiveShadow = true; grp.add(hull);
  const deck = new THREE.Mesh(H.deck, new THREE.MeshStandardMaterial({ color: 0x5b4a3c, roughness: .85 })); deck.receiveShadow = true; grp.add(deck);
  const wm = new THREE.MeshStandardMaterial({ color: WHITE, roughness: .5, metalness: .1 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1d232b, roughness: .4, metalness: .5 });
  const winM = glowMat(THREE, 1.6, 1.2, .7), winB = glowMat(THREE, .7, 1.0, 1.5), winD = new THREE.MeshStandardMaterial({ color: 0x1a2430, roughness: .15, metalness: .6 });
  // надстройка: ступени (x — от кормы к носу)
  const lv = [[-.7, 3.9, 3.0, .34], [-.7, 3.9, 3.0, .3], [-.5, 3.85, 2.95, .3], [-.2, 3.8, 2.9, .3]];
  let y = .78;
  lv.forEach(([x0, x1, w, h], i) => {
    const b = box(THREE, x1 - x0, h, w, wm, .03); b.position.set((x0 + x1) / 2, y + h / 2, 0); grp.add(b);
    for (const s of [1, -1]) { windowsRow(THREE, grp, x0 + .15, x1 - .15, y + h * .55, s * (w / 2 + .002), Math.round((x1 - x0) / .22), .1, .07, winD, s); windowsRow(THREE, grp, x0 + .3 + i * .4, x0 + .9 + i * .4, y + h * .55, s * (w / 2 + .004), 2, .1, .07, i % 2 ? winM : winB, s); }
    y += h;
  });
  // ходовой мостик: широкий, с крыльями и лентой окон вперёд
  const br = box(THREE, 1.2, .36, 3.5, wm, .03); br.position.set(3.25, y + .18, 0); grp.add(br);
  const bwin = new THREE.Mesh(new THREE.PlaneGeometry(3.2, .14), glowMat(THREE, 1.4, 1.6, 1.8)); bwin.rotation.y = Math.PI / 2; bwin.position.set(3.856, y + .22, 0); grp.add(bwin);
  const bwin2 = new THREE.Mesh(new THREE.PlaneGeometry(3.2, .14), dark); bwin2.rotation.y = Math.PI / 2; bwin2.position.set(3.854, y + .22, 0); bwin2.scale.y = 1.25; grp.add(bwin2);
  const brTop = y + .36;
  // мачта
  const mast = box(THREE, .22, 1.3, .22, wm, .02); mast.position.set(3.1, brTop + .65, 0); grp.add(mast);
  const yard = box(THREE, .12, .08, 1.4, wm, .02); yard.position.set(3.1, brTop + 1.05, 0); grp.add(yard);
  const radar = box(THREE, .08, .05, .9, dark, .01); radar.position.set(3.25, brTop + .3, 0); grp.add(radar); grp.userData.radar = radar;
  // «труба»/кожух позади
  const fun = box(THREE, .7, .3, 1.0, wm, .05); fun.position.set(.9, y + .15, 0); grp.add(fun);
  // кормовая вертолётная площадка и кран
  const heli = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, .04, 40), new THREE.MeshStandardMaterial({ color: 0x2c4b38, roughness: .8 })); heli.position.set(-6.9, .82, 0); grp.add(heli);
  const hring = new THREE.Mesh(new THREE.TorusGeometry(.8, .03, 6, 48), glowMat(THREE, 1.6, 1.4, .4)); hring.rotation.x = Math.PI / 2; hring.position.set(-6.9, .85, 0); grp.add(hring);
  const crane = box(THREE, .16, .9, .16, new THREE.MeshStandardMaterial({ color: 0xf0b400, roughness: .5 }), .02); crane.position.set(-4.4, 1.05, .9); grp.add(crane);
  const boom = box(THREE, 1.6, .08, .08, crane.material, .02); boom.position.set(-3.7, 1.45, .9); boom.rotation.z = .35; grp.add(boom);
  // красная полоса «АРКТИКА»-стиля на борту у носа и белые огни по фальшборту
  const railPts = []; for (let i = 0; i <= 40; i++) { const x = -8.4 + 16.6 * i / 40; railPts.push([x, H.sheer(x) + .05, H.half(x) * .98]); railPts.push([x, H.sheer(x) + .05, -H.half(x) * .98]); }
  const rp = new Float32Array(railPts.flat()), rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  grp.add(new THREE.Points(rg, new THREE.PointsMaterial({ size: .18, map: G3.dot, color: new THREE.Color(2.4, 2, 1.3), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  // ходовые огни: красный/зелёный на крыльях, белые топовые
  const nav = (x, y2, z, c) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), glowMat(THREE, ...c)); m.position.set(x, y2, z); grp.add(m); };
  nav(3.6, brTop - .05, 1.78, [4, .2, .2]); nav(3.6, brTop - .05, -1.78, [.2, 4, .6]); nav(3.1, brTop + 1.32, 0, [4, 4, 3.5]); nav(7.8, 1.3, 0, [4, 4, 3.5]);
  // прожекторы с крыши мостика на лёд
  const lights = [];
  for (const z of [.9, -.9]) {
    const sp = new THREE.SpotLight(0xdde8ff, 0, 45, .22, .6, 1.4); sp.position.set(3.9, brTop + .1, z); sp.target.position.set(20, -1, z * 3); grp.add(sp, sp.target); lights.push(sp);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), glowMat(THREE, 5, 5, 4.5)); lamp.position.set(4.0, brTop + .1, z); grp.add(lamp);
  }
  // палубные огни-заливки (тёплые)
  const fl = new THREE.PointLight(0xffb070, o.deckLight === undefined ? 4 : o.deckLight, 9, 2); fl.position.set(-3, 2.2, 0); grp.add(fl);
  const fl2 = new THREE.PointLight(0xffc080, o.deckLight === undefined ? 3 : o.deckLight, 7, 2); fl2.position.set(6, 1.8, 0); grp.add(fl2);
  // три винта (под водой, видны в разрезах)
  const props = [];
  for (const z of [-1.05, 0, 1.05]) { const p = makePropeller(THREE, .31, 4); p.position.set(-8.05, -.55, z); p.rotation.y = Math.PI / 2; grp.add(p); props.push(p); }
  const rud = box(THREE, .5, .7, .05, dark, .02); rud.position.set(-8.55, -.5, 0); grp.add(rud);
  grp.userData = Object.assign(grp.userData, { L, B, H, brTop });
  const setSearch = k => lights.forEach(l => l.intensity = k * 150);
  setSearch(o.search === undefined ? 1 : o.search);
  return { group: grp, hull, lights, setSearch, props, H };
}

// гребной винт: ступица + лопасти (r — радиус, n — число лопастей)
function makePropeller(THREE, r, n = 4, mat) {
  const g = new THREE.Group();
  mat = mat || new THREE.MeshStandardMaterial({ color: 0xc9a46a, metalness: 1, roughness: .28 });
  const hub = new THREE.Mesh(new THREE.SphereGeometry(r * .22, 24, 16), mat); hub.scale.z = 1.5; g.add(hub);
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(r * .35, r * .1, r * .42, r * .6, r * .18, r); sh.bezierCurveTo(-r * .05, r * 1.02, -r * .22, r * .6, -r * .12, r * .1); sh.lineTo(0, 0);
  const bg = new THREE.ExtrudeGeometry(sh, { depth: r * .03, bevelEnabled: true, bevelThickness: r * .02, bevelSize: r * .02, bevelSegments: 2, curveSegments: 16 });
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(bg, mat); b.rotation.z = i * Math.PI * 2 / n; const piv = new THREE.Group(); piv.add(b); b.rotation.y = .45; piv.rotation.z = i * Math.PI * 2 / n; b.rotation.z = 0; g.add(piv); b.castShadow = true; }
  return g;
}

// ---------- газовоз ледового класса (тип «Ямалмакс»): надстройка в носу ----------
function makeLNG(THREE, o = {}) {
  const grp = new THREE.Group(), L = 29.9, B = 5.0;
  const H = hullGeometry(THREE, { L, B, D: 1.1, T: 1.2, bow: 4.2, stern: 2.2, spoon: 1.6, bowPow: 1.6, color: 0x2b2f36, under: 0x6d1715, bandY: .95 });
  const hull = new THREE.Mesh(H.hull, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .3, roughnessMap: noiseTex(THREE, 256, 150, 70, 43) })); hull.castShadow = true; hull.receiveShadow = true; grp.add(hull);
  grp.add(new THREE.Mesh(H.deck, new THREE.MeshStandardMaterial({ color: 0x6b7480, roughness: .8 })));
  const wm = new THREE.MeshStandardMaterial({ color: WHITE, roughness: .5 });
  // длинный «тронк» над танками
  const tr = box(THREE, 19, .35, 3.6, new THREE.MeshStandardMaterial({ color: 0x8d97a4, roughness: .7 }), .05); tr.position.set(-2.5, 1.28, 0); grp.add(tr);
  for (let i = 0; i < 4; i++) { const d = box(THREE, .5, .3, .5, wm, .05); d.position.set(-10 + i * 5, 1.6, 0); grp.add(d); }
  // надстройка в носу
  const winM = glowMat(THREE, 2, 1.6, 1.0);
  let y = 1.1; [[2.4, 4.6, 4.4, .45], [9.0, 10.6, 4.3, .42], [9.2, 10.4, 4.0, .4], [9.4, 10.3, 3.8, .38]].slice(o.small ? 1 : 1).forEach(([x0, x1, w, h], i) => {
    const b = box(THREE, x1 - x0, h, w, wm, .03); b.position.set((x0 + x1) / 2, y + h / 2, 0); grp.add(b);
    for (const s of [1, -1]) windowsRow(THREE, grp, x0 + .12, x1 - .12, y + h * .55, s * (w / 2 + .002), 5, .12, .08, winM, s);
    y += h;
  });
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(4, .14), glowMat(THREE, 1.4, 1.6, 1.8)); bw.rotation.y = Math.PI / 2; bw.position.set(10.61, y - .2, 0); grp.add(bw);
  const st = box(THREE, 1.2, 1.2, 2, wm, .04); st.position.set(-13.6, 1.7, 0); grp.add(st);
  const nav = (x, y2, z, c) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), glowMat(THREE, ...c)); m.position.set(x, y2, z); grp.add(m); };
  nav(10.5, y, 2.2, [4, .2, .2]); nav(10.5, y, -2.2, [.2, 4, .6]); nav(14.2, 1.7, 0, [4, 4, 3.5]); nav(-13.6, 2.6, 0, [4, 4, 3.5]);
  const fl = new THREE.PointLight(0xffb070, 4, 14, 2); fl.position.set(6, 3, 0); grp.add(fl);
  const fl2 = new THREE.PointLight(0xffb070, 3, 14, 2); fl2.position.set(-8, 3, 0); grp.add(fl2);
  grp.userData = { L, B };
  return { group: grp };
}

// ---------- полярная ночь: небо со звёздами и сиянием, лунный свет ----------
function polarSky(THREE, scene, o = {}) {
  const sky = o.sky || 0x050b18;
  scene.background = new THREE.Color(sky); scene.fog = new THREE.FogExp2(o.fogc || 0x0a1426, o.fog || .006);
  scene.environment = G3.room; scene.environmentIntensity = o.env || .05;
  const moon = new THREE.DirectionalLight(0x9fb8ff, o.moon || .9); moon.position.set(-40, 50, 30); moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048); const sc = moon.shadow.camera; sc.left = sc.bottom = -(o.sh || 30); sc.right = sc.top = (o.sh || 30); sc.near = 1; sc.far = 200; moon.shadow.bias = -.0006; moon.shadow.radius = 3;
  if (o.target) { moon.target.position.set(...o.target); moon.position.set(o.target[0] - 40, 50, o.target[2] + 30); scene.add(moon.target); }
  scene.add(moon); scene.add(new THREE.HemisphereLight(0x3a5a9a, 0x0a1020, o.hemi || .45));
  // звёзды и сияние на большой сфере (не участвуют в тумане)
  const R = rng(5), n = 1800, sp = new Float32Array(n * 3), scol = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = R() * 6.283, e = Math.asin(.04 + R() * .96), r = 900;
    sp.set([Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r], i * 3); const b = .4 + R() * R() * 2.2; scol.set([b * .9, b * .95, b], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('color', new THREE.BufferAttribute(scol, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, fog: false, toneMapped: false, transparent: true, depthWrite: false }));
  scene.add(stars);
  let aur = null;
  if (o.aurora !== false) {
    const geo = new THREE.PlaneGeometry(1400, 320, 120, 1);
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { t: { value: 0 }, k: { value: o.aurora || .8 } },
      vertexShader: 'uniform float t; varying vec2 vUv; void main(){ vUv = uv; vec3 p = position; p.z += sin(p.x*.006 + t*.15)*120. + sin(p.x*.017 - t*.1)*40.; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: 'uniform float t; uniform float k; varying vec2 vUv; float h(float x){ return fract(sin(x*127.1)*43758.5); } float n(float x){ float i=floor(x), f=fract(x); return mix(h(i),h(i+1.),f*f*(3.-2.*f)); }\n' +
        'void main(){ float x = vUv.x*40.; float rays = .55+.45*n(x*3.+t*.6)*n(x*1.3-t*.25); float base = smoothstep(0.,.12,vUv.y)*pow(1.-vUv.y,1.6); float edge = smoothstep(0.,.08,vUv.x)*smoothstep(1.,.92,vUv.x);\n' +
        ' vec3 c = mix(vec3(.15,1.,.55), vec3(.55,.3,1.), smoothstep(.35,1.,vUv.y)); gl_FragColor = vec4(c*base*rays*edge*k*.9, 1.); }' });
    aur = new THREE.Mesh(geo, mat); aur.position.set(o.aurPos ? o.aurPos[0] : 150, o.aurPos ? o.aurPos[1] : 260, o.aurPos ? o.aurPos[2] : -600); aur.rotation.x = -.25; aur.rotation.y = o.aurRot || .3; scene.add(aur);
  }
  return { moon, update: lt => { if (aur) aur.material.uniforms.t.value = lt; } };
}

// ---------- ледяное поле с каналом за кормой ----------
// o: size, thick (видимая толщина края), w (полуширина канала), z0 (ось канала), squeeze — сужение канала (0..1)
function iceField(THREE, scene, o = {}) {
  const S = o.size || 600, w0 = o.w || 1.9;
  const g = new THREE.PlaneGeometry(S, S, 220, 220); g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position, R = rng(o.seed || 3);
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, .06 + Math.sin(x * .21 + z * .07) * .025 + Math.sin(x * .9 + 1.3) * Math.cos(z * .8) * .02 ); }
  g.computeVertexNormals();
  const uni = { chEnd: { value: -1e4 }, chW: { value: w0 }, chZ: { value: o.z0 || 0 }, ch2: { value: 0 }, ring: { value: new THREE.Vector4(0, 0, 0, 0) } };
  const m = new THREE.MeshStandardMaterial({ color: o.color || 0x8fa8c6, roughness: .7, metalness: 0, roughnessMap: noiseTex(THREE, 256, 200, 90, 7), bumpMap: noiseTex(THREE, 256, 128, 120, 8), bumpScale: .6 });
  m.roughnessMap.repeat.set(60, 60); m.bumpMap.repeat.set(90, 90);
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uni);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform float chEnd, chW, chZ, ch2; uniform vec4 ring;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n float wob = sin(vW.x*1.7)*.12 + sin(vW.x*.53+1.)*.18; if (vW.x < chEnd && abs(vW.z - chZ) < chW + wob) discard; if (ch2 > 0. && vW.x < chEnd && abs(vW.z - chZ) < ch2 + wob) discard; if (ring.z > 0.) { vec2 q = vec2((vW.x - ring.x) / ring.z, (vW.z - ring.y) / ring.w); if (length(q) < 1. + wob * .05) discard; }')
      .replace('#include <color_fragment>', '#include <color_fragment>\n float cr = smoothstep(.96,1.,sin(vW.x*.31+vW.z*.17)*sin(vW.z*.23-vW.x*.05)); diffuseColor.rgb *= 1. - cr*.25;');
  };
  const ice = new THREE.Mesh(g, m); ice.receiveShadow = true; scene.add(ice);
  // вода под льдом
  const water = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshStandardMaterial({ color: 0x03070d, roughness: .12, metalness: .6 }));
  water.rotation.x = -Math.PI / 2; water.position.y = -.02; water.receiveShadow = true; scene.add(water);
  // края канала (видимая толщина льда) и битый лёд в канале
  const edgeM = new THREE.MeshStandardMaterial({ color: 0x9fc4de, roughness: .4, metalness: 0, emissive: 0x0a2a40, emissiveIntensity: .25 });
  const n = o.brash || 1600, chunk = new THREE.DodecahedronGeometry(.11, 0);
  const brash = new THREE.InstancedMesh(chunk, new THREE.MeshStandardMaterial({ color: 0xdbe8f6, roughness: .5, emissive: 0x16324c, emissiveIntensity: .35 }), n); brash.receiveShadow = true; scene.add(brash);
  const bb = []; for (let i = 0; i < n; i++) bb.push([R(), R() * 2 - 1, .4 + R() * 1.6, R() * 6.28, R() * .5 + .3]);
  const span = o.span || 140, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  const ne = 320, edges = new THREE.InstancedMesh(new THREE.BoxGeometry(.7, .3, .25), edgeM, ne); scene.add(edges);
  const eb = []; for (let i = 0; i < ne; i++) eb.push([R(), i % 2 ? 1 : -1, R() * .25, R() * .5 - .25, .5 + R() * .8]);
  // set(chEnd, lt, {w, squeeze})
  const set = (end, lt = 0, s = {}) => {
    const w = s.w === undefined ? w0 : s.w;
    uni.chEnd.value = end; uni.chW.value = w; uni.ch2.value = s.inner || 0; if (s.ring) uni.ring.value.set(...s.ring); else uni.ring.value.set(0, 0, 0, 0);
    const x0 = end - span;
    for (let i = 0; i < n; i++) { const b = bb[i], x = x0 + b[0] * span, age = end - x; const vis = x < end - .3 ? 1 : 0;
      const zz = (o.z0 || 0) + b[1] * (w + .1 * Math.sin(x * 1.7)) * .95, drift = Math.sin(lt * .4 + i) * .03;
      e3.set(b[3], b[3] * 2, b[3] * .5); q.setFromEuler(e3); s3.set(b[2] * .8, .16, b[2] * (.6 + b[4])).multiplyScalar(vis * (s.chunks === undefined ? 1 : s.chunks));
      v3.set(x + drift, .02 + Math.sin(lt * 1.3 + i) * .01 - Math.min(age, 3) * 0, zz); m4.compose(v3, q, s3); brash.setMatrixAt(i, m4); }
    brash.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < ne; i++) { const b = eb[i], x = x0 + b[0] * span, vis = x < end ? 1 : 0;
      const wob = Math.sin(x * 1.7) * .12 + Math.sin(x * .53 + 1) * .18;
      e3.set(b[3] * .4, b[3], b[2]); q.setFromEuler(e3); s3.set(b[4], 1, 1).multiplyScalar(vis);
      v3.set(x, -.06, (o.z0 || 0) + b[1] * (w + wob + .05)); m4.compose(v3, q, s3); edges.setMatrixAt(i, m4); }
    edges.instanceMatrix.needsUpdate = true;
  };
  set(-1e4);
  return { ice, water, set, uni };
}

// пологие «торосы»: гряда ледяных глыб вдоль линии (x0..x1, z), высота задаётся set(k)
function ridge(THREE, scene, x0, x1, z, n = 160, seed = 9) {
  const R = rng(seed), inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xc9dced, roughness: .55, emissive: 0x0b2236, emissiveIntensity: .2 }), n);
  inst.castShadow = true; inst.receiveShadow = true; scene.add(inst);
  const b = []; for (let i = 0; i < n; i++) b.push([lerp(x0, x1, R()), (R() - .5) * 1.4, .3 + R() * .9, .2 + R() * .5, R() * 6.28, R() * 6.28, R()]);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  return (k, dz = 0) => { for (let i = 0; i < n; i++) { const c = b[i], kk = clamp(k * 1.4 - c[6] * .4);
    e.set(c[4], c[5], c[4] * .7); q.setFromEuler(e); m4.compose(new THREE.Vector3(c[0], c[3] * kk * .8 - .1, z + c[1] * .5 + dz), q, new THREE.Vector3(c[2] * kk + .001, c[3] * 1.2 * kk + .001, c[2] * .8 * kk + .001)); inst.setMatrixAt(i, m4); }
    inst.instanceMatrix.needsUpdate = true; };
}

// ---------- разрез «под водой»: фон-градиент для боковых схем ----------
function seaCut(THREE, scene, o = {}) {
  scene.background = new THREE.Color(o.bg || 0x061224); scene.environment = G3.room; scene.environmentIntensity = o.env || .3;
  scene.fog = new THREE.Fog(o.bg || 0x061224, o.near || 25, o.far || 70);
  const key = new THREE.DirectionalLight(0xdfe8ff, o.ki || 2.2); key.position.set(-10, 20, 18); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  const sc = key.shadow.camera; sc.left = sc.bottom = -20; sc.right = sc.top = 20; scene.add(key);
  scene.add(new THREE.HemisphereLight(0x6a8acb, 0x081020, .7));
  const rim = new THREE.DirectionalLight(0x6aa0ff, 1.2); rim.position.set(10, 4, -12); scene.add(rim);
  // толща воды: светлая полоса у поверхности → глубина
  const wg = new THREE.PlaneGeometry(200, 30, 1, 30), wc = []; const top = new THREE.Color(0x1d5f9e), bot = new THREE.Color(0x020814);
  const p = wg.attributes.position; for (let i = 0; i < p.count; i++) { const k = (15 - p.getY(i)) / 30, c = top.clone().lerp(bot, Math.pow(k, .6)); wc.push(c.r, c.g, c.b); }
  wg.setAttribute('color', new THREE.Float32BufferAttribute(wc, 3));
  const wall = new THREE.Mesh(wg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: o.wallA || .92, depthWrite: false, fog: false }));
  wall.position.set(0, -15, o.wallZ || -6); scene.add(wall);
  // линия поверхности воды (светлая)
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(200, .03), new THREE.MeshBasicMaterial({ color: new THREE.Color(.6, 1.1, 1.6), toneMapped: false })); surf.position.set(0, 0, (o.wallZ || -6) + .01); scene.add(surf);
  return key;
}

// ---------- глобус с Арктикой и маршрутом ----------
// точки lon/lat -> позиция на шаре радиуса r (тот же расчёт, что в makeGlobe)
function geo3(THREE, lo, la, r) { const phi = (90 - la) * Math.PI / 180, th = (lo + 180) * Math.PI / 180; return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th)); }
function arcLine(THREE, pts, r, mat, lift = .02) { // pts: [[lo,la],...] -> трубка по поверхности
  const v = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 12; k++) { const a = pts[i], b = pts[i + 1], t = k / 12; v.push(geo3(THREE, lerp(a[0], b[0], t), lerp(a[1], b[1], t), r * (1 + lift))); }
  const l = pts[pts.length - 1]; v.push(geo3(THREE, l[0], l[1], r * (1 + lift)));
  const curve = new THREE.CatmullRomCurve3(v); return { mesh: new THREE.Mesh(new THREE.TubeGeometry(curve, 300, r * .006, 8), mat), curve };
}
// трубка, которая «прорисовывается» по времени: setDraw(k)
function drawTube(mesh, k) { const g = mesh.geometry, n = g.index ? g.index.count : g.attributes.position.count; g.setDrawRange(0, Math.floor(n * clamp(k) / 6) * 6); }

// маршрут рейса: Мурманск → Баренцево море → Карские Ворота → Карское море → Сабетта
const ROUTE = [[33.1, 68.97], [34.5, 69.6], [40, 70.6], [48, 71.2], [55, 70.9], [58.2, 70.4], [63, 71.3], [68.5, 72.4], [72.1, 71.27]];
