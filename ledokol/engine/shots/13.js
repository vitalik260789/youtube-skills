// Блок 13 — караван гуськом, дистанция; последний газовоз встал; сжатие льдов
(() => {
const T = TS['13'], r = r_('13');
const line = sailStage({ speed: .35, lng: [-26, -60], ch: (lt, s) => ({ w: 1.9, inner: 0 }), cam: (lt, s, x) => follow(x, [[0, [-20, 26, 34], [-24, 0, 0], 28], [r(3, 0), [-6, 6, 14], [-14, .5, 0], 30], [r(4, 0), [-70, 10, 18], [-80, 0, 0], 30], [s.d + .5, [-76, 8, 14], [-84, 0, 0], 30]]) });
// встал последний газовоз: ледокол и первый уходят вперёд, последний стоит; потом сжатие
const stuck = sailStage({ speed: .3, lng: [-26, -60], extra: (A, lt, s, x) => { const l = A.lngs[1].group; l.position.x = -60 + Math.min(lt, 1) * .3; },
  ch: (lt, s) => ({ w: 1.9 * (1 - .55 * eio(seg(lt, s.sq || 1e9, (s.sq || 1e9) + 8))) }),
  init: (THREE, A) => { A.ridges = [1, -1].map(sd => ridge(THREE, A.scene, -75, -45, sd * 2.4, 140, sd > 0 ? 5 : 6)); },
  cam: (lt, s, x) => (s.camf ? s.camf(lt, s, x) : [[0, [-48, 3, 14], [-60, .8, 0], 30]]) });
function sLine(g, lt, s) { draw3(g, 'ln13', line, lt, s);
  if (lt < r(2, 0)) topTitle(g, 'КАРАВАН ГУСЬКОМ', lt, .1, r(2, 0) + .4, { y: 150 });
  if (lt > r(2, 0) && lt < r(3, 0)) chip(g, 'дистанцию держат очень внимательно', W / 2, 150, eo(seg(lt, r(2, 0), r(2, 0) + .4)));
  if (lt > r(3, 0) && lt < r(4, 0)) badge(g, 'слишком близко — не успеет остановиться', W / 2, 150, eo(seg(lt, r(3, 0), r(3, 0) + .4)), { size: 50, bg: C.r, color: '#fff' });
  if (lt > r(4, 0)) badge(g, 'слишком далеко — канал затянется', W / 2, 150, eo(seg(lt, r(4, 0), r(4, 0) + .4)), { size: 50, bg: '#2f6fd0', color: '#fff' }); }
function sRadio(g, lt, s) { s.camf = (l, ss, x) => [[0, [x - 4, 3.4, 3], [x - 60, .5, 0], 28]]; draw3(g, 'st13', stuck, lt, s); dim3(g, .35);
  card(g, W / 2, 520, 1200, 300, eo(seg(lt, .2, .6)), { border: C.r }, g2 => { ltxt(g2, '📻  по рации:', 0, -80, 44, C.dim, 600);
    ltxt(g2, 'последний газовоз остановился', 0, 0, 64, '#fff', 700); if (lt > r(8, 6)) ltxt(g2, 'ни вперёд, ни назад', 0, 85, 50, '#ff8a7a', 600); }); }
function sWhat(g, lt, s) { blueprint(g, lt, { glow: '#3a1420' });
  kinetic(g, 'ТОЛСТЫЙ ЛЁД?', W / 2, 460, lt, r(10, 9) - .1, undefined, { size: 120, align: 'center', color: '#fff', spacing: 4 });
  strike(g, 520, 500, 1400, 400, eo(seg(lt, r(11, 9), r(11, 9) + .3)));
  if (lt > r(12, 9)) txt(g, 'тот самый момент из начала', W / 2, 650, { size: 60, align: 'center', color: C.y, alpha: eo(seg(lt, r(12, 9), r(12, 9) + .4)) }); }
// дрейф полей: вид сверху, поля-плиты движутся, ветер сбоку
const drift = THREE => { const scene = new THREE.Scene(), camera = newCam(THREE, 34); polarSky(THREE, scene, { aurora: false, moon: .9, hemi: .5 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x050b14, roughness: .2, metalness: .5 })); water.rotation.x = -Math.PI / 2; scene.add(water);
  const R = rng(17), fl = []; const im = new THREE.MeshStandardMaterial({ color: 0xa9c0da, roughness: .7, emissive: 0x0a2034, emissiveIntensity: .3 });
  for (let i = 0; i < 26; i++) { const sh = new THREE.Shape(), n = 9, rr = 4 + R() * 6; for (let k = 0; k < n; k++) { const a = k / n * 6.28, q = rr * (.7 + R() * .5); k ? sh.lineTo(Math.cos(a) * q, Math.sin(a) * q) : sh.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .4, bevelEnabled: false }), im); m.rotation.x = -Math.PI / 2; const x0 = -40 + (i % 6) * 15 + R() * 4, z0 = -36 + Math.floor(i / 6) * 15 + R() * 4; m.position.set(x0, 0, z0); scene.add(m); fl.push([m, x0, z0, R()]); }
  return { scene, camera, bloom: [.6, .5, .9], update: (lt, s) => { fl.forEach(([m, x0, z0, q], i) => { m.position.set(x0 + lt * (.4 + q * .3), 0, z0 + lt * (.9 + q * .2) * (z0 < 0 ? 1 : .35)); m.rotation.z = lt * .01 * (q - .5); });
    camKeys(camera, lt, [[0, [0, 70, 30], [0, 0, 0], 34], [s.d + .5, [0, 60, 26], [0, 0, 4], 34]]); } }; };
