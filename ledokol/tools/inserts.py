"""Дописывает в конец engine/shots/NN.js блок вставок живых фото/видео (идемпотентно, по маркеру).
Формат: блок: [(i0, d0, i1, d1, src, подпись), ...] — начало TS[блок][i0]+d0, конец TS[блок][i1]+d1. src с префиксом v: — видео."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
MARK = "// --- вставки живых фото (tools/inserts.py) ---"
P = {
 '01': [(1, .1, 3, -.1, 'v:aurora', ''), (10, .1, 11, .4, 'l50_shadow', 'ледокол давит весом')],
 '02': [(0, .1, 1, 0, 'murmansk_night', 'Мурманск'), (1, 0, 2, 0, 'atomflot', 'база атомных ледоколов'), (4, .2, 5, 0, 'kola_port', 'Кольский залив зимой'), (5, 0, 6, 0, 'yamal_port', ''), (7, 2.2, 8, 0, 'yakutia_launch', 'спуск на воду «Якутии»')],
 '03': [(2, .1, 4, 0, 'l50_bow', ''), (12, 0, 13, 0, 'lenin_bridge', 'ходовой мостик'), (17, .1, 19, 0, 'v:aurora', 'полярная ночь')],
 '04': [(0, .1, 1, .3, 'arktika_old', 'отдают швартовы')],
 '05': [(12, 0, 14, 0, 'elektrichka', 'колёса электрички крутят электромоторы')],
 '07': [(6, 0, 7, 0, 'dosimeter', 'дозиметр')],
 '08': [(11, 0, 12, .3, 'bow_crack', 'лёд трескается под носом')],
 '09': [(5, .3, 6, .5, 'l50_ice', ''), (19, .1, 20, .3, 'ob_pier', 'Обская губа — мелководье'), (20, .3, 21, 1.5, 'taymyr_ice', 'мелкосидящий ледокол «Таймыр»')],
 '10': [(3, 0, 5, 0, 'yamal_ice', '')],
 '11': [(6, 0, 8, 0, 'v:arctic_glint', 'Арктика из космоса'), (12, 0, 13, 0, 'satice', 'морской лёд со спутника')],
 '13': [(0, .1, 2, 0, 'convoy', 'караван во льдах'), (14, 0, 16, 0, 'v:seaice_cycle', 'лёд всё время в движении'), (21, .1, 22, .3, 'ridge1', 'торосы — следы сжатия'), (27, 0, 28, .3, 'ridge2', '')],
 '14': [(1, .1, 2, 1.5, 'beset1', ''), (3, .1, 4, .5, 'beset2', '')],
 '15': [(2, 0, 3, 1.2, 'l50_ice', '')],
 '16': [(1, .1, 2, .2, 'morvokzal', 'морской вокзал Мурманска'), (2, .2, 4, 0, 'lenin', 'атомный ледокол «Ленин»'), (6, 0, 6, 3.4, 'lenin_bridge', 'сейчас это музей')],
}
MIN = 3.0
TS = json.loads((ROOT / "engine/times.js").read_text().split("const TS = ", 1)[1].rsplit(";", 1)[0])
for b, items in P.items():
    f = ROOT / f"engine/shots/{b}.js"; s = f.read_text(encoding="utf-8").split(MARK)[0].rstrip() + "\n"
    imgs, vids, out = {}, {}, []
    for i0, d0, i1, d1, src, cap in items:
        t0, t1 = TS[b][i0] + d0, TS[b][i1] + d1
        if t1 - t0 < MIN: print("коротко, пропуск:", b, src, round(t1 - t0, 1)); continue
        it = dict(t0=round(t0, 2), t1=round(t1, 2))
        if src.startswith("v:"): src = src[2:]; vids[src] = f"assets/vid/{src}.webm"; it.update(src=src, vid=True)
        else: imgs[src] = f"assets/img/{src}.jpg"; it["src"] = src
        if cap: it["cap"] = cap
        out.append(json.dumps(it, ensure_ascii=False))
    s += f"{MARK}\nwindow.SEG.img = Object.assign(window.SEG.img || {{}}, {json.dumps(imgs, ensure_ascii=False)});\nwindow.SEG.vid = Object.assign(window.SEG.vid || {{}}, {json.dumps(vids)});\nwindow.SEG.inserts = (window.SEG.inserts || []).concat([\n  " + ",\n  ".join(out) + "\n]);\n"
    f.write_text(s, encoding="utf-8")
print("ok")
