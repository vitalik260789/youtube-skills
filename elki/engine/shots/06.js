// Блок 06 — история: свечи на ёлке и первая электрическая ёлка 1882 года
(() => {
const T = TS['06'];
const r = (i, b) => T[i] - T[b];
function intro(g, lt) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  kinetic(g, 'НАКОНЕЦ — К ЁЛКАМ', W / 2, 460, lt, .05, undefined, { size: 120, align: 'center', color: C.y, spacing: 6 });
  txt(g, 'но сначала — немного истории', W / 2, 600, { size: 56, align: 'center', alpha: eo(seg(lt, r(1, 0), r(1, 0) + .4)) });
  snow(g, lt, .5);
}
function flame(g, x, y, s, lt, i) { const f = 1 + .12 * Math.sin(lt * 17 + i * 3); glow(g, x, y - 10 * s, 40 * s, 'rgba(255,170,60,.6)');
  g.fillStyle = '#ffd36b'; g.beginPath(); g.ellipse(x, y - 10 * s, 6 * s, 14 * s * f, 0, 0, 7); g.fill(); g.fillStyle = '#f4efe6'; g.fillRect(x - 4 * s, y, 8 * s, 22 * s); }
function fire(g, lt, s) {
  blueprint(g, lt, { glow: '#3a1a0a', vx: 0, vy: 0 });
  tree(g, 640, 1000, 760, 0, lt, { lights: 0 });
  const R = rng(4); for (let i = 0; i < 14; i++) { const k = R(), yy = 1000 - 140 - k * 520, half = 230 * (1 - k * .9), x = 640 + (R() * 2 - 1) * half; flame(g, x, yy, 1.3, lt, i); }
  const a = eo(seg(lt, .2, .6)); txt(g, 'живой огонь на сухой хвое', 1360, 330, { size: 56, align: 'center', color: '#ffb37a', alpha: a });
  const b = eo(seg(lt, r(6, 5) + .3, r(6, 5) + .8)); if (b > 0) { // ведро воды
    g.save(); g.globalAlpha = b; g.translate(1360, 680); g.fillStyle = '#7d8aa0'; g.beginPath(); g.moveTo(-110, -90); g.lineTo(110, -90); g.lineTo(80, 110); g.lineTo(-80, 110); g.closePath(); g.fill();
    g.fillStyle = '#3b9cff'; g.beginPath(); g.ellipse(0, -90, 110, 26, 0, 0, 7); g.fill(); g.strokeStyle = '#c9d4e6'; g.lineWidth = 8; g.beginPath(); g.arc(0, -90, 120, Math.PI, 0); g.stroke(); g.restore();
    txt(g, 'рядом держали ведро воды', 1360, 900, { size: 48, align: 'center', alpha: b }); }
}
function johnson(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 7);
  const ba = eo(seg(lt, 0, .5)) * (1 - seg(lt, t(8) - .3, t(8)));
  if (ba > 0) iconBulb(g, W / 2, H / 2 - 40, 170, ba * eo(seg(lt, .3, .8)));
  if (lt > t(8) - .3) {
    card(g, 560, 330, 900, 300, eo(seg(lt, t(8), t(8) + .5)), {}, g2 => { ltxt(g2, 'Нью-Йорк, декабрь 1882', 0, -80, 52, C.y, 700);
      ltxt(g2, 'Эдвард Джонсон', 0, 0, 64, '#fff', 700); ltxt(g2, 'коллега и партнёр Томаса Эдисона', 0, 75, 38, C.dim, 500); });
    // ёлка с 80 лампочками красными, белыми, синими — вращается
    const on = eo(seg(lt, t(9), t(9) + 1.2)), rot = lt > t(11) ? Math.sin((lt - t(11)) * 2.2) : 1;
    g.save(); g.translate(1400, 1000); g.scale(lt > t(11) ? .7 + .3 * Math.abs(rot) : 1, 1);
    tree(g, 0, 0, 800, on, lt, { kind: 'old', lights: 80, seq: on, seed: 1882 }); g.restore();
    if (lt > t(10)) { ['#ff4d4d', '#ffffff', '#3b9cff'].forEach((c, i) => { const a = back(seg(lt, t(10) + i * .3, t(10) + i * .3 + .4)); if (a <= 0) return; glow(g, 360 + i * 200, 640, 60 * a, hexa(c, .5)); ball(g, 360 + i * 200, 640, 34 * a, '#fff', c, '#222'); }); }
    bigNum(g, 560, 820, 80, lt, t(9), { size: 140, unit: ' лампочек', dur: 1.2 });
    if (lt > t(12)) badge(g, 'о ней писали в газетах', 560, 940, eo(seg(lt, t(12), t(12) + .4)) * (1 - seg(lt, t(13), t(13) + .3)), { size: 42, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    if (lt > t(13)) badge(g, 'первая электрическая ёлка', 560, 940, eo(seg(lt, t(13), t(13) + .4)), { size: 46 });
  }
}
function today(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 14);
  card(g, 520, 470, 720, 380, eo(seg(lt, 0, .4)), {}, g2 => { ltxt(g2, '1882', 0, -110, 56, C.dim, 700); ltxt(g2, '80 лампочек', 0, -10, 74, '#fff', 700); ltxt(g2, 'диковинка для богатых', 0, 90, 42, C.o, 600); });
  card(g, 1400, 470, 720, 380, eo(seg(lt, t(16), t(16) + .4)), {}, g2 => { ltxt(g2, 'сегодня', 0, -110, 56, C.dim, 700); ltxt(g2, 'гирлянда', 0, -10, 74, '#fff', 700); ltxt(g2, 'как чашка кофе', 0, 90, 42, C.g, 600); });
  const q = eo(seg(lt, t(17), t(17) + .4)); if (q > 0) kinetic(g, 'А СКОЛЬКО ОНА ЕСТ?', W / 2, 900, lt, t(17), undefined, { size: 100, align: 'center', color: C.y, spacing: 5 });
}
window.SEG = { img: { candles: 'assets/img/candles.jpg', home: 'assets/img/home_tree.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .3, fn: intro },
  { t0: T[2], type: 'photo', src: 'candles', trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.15, .55, .45, 0] }, labels: [{ text: 'свечи на ёлке', t0: .4 }] },
  { t0: T[5], type: 'custom', trans: .35, fn: fire },
  { t0: T[7], type: 'custom', trans: .35, fn: johnson },
  { t0: T[14], type: 'custom', trans: .35, fn: today },
], inserts: [{ t0: T[16] - .2, t1: Math.max(T[17], T[16] + 3.2), src: 'home', fit: true }] };
})();
