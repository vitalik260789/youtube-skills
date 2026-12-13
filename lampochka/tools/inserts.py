"""Дописывает в конец engine/shots/NN.js блок вставок живых фото (идемпотентно, по маркеру)."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
MARK = "// --- вставки живых фото (tools/inserts.py) ---"
def T(b, i, d=0): return f"TS['{b}'][{i}]" + (f" + {d}" if d else "")
P = {  # блок: [ (t0, t1, src, подпись) ] или dict
 '03': [(3.9, 12.0, 'obninsk1', 'Обнинская АЭС, 1954 — первая в мире'), (20.1, 27.0, 'balakovo', 'Балаковская АЭС — серийные ВВЭР-1000')],
 '05': [(12.0, 18.5, 'refuel_blue', 'перегрузка топлива — всё под водой'), (35.0, 42.0, 'cherenkov', 'черенковское свечение — настоящее фото')],
 '06': [(40.0, 45.6, 'rod_drives', 'приводы стержней управления'), (70.4, 77.8, 'chnpp4', 'Чернобыльская АЭС, четвёртый блок')],
 '07': [(T('07', 19, .1), T('07', 21, 3), 'laes2_build', 'защитная оболочка — вода остаётся внутри')],
 '08': [(T('08', 2, .1), T('08', 4, .2), 'sg_real', 'парогенератор'), (T('08', 16), T('08', 16, 4), 'kalinin_new', '')],
 '09': [(T('09', 0, .1), T('09', 2), 'turbine_hall', 'машинный зал')],
 '10': [(T('10', 1, .1), T('10', 2), 'trafo', 'трансформатор'), (T('10', 4), T('10', 6, -.2), 'rostov', 'от станции — в сеть'), (T('10', 12, .1), T('10', 13), 'diesels', 'резервные дизель-генераторы')],
 '12': [(T('12', 11, .1), T('12', 12), 'lines2', 'первые мегаватты — в сеть'), (T('12', 15, .3), T('12', 16, 4), 'npp_night', 'круглые сутки, десятилетиями')],
 '14': [(T('14', 0, .1), T('14', 2), 'balakovo_air', ''), (T('14', 8), T('14', 9), 'nvaes2_units12', 'двойная оболочка ВВЭР-1200')],
 '15': [dict(t0=T('15', 1, .8), t1=T('15', 2), src='belaes', card=[1500, 760, 460, 300], cardCap='Белорусская АЭС — уже работает'),
        dict(t0=T('15', 2, .3), t1=T('15', 3, .3), grid=[['akk', 'Аккую, Турция'], ['dab', 'Эль-Дабаа, Египет'], ['rup', 'Руппур, Бангладеш'], ['paks', 'Пакш, Венгрия']], src=''),
        (T('15', 4, .1), T('15', 5, .1), 'taishan', 'Тайшань, Китай — EPR'), (T('15', 6, .1), T('15', 6, 2.4), 'olkiluoto', 'Олкилуото, Финляндия'),
        (T('15', 7, .1), T('15', 8, -.1), 'vogtle', 'Вогтль, США — AP1000')],
 '16': [(T('16', 13, .1), T('16', 15), 'chnpp_nsc', 'Чернобыльская АЭС сегодня')],
 '17': [(T('17', 29, .1), T('17', 30), 'mobile_diesel', 'передвижные дизель-генераторы')],
}
def js(v): return v if isinstance(v, str) and v.startswith("TS[") else json.dumps(v, ensure_ascii=False)
for b, items in P.items():
    f = ROOT / f"engine/shots/{b}.js"; s = f.read_text(encoding="utf-8").split(MARK)[0].rstrip() + "\n"
    imgs, out = {}, []
    for it in items:
        if isinstance(it, tuple): t0, t1, src, cap = it; it = dict(t0=t0, t1=t1, src=src, cap=cap)
        if it.get('src') and it['src'] not in ('akk', 'dab', 'rup', 'paks'): imgs[it['src']] = f"assets/img/{it['src']}.jpg"
        out.append("{ " + ", ".join(f"{k}: {js(v)}" for k, v in it.items() if v != '') + " }")
    s += f"{MARK}\nwindow.SEG.img = Object.assign(window.SEG.img || {{}}, {json.dumps(imgs, ensure_ascii=False)});\nwindow.SEG.inserts = [\n  " + ",\n  ".join(out) + "\n];\n"
    f.write_text(s, encoding="utf-8")
print("ok")
