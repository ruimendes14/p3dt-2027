import sys
import numpy as np
from PIL import Image, ImageFilter
SRC, OUT = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(SRC).convert('RGB')).astype(np.int16)
H, W, _ = a.shape
def first(x, y0, y1, test):
    col = a[y0:y1, x]; hit = np.where(test(col))[0]
    return y0 + int(hit[0]) if len(hit) else y0
brown = lambda c: (c[:, 0] > 95) & (c[:, 0] < 190) & (c[:, 1] < 80) & (c[:, 2] < 70)
orange = lambda c: (c[:, 0] > 195) & (c[:, 1] < 140) & (c[:, 2] < 110)
dark = lambda c: (c.sum(1) < 120) & ((c.max(1) - c.min(1)) < 30)
roof = lambda c: (c.max(1) - c.min(1)) > 70
cut = np.empty(W, int)
for x in range(W):
    if x < 250: cut[x] = 546
    elif x < 385: cut[x] = first(x, 546, 640, roof)
    elif x < 535: cut[x] = first(x, 530, 575, brown)
    elif x < 760: cut[x] = first(x, 510, 560, orange)
    else: cut[x] = first(x, 520, 575, dark)
sm = cut.copy()
for lo, hi in ((250, 385), (385, 535), (535, 760), (760, W)):
    for x in range(lo, hi):
        sm[x] = int(np.median(cut[max(lo, x - 4):min(hi, x + 5)]))
cut = sm; cut[250:] += 2
print('cut by segment', [(lo,hi,int(cut[lo:hi].min()),int(cut[lo:hi].max())) for lo,hi in ((250,385),(385,535),(535,760),(760,W))])
keep = np.zeros((H, W), bool)
for x in range(W): keep[:cut[x], x] = True
bg = np.array([232, 214, 179]); d = a - bg
bglike = (np.abs(d[..., 0]) <= 16) & (np.abs(d[..., 1]) <= 16) & (np.abs(d[..., 2]) <= 12)
cand = bglike | ~keep
seed = np.zeros((H, W), bool); seed[:700, 0] = True; seed[0, :300] = True; seed &= cand
prev = -1
while True:
    s = seed.copy()
    s[1:, :] |= seed[:-1, :]; s[:-1, :] |= seed[1:, :]; s[:, 1:] |= seed[:, :-1]; s[:, :-1] |= seed[:, 1:]
    s &= cand; n = int(s.sum()); seed = s
    if n == prev: break
    prev = n
outside = seed | ~keep
m = Image.fromarray(np.where(outside, 0, 255).astype(np.uint8))
m = m.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
alpha = np.asarray(m).copy(); alpha[700:, :] = 0
out = Image.fromarray(np.dstack([np.clip(a, 0, 255).astype(np.uint8), alpha]), 'RGBA')
bb = out.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); print('bbox', bb)
out = out.crop(bb); out.save(OUT)
prev_ = Image.new('RGBA', out.size, (243,234,214,255)); prev_.alpha_composite(out); prev_.convert('RGB').save(OUT.replace('.png','-prev.png'))

# ---------- 2.ª fase: topo limpo + base direita ----------
from PIL import ImageDraw
full = Image.open(SRC).convert('RGB')
A = np.asarray(Image.open(OUT)).copy()          # recorte da 1.ª fase (offset bb)
ox, oy = bb[0], bb[1]
h, w = A.shape[:2]
alpha = A[..., 3].astype(np.int32)
X = np.arange(w)[None, :] + ox
Y = np.arange(h)[:, None] + oy
SLAB = 106
ytop = np.full(w, SLAB)
for i in range(w):
    x = i + ox
    if x >= 762:
        col = a[100:220, x]
        hit = np.where(orange(col))[0]
        ytop[i] = min(152, 100 + int(hit[0])) if (x >= 842 and len(hit)) else 152
