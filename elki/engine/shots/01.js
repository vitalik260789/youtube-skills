// Блок 01 — хук: сколько ёлок зажжёт одна станция + интро канала
(() => {
const T = TS['01'];
function hook(g, lt) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  // одна ёлка в центре зажигается, потом «сто», «тысяча», «миллион» — поле растёт
  const stage = lt < T[1] ? 0 : lt < T[2] ? 1 : lt < T[3] ? 2 : 3;
  const z = [1, .55, .32, .18][stage], zz = lerp(stage ? [1, .55, .32, .18][stage - 1] : 1, z, eio(seg(lt, [0, T[1], T[2], T[3]][stage], [0, T[1], T[2], T[3]][stage] + .7)));
  g.save(); g.translate(W / 2, H * .62); g.scale(zz, zz);
  const on = eo(seg(lt, .25, 1.4));
  tree(g, 0, 330, 640, on, lt, { seq: on, lights: 60 });
  if (stage >= 1) { const R = rng(2); for (let i = 0; i < 160; i++) { const ring = 1 + Math.floor(i / 16), an = (i % 16) / 16 * 7 + ring;
    const x = Math.cos(an) * ring * 480, y = 330 + Math.sin(an) * ring * 160 + ring * 60; const need = ring <= 2 ? T[1] : ring <= 5 ? T[2] : T[3];
    if (lt < need) continue; tree(g, x, y, 420, eo(seg(lt, need + R() * .5, need + .3 + R() * .5)), lt, { lights: 30, seed: i }); } }
  g.restore();
  snow(g, lt, .8);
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
function planet(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a' });
  const p = eo(seg(lt, .3, s.d - .3));
  const P = worldMap(g, 60, 180, W - 120, 760, 1, { col: 'rgba(120,160,220,.25)' });
  const R = rng(9); WORLD_DOTS.forEach(([lo, la], i) => { if (i % 3) return; const k = R(); if (k > p) return; const [x, y] = P(lo, la), col = XC[i % XC.length];
    glow(g, x, y, 14, hexa(col, .45)); g.fillStyle = col; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); });
  kinetic(g, 'ЁЛКА КАЖДОМУ ЧЕЛОВЕКУ', W / 2, 150, lt, .2, undefined, { size: 80, align: 'center', color: '#fff', spacing: 4 });
  kinetic(g, 'НА ПЛАНЕТЕ?', W / 2, 1000, lt, .8, undefined, { size: 80, align: 'center', color: C.y, spacing: 4 });
}
window.SEG = { img: { laes: 'assets/img/npp_night.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: 0, fn: hook },
  { t0: T[4], type: 'custom', trans: .3, fn: honest },
  { t0: T[6], type: 'custom', trans: .3, fn: planet },
  { t0: T[7], type: 'channel', trans: .3, k: { on: .1, title: .3, sub: 1.0, click: 1.7, go: 2.6 } },
], init: () => { const s = SHOTS[3]; s.k.go = Math.max(2.2, s.d - .9); } };
})();
