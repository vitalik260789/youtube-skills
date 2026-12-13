// Блок 10 — от генератора до розетки; собственные нужды и дизели
(() => {
const T = TS['10'];
function iconHouse(g, x, y, r, on) {
  g.save(); g.translate(x, y); g.fillStyle = '#5d6a7e'; g.beginPath(); g.moveTo(-r, -r * .1); g.lineTo(0, -r * .9); g.lineTo(r, -r * .1); g.closePath(); g.fill();
  g.fillStyle = '#8b98ad'; g.fillRect(-r * .8, -r * .1, r * 1.6, r * 1.1);
  g.fillStyle = on > 0 ? `rgba(255,215,120,${.4 + .6 * on})` : '#2a3446'; g.fillRect(-r * .5, r * .15, r * .4, r * .4); g.fillRect(r * .1, r * .15, r * .4, r * .4);
  if (on > 0) glow(g, 0, r * .35, r * 2, `rgba(255,200,90,${.5 * on})`); g.restore();
}
function gridScene(g, lt, s) {
  // lt=0 ↔ 0
  blueprint(g, lt, { glow: '#2a2a10' });
  const t = i => T[i];
  const nodes = [[230, 'генератор'], [560, 'трансформатор'], [900, 'распред. устройство'], [1260, 'ЛЭП'], [1600, 'энергосистема'], [1760, '']];
  const y = 520;
  const show = [0, t(1), t(4), t(4) + .9, t(4) + 1.8, t(5)];
  for (let i = 0; i < nodes.length - 1; i++) { const p = eio(seg(lt, show[i + 1] - .5, show[i + 1] + .2)); if (p <= 0) continue;
    pipe(g, [[nodes[i][0] + 70, y], [lerp(nodes[i][0] + 70, nodes[i + 1][0] - 70, p), y]], C.y, 10, lt, { speed: 260, glow: .5 }); }
  nodes.forEach(([x, name], i) => { const a = back(seg(lt, show[i], show[i] + .5)); if (a <= 0) return;
    g.save(); g.translate(x, y); g.scale(a, a);
    if (i < 5) { g.fillStyle = 'rgba(14,32,60,.92)'; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,200,61,.7)'; g.lineWidth = 3; g.stroke(); }
    [() => { g.fillStyle = '#c9a24a'; rrect(g, -45, -35, 90, 70, 14); g.fill(); },
     () => { g.strokeStyle = C.y; g.lineWidth = 6; g.beginPath(); g.arc(-15, 0, 26, 0, 7); g.moveTo(41, 0); g.arc(15, 0, 26, 0, 7); g.stroke(); },
     () => { g.strokeStyle = '#c9d4e6'; g.lineWidth = 5; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(k * 26, 40); g.lineTo(k * 26, -40); g.moveTo(k * 26 - 14, -20); g.lineTo(k * 26 + 14, -20); g.stroke(); } },
     () => iconPylon(g, 0, 0, 50),
     () => { g.strokeStyle = '#7cc4ff'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an) * 45, Math.sin(an) * 45); g.stroke(); g.beginPath(); g.arc(Math.cos(an) * 45, Math.sin(an) * 45, 9, 0, 7); g.stroke(); } },
     () => iconHouse(g, 0, 0, 90, seg(lt, t(5) + .3, t(5) + .8))][i]();
    g.restore();
    if (name) txt(g, name, x, y + 130, { size: 32, align: 'center', alpha: eo(seg(lt, show[i] + .2, show[i] + .6)) });
  });
  badge(g, 'десятки кВ', 230, 360, eo(seg(lt, .5, .9)), { size: 34, bg: 'rgba(30,60,110,.95)', color: '#fff' });
  badge(g, 'сотни кВ', 560, 360, eo(seg(lt, t(1) + .3, t(1) + .7)), { size: 34 });
  // зачем? провода с потерями
  const wa = eo(seg(lt, t(2), t(2) + .4)) * (1 - seg(lt, t(4) - .3, t(4) + .1));
  if (wa > 0) { g.save(); g.globalAlpha = wa;
    g.fillStyle = 'rgba(4,10,22,.75)'; rrect(g, 260, 700, 1400, 320, 24); g.fill();
    kinetic(g, 'ЗАЧЕМ?', W / 2, 780, lt, t(2), t(4), { size: 64, align: 'center', color: C.y });
    const hot = (yy, w, col, lab, heat) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(340, yy); g.lineTo(900, yy); g.stroke();
      if (heat) for (let k = 0; k < 6; k++) glow(g, 390 + k * 100, yy, 50, `rgba(255,90,40,${.5 + .3 * Math.sin(lt * 6 + k)})`);
      txt(g, lab, 940, yy + 14, { size: 34, color: col }); };
    if (lt > t(3)) { hot(860, 18, C.o, 'низкое напряжение — греется', true); hot(950, 8, '#7cc4ff', 'высокое — потерь меньше', false); }
    g.restore(); }
}
function ownScene(g, lt, s) {
  // lt=0 ↔ T[6]
  blueprint(g, lt, { glow: '#2a1410' });
  const t = i => T[i] - T[6];
  kinetic(g, 'ПАРАДОКС', W / 2, 150, lt, .05, t(7) - .1, { size: 110, align: 'center', color: C.y, spacing: 8 });
  txt(g, 'запомните — пригодится в конце', W / 2, 240, { size: 40, align: 'center', color: C.dim, alpha: eo(seg(lt, 1.2, 1.6)) * (1 - seg(lt, t(7) - .3, t(7))) });
  const c = [1300, 950, .55];
  const pa = eo(seg(lt, t(7) - .4, t(7) + .2));
  if (pa > 0) {
    g.save(); g.globalAlpha = pa; applyCam(g, c); plant(g, lt, { a: { tert: .5 } });
    // обратная стрелка: собственные нужды
    const back_ = eio(seg(lt, t(7) + .3, t(7) + 1.6));
    pipe(g, [[PL.gen[0], PL.gen[1] - 80], [PL.gen[0], 520], [PL.pump[0], 520], [PL.pump[0], PL.pump[1] - 50]].slice(0, 2 + Math.floor(back_ * 2.99)), C.g, 14, lt, { speed: -260, glow: 1, a: back_ > 0 ? 1 : 0 });
    g.restore();
    kinetic(g, 'станции нужно электричество', W / 2, 150, lt, t(7), undefined, { size: 66, align: 'center', color: C.g, spacing: 2 });
  }
  ['насосы', 'вентиляция', 'системы управления'].forEach((w, i) => { const tt = t(9) + i * .8; badge(g, w, 520 + i * 440, 930, eo(seg(lt, tt, tt + .4)), { size: 42, bg: 'rgba(30,60,110,.95)', color: '#fff' }); });
  badge(g, 'несколько % выработки', W / 2, 1030, eo(seg(lt, t(9) + 3.2, t(9) + 3.7)), { size: 44, bg: C.g, color: '#062a14' });
}
function dieselScene(g, lt, s) {
  // lt=0 ↔ T[10]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[10];
  const cut = seg(lt, t(11) + .6, t(11) + 1.0), scram = eo(seg(lt, t(11), t(11) + .5)), dz = seg(lt, t(12), t(12) + .6);
  const c = camAt(lt, [[0, 1500, 950, .58], [t(12) - .3, 1100, 1050, .8]]);
  g.save(); applyCam(g, c);
  plant(g, lt, { a: { grid: 1 - cut * .8, elec: 1 - cut * .8 }, flow: 1 - scram * .85, heat: 1 - scram * .8, rods: scram, primFlow: lt > t(12) ? .6 : 1 - scram * .7, hi: { diesel: dz > 0 ? 1 : 0 }, dieselOn: dz > 0 ? 1 : 0 });
  if (dz > 0) pipe(g, [[PL.diesel[0], PL.diesel[1] - 60], [PL.diesel[0], 1150], [PL.pump[0], 1150], [PL.pump[0], PL.pump[1] + 46]], C.g, 12, lt, { glow: 1, speed: 260, a: dz });
  g.restore();
  caption(g, 'блок кормит сам себя', lt, .2, t(11));
  if (cut > 0) { const [x, y] = w2s(c, 3150, 945); strike(g, x - 60, y - 60, x + 60, y + 60, cut); strike(g, x + 60, y - 60, x - 60, y + 60, cut); txt(g, 'нет сети', x, y + 110, { size: 44, align: 'center', color: C.r, alpha: cut }); }
  if (dz > 0) tag(g, c, PL.diesel[0], PL.diesel[1] - 40, 'резервные дизель-генераторы', lt, t(12), s.d + 1, { dx: -120, dy: -260, color: C.g });
}
window.SEG = {
  img: { fuku: 'assets/img/fuku_workers.jpg' },
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: gridScene },
    { t0: T[6] - .1, type: 'custom', trans: .35, fn: ownScene },
    { t0: T[10] - .1, type: 'custom', trans: .35, fn: dieselScene },
    { t0: T[13] - .1, type: 'photo', src: 'fuku', trans: .35, cam: { from: [1.0, .45, .45, 0], to: [1.3, .4, .4, 0] }, opt: { dark: .15 },
      fx: (g, lt, s) => { badge(g, 'ФУКУСИМА, 2011', W / 2, 130, eo(seg(lt, .3, .8)), { size: 56, bg: C.r, color: '#fff' }); caption(g, 'цунами затопило дизели — цепочка оборвалась', lt, .8, s.d + 1); } },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"switchgear": "assets/img/switchgear.jpg", "trafo": "assets/img/trafo.jpg", "rostov": "assets/img/rostov.jpg", "diesels": "assets/img/diesels.jpg", "lines1": "assets/img/lines1.jpg"});
window.SEG.inserts = [
  { t0: TS['10'][11], t1: TS['10'][12], src: "switchgear", mix: true },
  { t0: TS['10'][1] + 0.1, t1: TS['10'][2], src: "trafo", cap: "трансформатор" },
  { t0: TS['10'][4], t1: TS['10'][6] + -0.2, src: "rostov", cap: "от станции — в сеть" },
  { t0: TS['10'][12] + 0.1, t1: TS['10'][13], src: "diesels", cap: "резервные дизель-генераторы" },
  { t0: TS['10'][6], t1: TS['10'][7], src: "lines1", mix: true }
];
