// Блок 14 — честная оговорка
(() => {
const T = TS['14'];
window.SEG = { img: { city: 'assets/img/city_night.jpg' }, shots: [
  { t0: 0, type: 'photo', src: 'city', trans: .3, cam: { from: [1.0, .5, .5, 0], to: [1.15, .5, .45, 0] }, labels: [{ text: 'электричество уходит в общую сеть', t0: T[1] + .2 }],
    fx: (g, lt) => snow(g, lt, .6) },
  { t0: T[3], type: 'custom', trans: .35, fn: (g, lt) => { blueprint(g, lt, { glow: '#13305a' });
    kinetic(g, 'НО ЦИФРЫ НЕ МЕНЯЮТСЯ', W / 2, 330, lt, .05, undefined, { size: 96, align: 'center', color: '#fff', spacing: 4 });
    const a = eo(seg(lt, T[4] - T[3], T[4] - T[3] + .5)); if (a > 0) { iconReactor(g, 700, 700, 120); arrow(g, 860, 700, 1060, 700, a, C.y, 8);
      treeField(g, 1100, 560, 640, 260, 10, 3, a, lt, { lights: 10 }); txt(g, 'один реактор — гора праздника', W / 2, 960, { size: 54, align: 'center', color: C.y, alpha: a }); }
    snow(g, lt, .5); } },
] };
})();
