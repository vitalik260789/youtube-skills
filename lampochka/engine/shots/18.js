// Блок 18 — финал
(() => {
const T = TS['18'];
function finalScene(g, lt, s) {
  photoBg(g, 'dusk', lt, s.d + 1, { from: [1.05, .5, .45, 0], to: [1.18, .5, .4, 0] }, { dark: .45 });
  // путь: таблетка → розетка
  const ra = eo(seg(lt, .1, .6)) * (1 - seg(lt, T[2] - .4, T[2]));
  if (ra > 0) { const xs = [460, 710, 960, 1210, 1460];
    xs.forEach((x, i) => { const a = back(seg(lt, .1 + i * .35, .6 + i * .35)) * ra; if (a <= 0) return; g.save(); g.translate(x, 470); g.scale(a, a);
      g.fillStyle = 'rgba(14,32,60,.92)'; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,200,61,.7)'; g.lineWidth = 3; g.stroke();
      [() => iconPellet(g, 0, 0, 30), () => iconReactor(g, 0, 0, 38), () => iconTurbine(g, 0, 0, 40, lt * 3), () => iconPylon(g, 0, 0, 40), () => iconSocket(g, 0, 0, 34)][i](); g.restore();
      if (i < 4) arrow(g, x + 90, 470, x + 160, 470, a, 'rgba(255,200,61,.8)', 5); });
    txt(g, 'от таблетки урана до вашей розетки', W / 2, 650, { size: 52, align: 'center', alpha: ra });
    txt(g, 'и все слои защиты по дороге', W / 2, 730, { size: 44, align: 'center', color: C.y, alpha: eo(seg(lt, T[1], T[1] + .4)) * ra }); }
  // вопрос
  const qa = eo(seg(lt, T[2], T[2] + .5));
  if (qa > 0) { kinetic(g, 'КАКУЮ АЭС', W / 2, 360, lt, T[2], undefined, { size: 120, align: 'center', color: '#fff', spacing: 6 });
    kinetic(g, 'РАЗОБРАТЬ СЛЕДУЮЩЕЙ?', W / 2, 500, lt, T[2] + .5, undefined, { size: 100, align: 'center', color: C.y, spacing: 5 });
    txt(g, 'пишите в комментариях', W / 2, 600, { size: 46, align: 'center', alpha: eo(seg(lt, T[2] + 1.2, T[2] + 1.6)) });
    txt(g, 'самый популярный вариант — следующий ролик', W / 2, 670, { size: 40, align: 'center', color: C.dim, alpha: eo(seg(lt, T[3], T[3] + .4)) }); }
  // подписка и лайк
  const sa = eo(seg(lt, T[4], T[4] + .5));
  if (sa > 0) { const click = T[4] + 1.6, done = lt > click;
    g.save(); g.globalAlpha = sa; g.translate(W / 2 - 220, 850); const sc = lt > click && lt < click + .18 ? .94 : 1; g.scale(sc, sc);
    g.fillStyle = done ? '#3a4458' : '#e8312f'; rrect(g, -230, -46, 460, 92, 46); g.fill(); ltxt(g, done ? 'ВЫ ПОДПИСАНЫ ✓' : 'ПОДПИСАТЬСЯ', 0, 2, 42, '#fff', 700); g.restore();
    const like = T[4] + 2.6, lk = lt > like; g.save(); g.globalAlpha = sa; g.translate(W / 2 + 260, 850); const ls = lt > like && lt < like + .25 ? 1.2 : 1; g.scale(ls, ls);
    g.fillStyle = lk ? C.y : 'rgba(14,32,60,.92)'; rrect(g, -110, -46, 220, 92, 46); g.fill(); ltxt(g, '👍 ЛАЙК', 0, 2, 40, lk ? '#1a1300' : '#fff', 700); g.restore();
  }
  if (lt > T[5]) { g.fillStyle = `rgba(4,10,22,${.75 * ss(seg(lt, T[5], T[5] + .5))})`; g.fillRect(0, 0, W, H);
    iconBulb(g, W / 2 - 330, H / 2 - 40, 110, eo(seg(lt, T[5] + .2, T[5] + .6)));
    kinetic(g, 'ДО ВСТРЕЧИ!', W / 2 + 90, H / 2 + 20, lt, T[5] + .1, undefined, { size: 130, align: 'center', color: '#fff3d0', spacing: 6 });
    txt(g, 'канал «Лампочка»', W / 2 + 90, H / 2 + 120, { size: 44, align: 'center', color: C.y, alpha: eo(seg(lt, T[5] + .6, T[5] + 1)) }); }
}
window.SEG = { img: { dusk: 'assets/img/doel_dusk.jpg' }, shots: [{ t0: 0, type: 'custom', trans: 0, fn: finalScene }] };
})();
