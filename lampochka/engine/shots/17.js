// Блок 17 — развязка: те самые 72 часа
(() => {
const T = TS['17'];
// пассивные системы поверх схемы станции (мировые координаты)
function passiveOverlay(g, lt, on) {
  // гидроёмкость слева от корпуса
  if (on.ha > 0) { g.save(); g.globalAlpha = on.ha; g.fillStyle = '#8b98ad'; rrect(g, 250, 760, 110, 260, 50); g.fill(); g.fillStyle = 'rgba(60,150,255,.85)'; rrect(g, 262, 860, 86, 150, 36); g.fill();
    pipe(g, [[360, 980], [400, 980]], '#3d9bff', 18, lt, { flow: on.haFlow || 0, speed: 200 }); glow(g, 305, 890, 140, `rgba(60,150,255,${.4 * on.ha})`); g.restore(); }
  // теплообменник СПОТ на куполе
  if (on.spot > 0) { g.save(); g.globalAlpha = on.spot; g.fillStyle = '#9aa9bd'; rrect(g, 560, 100, 200, 46, 10); g.fill();
    pipe(g, [[860, 770], [860, 470], [720, 150]], '#ff6a3d', 14, lt, { speed: 120 }); pipe(g, [[600, 150], [560, 470], [780, 880]], '#3d9bff', 14, lt, { speed: 120 });
    for (let i = 0; i < 6; i++) { const ph = (lt * .6 + i / 6) % 1; glow(g, 600 + i * 30, 90 - ph * 200, 50, `rgba(255,150,80,${.6 * (1 - ph) * on.spot})`); } g.restore(); }
  // рекомбинаторы
  if (on.h2 > 0) { g.save(); g.globalAlpha = on.h2; [[330, 560], [980, 560]].forEach(([x, y]) => { g.fillStyle = '#5b667a'; rrect(g, x - 40, y - 30, 80, 60, 8); g.fill(); g.strokeStyle = C.g; g.lineWidth = 4; g.stroke(); glow(g, x, y, 80, `rgba(61,220,132,${.4 * on.h2})`); }); g.restore(); }
}
function lostScene(g, lt, s) {
  blueprint(g, lt, { glow: '#2a1410' });
  const c = [1500, 760, .48];
  const cut = i => seg(lt, T[3] + i * .7, T[3] + i * .7 + .4);
  g.save(); applyCam(g, c);
  plant(g, lt, { a: { grid: 1 - cut(0) * .8 }, dieselOn: cut(1) > 0 ? 0 : 1, dieselA: 1 });
  g.restore();
  drawTimer(g, lt, .2, W / 2, 140, 110, 0);
  txt(g, 'станция потеряла всё', W / 2, 1000, { size: 50, align: 'center', alpha: eo(seg(lt, T[2], T[2] + .4)) });
  const marks = [[w2s(c, 3150, 945), 'сеть'], [w2s(c, PL.diesel[0], PL.diesel[1] - 30), 'дизели'], [[1700, 420], 'связь']];
  marks.forEach(([[x, y], w], i) => { const a = cut(i); if (a <= 0) return; strike(g, x - 50, y - 50, x + 50, y + 50, a); strike(g, x + 50, y - 50, x - 50, y + 50, a); txt(g, w, x, y + 100, { size: 40, align: 'center', color: C.r, alpha: a }); });
  const na = eo(seg(lt, T[4], T[4] + .4)); if (na > 0) { person(g, 240, 1000, 200, '#ffd27a'); strike(g, 160, 780, 320, 1000, na); txt(g, 'никто ничего не делает', 240, 1050, { size: 34, align: 'center', color: C.r, alpha: na }); }
  if (lt > T[5]) kinetic(g, 'ЧТО БУДЕТ?', W / 2, 560, lt, T[5], undefined, { size: 140, align: 'center', color: '#fff', spacing: 6 });
}
function stepsScene(g, lt, s) {
  // lt=0 ↔ T[6]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[6];
  const scram = eio(seg(lt, t(8), t(8) + 1.2));
  const pumpsStop = seg(lt, t(13), t(13) + 1.5);
  const heat = lerp(1, .35, scram) * lerp(1, .55, seg(lt, t(17), t(19) + 3));
  const c = camAt(lt, [[0, 650, 860, .95], [t(12), 650, 860, 1.05]]);
  g.save(); applyCam(g, c);
  plant(g, lt, { dark: 0, a: { grid: .25, elec: .25, sec: .45, feed: .45, tert: .45 }, flow: lerp(1, .15, scram), rods: scram, heat, primFlow: lerp(1, .35, pumpsStop), dieselOn: 0 });
  if (lt > t(14)) { const a = eo(seg(lt, t(14), t(14) + .5)); // естественная циркуляция
    for (let i = 0; i < 3; i++) { const ph = (lt * .5 + i / 3) % 1; arrow(g, 510, 900 - ph * 140, 510, 840 - ph * 140, a, C.o, 8); arrow(g, 760, 960 + ph * 120, 760, 1020 + ph * 120, a, '#7cc4ff', 8); } }
  passiveOverlay(g, lt, { spot: eo(seg(lt, t(19), t(19) + .6)), ha: 0, h2: 0 });
  g.restore();
  // этапы
  [['ПЕРВЫЕ СЕКУНДЫ', t(7)], ['ПЕРВЫЕ МИНУТЫ', t(12)], ['ЧАСЫ И СУТКИ', t(17)]].forEach(([w, t0], i) => { const a = eo(seg(lt, t0, t0 + .4)); if (a <= 0) return; const cur = i === 2 || lt < [t(12), t(17)][i];
    badge(g, w, 380 + i * 580, 100, a * (cur ? 1 : .45), { size: 40, bg: cur ? C.y : 'rgba(60,80,110,.9)', color: cur ? '#1a1300' : '#cfd8e8' }); });
  // мощность
  const mx = 1650, my = 300, mh = 520, pw = lerp(1, .07, eio(seg(lt, t(10), t(10) + .8))) * lerp(1, .4, seg(lt, t(18), t(19) + 3));
  if (lt > t(9) - .5) { const a = eo(seg(lt, t(9) - .5, t(9))); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(140,180,230,.12)'; rrect(g, mx, my, 100, mh, 14); g.fill();
    g.fillStyle = pw > .5 ? C.o : C.y; rrect(g, mx, my + mh * (1 - pw), 100, mh * pw, 14); g.fill(); g.restore();
    txt(g, Math.round(pw * 100) + ' %', mx + 50, my - 24, { size: 48, align: 'center', color: C.y, alpha: a }); txt(g, 'мощность', mx + 50, my + mh + 50, { size: 32, align: 'center', alpha: a }); }
  caption(g, 'стержни упали — цепная реакция погасла', lt, t(8) + .4, t(10) + .2);
  caption(g, 'это уже остаточное тепло', lt, t(11), t(12));
  caption(g, 'насосы встали — но вода движется сама', lt, t(13), t(16));
  badge(g, 'ЕСТЕСТВЕННАЯ ЦИРКУЛЯЦИЯ', W / 2 - 200, 1000, eo(seg(lt, t(16), t(16) + .4)) * (1 - seg(lt, t(17) - .2, t(17))), { size: 48, bg: C.o, color: '#1a0a00' });
  caption(g, 'тепла всё меньше — пассивные системы уносят его', lt, t(18), t(20));
  badge(g, 'без тока и без команды', W / 2 - 200, 1000, eo(seg(lt, t(20), t(20) + .4)), { size: 48, bg: C.g, color: '#062a14' });
}
function passiveScene(g, lt, s) {
  // lt=0 ↔ T[21]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[21];
  const c = [650, 560, .8];
  g.save(); applyCam(g, c);
  plant(g, lt, { dark: 0, a: { grid: .2, elec: .2, sec: .35, feed: .35, tert: .35 }, flow: .15, rods: 1, heat: .25, primFlow: .3, dieselOn: 0 });
  g.fillStyle = 'rgba(2,6,14,.35)'; g.fillRect(-2000, -800, 7400, 3200);
  passiveOverlay(g, lt, { ha: eo(seg(lt, t(22), t(22) + .5)), haFlow: seg(lt, t(22) + .8, t(22) + 1), spot: eo(seg(lt, t(23), t(23) + .5)), h2: eo(seg(lt, t(24), t(24) + .5)) });
  g.restore();
  kinetic(g, 'ЧТО РАБОТАЕТ?', W / 2, 110, lt, .05, undefined, { size: 70, align: 'center', color: C.y, spacing: 4 });
  tag(g, c, 305, 860, 'гидроёмкости: вода с бором', lt, t(22) + .3, s.d + 1, { dx: -60, dy: 170, color: '#7cc4ff' });
  tag(g, c, 660, 123, 'пассивный отвод тепла', lt, t(23) + .3, s.d + 1, { dx: 300, dy: 40, color: C.o });
  tag(g, c, 980, 560, 'рекомбинаторы водорода', lt, t(24) + .3, s.d + 1, { dx: 240, dy: 120, color: C.g });
  const na = eo(seg(lt, t(25), t(25) + .4)); if (na > 0) { g.fillStyle = `rgba(4,10,22,${.55 * na})`; g.fillRect(0, 0, W, H);
    iconSocket(g, 760, 560, 90); person(g, 1160, 660, 220, '#ffd27a'); strike(g, 650, 450, 870, 670, na); strike(g, 1060, 430, 1260, 670, na);
    txt(g, 'не нужны ни розетка, ни человек', W / 2, 820, { size: 56, align: 'center', alpha: na }); }
}
function finalScene(g, lt, s) {
  // lt=0 ↔ T[26]
  blueprint(g, lt, { glow: '#2a2a10' });
  const t = i => T[i] - T[26];
  drawTimer(g, lt, .1, W / 2, 300, 150, 0);
  txt(g, 'минимум', W / 2, 520, { size: 44, align: 'center', color: C.dim, alpha: eo(seg(lt, .5, .9)) });
  txt(g, 'без электричества и без действий персонала', W / 2, 600, { size: 46, align: 'center', alpha: eo(seg(lt, t(27), t(27) + .4)) });
  kinetic(g, 'ТРОЕ СУТОК!', W / 2, 760, lt, t(28), undefined, { size: 120, align: 'center', color: C.y, spacing: 6 });
  const tr = eo(seg(lt, t(29), t(29) + .5));
  if (tr > 0) ['передвижные дизели', 'вода', 'люди'].forEach((w, i) => badge(g, w, 520 + i * 440, 920, eo(seg(lt, t(29) + i * .6, t(29) + i * .6 + .4)), { size: 42, bg: 'rgba(30,60,110,.95)', color: '#fff' }));
  if (lt > t(30)) { g.fillStyle = `rgba(4,10,22,${.85 * ss(seg(lt, t(30), t(30) + .4))})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'ЭТО НЕ ФУКУСИМА', W / 2, H / 2 + 40, lt, t(30) + .3, undefined, { size: 140, align: 'center', color: '#fff', spacing: 6 }); }
}
window.SEG = {
  img: {},
  shots: [
    { t0: 0, type: 'custom', trans: 0, fn: lostScene },
    { t0: T[6] - .1, type: 'custom', trans: .35, fn: stepsScene },
    { t0: T[21] - .1, type: 'custom', trans: .35, fn: passiveScene },
    { t0: T[26] - .1, type: 'custom', trans: .35, fn: finalScene },
  ],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"bshu_ru": "assets/img/bshu_ru.jpg", "npp_night": "assets/img/npp_night.jpg", "laes2_01": "assets/img/laes2_01.jpg", "kola_vver440": "assets/img/kola_vver440.jpg", "beloyarsk2": "assets/img/beloyarsk2.jpg", "switchgear": "assets/img/switchgear.jpg", "mobile_diesel": "assets/img/mobile_diesel.jpg"});
window.SEG.inserts = [
  { t0: TS['17'][21], t1: TS['17'][22], src: "bshu_ru", mix: true },
  { t0: TS['17'][5], t1: TS['17'][6], src: "npp_night", mix: true },
  { t0: TS['17'][26], t1: TS['17'][29], src: "laes2_01", mix: true },
  { t0: TS['17'][30], t1: TS['17'][30] + 4, src: "kola_vver440", mix: true },
  { t0: TS['17'][0] + 0.1, t1: TS['17'][1], src: "beloyarsk2" },
  { t0: TS['17'][1] + 0.1, t1: TS['17'][2] + 0.6, src: "switchgear" },
  { t0: TS['17'][29] + 0.1, t1: TS['17'][30], src: "mobile_diesel", cap: "передвижные дизель-генераторы" }
];
