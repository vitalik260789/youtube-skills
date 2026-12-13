// Блок 11 — расчёт 3: что блок делает за одни сутки
(() => {
const T = TS['11'];
const r = (i, b) => T[i] - T[b];
function day(g, lt, s) {
  blueprint(g, lt, { glow: '#13305a', vx: 0, vy: 0 });
  const t = i => r(i, 0);
  badge(g, 'РАСЧЁТ №3 · одни сутки работы блока', W / 2, 110, eo(seg(lt, .05, .5)), { size: 44 });
  // циферблат 24 ч
  const cx = 380, cy = 560, p = clamp(seg(lt, t(1), t(1) + 3));
  g.strokeStyle = '#c9d4e6'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, 200, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,200,61,.3)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 190, -Math.PI / 2, -Math.PI / 2 + p * 2 * Math.PI); g.fill();
  ltxt(g, '24 ч', cx, cy, 80, '#fff', 700);
  formula(g, [['1 100 МВт', t(1)], ['× 24 ч', t(1) + .4, C.dim]], 1250, 380, lt, 64);
  if (lt > t(1)) bigNum(g, 1250, 520, 26400000, lt, t(1) + 1, { size: 110, unit: ' кВт·ч', dur: 1.5 });
  if (lt > t(2)) formula(g, [['÷ 1,8 кВт·ч', t(2), '#8fd0ff'], ['на ёлку за сезон', t(2) + .3, C.dim]], 1250, 640, lt, 56);
  if (lt > t(4)) { g.fillStyle = `rgba(7,16,32,${eo(seg(lt, t(4), t(4) + .4))})`; g.fillRect(0, 0, W, H);
    treeField(g, 120, 640, 1680, 400, 48, 11, eo(seg(lt, t(4), t(5) + 2)), lt, { dots: true, seed: 11 });
    bigNum(g, W / 2, 440, 14700000, lt, t(4), { size: 170, dur: 1.5 }); txt(g, 'ёлок на весь праздник', W / 2, 540, { size: 56, align: 'center', color: C.y, alpha: eo(seg(lt, t(4) + .5, t(4) + .9)) }); }
  if (lt > t(6)) caption(g, 'на электричестве всего за одни сутки', lt, t(6), s.d + 1, { y: 250, size: 48 });
}
window.SEG = { img: {}, shots: [{ t0: 0, type: 'custom', trans: .3, fn: day }] };
})();
