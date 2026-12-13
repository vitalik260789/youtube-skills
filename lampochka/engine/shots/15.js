// Блок 15 — поколение «три плюс» в мире
(() => {
const T = TS['15'];
// мир: 10 px на градус; lon -170..190, lat 80..-56
const MP = (lo, la) => [(lo + 170) * 10, (80 - la) * 10];
const SITES = [
  // [lon, lat, подпись, группа, время появления (индекс фразы), смещение подписи]
  [39.2, 51.3, 'Нововоронежская', 'vver', 1, [30, -30]], [29.0, 59.9, 'Ленинградская', 'vver', 1, [30, -40]], [26.1, 54.8, 'Беларусь', 'vver', 1, [-230, 10]],
  [33.5, 36.1, 'Турция', 'abroad', 2, [30, 10]], [28.5, 31.0, 'Египет', 'abroad', 2, [-200, 30]], [89.0, 24.1, 'Бангладеш', 'abroad', 2, [-210, -20]], [18.9, 46.6, 'Венгрия', 'abroad', 2, [-120, 50]],
  [112.9, 21.9, 'EPR · Тайшань', 'epr', 4, [30, 30]], [21.4, 61.2, 'Олкилуото-3', 'late', 6, [-250, -30]], [-1.9, 49.5, 'Фламанвиль-3', 'late', 6, [-260, -20]],
  [-81.8, 33.1, 'AP1000 · Вогтль', 'ap', 7, [30, 10]], [121.6, 29.1, 'AP1000 · Саньмэнь', 'ap', 7, [30, -20]],
  [119.4, 25.4, '«Хуалун-1»', 'hl', 8, [30, 60]], [52.2, 23.9, 'APR-1400 · Барака', 'apr', 9, [30, 30]],
];
const COL = { vver: C.g, abroad: C.y, epr: C.b, late: C.r, ap: '#b48cff', hl: '#ff7aa8', apr: '#5fe0d0' };
function mapScene(g, lt, s) {
  g.fillStyle = '#050b17'; g.fillRect(0, 0, W, H); glow(g, W / 2, H / 2, 1100, 'rgba(22,52,95,.6)');
  const [ex, ey] = MP(38, 47), [bx, by] = MP(55, 40), [wx, wy] = MP(20, 25);
  const c = camAt(lt, [[0, ex, ey, 1.6], [T[2] - .2, bx, by, 1.15], [T[3] - .2, wx, wy, .52], [T[7] - .3, wx, wy, .52], [T[10] - .5, wx, wy, .52]]);
  g.save(); applyCam(g, c);
  const r = 3.2;
  g.fillStyle = 'rgba(110,150,210,.42)';
  WORLD_DOTS.forEach(([lo, la]) => { const [x, y] = MP(lo, la); const [sx, sy] = w2s(c, x, y); if (sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) return; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  g.restore();
  SITES.forEach(([lo, la, name, grp, ti, off]) => {
    const t0 = T[ti] + .2; const a = back(seg(lt, t0, t0 + .5)); if (a <= 0) return;
    const [x, y] = w2s(c, ...MP(lo, la)); const col = COL[grp];
    const pulse = (lt - t0) % 1.6 / 1.6;
    g.save(); g.fillStyle = col; g.beginPath(); g.arc(x, y, 12 * Math.max(0, a), 0, 7); g.fill(); g.globalAlpha = 1 - pulse; g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 12 + pulse * 40, 0, 7); g.stroke(); g.restore();
    txt(g, name, x + off[0], y + off[1], { size: 30, color: col, alpha: eo(seg(lt, t0 + .2, t0 + .6)) });
  });
  // заголовки
  kinetic(g, 'ВВЭР-1200', W / 2, 120, lt, .1, T[3] - .2, { size: 80, align: 'center', color: C.g, spacing: 5 });
  txt(g, 'работают', 140, 960, { size: 38, color: C.g, alpha: eo(seg(lt, T[1], T[1] + .4)) * (1 - seg(lt, T[3] - .4, T[3])) });
  txt(g, 'строятся за границей', 140, 1020, { size: 38, color: C.y, alpha: eo(seg(lt, T[2], T[2] + .4)) * (1 - seg(lt, T[3] - .4, T[3])) });
  kinetic(g, 'У ДРУГИХ СТРАН — СВОИ ФЛАГМАНЫ', W / 2, 110, lt, T[3], T[10] - .3, { size: 60, align: 'center', color: C.y, spacing: 3 });
  badge(g, 'опоздание больше 10 лет', 420, 960, eo(seg(lt, T[6] + 1.2, T[6] + 1.6)) * (1 - seg(lt, T[7] - .3, T[7])), { size: 40, bg: C.r, color: '#fff' });
  photoCard(g, IMG.flam, 1540, 780, 460, 260, eo(seg(lt, T[6] + .6, T[6] + 1.1)) * (1 - seg(lt, T[7] - .3, T[7])), 'Фламанвиль, Франция');
  caption(g, 'аварийное охлаждение — без насосов', lt, T[7] + 1.8, T[8], { color: '#d9c4ff' });
  caption(g, '4 блока в Эмиратах', lt, T[9] + 1.2, T[10] - .2, { color: '#5fe0d0' });
  // финал: идея одна
  const fin = ss(seg(lt, T[10] - .3, T[10] + .2));
  if (fin > 0) { g.fillStyle = `rgba(4,10,22,${.82 * fin})`; g.fillRect(0, 0, W, H);
    kinetic(g, 'ПРОЕКТЫ РАЗНЫЕ', W / 2, 300, lt, T[10], undefined, { size: 80, align: 'center', color: C.dim, spacing: 4 });
    kinetic(g, 'ИДЕЯ ОДНА', W / 2, 440, lt, T[11], undefined, { size: 120, align: 'center', color: C.y, spacing: 6 });
    const l1 = eo(seg(lt, T[12], T[12] + .4)), l2 = eo(seg(lt, T[13], T[13] + .4));
    txt(g, 'авария маловероятна — этого мало', W / 2, 620, { size: 50, align: 'center', color: C.dim, alpha: l1 });
    if (l2 > 0) strike(g, W / 2 - 400, 605, W / 2 + 400, 605, l2 * .9, 'rgba(255,77,77,.7)');
    txt(g, 'станция должна справиться сама', W / 2, 740, { size: 62, align: 'center', color: C.g, alpha: l2 });
    txt(g, 'без людей и без электричества', W / 2, 840, { size: 50, align: 'center', alpha: eo(seg(lt, T[14], T[14] + .4)) }); }
}
window.SEG = {
  img: { akk: 'assets/img/akkuyu.jpg', flam: 'assets/img/flamanville.jpg', dab: 'assets/img/eldabaa.jpg', rup: 'assets/img/rooppur.jpg', bel: 'assets/img/belaes.jpg', paks: 'assets/img/paks2.jpg' },
  shots: [{ t0: 0, type: 'custom', trans: 0, fn: mapScene }],
};
})();
// --- вставки живых фото (tools/inserts.py) ---
window.SEG.img = Object.assign(window.SEG.img || {}, {"belaes": "assets/img/belaes.jpg", "taishan": "assets/img/taishan.jpg", "olkiluoto": "assets/img/olkiluoto.jpg", "vogtle": "assets/img/vogtle.jpg", "laes2_04": "assets/img/laes2_04.jpg"});
window.SEG.inserts = [
  { t0: TS['15'][1] + 0.8, t1: TS['15'][2], src: "belaes", card: [1500, 760, 460, 300], cardCap: "Белорусская АЭС — уже работает" },
  { t0: TS['15'][2] + 0.3, t1: TS['15'][3] + 0.3, grid: [["akk", "Аккую, Турция"], ["dab", "Эль-Дабаа, Египет"], ["rup", "Руппур, Бангладеш"], ["paks", "Пакш, Венгрия"]] },
  { t0: TS['15'][4] + 0.1, t1: TS['15'][5] + 0.1, src: "taishan", cap: "Тайшань, Китай — EPR" },
  { t0: TS['15'][6] + 0.1, t1: TS['15'][6] + 2.4, src: "olkiluoto", cap: "Олкилуото, Финляндия" },
  { t0: TS['15'][7] + 0.1, t1: TS['15'][8] + -0.1, src: "vogtle", cap: "Вогтль, США — AP1000", cam: {"from": [1.0, 0.5, 0.82, 0], "to": [1.1, 0.5, 0.8, 0]} },
  { t0: TS['15'][10], t1: TS['15'][14] + 4, src: "laes2_04", mix: true }
];
