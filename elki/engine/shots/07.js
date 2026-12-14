// Блок 07 — гирлянды: лампы накаливания против светодиодов; что такое «одна ёлка»
(() => {
const T = TS['07'];
const r = (i, b) => T[i] - T[b];
const OLDPAL = [0xffa94d, 0xff5a3a, 0xffd36b, 0xff8a3d];
function heroesStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  studio(THREE, scene, { ki: 100, ri: .3, bg: 0x0a1222 });
  const a = makeFir(THREE, 3, { lights: 80, old: true, seed: 3, glow: 3 }); a.group.position.set(-3.2, 0, 0); scene.add(a.group);
  const b = makeFir(THREE, 3, { lights: 140, seed: 9, glow: 3, pal: [0x8fd0ff, 0xfff6ee, 0x6aa8ff, 0xd9f0ff] }); b.group.position.set(3.2, 0, 0); scene.add(b.group);
  const snow = snowfall(THREE, scene, 1500, [20, 10, 12], [0, 0, 0]);
  return { scene, camera, bloom: [.7, .45, .92], update: (lt, s) => { snow(lt);
    a.setLights(eo(seg(lt, .3, .9)), lt, eo(seg(lt, .3, 1.3))); b.setLights(eo(seg(lt, .6, 1.2)), lt, eo(seg(lt, .6, 1.6)));
    a.group.rotation.y = lt * .15; b.group.rotation.y = -lt * .15;
    camKeys(camera, lt, [[0, [0, 2.2, 13], [0, 1.4, 0], 34], [s.d + .5, [0, 2.6, 11.5], [0, 1.5, 0], 34]]); } };
}
function heroes(g, lt, s) {
  const st = draw3(g, 'her07', heroesStage, lt, s);
  kinetic(g, 'ДВА ГЕРОЯ', W / 2, 160, lt, .05, undefined, { size: 110, align: 'center', color: C.y, spacing: 6 });
  const [x1, y1] = proj3(st, -3.2, 0, 1.4), [x2] = proj3(st, 3.2, 0, 1.4);
  txt(g, 'старая', x1, y1 + 70, { size: 50, align: 'center', color: '#ffb347', alpha: eo(seg(lt, .3, .7)) }); txt(g, 'светодиодная', x2, y1 + 70, { size: 50, align: 'center', color: '#8fd0ff', alpha: eo(seg(lt, .6, 1)) });
}
function heatStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  studio(THREE, scene, { ki: 40, ri: .4, bg: 0x140a06, floor: 0x1a0f08 });
  const bulb = makeBulb(THREE, 2.2); bulb.position.set(2.4, .9, 0); scene.add(bulb);
  // тепловое марево: точки, поднимающиеся над колбой
  const n = 220, R = rng(8), p = new Float32Array(n * 3), base = []; for (let i = 0; i < n; i++) base.push([R(), R(), R()]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const hm = new THREE.PointsMaterial({ size: .35, map: G3.dot, color: new THREE.Color(1.4, .5, .15), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); scene.add(new THREE.Points(geo, hm));
  const bar = makeBar(THREE, 1.1, 4, 0xffa040); bar.position.set(-3.2, 0, 0); scene.add(bar);
  return { scene, camera, bar, bloom: [.9, .5, .85], update: (lt, s) => { const t = i => r(i, 5);
    bulb.userData.set(.6 + .4 * eo(seg(lt, 0, .6))); bar.userData.set(eo(seg(lt, .2, 1))); bulb.rotation.y = lt * .2;
    hm.opacity = .35 * eo(seg(lt, t(6), t(6) + .6)); for (let i = 0; i < n; i++) { const b = base[i], k = (b[0] + lt * .25) % 1; p.set([2.4 + (b[1] - .5) * (1 + 2.4 * k) + Math.sin(lt * 2 + b[2] * 9) * .2 * k, 3.6 + k * 4, (b[2] - .5) * 1.4], i * 3); } geo.attributes.position.needsUpdate = true;
    camKeys(camera, lt, [[0, [0, 3.5, 14], [0, 2.4, 0], 32], [s.d + .5, [.8, 3.2, 12.5], [.2, 2.6, 0], 32]]); } };
}
function heat(g, lt, s) {
  const st = draw3(g, 'heat07', heatStage, lt, s), t = i => r(i, 5);
  topTitle(g, 'ЛАМПЫ НАКАЛИВАНИЯ', lt, .05, undefined, { size: 64, color: '#ffb347' });
  const [bx, by] = proj3(st, -3.2, st.bar.userData.top || 0, 0), [fx, fy] = proj3(st, -3.2, 0, .8);
  txt(g, '≈ 40 Вт', bx, by - 30, { size: 64, weight: 700, align: 'center', color: '#ffb347', alpha: eo(seg(lt, .6, 1)) });
  txt(g, '100 лампочек', fx, fy + 50, { size: 40, align: 'center', color: C.dim, alpha: eo(seg(lt, .3, .7)) });
  const ha = eo(seg(lt, t(6), t(6) + .5));
  if (ha > 0) { txt(g, 'большая часть — в тепло', 1320, 900, { size: 54, align: 'center', color: '#ff9a5a', alpha: ha });
    txt(g, 'эти лампочки греются', 1320, 975, { size: 46, align: 'center', color: C.dim, alpha: eo(seg(lt, t(7), t(7) + .4)) }); }
}
function compareStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 30);
  studio(THREE, scene, { ki: 100, ri: .3 });
  const a = makeBar(THREE, 1.6, 4, 0xffa040), b = makeBar(THREE, 1.6, 4, 0x6ab8ff); a.position.x = -2.3; b.position.x = 2.3; scene.add(a); scene.add(b);
  return { scene, camera, a, b, bloom: [.7, .45, .9], update: (lt, s) => { a.userData.set(1); b.userData.set(eo(seg(lt, .2, 1)) * .25);
    camKeys(camera, lt, [[0, [-1.5, 4, 15], [0, 2.4, 0], 30], [s.d + .5, [1.5, 3.6, 14], [0, 2.4, 0], 30]]); } };
}
function compare(g, lt, s) {
  const st = draw3(g, 'cmp07', compareStage, lt, s), t = i => r(i, 10);
  topTitle(g, '100 ОГОНЬКОВ', lt, .05, undefined, { size: 64 });
  const [ax, ay] = proj3(st, -2.3, st.a.userData.top, 0), [bx, by] = proj3(st, 2.3, st.b.userData.top, 0), [, fy] = proj3(st, 0, 0, 1);
  txt(g, '≈ 40 Вт', ax, ay - 30, { size: 64, weight: 700, align: 'center', color: '#ffb347' }); txt(g, '5–10 Вт', bx, by - 30, { size: 64, weight: 700, align: 'center', color: '#8fd0ff', alpha: eo(seg(lt, .4, 1)) });
  txt(g, 'лампы накаливания', ax, fy + 60, { size: 40, align: 'center', color: C.dim }); txt(g, 'светодиоды', bx, fy + 60, { size: 40, align: 'center', color: C.dim });
  if (lt > t(11)) badge(g, 'в 4–8 раз меньше', W / 2, 260, eo(seg(lt, t(11), t(11) + .4)), { size: 54 });
}
function oneStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  studio(THREE, scene, { ki: 100, ri: .3, bg: 0x0a1222 });
  const led = makeFir(THREE, 1.8, { lights: 200, seed: 4, glow: 1.5, pal: [0x8fd0ff, 0xfff6ee, 0xffd36b, 0xff6ad5, 0x3ddc84] }); scene.add(led.group);
  const old = makeFir(THREE, 1.8, { lights: 100, old: true, seed: 6, glow: 1.5 }); scene.add(old.group);
  const tape = new THREE.Mesh(new THREE.BoxGeometry(.04, 1.8, .02), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.2, .2), toneMapped: false })); tape.position.set(1.05, .9, 0); scene.add(tape);
  return { scene, camera, led, old, tape, bloom: [.7, .45, .92], update: (lt, s) => { const t = i => r(i, 12);
    const split = eio(seg(lt, t(16) - .3, t(16) + .6));
    led.group.position.x = lerp(0, -1.6, split); old.group.position.x = lerp(4, 1.6, split); old.group.visible = split > 0;
    led.setLights(1, lt, 1); old.setLights(split, lt, split); led.group.rotation.y = lt * .12; old.group.rotation.y = -lt * .12;
    tape.material.opacity = 1; tape.visible = split < .5 && lt > t(13); tape.scale.y = Math.max(.01, eo(seg(lt, t(13), t(13) + .8))); tape.position.y = .9 * tape.scale.y;
    camKeys(camera, lt, [[0, [0, 1.3, 7.6], [0, 1.05, 0], 34], [t(16), [0, 1.2, 7.2], [.2, 1.05, 0], 34], [s.d + .5, [0, 1.3, 8.6], [0, 1.15, 0], 34]]); } };
}
function oneTree(g, lt, s) {
  const st = draw3(g, 'one07', oneStage, lt, s), t = i => r(i, 12);
  kinetic(g, 'ЧТО ТАКОЕ «ОДНА ЁЛКА»', W / 2, 140, lt, .05, undefined, { size: 76, align: 'center', color: C.y, spacing: 4 });
  const split = eio(seg(lt, t(16) - .3, t(16) + .6));
  const ra = eo(seg(lt, t(13), t(13) + .4)) * (1 - split);
  if (ra > 0) { const [x, y] = proj3(st, 1.2, .95, 0); ltxt(g, '1,8 м', x + 90, y, 54, C.y, 700); }
  const la = eo(seg(lt, t(14), t(14) + .4)) * (1 - split);
  if (la > 0) { badge(g, '≈ 200 огоньков', 420, 420, la, { size: 50 }); if (lt > t(15)) badge(g, '= 2 гирлянды по 100', 420, 540, eo(seg(lt, t(15), t(15) + .4)) * (1 - split), { size: 44, bg: 'rgba(40,60,90,.95)', color: '#fff' }); }
  if (split > 0) { const [lx] = proj3(st, -1.6, 0, 0), [ox] = proj3(st, 1.6, 0, 0);
    txt(g, '2 × 5 Вт', lx, 250, { size: 46, align: 'center', color: C.dim, alpha: split });
    bigNum(g, lx, 350, 10, lt, t(17), { size: 110, unit: ' Вт', color: '#8fd0ff' });
    const oa = eo(seg(lt, t(19), t(19) + .4)); txt(g, '2 × 40 Вт', ox, 250, { size: 46, align: 'center', color: C.dim, alpha: oa });
    bigNum(g, ox, 350, 80, lt, t(19) + .3, { size: 110, unit: ' Вт', color: '#ffb347' });
    if (lt > t(18)) txt(g, 'берём экономную', lx, 430, { size: 38, align: 'center', color: C.dim, alpha: eo(seg(lt, t(18), t(18) + .4)) * (1 - seg(lt, t(19), t(19) + .3)) }); }
}
function vkStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  studio(THREE, scene, { ki: 110, ri: .25 });
  const tr = makeFir(THREE, 2.4, { lights: 120, seed: 2, glow: 2.5 }); tr.group.position.set(-2.6, 0, 0); scene.add(tr.group);
  const k = makeKettle(THREE); k.traverse(o => { if (o.isMesh) o.castShadow = true; }); k.scale.setScalar(1.4); k.position.set(2.6, 0, 0); scene.add(k);
  return { scene, camera, bloom: [.7, .45, .93], update: (lt, s) => { const t = i => r(i, 20);
    tr.setLights(1, lt, 1); const ka = eo(seg(lt, t(21), t(21) + .5)); k.scale.setScalar(Math.max(.001, 1.4 * ka)); k.rotation.y = -.5 + lt * .1; tr.group.rotation.y = lt * .1;
    camKeys(camera, lt, [[0, [0, 2.2, 10.5], [0, 1.3, 0], 34], [s.d + .5, [0, 2.5, 9.5], [0, 1.3, 0], 34]]); } };
}
function vsKettle(g, lt, s) {
  const st = draw3(g, 'vk07', vkStage, lt, s), t = i => r(i, 20);
  const [tx, ty] = proj3(st, -2.6, 0, 1), [kx] = proj3(st, 2.6, 0, 1);
  txt(g, '10 Вт', tx, ty + 80, { size: 70, weight: 700, align: 'center', color: '#8fd0ff' });
  if (lt > t(21)) { txt(g, '2 000 Вт', kx, ty + 80, { size: 70, weight: 700, align: 'center', color: '#fff', alpha: eo(seg(lt, t(21), t(21) + .4)) });
    badge(g, 'в 200 раз меньше', W / 2, 160, eo(seg(lt, t(21) + .3, t(21) + .7)), { size: 56 }); }
  if (lt > t(22)) caption(g, 'вечер ёлки — меньше одного кипячения чайника', lt, t(22), t(23), { y: 280, size: 44 });
  if (lt > t(23)) { g.fillStyle = `rgba(4,10,22,${.6 * eo(seg(lt, t(23), t(23) + .3))})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'ВКЛЮЧАЕМ!', W / 2, 580, lt, t(23), undefined, { size: 170, align: 'center', color: C.y, spacing: 8 }); }
}
window.SEG = { vid: { bubblev: 'assets/vid/bubble_light_v.webm' }, img: { ledc: 'assets/img/led_close.jpg',  old: 'assets/img/old_snow.jpg', bulb: 'assets/img/old_bulb.jpg', led: 'assets/img/led_tree.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: heroes },
  { t0: T[1], type: 'photo', src: 'old', trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.14, .5, .5, 0] }, labels: [{ text: 'гирлянда на лампочках накаливания', t0: .3 }] },
  { t0: T[3], type: 'photo', src: 'bulb', trans: .35, cam: { from: [1.0, .55, .6, 0], to: [1.3, .58, .72, 0] }, labels: [{ text: 'внутри — тонкая проволочка, она раскаляется', t0: .3 }] },
  { t0: T[5], type: 'custom', trans: .35, fn: heat },
  { t0: T[10], type: 'custom', trans: .35, fn: compare },
  { t0: T[12], type: 'custom', trans: .35, fn: oneTree },
  { t0: T[20], type: 'custom', trans: .35, fn: vsKettle },
], inserts: [{ t0: T[4], t1: T[4] + 3.3, src: 'bubblev', vid: true, cap: 'старая ёлочная лампочка' }, { t0: T[9] + .2, t1: T[10] + .3, src: 'ledc' }, { t0: T[8], t1: Math.max(T[10], T[8] + 3.2), src: 'led', fit: true, cap: 'светодиодная гирлянда' }] };
})();