function sDrift(g, lt, s) { draw3(g, 'df13', drift, lt, s);
  if (lt < r(14, 13)) kinetic(g, 'ОПАСЕН НЕ ЛЁД, А ЕГО ДВИЖЕНИЕ', W / 2, 160, lt, .1, r(14, 13), { size: 70, align: 'center', color: C.y, spacing: 3 });
  if (lt > r(15, 13)) chip(g, 'поля в десятки километров дрейфуют', W / 2, 150, eo(seg(lt, r(15, 13), r(15, 13) + .4)) * (1 - seg(lt, r(16, 13), r(16, 13) + .3)));
  if (lt > r(16, 13)) { const a = eo(seg(lt, r(16, 13), r(16, 13) + .5)); for (let i = 0; i < 4; i++) arrow(g, 160 + ((lt * 120 + i * 260) % 600), 260 + i * 170, 420 + ((lt * 120 + i * 260) % 600), 260 + i * 170, a, 'rgba(160,210,255,.9)', 7);
    chip(g, 'ветер и течения', W / 2, 150, a); }
  if (lt > r(18, 13)) kinetic(g, 'СЖАТИЕ', W / 2, 940, lt, r(18, 13), undefined, { size: 120, align: 'center', color: '#ff8a7a', spacing: 8 }); }
function sSqueeze(g, lt, s) { s.sq = .3; s.camf = (l, ss, x) => [[0, [-44, 6, 16], [-60, 0, 0], 30], [r(22, 19), [-52, 3, 9], [-60, .5, 0], 30], [r(25, 19), [-64, 22, 16], [-60, 0, 0], 32], [ss.d + .5, [-66, 26, 18], [-60, 0, 0], 32]];
  const st = draw3(g, 'st13', stuck, lt, s); const k = eio(seg(lt, .3, 8)); st.A.ridges.forEach(f => f(k, 0));
  const pa = eo(seg(lt, r(21, 19), r(21, 19) + .5)), pulse = .5 + .5 * Math.sin(lt * 5);
  if (pa > 0) { const [cx, cy] = proj3(st, -60, .5, 0); arrow(g, cx, cy - 330, cx, cy - 120, pa, C.r, 12); arrow(g, cx, cy + 330, cx, cy + 120, pa, C.r, 12);
    g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,40,40,${.25 * pulse * pa})`; g.fillRect(0, 0, W, H); g.restore(); }
  if (lt < r(21, 19)) caption(g, 'канал за кормой сам начинает закрываться', lt, r(20, 19), r(21, 19), { y: 150 });
  if (lt > r(22, 19) && lt < r(24, 19)) badge(g, 'судно в тисках', W / 2, 150, eo(seg(lt, r(22, 19), r(22, 19) + .4)), { size: 60, bg: C.r, color: '#fff' });
  if (lt > r(24, 19) && lt < r(26, 19)) caption(g, 'мотор не помогает — корабль зажат', lt, r(24, 19), r(26, 19), { y: 150 });
  if (lt > r(26, 19)) caption(g, 'капитаны боятся не толщины, а ветра', lt, r(26, 19), r(28, 19), { y: 150 });
  if (lt > r(28, 19)) badge(g, 'переждать или вовремя вытащить', W / 2, 150, eo(seg(lt, r(28, 19), r(28, 19) + .4)), { size: 54 }); }
window.SEG = { shots: [
  { t0: 0, type: 'custom', trans: .3, fn: sLine },
  { t0: T[6], type: 'custom', fn: sRadio },
  { t0: T[9], type: 'custom', fn: sWhat },
  { t0: T[13], type: 'custom', fn: sDrift },
  { t0: T[19], type: 'custom', fn: sSqueeze },
] };
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"convoy": "assets/img/convoy.jpg", "ridge1": "assets/img/ridge1.jpg", "px_ship_ice": "assets/img/px_ship_ice.jpg", "ridge2": "assets/img/ridge2.jpg"});
window.SEG.vid = Object.assign(window.SEG.vid || {}, {"seaice_cycle": "assets/vid/seaice_cycle.webm", "px_frozen_coast": "assets/vid/px_frozen_coast.webm", "px_blizzard": "assets/vid/px_blizzard.webm"});
window.SEG.inserts = (window.SEG.inserts || []).concat([
  {"t0": 0, "t1": 3.76, "src": "convoy", "cap": "караван во льдах", "fi": 0},
  {"t0": 24.76, "t1": 29.42, "src": "px_ship_ice"},
  {"t0": 38.98, "t1": 43.92, "src": "seaice_cycle", "vid": true, "cap": "лёд всё время в движении"},
  {"t0": 56.26, "t1": 62.32, "src": "ridge1", "cap": "торосы — следы сжатия", "fo": 0},
  {"t0": 61.62, "t1": 68.84, "src": "px_frozen_coast", "vid": true, "fo": 0},
  {"t0": 68.14, "t1": 75.14, "src": "px_blizzard", "vid": true, "fo": 0},
  {"t0": 74.44, "t1": 77.94, "src": "ridge2"}
]);
