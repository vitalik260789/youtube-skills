// Блок 09 — дом целиком в гирляндах
(() => {
const T = TS['09'];
const r = (i, b) => T[i] - T[b];
const LEDP = [0x8fd0ff, 0xfff6ee, 0x6aa8ff, 0xd9f0ff];
function introStage09(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  nightWorld(THREE, scene, { fog: .03, sh: 20, moon: .6 });
  const tr = makeFir(THREE, 3.2, { lights: 120, snow: true, seed: 21 }); scene.add(tr.group);
  const h = makeLitHouse(THREE); h.position.set(6, 0, -6); h.rotation.y = -.5; scene.add(h);
  const snow = snowfall(THREE, scene, 2500, [30, 15, 30], [0, 0, 0]);
  return { scene, camera, bloom: [.8, .5, .85], update: (lt, s) => { snow(lt); tr.setLights(1, lt, 1); h.userData.set(eo(seg(lt, s.d - 1.2, s.d)), BULB, lt);
    camKeys(camera, lt, [[0, [-2, 2, 9], [0, 1.8, 0], 32], [s.d + .5, [3, 3, 9], [4, 2.2, -5], 32]]); } };
}
function intro(g, lt, s) { draw3(g, 'in09', introStage09, lt, s); g.fillStyle = 'rgba(4,10,22,.35)'; g.fillRect(0, 0, W, H); kinetic(g, 'ЁЛКА — ЭТО СКРОМНО', W / 2, 300, lt, .05, undefined, { size: 120, align: 'center', color: C.y, spacing: 6 }); }
function twoHouses(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 32);
  nightWorld(THREE, scene, { fog: .02, sh: 20, moon: .45, hemi: .3 });
  const a = makeLitHouse(THREE, { li: 6 }), b = makeLitHouse(THREE, { li: 3 }); a.position.set(-4, 0, 0); b.position.set(4, 0, 0); a.rotation.y = .25; b.rotation.y = -.25; scene.add(a); scene.add(b);
  const snow = snowfall(THREE, scene, 2500, [30, 15, 20], [0, 0, 2]);
  return { scene, camera, bloom: [.85, .5, .8], update: (lt, s) => { const t = i => r(i, 4); snow(lt);
    a.userData.set(eo(seg(lt, t(6), t(6) + .5)), BULB_OLD, lt); b.userData.set(eo(seg(lt, t(8), t(8) + .5)), LEDP, lt);
    camKeys(camera, lt, [[0, [0, 2.8, 21], [0, 1.6, 0], 32], [s.d + .5, [0, 2.6, 19.5], [0, 1.6, 0], 32]]); } };
}
function houses(g, lt, s) {
  draw3(g, 'two09', twoHouses, lt, s);
  const t = i => r(i, 4);
  kinetic(g, 'ПОСЧИТАЕМ И ТАКОЙ ДОМ', W / 2, 140, lt, .05, undefined, { size: 74, align: 'center', color: C.y, spacing: 4 });
  txt(g, '≈ 150 м больших уличных гирлянд', W / 2, 230, { size: 46, align: 'center', color: C.dim, alpha: eo(seg(lt, t(5), t(5) + .4)) });
  const oa = eo(seg(lt, t(6), t(6) + .5)), la = eo(seg(lt, t(8), t(8) + .5));
  { const gr = g.createLinearGradient(0, 760, 0, H); gr.addColorStop(0, 'rgba(4,10,22,0)'); gr.addColorStop(.4, 'rgba(4,10,22,.75)'); gr.addColorStop(1, 'rgba(4,10,22,.85)'); g.fillStyle = gr; g.fillRect(0, 760, W, H - 760); }
  if (oa > 0) { txt(g, '≈ 3 500 Вт', 560, 900, { size: 80, weight: 700, align: 'center', color: '#ffb347', alpha: oa }); txt(g, 'лампы накаливания', 560, 950, { size: 40, align: 'center', color: C.dim, alpha: oa }); }
  if (lt > t(7)) badge(g, '≈ 2 чайника, кипящих весь вечер', 560, 1030, eo(seg(lt, t(7), t(7) + .4)), { size: 36, bg: 'rgba(40,60,90,.95)', color: '#fff' });
  if (la > 0) { txt(g, '≈ 480 Вт', 1360, 900, { size: 80, weight: 700, align: 'center', color: '#8fd0ff', alpha: la }); txt(g, 'светодиоды', 1360, 950, { size: 40, align: 'center', color: C.dim, alpha: la }); }
}
function townStage(THREE) {
  const scene = new THREE.Scene(), camera = newCam(THREE, 34);
  nightWorld(THREE, scene, { fog: .012, sh: 60, moon: .4, hemi: .3, gsize: 600 });
  const hs = [], R = rng(5); for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { const h = makeLitHouse(THREE, { li: 0 }); h.position.set((i - 5.5) * 7 + (R() - .5), 0, -j * 8); h.rotation.y = (R() - .5) * .4; scene.add(h); hs.push([h, Math.hypot((i - 5.5) * 7, j * 8 + 5)]); }
  const snow = snowfall(THREE, scene, 2500, [60, 25, 40], [0, 0, -10]);
  return { scene, camera, bloom: [.85, .5, .8], update: (lt, s) => { const t = i => r(i, 10); snow(lt);
    const p = eo(seg(lt, t(11), t(12) + 1.5)) * 70; hs.forEach(([h, d]) => h.userData.set(clamp((p - d) / 6), lt < t(12) ? BULB_OLD : LEDP, lt));
    camKeys(camera, lt, [[0, [0, 6, 20], [0, 2, -20], 34], [s.d + .5, [0, 26, 34], [0, 0, -34], 36]]); } };
}
function howMany(g, lt, s) {
  draw3(g, 'town09', townStage, lt, s);
  const t = i => r(i, 10);
  const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, 'rgba(4,10,22,.8)'); gr.addColorStop(1, 'rgba(4,10,22,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 320);
  kinetic(g, 'СКОЛЬКО ТАКИХ ДОМОВ ПОТЯНЕТ БЛОК?', W / 2, 140, lt, .05, undefined, { size: 64, align: 'center', color: '#fff', spacing: 3 });
  if (lt > t(11)) card(g, 520, 1010, 760, 110, eo(seg(lt, t(11), t(11) + .4)), {}, g2 => { ltxt(g2, 'старые лампы: ≈ 315 тысяч домов', 0, 0, 42, '#ffb347', 700); });
  if (lt > t(12)) card(g, 1400, 1010, 760, 110, eo(seg(lt, t(12), t(12) + .4)), {}, g2 => { ltxt(g2, 'светодиоды: ≈ 2,3 млн домов', 0, 0, 44, '#8fd0ff', 700); });
  if (lt > t(14)) badge(g, 'от одного реактора', W / 2, 230, eo(seg(lt, t(14), t(14) + .4)), { size: 50 });
}
window.SEG = { vid: { housev: 'assets/vid/house_lights_v.webm' }, img: { hl1: 'assets/img/house_lights1.jpg', hl2: 'assets/img/house_lights2.jpg',  house: 'assets/img/house.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: intro },
  { t0: T[1], type: 'photo', src: 'house', trans: .35, cam: { from: [1.0, .5, .55, 0], to: [1.2, .5, .5, 0] }, labels: [{ text: 'дом в рождественских гирляндах', t0: .4 }] },
  { t0: T[4], type: 'custom', trans: .35, fn: houses },
  { t0: T[10], type: 'custom', trans: .35, fn: howMany },
], inserts: [{ t0: T[2], t1: T[3], src: 'housev', vid: true }, { t0: T[3], t1: T[4], src: 'hl1' }, { t0: T[13] - .4, t1: T[14] + .9, src: 'hl2' }] };
})();
