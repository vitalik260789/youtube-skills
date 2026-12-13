// Блок 01 — хук + интро канала (21.5 с)
window.SEG = {
  img: { laes: 'assets/img/laes2_01.jpg', fuku: 'assets/img/fukushima_dg.jpg', nv: 'assets/img/nvaes_both.jpg' },
  shots: [
    { t0: 0, type: 'blackout', src: 'laes', cut: 2.6, trans: 0,
      cam: { from: [1.05, .32, .62, 0], to: [1.32, .3, .7, -1] }, credit: 'Фото: Екатерина Борисова, CC BY-SA 4.0, Wikimedia Commons',
      fx: (g, lt) => { kinetic(g, 'БЕЗ ЭЛЕКТРИЧЕСТВА', W / 2, H - 150, lt, 2.75, 3.75, { size: 64, align: 'center', color: '#ff8a8a', spacing: 4 }); } },
    { t0: 3.6, type: 'text', trans: .15, glow: '#3a0d10',
      lines: [{ s: 'ВООБЩЕ ВСЁ.', t0: .05, size: 150, color: C.r, spacing: 8 }] },
    { t0: 4.7, type: 'photo', src: 'fuku', trans: .25, cam: { from: [1.0, .4, .45, 0], to: [1.25, .4, .35, 0] },
      opt: { filter: 'contrast(1.15) saturate(.6)', tint: 'rgba(255,40,30,.55)' },
      credit: 'Фото: DigitalGlobe, CC BY-SA 3.0, Wikimedia Commons',
      labels: [{ u: .4, v: .28, text: 'Фукусима-1, март 2011', t0: .6, dx: 160, dy: -60 }] },
    { t0: 7.6, type: 'text', trans: .2, lines: [{ s: 'А вот и нет.', t0: .03, size: 130, color: C.g }] },
    { t0: 8.45, type: 'photo', src: 'nv', trans: .35, cam: { from: [1.0, .4, .6, 0], to: [1.55, .42, .6, 0] },
      credit: 'Фото: Сергей Дорохов, CC BY 3.0, Wikimedia Commons',
      labels: [{ u: .42, v: .6, text: 'ВВЭР-1200', t0: .5, t1: 3, dx: 150, dy: -110 }],
      fx: (g, lt) => {
        g.fillStyle = `rgba(4,10,22,${.45 * ss(seg(lt, 2.6, 3.2))})`; g.fillRect(0, 0, W, H);
        drawTimer(g, lt, 2.9, W / 2, H / 2 - 30, 150, 2500);
        txt(g, 'охлаждение без тока и без людей', W / 2, H / 2 + 120, { size: 40, align: 'center', color: C.dim, alpha: eo(seg(lt, 3.6, 4.1)) });
      } },
    { t0: 14.7, type: 'text', trans: .2, lines: [{ s: 'Как?', t0: .03, size: 170, color: C.y }] },
    { t0: 16.1, type: 'channel', trans: .3, k: { on: .15, title: .4, sub: 1.5, click: 3.0, go: 4.0 } },
  ],
};
