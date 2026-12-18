"""Дописывает в конец engine/shots/NN.js блок вставок живых фото/видео (идемпотентно, по маркеру).
Формат: блок: [(i0, d0, i1, d1, src, подпись), ...] — начало TS[блок][i0]+d0, конец TS[блок][i1]+d1. src с префиксом v: — видео."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
MARK = "// --- вставки живых фото (tools/inserts.py) ---"
P = {
 '01': [(1, .1, 3, -.1, 'v:aurora', ''), (4, 0, 5, 0, 'v:px_icefield', ''), (6, 0, 7, -.2, 'px_gas_tanker', 'газовоз'),
        (10, .1, 11, .4, 'l50_shadow', 'ледокол давит весом'), (17, 0, 19, 1.8, 'v:px_packice', '')],
 '02': [(0, .1, 1, 0, 'murmansk_night', 'Мурманск'), (1, 0, 2, 0, 'atomflot', 'база атомных ледоколов'), (4, .2, 5, 0, 'kola_port', 'Кольский залив зимой'), (5, 0, 6, 0, 'yamal_port', ''), (7, 2.2, 8, 0, 'yakutia_launch', 'спуск на воду «Якутии»')],
 '03': [(2, .1, 4, 0, 'l50_bow', ''), (4, 0, 5, 0, 'v:px_brokenice', ''), (7, 0, 8, 0, 'px_sauna', 'баня'), (8, 0, 10, 0, 'px_pool', 'бассейн'),
        (12, 0, 13, 0, 'px_wheelhouse', 'ходовой мостик'), (15, 0, 17, 0, 'px_control', ''), (17, .1, 19, 0, 'v:px_aurora_sea', 'полярная ночь')],
 '04': [(0, .1, 1, .3, 'arktika_old', 'отдают швартовы'), (1, 0, 2, 0, 'v:px_tanker_bow', ''), (3, 0, 5, 0, 'px_bow_ice', 'впереди — лёд'), (7, 0, 7, 4.2, 'px_tanker_port', '')],
 '05': [(8, 0, 9, 0, 'px_genhall', 'турбина и генератор'), (12, 0, 14, 0, 'elektrichka', 'колёса электрички крутят электромоторы')],
 '06': [(10, 0, 11, 3.1, 'px_ib_nuclear', '')],
 '07': [(2, 0, 3, 0, 'px_core', ''), (6, 0, 7, 0, 'dosimeter', 'дозиметр'), (10, 0, 11, 0, 'v:px_taiga', 'Якутия')],
 '08': [(2, 0, 3, 0, 'px_thick_ice', ''), (11, 0, 12, .3, 'bow_crack', 'лёд трескается под носом'), (13, 0, 15, 2.5, 'px_expedition', '')],
 '09': [(0, 0, 1, 0, 'px_drift_ice', ''), (5, .3, 6, .5, 'l50_ice', ''), (14, 0, 15, 0, 'v:px_bubbles', ''), (19, .1, 20, .3, 'ob_pier', 'Обская губа — мелководье'), (20, .3, 21, 1.5, 'taymyr_ice', 'мелкосидящий ледокол «Таймыр»')],
 '10': [(0, .1, 1, 0, 'px_ib_ice', ''), (3, 0, 5, 0, 'yamal_ice', ''), (9, 0, 10, 1.5, 'v:px_icecracks', '')],
 '11': [(2, 0, 4, 0, 'v:px_lng', 'газовоз'), (4, 0, 5, .6, 'px_yamal', 'полуостров Ямал'), (6, 0, 8, 0, 'v:arctic_glint', 'Арктика из космоса'), (8, 0, 10, 0, 'v:px_floe_edge', 'разводье'), (12, 0, 13, 0, 'satice', 'морской лёд со спутника'), (15, 0, 16, 3.5, 'v:px_iceberg_top', '')],
 '12': [(1, 0, 3, 0, 'px_lng_carrier', 'газовоз'), (16, 0, 16, 4.3, 'px_bridge_radar', '')],
 '13': [(0, .1, 2, 0, 'convoy', 'караван во льдах'), (14, 0, 16, 0, 'v:seaice_cycle', 'лёд всё время в движении'), (21, .1, 22, .3, 'ridge1', 'торосы — следы сжатия'), (7, 0, 9, 0, 'px_ship_ice', ''), (23, 0, 25, 1.0, 'v:px_frozen_coast', ''), (26, 0, 27, 0, 'v:px_blizzard', ''), (27, 0, 28, .3, 'ridge2', '')],
 '14': [(1, .1, 2, 1.5, 'beset1', ''), (3, .1, 4, .5, 'beset2', ''), (10, 0, 11, 0, 'px_drift_ice2', ''), (12, 0, 13, 2.8, 'v:px_ship_winter', '')],
 '15': [(1, 0, 3, 0, 'px_lng_terminal', ''), (3, .1, 4, 0, 'taimyr_port', 'Атомфлот, Мурманск')],
 '16': [(1, -.3, 2, .2, 'morvokzal', 'морской вокзал Мурманска'), (2, .2, 4, 0, 'lenin', 'атомный ледокол «Ленин»'), (6, 0, 6, 3.4, 'lenin_bridge', 'сейчас это музей'), (7, .8, 8, 0, 'px_seaice_top', ''), (9, 0, 9, 5.0, 'px_moon_sea', '')],
}
GAP = 2.7   # моушен короче этого между фото не оставляем
MIN = 3.0
TS = json.loads((ROOT / "engine/times.js").read_text().split("const TS = ", 1)[1].rsplit(";", 1)[0])
import subprocess
def bdur(b): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROOT / f"voice/out/{b}.mp3")])) + .6
for b, items in P.items():
    f = ROOT / f"engine/shots/{b}.js"; s = f.read_text(encoding="utf-8").split(MARK)[0].rstrip() + "\n"
    D = bdur(b); imgs, vids, its = {}, {}, []
    for i0, d0, i1, d1, src, cap in items:
        t0, t1 = TS[b][i0] + d0, TS[b][i1] + d1
        if t1 - t0 < MIN: t1 = t0 + MIN
        it = dict(t0=t0, t1=t1)
        if src.startswith("v:"): src = src[2:]; vids[src] = f"assets/vid/{src}.webm"; it.update(src=src, vid=True)
        else: imgs[src] = f"assets/img/{src}.jpg"; it["src"] = src
        if cap: it["cap"] = cap
        its.append(it)
    its.sort(key=lambda x: x["t0"])
    for a, c in zip(its, its[1:]):
        if c["t0"] < a["t1"]: c["t0"] = a["t1"]          # без наложений
        if c["t0"] - a["t1"] < GAP:                       # фото в фото напрямую, без мелькания моушена
            a["t1"] = c["t0"] + .7; a["fo"] = 0
    if its and its[0]["t0"] < GAP: its[0]["t0"] = 0; its[0]["fi"] = 0
    if its and D - its[-1]["t1"] < GAP: its[-1]["t1"] = D + .1; its[-1]["fo"] = 0
    for it in its:
        it["t0"], it["t1"] = round(it["t0"], 2), round(it["t1"], 2)
        if it["t1"] - it["t0"] < MIN: print("ВНИМАНИЕ коротко", b, it["src"], it["t1"] - it["t0"])
    out = [json.dumps(it, ensure_ascii=False) for it in its]
    s += f"{MARK}\nwindow.SEG.img = Object.assign(window.SEG.img || {{}}, {json.dumps(imgs, ensure_ascii=False)});\nwindow.SEG.vid = Object.assign(window.SEG.vid || {{}}, {json.dumps(vids)});\nwindow.SEG.inserts = (window.SEG.inserts || []).concat([\n  " + ",\n  ".join(out) + "\n]);\n"
    f.write_text(s, encoding="utf-8")
print("ok")
