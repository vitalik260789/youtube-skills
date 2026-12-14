// Блок 14 — честная оговорка
(() => {
const T = TS['14'];
const f14 = forestFieldStage(lt => eo(seg(lt, T[4] - T[3], T[4] - T[3] + 3)), (lt, s) => [[0, [0, 6, 12], [0, 2, -40], 36], [s.d + .5, [0, 18, 26], [0, 0, -60], 38]], { seed: 14 });
window.SEG = { img: { city: 'assets/img/city_night.jpg' }, shots: [
  { t0: 0, type: 'photo', src: 'city', trans: .3, cam: { from: [1.0, .5, .5, 0], to: [1.15, .5, .45, 0] }, labels: [{ text: 'электричество уходит в общую сеть', t0: T[1] + .2 }],
    fx: (g, lt) => snow(g, lt, .6) },
  { t0: T[3], type: 'custom', trans: .35, fn: (g, lt, s) => { draw3(g, 'f14', f14, lt, s); veil3(g, .8, 500);
    kinetic(g, 'НО ЦИФРЫ НЕ МЕНЯЮТСЯ', W / 2, 330, lt, .05, undefined, { size: 96, align: 'center', color: '#fff', spacing: 4 });
    const a = eo(seg(lt, T[4] - T[3], T[4] - T[3] + .5)); if (a > 0) txt(g, 'один реактор — гора праздника', W / 2, 450, { size: 54, align: 'center', color: C.y, alpha: a }); } },
] };
})();
