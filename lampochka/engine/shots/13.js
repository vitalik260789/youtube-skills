// Блок 13 — кто всем этим управляет
(() => {
const T = TS['13'];
function iconGear(g, x, y, r, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = '#9aa9bd';
  g.beginPath(); for (let i = 0; i < 16; i++) { const rr = i % 2 ? r : r * 1.25; const an = i * Math.PI / 8; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.closePath(); g.fill();
  g.fillStyle = '#0d1a30'; g.beginPath(); g.arc(0, 0, r * .4, 0, 7); g.fill(); g.restore(); }
function autoScene(g, lt) {
  // lt=0 ↔ T[2]
  blueprint(g, lt, { glow: '#13305a' });
  const t = i => T[i] - T[2];
  const a1 = eo(seg(lt, 0, .4)), a2 = eo(seg(lt, t(3), t(3) + .4));
  g.save(); g.globalAlpha = a1; iconGear(g, 560, 500, 130, lt * .8); iconGear(g, 740, 380, 80, -lt * 1.3); g.restore();
  txt(g, 'АВТОМАТИКА', 620, 760, { size: 70, align: 'center', color: '#7cc4ff', alpha: a1 }); txt(g, 'рутина', 620, 840, { size: 46, align: 'center', color: C.dim, alpha: a1 });
  if (a2 > 0) { g.save(); g.globalAlpha = a2; person(g, 1300, 640, 300, '#ffd27a'); g.restore();
    // «глаз»-внимание
    g.save(); g.globalAlpha = a2; g.strokeStyle = C.y; g.lineWidth = 5; g.beginPath(); g.ellipse(1300, 280, 80, 40, 0, 0, 7); g.stroke(); g.fillStyle = C.y; g.beginPath(); g.arc(1300, 280, 18, 0, 7); g.fill(); g.restore();
    txt(g, 'ЛЮДИ', 1300, 760, { size: 70, align: 'center', color: C.y, alpha: a2 }); txt(g, 'следят и решают', 1300, 840, { size: 46, align: 'center', color: C.dim, alpha: a2 }); }
}
function backupScene(g, lt, s) {
  blueprint(g, lt, { glow: '#2a1410' });
  const a = eo(seg(lt, 0, .4));
  const room = (x, name, col) => { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(14,32,60,.92)'; rrect(g, x - 300, 330, 600, 420, 24); g.fill(); g.strokeStyle = col; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#2b3a55'; for (let i = 0; i < 5; i++) rrect(g, x - 250 + i * 104, 420, 88, 150, 8), g.fill(); g.fillStyle = '#5b6b86'; rrect(g, x - 260, 620, 520, 60, 10); g.fill(); g.restore();
    txt(g, name, x, 290, { size: 44, align: 'center', color: col, alpha: a }); };
  room(560, 'основной щит', C.r); room(1360, 'резервный щит', C.g);
  const fire = eo(seg(lt, 1.2, 1.8));
  if (fire > 0) { for (let i = 0; i < 9; i++) { const ph = (lt * 1.6 + i / 9) % 1; glow(g, 400 + (i * 47) % 330, 680 - ph * 300, 90 * (1 - ph) + 20, `rgba(255,${120 + 80 * (1 - ph)},40,${.8 * fire * (1 - ph)})`); }
    g.fillStyle = `rgba(40,40,45,${.4 * fire})`; rrect(g, 260, 330, 600, 420, 24); g.fill(); }
  const go = eio(seg(lt, 3.0, 4.2)); if (go > 0) { arrow(g, 880, 540, lerp(880, 1040, go), 540, go, C.g, 10); person(g, lerp(700, 1300, go), 780, 140, '#ffd27a'); }
  badge(g, 'заглушить и остудить', 1360, 880, eo(seg(lt, 4.6, 5.1)), { size: 46, bg: C.g, color: '#062a14' });
}
window.SEG = {
  img: { ctrl: 'assets/img/ctrl_panel.jpg', sim: 'assets/img/simulator.jpg' },
  shots: [
    { t0: 0, type: 'photo', src: 'ctrl', trans: 0, cam: { from: [1.0, .5, .5, 0], to: [1.2, .45, .45, 0] }, opt: { dark: .15 }, chapter: ['БЛОЧНЫЙ ЩИТ', 'отсюда управляют блоком', 4.5],
      fx: (g, lt) => ['реактор', 'турбина', 'электрика'].forEach((w, i) => { const tt = T[1] + 3.2 + i * .7; badge(g, w, 560 + i * 400, 140, eo(seg(lt, tt, tt + .4)), { size: 44 }); }) },
    { t0: T[2] - .1, type: 'custom', trans: .35, fn: autoScene },
    { t0: T[4] - .1, type: 'photo', src: 'sim', trans: .35, cam: { from: [1.0, .5, .5, 0], to: [1.22, .55, .45, 0] }, opt: { dark: .12 },
      fx: (g, lt, s) => { badge(g, 'ТРЕНАЖЁР', W / 2, 130, eo(seg(lt, .3, .7)), { size: 60 }); caption(g, 'точная копия щита: любая авария — и ничего не будет', lt, T[5] - T[4], s.d + 1, { size: 40 }); } },
    { t0: T[6] - .1, type: 'custom', trans: .35, fn: backupScene },
  ],
};
})();
