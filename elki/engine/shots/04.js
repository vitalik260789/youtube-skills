// Блок 04 — мегаватт в чайниках; ватт и киловатт-час
(() => {
const T = TS['04'];
const r = (i, b) => T[i] - T[b];
function kettles(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 0);
  if (lt < t(3)) { kinetic(g, '1 100 МВт', W / 2, 520, lt, t(1), undefined, { size: 200, align: 'center', color: C.y, spacing: 6 });
    txt(g, 'это много или мало?', W / 2, 660, { size: 56, align: 'center', alpha: eo(seg(lt, t(2), t(2) + .4)) }); return; }
  // один чайник
  const one = eo(seg(lt, t(4), t(4) + .5)), many = eio(seg(lt, t(9), t(10) + .6));
  if (many < 1) { g.save(); g.globalAlpha = 1 - many; kettle(g, W / 2, 560, lerp(260, 120, many) * one, lt > t(5) ? 1 : 0, lt);
    badge(g, '≈ 2 000 Вт = 2 кВт', W / 2, 860, eo(seg(lt, t(5), t(5) + .4)), { size: 54 });
    txt(g, 'один из самых прожорливых приборов дома', W / 2, 200, { size: 46, align: 'center', color: C.dim, alpha: eo(seg(lt, t(7), t(7) + .4)) });
    if (lt > t(8)) badge(g, '1 МВт = 1 000 кВт', W / 2, 300, eo(seg(lt, t(8), t(8) + .4)), { size: 50, bg: 'rgba(40,60,90,.95)', color: '#fff' });
    g.restore(); }
  if (lt > t(9)) { // ряды чайников
    const n = Math.floor(lerp(1, 500, eo(seg(lt, t(9), t(9) + 2.5)))), cols = 25, sz = 52;
    for (let i = 0; i < n; i++) { const x = 140 + (i % cols) * 68, y = 260 + Math.floor(i / cols) * 36; kettle(g, x, y, sz * .55, 0, lt); }
    g.fillStyle = `rgba(4,10,22,${.55 * seg(lt, t(10), t(10) + .4)})`; g.fillRect(0, 0, W, H);
    badge(g, '1 МВт = 500 чайников', W / 2, 140, eo(seg(lt, t(9) + .3, t(9) + .7)) * (1 - seg(lt, t(10), t(10) + .3)), { size: 50 });
    if (lt > t(10)) { bigNum(g, W / 2, 600, 550000, lt, t(10), { size: 190, dur: 1.6 }); txt(g, 'чайников кипят одновременно', W / 2, 720, { size: 60, align: 'center', alpha: eo(seg(lt, t(10) + .6, t(10) + 1)) });
      txt(g, 'и так круглые сутки', W / 2, 810, { size: 48, align: 'center', color: C.dim, alpha: eo(seg(lt, t(11) + 1, t(11) + 1.4)) }); }
  }
}
function kwh(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 13);
  kinetic(g, 'ВАТТ  И  КИЛОВАТТ-ЧАС', W / 2, 170, lt, t(14), undefined, { size: 76, align: 'center', color: C.y, spacing: 4 });
  card(g, 520, 470, 760, 300, eo(seg(lt, t(15), t(15) + .4)), {}, g2 => { ltxt(g2, 'Вт', 0, -70, 90, C.b, 700); ltxt(g2, 'как сильно прибор тянет', 0, 30, 40); ltxt(g2, 'прямо сейчас', 0, 85, 40, C.dim); });
  card(g, 1400, 470, 760, 300, eo(seg(lt, t(16), t(16) + .4)), {}, g2 => { ltxt(g2, 'кВт·ч', 0, -70, 90, C.y, 700); ltxt(g2, 'сколько он съел', 0, 30, 40); ltxt(g2, 'за время', 0, 85, 40, C.dim); });
  const ka = eo(seg(lt, t(18), t(18) + .5));
  if (ka > 0) { g.save(); g.globalAlpha = ka; kettle(g, 640, 860, 110, 1, lt);
    // часы на полчаса
    const cx = 960, cy = 840, p = clamp(seg(lt, t(18) + .4, t(18) + 2.4)) * .5; g.strokeStyle = '#c9d4e6'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, 80, 0, 7); g.stroke();
    g.fillStyle = 'rgba(255,200,61,.35)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 74, -Math.PI / 2, -Math.PI / 2 + p * 2 * Math.PI); g.fill();
    ltxt(g, '30 мин', cx, cy + 120, 34, C.dim, 500);
    ltxt(g, '= 1 кВт·ч', 1340, 850, 90, C.y, 700); g.restore(); }
  if (lt > t(19)) badge(g, 'именно кВт·ч приходят в квитанции', W / 2, 1020, eo(seg(lt, t(19), t(19) + .4)) * (1 - seg(lt, t(20), t(20) + .3)), { size: 40, bg: 'rgba(40,60,90,.95)', color: '#fff' });
  if (lt > t(21)) badge(g, 'запомнили: чайник полчаса = 1 кВт·ч', W / 2, 1020, eo(seg(lt, t(21), t(21) + .4)), { size: 44 });
}
window.SEG = { img: { kettle: 'assets/img/kettle.jpg' }, shots: [
  { t0: 0, type: 'custom', trans: .35, fn: kettles },
  { t0: T[13], type: 'custom', trans: .35, fn: kwh },
], inserts: [{ t0: T[3] + .2, t1: Math.max(T[5], T[3] + 3.4), src: 'kettle', fit: true, cap: 'обычный электрочайник' }] };
})();
