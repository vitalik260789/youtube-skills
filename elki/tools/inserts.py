"""Дописывает в конец engine/shots/NN.js блок вставок живых фото (идемпотентно, по маркеру)."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
MARK = "// --- вставки живых фото (tools/inserts.py) ---"
def T(b, i, d=0): return f"TS['{b}'][{i}]" + (f" + {d}" if d else "")
P = {  # блок: [ (t0, t1, src, подпись) ] или dict
 '03': [(3.9, 14.4, 'obninsk1', 'Обнинская АЭС, 1954 — первая в мире'), (20.1, 27.0, 'balakovo', 'Балаковская АЭС — серийные ВВЭР-1000'), (36.1, 39.4, 'ctrl_1968', 'всё держалось на технике и людях')],
 '04': [(9.0, 14.0, 'uranium_ore', 'урановая руда и концентрат'), (36.0, 43.0, 'fuel_rods', 'тепловыделяющие сборки')],
 '05': [(12.0, 18.5, 'refuel_blue', 'перегрузка топлива — всё под водой'), dict(t0=35.0, t1=42.0, src='cherenkov', cap='черенковское свечение', fit=True)],
 '06': [dict(t0=0.0, t1=3.1, src='obninsk', mix=True), (40.0, 45.6, 'rod_drives', 'приводы стержней управления'), (70.4, 77.8, 'chnpp4', 'Чернобыльская АЭС, четвёртый блок')],
 '07': [dict(t0=T('07', 9), t1=T('07', 10), src='kalinin_vver1000', mix=True), dict(t0=T('07', 17), t1=T('07', 18), src='nvaes_both', mix=True), (T('07', 19, .1), T('07', 21, 3), 'balakovo_air', 'вода первого контура остаётся внутри оболочки')],
 '08': [dict(t0=T('08', 9), t1=T('08', 10), src='balakovo', mix=True), dict(t0=T('08', 13), t1=T('08', 14), src='rostov', mix=True), dict(t0=T('08', 2, .1), t1=T('08', 4, .2), src='sg_real', cap='парогенератор', fit=True)],
 '09': [(T('09', 0, .1), T('09', 2), 'turbine_hall', 'машинный зал'), (T('09', 13, .1), T('09', 15), 'ct_sunset', 'лишнее тепло уходит в градирни'), dict(t0=T('09', 16, -.1), t1=T('09', 16, 3.5), src='turbine_hall', mix=True)],
 '10': [dict(t0=T('10', 11), t1=T('10', 12), src='switchgear', mix=True), (T('10', 1, .1), T('10', 2), 'trafo', 'трансформатор'), (T('10', 4), T('10', 6, -.2), 'rostov', 'от станции — в сеть'), (T('10', 12, .1), T('10', 13), 'diesels', 'резервные дизель-генераторы'), dict(t0=T('10', 6), t1=T('10', 7), src='lines1', mix=True)],
 '12': [dict(t0=T('12', 0), t1=T('12', 2), src='kalinin_new', mix=True), (T('12', 10, .1), T('12', 11), 'bshu_ru', 'энергетический пуск'), (T('12', 9, .1), T('12', 10), 'ctrl_modern', 'физики проверяют зону'), (T('12', 11, .1), T('12', 12), 'lines2', 'первые мегаватты — в сеть'), (T('12', 15, .3), T('12', 16, 4), 'npp_night', 'круглые сутки, десятилетиями')],
 '14': [dict(t0=T('14', 25), t1=T('14', 26), src='laes2_build', mix=True), dict(t0=T('14', 37), t1=T('14', 38), src='nvaes_build1', mix=True), dict(t0=T('14', 0, .1), t1=T('14', 2), src='balakovo_air', mix=True), dict(t0=T('14', 20), t1=T('14', 21), src='refuel_blue', mix=True), (T('14', 7, .1), T('14', 9), 'nvaes_build1', 'так строят двойную защитную оболочку')],
 '15': [dict(t0=T('15', 1, .8), t1=T('15', 2), src='belaes', card=[1500, 760, 460, 300], cardCap='Белорусская АЭС — уже работает'),
        dict(t0=T('15', 2, .3), t1=T('15', 3, .3), grid=[['akk', 'Аккую, Турция'], ['dab', 'Эль-Дабаа, Египет'], ['rup', 'Руппур, Бангладеш'], ['paks', 'Пакш, Венгрия']], src=''),
        (T('15', 4, .1), T('15', 5, .1), 'taishan', 'Тайшань, Китай — EPR'), (T('15', 6, .1), T('15', 6, 2.4), 'olkiluoto', 'Олкилуото, Финляндия'),
        dict(t0=T('15', 7, .1), t1=T('15', 8, -.1), src='vogtle', cap='Вогтль, США — AP1000', fit=True), dict(t0=T('15', 10), t1=T('15', 14, 4), src='laes2_04', mix=True)],
 '16': [dict(t0=T('16', 17), t1=T('16', 18, 5), src='nvaes2_units12', mix=.68), dict(t0=T('16', 0), t1=T('16', 1), src='nvaes2_ct', mix=True), (T('16', 12, .1), T('16', 13), 'plane', 'меньше, чем от перелёта на самолёте'), (T('16', 13, .1), T('16', 15), 'chnpp_nsc', 'Чернобыльская АЭС сегодня'), (T('16', 15, .1), T('16', 15, 3), 'smolensk', 'Смоленская АЭС — реакторы РБМК'), (T('16', 15, 3), T('16', 16), 'chnpp_ctrl', 'щит управления РБМК, Чернобыль'), (T('16', 9, .1), T('16', 11), 'dosimeter', ''), (T('16', 11, .1), T('16', 12), 'rostov_water', '')],
 '17': [dict(t0=T('17', 21), t1=T('17', 22), src='bshu_ru', mix=True), dict(t0=T('17', 5), t1=T('17', 6), src='npp_night', mix=True), dict(t0=T('17', 26), t1=T('17', 29), src='laes2_01', mix=True), dict(t0=T('17', 30), t1=T('17', 30, 4), src='kola_vver440', mix=True), (T('17', 0, .1), T('17', 1), 'beloyarsk2', ''), (T('17', 1, .1), T('17', 2, .6), 'switchgear', ''), (T('17', 29, .1), T('17', 30), 'mobile_diesel', 'передвижные дизель-генераторы')],
}
def js(v): return v if isinstance(v, str) and v.startswith("TS[") else json.dumps(v, ensure_ascii=False)
TSV = json.loads(re.search(r"const TS = (.*);", (ROOT / "engine/times.js").read_text()).group(1))
def val(v): 
    if isinstance(v, (int, float)): return v
    m = re.match(r"TS\['(\d+)'\]\[(\d+)\](?: \+ (-?[0-9.]+))?", v); return TSV[m[1]][int(m[2])] + float(m[3] or 0)
MIN = 3.0  # короче — не вставляем (правило Виталия: никаких «вспышек» фото ради процента)
for b, items in P.items():
    items = [it for it in items if not (isinstance(it, dict) and it.get('mix'))]  # фото под текстом убраны: буквы просвечивали
    items = [it for it in items if (val(it[1]) - val(it[0]) if isinstance(it, tuple) else val(it['t1']) - val(it['t0'])) >= MIN]
    f = ROOT / f"engine/shots/{b}.js"; s = f.read_text(encoding="utf-8").split(MARK)[0].rstrip() + "\n"
    imgs, out = {}, []
    for it in items:
        if isinstance(it, tuple): t0, t1, src, cap = it; it = dict(t0=t0, t1=t1, src=src, cap=cap)
        if it.get('src') and it['src'] not in ('akk', 'dab', 'rup', 'paks'): imgs[it['src']] = f"assets/img/{it['src']}.jpg"
        out.append("{ " + ", ".join(f"{k}: {js(v)}" for k, v in it.items() if v != '') + " }")
    s += f"{MARK}\nwindow.SEG.img = Object.assign(window.SEG.img || {{}}, {json.dumps(imgs, ensure_ascii=False)});\nwindow.SEG.inserts = [\n  " + ",\n  ".join(out) + "\n];\n"
    f.write_text(s, encoding="utf-8")
print("ok")
