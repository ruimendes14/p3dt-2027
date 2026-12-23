"""Prédios da coluna direita do cartaz, extraídos de novo do cartaz original (material-recebido/imagens/2027_P3DT-cartaz.jpg),
com a zona alargada 300 px para a esquerda (prédio creme quadriculado, ciclista, prédio laranja e verde inteiro).
Entrada: o recorte do cartaz já reamostrado à escala de cidade-vertical.webp (x desviado de L = 300).
Mesma lógica de predios-coluna-direita-extracao.py.

- Corte de cima pela linha dos telhados (sai o jardim suspenso e as casas pequenas do topo, inteiros).
- Em baixo fica o passeio com o peão (y 1673–1721), que assenta no tejadilho do comboio (y 1722).
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(SRC).convert('RGB')).astype(np.int16)
H, W, _ = a.shape
L = 300               # desvio horizontal em relação a cidade-vertical.webp
BOTTOM = 1722          # primeira linha do comboio
BASE = 1673            # passeio: daqui para baixo, opaco

# linha de corte superior: segue, coluna a coluna, o topo real do telhado de cada prédio que fica
# (assim não sobram restos finos das casas e do jardim retirados por cima)
def first(x, y0, y1, test):
    col = a[y0:y1, x]
    hit = np.where(test(col))[0]
    return y0 + int(hit[0]) if len(hit) else y0

brown = lambda c: (c[:, 0] > 95) & (c[:, 0] < 190) & (c[:, 1] < 80) & (c[:, 2] < 70)     # friso castanho
orange = lambda c: (c[:, 0] > 195) & (c[:, 1] < 140) & (c[:, 2] < 110)                   # laje laranja
dark = lambda c: (c.sum(1) < 120) & ((c.max(1) - c.min(1)) < 30)                         # telhado preto (neutro)
roof = lambda c: (c.max(1) - c.min(1)) > 70                                              # telhados triangulares (cor saturada)

cut = np.empty(W, int)
for X in range(W):
    x = X - L
    if x < 0:
        cut[X] = 1300      # zona nova: por cima só há fundo e o texto do cartaz
        continue
    if x < 250:
        cut[X] = 546
    elif x < 385:
        cut[X] = first(X, 546, 640, roof)
    elif x < 535:
        cut[X] = first(X, 530, 575, brown)
    elif x < 760:
        cut[X] = first(X, 510, 560, orange)
    else:
        cut[X] = first(X, 520, 575, dark)
# suaviza saltos isolados (mediana em 9 colunas, dentro de cada troço) e entra 2 px no telhado
sm = cut.copy()
for lo, hi in ((250 + L, 385 + L), (385 + L, 535 + L), (535 + L, 760 + L), (760 + L, W)):
    for x in range(lo, hi):
        sm[x] = int(np.median(cut[max(lo, x - 4):min(hi, x + 5)]))
cut = sm
cut[250 + L:] += 2

keep = np.zeros((H, W), bool)
for x in range(W):
    keep[cut[x]:BOTTOM, x] = True

bg = np.array([232, 214, 179])
d = a - bg
bglike = (np.abs(d[..., 0]) <= 16) & (np.abs(d[..., 1]) <= 16) & (np.abs(d[..., 2]) <= 12)
bglike[BASE:, :] = False                   # o passeio fica

# fundo ligado ao exterior (topo, lado esquerdo) — o lado direito é o corte do cartaz, não semeia
cand = bglike | ~keep
seed = np.zeros((H, W), bool)
seed[0, :] = True
seed[:BASE, 0] = True
seed &= cand
prev = -1
while True:
    s = seed.copy()
    s[1:, :] |= seed[:-1, :]; s[:-1, :] |= seed[1:, :]
    s[:, 1:] |= seed[:, :-1]; s[:, :-1] |= seed[:, 1:]
    s &= cand
    n = int(s.sum()); seed = s
    if n == prev:
        break
    prev = n
# fundo fechado entre as duas árvores da esquerda e o prédio (zona limitada: o prédio creme mais abaixo não é tocado)
zone = np.zeros((H, W), bool); zone[1000:1100, L:L + 150] = True
outside = seed | ~keep | (bglike & zone)

m = Image.fromarray(np.where(outside, 0, 255).astype(np.uint8))
m = m.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
alpha = np.asarray(m).copy()
alpha[BASE:BOTTOM, 52:] = 255              # passeio: retângulo opaco até ao comboio, a partir do prédio creme
alpha[BOTTOM:, :] = 0
rgba = np.dstack([np.clip(a, 0, 255).astype(np.uint8), alpha])
out = Image.fromarray(rgba, 'RGBA')
top = out.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()[1]
out = out.crop((0, top, W, BOTTOM))
out.save(OUT)
print('size', out.size, 'top', top)
