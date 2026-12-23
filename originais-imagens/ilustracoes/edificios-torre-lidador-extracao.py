"""Extrai o grupo de edifícios do lado esquerdo do cartaz (com a Torre Lidador), sem o fundo.

Coordenadas no recorte crop.png = cartaz (0,750)-(2100,3000).
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

SRC = sys.argv[1]
OUT = sys.argv[2]

im = Image.open(SRC).convert('RGB')
OX, OY = 0, 750
crop = im.crop((OX, OY, OX + 2100, OY + 2250))
a = np.asarray(crop).astype(np.int16).copy()
H, W, _ = a.shape

# --- 1. reconstrução do canto inferior direito do prédio laranja (tapado pela casa do grupo da direita)
# Só a parte abaixo do telhado da casa (vértice ≈ (1965,1705), beiral esquerdo ≈ (1852,1825)) é reconstruída,
# copiando a coluna direita do próprio prédio 293 px acima: a barra 1551 cai em 1844, alinhada com a coluna vizinha.
x0, x1, y0, y1 = 1836, 1945, 1692, 1919
SH = 293
# os traços à mão inclinam: desvio horizontal medido por faixa para as barras coincidirem na junção
# (barra do meio +9 px, barra da direita −2 px; a fronteira entre faixas fica a meio de uma célula)
patch = np.empty((y1 - y0, x1 - x0, 3), float)
for x in range(x0, x1):
    dx = 9 if x < 1888 else -2
    patch[:, x - x0] = a[y0 - SH:y1 - SH, x + dx]
yy, xx = np.mgrid[y0:y1, x0:x1]
# zona retangular com transição suave (10 px na vertical, 8 px na horizontal)
wgt = (np.clip((xx - 1838) / 10.0, 0, 1) * np.clip((yy - 1694) / 8.0, 0, 1))[..., None]
region = a[y0:y1, x0:x1].astype(float)
a[y0:y1, x0:x1] = np.round(region * (1 - wgt) + patch * wgt).astype(np.int16)

# --- 2. máscara do fundo creme (231,215,179): tolerância apertada, sobretudo no azul (o prédio creme tem b≈199)
bg = np.array([231, 215, 179])
d = a - bg
bglike = (np.abs(d[..., 0]) <= 16) & (np.abs(d[..., 1]) <= 16) & (np.abs(d[..., 2]) <= 12)

# --- 3. zona do conjunto: tudo o resto fica transparente
keep = np.ones((H, W), bool)
# à direita do prédio laranja: grupo da direita (bloco preto, prédio amarelo, casa)
def is_orange_or_roof(p):
    return ((p[..., 0] > 170) & (p[..., 1] < 140) & (p[..., 2] < 120)) | \
           ((p[..., 0] > 90) & (p[..., 0] < 200) & (p[..., 1] < 80) & (p[..., 2] < 70))
right_edge = np.full(H, 1933)
for y in range(1280, 1935):
    seg = a[y:y + 1, 1880:1950]
    hit = is_orange_or_roof(seg)[0] if y < 1385 else ((seg[..., 0] > 170) & (seg[..., 1] < 140) & (seg[..., 2] < 120))[0]
    xs = np.where(hit)[0]
    if len(xs):
        right_edge[y] = 1880 + xs.max() + 1
# suavizar a aresta (mediana móvel)
re = right_edge.copy()
for y in range(1280, 1935):
    re[y] = int(np.median(right_edge[max(1280, y - 6):y + 7]))
for y in range(H):
    keep[y, re[y]:] = False
# texto do cartaz (acima e à direita da torre)
keep[:1000, 1080:] = False
# chão: abaixo da base dos edifícios (a floresta começa mais abaixo)
keep[2056:, :] = False
keep[1998:, 730:] = False
keep[1919:, 1846:] = False   # casa do grupo da direita, abaixo do prédio laranja
keep[600:640, 650:677] = False  # salpico creme encostado à torre

# --- 4. fundo ligado ao exterior (reconstrução geodésica a partir das zonas exteriores)
seed = np.zeros((H, W), bool)
seed[0, :] = True; seed[-1, :] = True; seed[:, -1] = True
seed[:5, :] = True
seed &= bglike | ~keep
cand = bglike | ~keep
prev = -1
while True:
    s = seed.copy()
    s[1:, :] |= seed[:-1, :]; s[:-1, :] |= seed[1:, :]
    s[:, 1:] |= seed[:, :-1]; s[:, :-1] |= seed[:, 1:]
    s &= cand
    n = int(s.sum())
    seed = s
    if n == prev:
        break
    prev = n
# fundo visto entre as folhas das plantas (zonas fechadas)
zone = np.zeros((H, W), bool); zone[:913, :1080] = True; zone[895:945, 428:452] = True
outside = seed | ~keep | (bglike & zone)

# --- 5. limpeza: remover salpicos de grão no fundo e suavizar a aresta
m = Image.fromarray(np.where(outside, 0, 255).astype(np.uint8))
m = m.filter(ImageFilter.MedianFilter(5))
m = m.filter(ImageFilter.MinFilter(3))      # come 1 px de franja creme
m = m.filter(ImageFilter.GaussianBlur(0.7))
alpha = np.asarray(m)

rgba = np.dstack([np.clip(a, 0, 255).astype(np.uint8), alpha])
out = Image.fromarray(rgba, 'RGBA')
bbox = out.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
out = out.crop((0, bbox[1], bbox[2], bbox[3]))   # mantém a aresta esquerda do cartaz em x=0
out.save(OUT)
print('bbox', bbox, 'size', out.size)