remove = Y < ytop[None, :]
# estufa (trapézio sobre a laje)
gh = Image.new('L', (W, H), 0); ImageDraw.Draw(gh).polygon([(619, 104), (627, 86), (661, 86), (677, 104), (677, 110), (619, 110)], fill=255)
ghm = np.asarray(gh)[oy:oy + h, ox:ox + w] > 0
# árvore verde da direita: componente ligada de tons verde-azulados a partir de uma semente
rgb = a
tealish = (rgb[..., 1] > rgb[..., 0] + 15) & (rgb[..., 2] > rgb[..., 0] - 5)
box = np.zeros((H, W), bool); box[80:270, 745:845] = True
t = np.zeros((H, W), bool); t[150, 790] = True; t &= tealish
prev = -1
while True:
    s = t.copy(); s[1:] |= t[:-1]; s[:-1] |= t[1:]; s[:, 1:] |= t[:, :-1]; s[:, :-1] |= t[:, 1:]
    s &= tealish & box; n = int(s.sum()); t = s
    if n == prev: break
    prev = n
tm = Image.fromarray((t * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
treem = np.asarray(tm)[oy:oy + h, ox:ox + w] > 0
print('tree px', int(treem.sum()))
remove &= ~ghm & ~treem
FLAT = 518
remove |= Y >= FLAT
alpha[remove] = 0
am = Image.fromarray(alpha.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
alpha = np.asarray(am).astype(np.int32)
alpha[Y[:, 0] >= FLAT - 1, :] = np.where(alpha[Y[:, 0] >= FLAT - 1, :] > 0, alpha[Y[:, 0] >= FLAT - 1, :], 0)
A[..., 3] = alpha.astype(np.uint8)
o2 = Image.fromarray(A, 'RGBA')
bb2 = o2.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); print('bbox2', bb2)
o2 = o2.crop(bb2)
o2.save(OUT.replace('.png', '-v2.png'))
p2 = Image.new('RGBA', o2.size, (243, 234, 214, 255)); p2.alpha_composite(o2); p2.convert('RGB').save(OUT.replace('.png', '-v2-prev.png'))

# ---------- 3.ª fase: restos finos ----------
B = np.asarray(Image.open(OUT.replace('.png', '-v2.png'))).copy()
OX, OY = ox + bb2[0], oy + bb2[1]
hh, ww = B.shape[:2]
XX = np.arange(ww)[None, :] + OX + np.zeros((hh, 1), int)
YY = np.arange(hh)[:, None] + OY + np.zeros((1, ww), int)
r, g, b_ = (B[..., k].astype(int) for k in range(3))
slab = a[118:124, 560:600].reshape(-1, 3).mean(0).astype(np.uint8)
print('slab', slab)
# tronco vermelho sobre o canto da laje -> cor da laje
z = (XX >= 500) & (XX <= 548) & (YY >= 100) & (YY <= 142) & (r > g + 12)
B[z, :3] = slab
# linha escura no topo da laje (fora da estufa)
B[(YY < 109) & (XX < 762) & ~((XX >= 619) & (XX <= 677)), 3] = 0
# telhado preto do prédio de baixo no canto inferior direito
dk = ((r + g + b_) < 150) & ((np.maximum(np.maximum(r, g), b_) - np.minimum(np.minimum(r, g), b_)) < 40) & (XX > 840) & (YY > 470)
# só a mancha escura ligada à base (não as vidraças das janelas)
sd = np.zeros_like(dk); sd[-1, :] = dk[-1, :]
pv = -1
while True:
    q = sd.copy(); q[1:] |= sd[:-1]; q[:-1] |= sd[1:]; q[:, 1:] |= sd[:, :-1]; q[:, :-1] |= sd[:, 1:]
    q &= dk; nn = int(q.sum()); sd = q
    if nn == pv: break
    pv = nn
dkm = np.asarray(Image.fromarray((sd * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))) > 0
B[dkm & (XX > 835) & (YY > 465), 3] = 0
o3 = Image.fromarray(B, 'RGBA')
bb3 = o3.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); print('bbox3', bb3, 'full origin', OX + bb3[0], OY + bb3[1])
o3 = o3.crop(bb3); o3.save(OUT.replace('.png', '-v3.png'))
p3 = Image.new('RGBA', o3.size, (243, 234, 214, 255)); p3.alpha_composite(o3); p3.convert('RGB').save(OUT.replace('.png', '-v3-prev.png'))
