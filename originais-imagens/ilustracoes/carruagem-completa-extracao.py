"""Carruagem com os passageiros (a mesma do cartaz, por baixo dos prédios da coluna direita), extraída de novo do cartaz
original com a frente inclinada (lado esquerdo) e a faixa escura da via por baixo; sem fundo. Entrada: recorte do cartaz à
escala de cidade-vertical.webp (linhas 1700–2020, x desviado 300 px para a esquerda)."""
import sys
import numpy as np
from PIL import Image, ImageFilter
SRC, OUT = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(SRC).convert('RGB')).astype(np.int16)
H, W, _ = a.shape
TOP, BODY_END, TRACK_END = 14, 234, 266
bg = np.array([231, 215, 179])
bglike = (np.abs(a - bg).sum(2) < 70) & ~((a[..., 1] - a[..., 0]) > 20)   # fundo creme (com grão), nunca o verde da carruagem
seed = np.zeros((H, W), bool); seed[0, :] = True; seed[:BODY_END, 0] = True
seed &= bglike
prev = -1
while True:
    s = seed.copy(); s[1:] |= seed[:-1]; s[:-1] |= seed[1:]; s[:, 1:] |= seed[:, :-1]; s[:, :-1] |= seed[:, 1:]
    s &= bglike; s[BODY_END:] = False; n = int(s.sum()); seed = s
    if n == prev: break
    prev = n
keep = ~seed
keep[:TOP] = False
dark = a.sum(2) < 200
teal = (a[..., 1] - a[..., 0]) > 30
nose = int(np.where(teal[BODY_END - 4])[0][0])     # canto inferior esquerdo da carruagem
print('nose x', nose)
band = np.zeros((H, W), bool); band[BODY_END:TRACK_END, nose:] = True
keep[BODY_END:TRACK_END] = (dark & band)[BODY_END:TRACK_END]
keep[TRACK_END:] = False
# só a mancha principal (carruagem + via): restos soltos à esquerda (telhado, linha) saem
comp = np.zeros((H, W), bool); comp[120, W - 5] = keep[120, W - 5]
prev = -1
while True:
    q = comp.copy(); q[1:] |= comp[:-1]; q[:-1] |= comp[1:]; q[:, 1:] |= comp[:, :-1]; q[:, :-1] |= comp[:, 1:]
    q &= keep; n = int(q.sum()); comp = q
    if n == prev: break
    prev = n
keep = comp
# a frente da carruagem: o ponto verde mais à esquerda; tudo o que fica à esquerda dele sai
tealcols = np.where(teal[TOP:BODY_END].sum(0) > 3)[0]
left = int(tealcols[0]); print('frente x', left)
keep[:, :max(0, left - 2)] = False
m = Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(0.6))
out = Image.fromarray(np.dstack([np.clip(a, 0, 255).astype(np.uint8), np.asarray(m)]), 'RGBA')
bb = out.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); print('bbox', bb)
out = out.crop(bb); out.save(OUT); print(out.size)
