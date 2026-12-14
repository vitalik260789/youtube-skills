import sys, json, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
SRC, OUT, CFG = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
FONT = "/tmp/thumb/Roboto.ttf"
bgr = cv2.imread(SRC); bgr = cv2.resize(bgr, (1280, 720), interpolation=cv2.INTER_AREA) if bgr.shape[1] != 1280 else bgr
if CFG.get("crop"):  # crop fraction x,y,w,h before resize
    pass
hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV).astype(np.float32)
s = hsv[..., 1] / 255.0
hsv[..., 1] = np.clip(s + (1 - s) * s * 0.9 + s * 0.18, 0, 1) * 255
bgr = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
x = np.arange(256) / 255.0
bgr = cv2.LUT(bgr, (np.clip(x + 0.24 * (x - 0.5) * (1 - np.abs(2 * x - 1)), 0, 1) * 255).astype(np.uint8))
bgr = cv2.addWeighted(bgr, 1.25, cv2.GaussianBlur(bgr, (0, 0), 18), -0.25, 0)
bgr = cv2.addWeighted(bgr, 1.35, cv2.GaussianBlur(bgr, (0, 0), 1.2), -0.35, 0)
img = Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)); W, H = img.size
def font(size, wt=900):
    f = ImageFont.truetype(FONT, size); f.set_variation_by_axes([wt, 75]); return f
PAL = dict(
 NAVY=dict(top=(52,120,215), bot=(10,30,75), ext_front=(8,22,55), ext_back=(2,8,22)),
 ORNG=dict(top=(255,214,40), bot=(255,88,0), ext_front=(150,40,0), ext_back=(70,15,0)),
 RED=dict(top=(255,80,70), bot=(170,0,10), ext_front=(90,0,5), ext_back=(40,0,0)),
 GOLD=dict(top=(255,240,120), bot=(255,170,0), ext_front=(140,70,0), ext_back=(60,25,0)),
 WHITE=dict(top=(255,255,255), bot=(200,220,245), ext_front=(40,60,100), ext_back=(10,20,45)))
X, MAX_W = CFG.get("x", 50), int(W * CFG.get("maxw", 0.5))
fit = []
for t, pal, size, gap in CFG["lines"]:
    while font(size).getbbox(t, stroke_width=max(3, size // 24))[2] - font(size).getbbox(t)[0] > MAX_W: size -= 2
    fit.append([t, PAL[pal], size, gap])
for grp in CFG.get("same", []):
    m = min(fit[i][2] for i in grp)
    for i in grp: fit[i][2] = m
y, items = CFG.get("y", 30), []
for t, pal, size, gap in fit:
    f = font(size); l, tp, r, b = f.getbbox(t); y += gap
    items.append(dict(t=t, f=f, pal=pal, size=size, pos=(X - l, y - tp), box=(X, y, X + r - l, y + b - tp)))
    y += (b - tp) + int(size * 0.19)
print("text bottom", y)
D = lambda it: max(6, it["size"] // 9); S = lambda it: max(3, it["size"] // 24)
def overlay(mask, rgb): img.paste(Image.new("RGB", (W, H), rgb), (0, 0), mask)
halo = Image.new("L", (W, H)); hd = ImageDraw.Draw(halo)
for it in items: hd.text(it["pos"], it["t"], font=it["f"], fill=255, stroke_width=S(it) + 14, stroke_fill=255)
overlay(halo.filter(ImageFilter.GaussianBlur(24)).point(lambda v: int(v * CFG.get("halo", 0.30))), tuple(CFG.get("halo_rgb", (255,255,255))))
sh = Image.new("L", (W, H)); sd = ImageDraw.Draw(sh)
for it in items: sd.text((it["pos"][0] + D(it) * .7 + 6, it["pos"][1] + D(it) + 10), it["t"], font=it["f"], fill=255, stroke_width=S(it), stroke_fill=255)
overlay(sh.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.55)), (0, 10, 30))
d = ImageDraw.Draw(img); lerp = lambda a, b, k: tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))
for it in items:
    (px, py), pal, dep, st = it["pos"], it["pal"], D(it), S(it)
    for i in range(dep, 0, -1):
        c = lerp(pal["ext_back"], pal["ext_front"], 1 - i / dep)
        d.text((px + i * .7, py + i), it["t"], font=it["f"], fill=c, stroke_width=st, stroke_fill=c)
    d.text((px, py), it["t"], font=it["f"], fill=(255,)*3, stroke_width=st, stroke_fill=(255,)*3)
    mask = Image.new("L", (W, H)); ImageDraw.Draw(mask).text((px, py), it["t"], font=it["f"], fill=255)
    x0, y0, x1, y1 = it["box"]; g = np.zeros((H, W, 3), np.uint8)
    for row in range(max(0, y0 - 5), min(H, y1 + 5)): g[row] = lerp(pal["top"], pal["bot"], np.clip((row - y0) / max(1, y1 - y0), 0, 1) ** .9)
    img.paste(Image.fromarray(g), (0, 0), mask)
    inner = mask.filter(ImageFilter.GaussianBlur(1.5)); shf = Image.new("L", (W, H)); shf.paste(inner, (2, 2))
    hl = np.clip(np.asarray(inner, np.int16) - np.asarray(shf, np.int16), 0, 255).astype(np.uint8)
    overlay(Image.fromarray(hl).point(lambda v: min(255, int(v * 1.6))), (255, 255, 255))
    sheen = np.zeros((H, W), np.uint8); th = int((y1 - y0) * .45)
    for row in range(y0, min(H, y0 + th)): sheen[row] = int(70 * (1 - (row - y0) / max(1, th)))
    overlay(Image.fromarray(np.minimum(sheen, np.asarray(mask))), (255, 255, 255))
img.convert("RGB").save(OUT, quality=95)
