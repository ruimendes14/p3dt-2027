"""Carruagem mais comprida: repete o troço de duas janelas entre os vãos x 280 e 640 (zona onde as janelas e o tejadilho têm a mesma inclinação) (cortes a meio do verde entre janelas).
A carruagem do cartaz sobe ligeiramente para a direita (cerca de 1 px por cada 90 px), por isso o troço
copiado e todo o resto à direita sobem essa diferença (deslocação abaixo do píxel), para as janelas, o tejadilho e a via
continuarem alinhados; transição suave de 8 px em cada emenda; a base da via volta a ficar direita."""
import sys
import numpy as np
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
im = Image.open(SRC)
a = np.asarray(im).astype(np.float32)
H, W, _ = a.shape
A, B, F = 280, 640, 8
al = a[..., 3]; teal = (a[..., 1] - a[..., 0] > 30) & (al > 128)
xs = np.arange(300, W, 20); tops = np.array([np.where(teal[:, x])[0][0] for x in xs])
slope = np.polyfit(xs, tops, 1)[0]                     # px por px (negativo: sobe para a direita)
d = -slope * (B - A)                                   # quanto o troço tem de subir
print('declive', round(slope, 5), 'subida', round(d, 2))
PAD = int(np.ceil(d)) + 1
def shifted(arr, dy):                                   # desloca para cima dy px (com PAD de folga no topo)
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), 'RGBA')
    canvas = Image.new('RGBA', (img.width, H + PAD), (0, 0, 0, 0)); canvas.paste(img, (0, PAD))
    return np.asarray(canvas.transform(canvas.size, Image.AFFINE, (1, 0, 0, 0, 1, dy), resample=Image.BICUBIC)).astype(np.float32)
left = shifted(a[:, :B], 0)
seg = shifted(a[:, A - F:B + F], d)                    # com 8 px de margem de cada lado para as transições
right = shifted(a[:, B - F:], d)
out = np.concatenate([left, seg[:, F:-F], right[:, F:]], axis=1)
w = np.linspace(0, 1, 2 * F)[None, :, None]
# 1.ª emenda (x = B): original (B-F..B+F, sem deslocação) -> cópia (A-F..A+F, subida d)
lo = shifted(a[:, B - F:B + F], 0); out[:, B - F:B + F] = lo * (1 - w) + seg[:, :2 * F] * w
# 2.ª emenda (x = B + (B-A)): fim da cópia (B-F..B+F, subida d) -> resto original (B-F..B+F, subida d): iguais
j = B + (B - A)
out[:, j - F:j + F] = seg[:, -2 * F:] * (1 - w) + right[:, :2 * F] * w
# a base da via era um corte direito: o lado que subiu fica com a base prolongada para baixo (repete a última linha da via)
alpha = out[..., 3]
def bottom(x):
    r = np.where(alpha[:, x] > 128)[0]
    return int(r[-1]) if len(r) else -1
base = max(bottom(x) for x in range(400, B - F))
for x in range(B - F, out.shape[1]):
    bt = bottom(x)
    if 0 < bt < base:
        out[bt + 1:base + 1, x] = out[bt, x]
o = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), 'RGBA')
bb = o.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); o = o.crop((0, bb[1], o.width, bb[3]))
o.save(OUT); print(o.size)
