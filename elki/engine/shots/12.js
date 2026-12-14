// Блок 12 — главный ответ: сколько ёлок за год
(() => {
const T = TS['12'];
const r = (i, b) => T[i] - T[b];
function lights(g, P, p, seed, step = 2, pal = XC, rad = 3) { const R = rng(seed); WORLD_DOTS.forEach(([lo, la], i) => { if (i % step) return; if (R() > p) return; const [x, y] = P(lo, la), col = pal[i % pal.length];
  glow(g, x, y, rad * 4.5, hexa(col, .4)); g.fillStyle = col; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }); }
const field12 = forestFieldStage(lt => eo(seg(lt, r(5, 0), r(5, 0) + 3)), (lt, s) => [[0, [0, 3, 14], [0, 3, -30], 34], [r(5, 0), [0, 6, 12], [0, 2, -40], 36], [s.d + .5, [0, 30, 34], [0, 0, -70], 40]], { seed: 12 });
const glPlanet = globeStage(lt => .55 * eo(seg(lt, 0, 2)), { rot0: -1.2 });
const glAll = globeStage(lt => eo(seg(lt, 0, 2.2)), { rot0: .4, spin: .08 });
const RUF = ([lo, la]) => lo > 27 && lo < 180 && la > 45 && la < 78 && !(lo < 60 && la < 50) && !(lo > 75 && la < 50);
const glRu = globeStage(lt => eo(seg(lt, r(19, 16), r(19, 16) + 2)), { rot0: Math.PI + .2, spin: .01, tilt: .1, flt: RUF, keys: (lt, s) => [[0, [0, 9, 12], [0, 2.8, 0], 30], [s.d + .5, [0, 8, 11], [0, 2.8, 0], 30]] });
const snow12 = forestFieldStage(lt => .3, (lt, s) => [[0, [0, 3, 14], [0, 3, -30], 34], [s.d + .5, [2, 3.5, 11], [0, 3, -30], 34]], { seed: 77 });
function year(g, lt, s) {
  draw3(g, 'f12', field12, lt, s); veil3(g, .8, 700);
  const t = i => r(i, 0);
  kinetic(g, 'ГЛАВНЫЙ ВОПРОС', W / 2, 130, lt, .05, undefined, { size: 70, align: 'center', color: C.y, spacing: 5 });
  txt(g, 'сколько ёлок один блок зажжёт за год?', W / 2, 220, { size: 52, align: 'center', alpha: eo(seg(lt, t(1), t(1) + .4)) });
  formula(g, [['8 млрд кВт·ч', t(2)], ['÷ 1,8', t(3), '#8fd0ff']], W / 2, 400, lt, 90);
  if (lt > t(5)) { bigNum(g, W / 2, 640, 4400000000, lt, t(5), { size: 170, dur: 1.8 }); txt(g, 'ёлок', W / 2, 740, { size: 64, align: 'center', color: C.y, alpha: eo(seg(lt, t(5) + .6, t(5) + 1)) }); }
  if (lt > t(6)) badge(g, '4,5 миллиарда!', W / 2, 880, back(seg(lt, t(6), t(6) + .5)), { size: 64 });
}
function planet(g, lt, s) {
  const t = i => r(i, 8);
  draw3(g, 'gp12', glPlanet, lt, s);
  badge(g, 'больше половины человечества', W / 2, 130, eo(seg(lt, .2, .6)), { size: 54 });
  txt(g, '4,4 млрд ёлок  ·  людей на Земле ≈ 8,2 млрд', W / 2, 1020, { size: 46, align: 'center', alpha: eo(seg(lt, .5, .9)) });
}
function twoUnits(g, lt, s) {
  const t = i => r(i, 12);
  draw3(g, 'ga12', glAll, lt, s);
  bigNum(g, W / 2, 150, 8900000000, lt, .1, { size: 110, unit: ' ёлок', dur: 1.5 });
  if (lt > t(13)) badge(g, 'больше, чем людей на планете', W / 2, 1010, eo(seg(lt, t(13), t(13) + .4)) * (1 - seg(lt, t(14), t(14) + .3)), { size: 50 });
  if (lt > t(14)) badge(g, 'по ёлке каждому жителю Земли — и ещё останется', W / 2, 1010, eo(seg(lt, t(14), t(14) + .4)), { size: 46 });
}
function allRussia(g, lt, s) {
  draw3(g, 'gr12', glRu, lt, s); veil3(g, .6, 420);
  const t = i => r(i, 16);
  kinetic(g, 'А ЕСЛИ ВСЕ СТАНЦИИ РОССИИ?', W / 2, 140, lt, .05, undefined, { size: 76, align: 'center', color: C.y, spacing: 4 });
  if (lt > t(17)) card(g, W / 2, 330, 1300, 170, eo(seg(lt, t(17), t(17) + .4)), {}, g2 => { ltxt(g2, 'все атомные станции России за 2025 год:', 0, -35, 40, C.dim, 500); ltxt(g2, '218 млрд кВт·ч', 0, 30, 62, '#fff', 700); });
  if (lt > t(18)) formula(g, [['÷ 1,8', t(18), '#8fd0ff'], ['=', t(18) + .3, C.dim]], W / 2, 500, lt, 70);
  if (lt > t(19)) { bigNum(g, W / 2, 680, 120000000000, lt, t(19), { size: 150, dur: 1.6 }); txt(g, 'ёлок', W / 2, 770, { size: 60, align: 'center', color: C.y, alpha: eo(seg(lt, t(19) + .5, t(19) + .9)) }); }
  if (lt > t(20)) { const a = eo(seg(lt, t(20), t(20) + .4)); g.save(); g.globalAlpha = a; person(g, 760, 1040, 150);
    for (let i = 0; i < 15; i++) tree(g, 860 + (i % 8) * 62, 960 + Math.floor(i / 8) * 80, 90, 1, lt, { lights: 8, seed: i }); g.restore();
    txt(g, '≈ 15 ёлок на каждого человека', 1450, 1000, { size: 44, align: 'center', color: C.y, alpha: a }); }
}
function guess(g, lt, s) {
  draw3(g, 's12', snow12, lt, s); dim3(g, .5);
  const t = i => r(i, 22);
  kinetic(g, 'КТО УГАДАЛ?', W / 2, 230, lt, .05, undefined, { size: 130, align: 'center', color: C.y, spacing: 6 });
  if (lt > t(23)) { badge(g, '«миллион»?', W / 2, 420, back(seg(lt, t(23), t(23) + .4)), { size: 64, bg: 'rgba(40,60,90,.95)', color: '#fff' }); strike(g, W / 2 - 220, 420, W / 2 + 220, 420, eo(seg(lt, t(23) + .6, t(23) + 1))); }
  if (lt > t(24)) card(g, W / 2, 750, 1300, 260, eo(seg(lt, t(24), t(24) + .4)), {}, g2 => { ltxt(g2, 'честности ради: со старыми лампами', 0, -70, 44, C.dim, 500);
    ltxt(g2, '≈ 555 млн ёлок с блока', 0, 10, 76, '#ffb347', 700); const b = eo(seg(lt, t(26), t(26) + .4)); g2.globalAlpha *= b; ltxt(g2, 'тоже немало, но не на всю планету', 0, 90, 40, C.ink, 500); });
}
window.SEG = { img: { rock: 'assets/img/rockefeller_tree.jpg', gum: 'assets/img/gum_tree.jpg',  earth: 'assets/img/earth.jpg', laes: 'assets/img/laes2_01.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: year },
  { t0: T[7], type: 'photo', src: 'earth', trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.1, .5, .45, 0] }, opt: { filter: 'contrast(1.1)' }, labels: [{ text: 'на Земле ≈ 8 миллиардов человек', t0: .3 }] },
  { t0: T[8], type: 'custom', trans: .35, fn: planet },
  { t0: T[10], type: 'photo', src: 'laes', trans: .35, cam: { from: [1.0, .45, .55, 0], to: [1.16, .42, .55, 0] }, labels: [{ text: 'Ленинградская станция: два блока ВВЭР-1200', t0: .4 }] },
  { t0: T[12], type: 'custom', trans: .35, fn: twoUnits },
  { t0: T[16], type: 'custom', trans: .35, fn: allRussia },
  { t0: T[22], type: 'custom', trans: .35, fn: guess },
], inserts: [{ t0: T[14] + .2, t1: T[15] + .3, src: 'rock' }, { t0: T[21], t1: T[22] + .2, src: 'gum' }] };
})();
