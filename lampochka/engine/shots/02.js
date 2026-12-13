// Блок 02 — что будет в ролике (29.5 с)
window.SEG = {
  img: { nv: 'assets/img/nvaes_both.jpg', ct: 'assets/img/nvaes2_ct.jpg', u12: 'assets/img/nvaes2_units12.jpg', laes4: 'assets/img/laes2_04.jpg' },
  shots: [
    { t0: 0, type: 'photo', src: 'laes4', trans: .3, cam: { from: [1.15, .36, .7, 0], to: [1.0, .4, .55, 0] },
      credit: 'Фото: Екатерина Борисова, CC BY-SA 4.0, Wikimedia Commons',
      fx: (g, lt) => { kinetic(g, 'ВЕСЬ ПУТЬ', W / 2, 220, lt, 3.3, 5.3, { size: 110, align: 'center', spacing: 10 }); } },
    { t0: 5.1, type: 'route', trans: .35, k: { start: .1, step: .62 } },
    { t0: 8.55, type: 'chips', bg: 'u12', trans: .35, cam: { from: [1.1, .5, .4, 0], to: [1.2, .5, .4, 0] },
      items: [{ s: 'Реактор', t: .05 }, { s: 'Три контура', t: .75 }, { s: 'Турбина', t: 1.75 },
              { s: 'Пуск блока', t: 2.6, color: C.g }, { s: 'Защита', t: 3.7, color: C.g }] },
    { t0: 13.55, type: 'custom', trans: .3, fn: (g, lt, s) => {
        blueprint(g, lt, { glow: '#3a1a10' });
        kinetic(g, '3 МИФА ПРО АЭС', W / 2, 300, lt, .05, undefined, { size: 96, align: 'center', color: C.y, spacing: 6 });
        const lab = ['радиация', 'взрыв как бомба', 'отходы'];
        for (let i = 0; i < 3; i++) {
          const a = back(seg(lt, .7 + i * .35, 1.2 + i * .35)); if (a <= 0) continue;
          const x = W / 2 + (i - 1) * 520, y = 620;
          g.save(); g.translate(x, y); g.rotate((i - 1) * .04); g.scale(a, a);
          g.fillStyle = 'rgba(14,26,48,.95)'; rrect(g, -220, -150, 440, 300, 24); g.fill();
          g.strokeStyle = 'rgba(255,77,77,.7)'; g.lineWidth = 3; g.stroke();
          g.font = font(110, 700); g.fillStyle = C.r; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 0, -40);
          g.font = font(40, 600); g.fillStyle = C.ink; g.fillText(lab[i], 0, 80); g.restore();
        }
      } },
    { t0: 16.85, type: 'photo', src: 'ct', trans: .4, cam: { from: [1.0, .5, .45, 0], to: [1.18, .5, .4, 0] },
      opt: { dark: .55, filter: 'blur(2px) saturate(.6)' }, credit: 'Фото: Hullernuc, CC BY-SA 3.0, Wikimedia Commons',
      fx: (g, lt) => {
        kinetic(g, 'ВВЭР-1200', W / 2, 520, lt, .1, undefined, { size: 200, align: 'center', color: '#fff', spacing: 10 });
        const a = eo(seg(lt, 3.2, 3.7));
        if (a > 0) { g.save(); g.globalAlpha = a; g.translate(W / 2, 680); g.fillStyle = C.y; rrect(g, -260, -50, 520, 100, 50); g.fill();
          g.font = font(54, 700); g.fillStyle = '#1a1300'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ПОКОЛЕНИЕ III+', 0, 3); g.restore(); }
        txt(g, 'самый массовый российский проект', W / 2, 800, { size: 38, align: 'center', color: C.dim, alpha: eo(seg(lt, 3.7, 4.2)) });
      } },
    { t0: 23.45, type: 'photo', src: 'u12', trans: .4, cam: { from: [1.0, .48, .4, 0], to: [1.3, .48, .38, 0] },
      credit: 'Фото: Hullernuc, CC BY-SA 3.0, Wikimedia Commons',
      labels: [{ u: .48, v: .38, text: 'Нововоронежская АЭС-2, блок 6 (стройка)', t0: .6, dx: 140, dy: -120 }],
      fx: (g, lt) => {
        const a = back(seg(lt, 3.6, 4.2)); if (a <= 0) return;
        g.save(); g.translate(300, H - 230); g.scale(a, a); g.fillStyle = 'rgba(6,14,28,.85)'; rrect(g, -190, -80, 380, 160, 20); g.fill();
        g.strokeStyle = C.y; g.lineWidth = 3; g.stroke(); g.font = font(100, 700); g.fillStyle = C.y; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('2016', 0, -4); g.font = font(26, 500); g.fillStyle = C.ink; g.fillText('первый ток', 0, 56); g.restore();
      } },
  ],
};
