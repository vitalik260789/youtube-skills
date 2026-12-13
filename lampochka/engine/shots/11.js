// Блок 11 — конденсатор, третий контур и градирня
(() => {
const T = TS['11'];
function condScene(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a' });
  const c = camAt(lt, [[0, 1800, 1050, 1.1], [T[2] - .2, 2250, 1000, .62]]);
  g.save(); applyCam(g, c);
  plant(g, lt, { hi: { cond: lt < T[2] ? 1 : 0, feed: lt > T[1] && lt < T[2] ? 1 : 0, tert: lt > T[2] ? 1 : undefined, tower: lt > T[2] + 1.5 ? 1 : 0 }, a: { prim: .4, elec: .4, grid: .4 } });
  g.restore();
  tag(g, c, PL.cond[0] + PL.cond[2] / 2, PL.cond[1] + 50, 'конденсатор: пар → вода', lt, .3, T[2], { dx: 0, dy: 200 });
  tag(g, c, 1300, 1160, 'обратно в парогенератор', lt, T[1] + .4, T[2], { dx: -150, dy: -260, color: '#7cc4ff' });
  if (lt > T[2]) { chapterCard(g, 'ТРЕТИЙ КОНТУР', 'пруд, река или градирня', lt - T[2], s.d - T[2] + 1); }
}
function towerShape(g, x, base, hpx, col, a) {
  const w = hpx * .62;
  g.save(); g.globalAlpha *= a; const tg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); tg.addColorStop(0, '#6f7c90'); tg.addColorStop(.5, col); tg.addColorStop(1, '#5d697c');
  g.fillStyle = tg; g.beginPath(); g.moveTo(x - w / 2, base); g.quadraticCurveTo(x - w * .22, base - hpx * .6, x - w * .3, base - hpx); g.lineTo(x + w * .3, base - hpx); g.quadraticCurveTo(x + w * .22, base - hpx * .6, x + w / 2, base); g.closePath(); g.fill(); g.restore();
}
function heightScene(g, lt, s) {
  // lt=0 ↔ T[4]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[4];
  const base = 960, scale = 4.2; // px на метр
  g.strokeStyle = 'rgba(120,160,220,.25)'; g.lineWidth = 2; for (let m = 0; m <= 180; m += 30) { const y = base - m * scale; g.beginPath(); g.moveTo(160, y); g.lineTo(1760, y); g.stroke(); txt(g, m + ' м', 120, y + 10, { size: 26, color: C.dim, align: 'right', shadow: false }); }
  const grow = (t0) => eio(seg(lt, t0, t0 + 1.4));
  const h1 = 171 * scale * grow(.1), h2 = 179 * scale * grow(t(5));
  towerShape(g, 640, base, h1, '#aab6c8', 1);
  if (h2 > 0) towerShape(g, 1280, base, h2, '#c3cedd', 1);
  txt(g, 'Нововоронежская АЭС-2', 640, base + 60, { size: 36, align: 'center', alpha: eo(seg(lt, .3, .7)) });
  bigNum(g, 640, base - h1 - 40, 171, lt, .1, { size: 80, unit: ' м', dur: 1.4 });
  if (lt > t(5)) { txt(g, 'Курская АЭС-2', 1280, base + 60, { size: 36, align: 'center', alpha: eo(seg(lt, t(5), t(5) + .4)) });
    bigNum(g, 1280, base - h2 - 40, 179, lt, t(5), { size: 80, unit: ' м', dur: 1.4 });
    badge(g, 'самая высокая в России', 1600, 330, eo(seg(lt, t(5) + 1.4, t(5) + 1.9)), { size: 40 }); }
}
window.SEG = {
  img: { ct: 'assets/img/nvaes_both.jpg', doel: 'assets/img/doel_sunset.jpg' },
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: condScene },
    { t0: T[3] - .1, type: 'photo', src: 'ct', trans: .35, cam: { from: [1.0, .5, .6, 0], to: [1.2, .5, .35, 0] },
      fx: (g, lt, s) => caption(g, 'градирня — «символ» атомной станции', lt, .4, s.d + 1) },
    { t0: T[4] - .1, type: 'custom', trans: .35, fn: heightScene },
    { t0: T[6] - .1, type: 'photo', src: 'doel', trans: .35, cam: { from: [1.05, .62, .3, 0], to: [1.35, .66, .25, 0] },
      fx: (g, lt, s, P) => { const t = i => T[i] - T[6];
        const [x, y] = P(.6, .12); label(g, x, y, 'водяной пар', lt, t(7), s.d + 1, { dx: 160, dy: 90, size: 44 });
        ['дым', 'радиация'].forEach((w, i) => { const tt = t(8) + i * .9, a = eo(seg(lt, tt, tt + .4)); if (a <= 0) return; const bx = 360, by = 760 + i * 140;
          g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(4,10,22,.75)'; rrect(g, bx - 170, by - 70, 340, 100, 16); g.fill(); g.restore();
          txt(g, w, bx, by, { size: 60, align: 'center', alpha: a }); strike(g, bx - 140, by - 20, bx + 140, by - 20, a); });
        caption(g, 'эта вода не касалась ни реактора, ни пара из парогенератора', lt, t(9) + .2, s.d + 1, { size: 40 }); } },
  ],
};
})();
