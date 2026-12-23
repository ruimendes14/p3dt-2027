"""Três árvores do cartaz original (material-recebido/imagens/2027_P3DT-cartaz.jpg), isoladas pela cor, sem fundo:
- laranja: a árvore-leque laranja à frente do prédio branco (lado esquerdo do cartaz);
- castanha: a árvore castanha de ramos abertos na faixa de árvores;
- redonda: a árvore de copa redonda verde-escura riscada, à direita da faixa;
- clara: a árvore de copa oval verde-clara, junto à margem direita do cartaz;
- pequena: a árvore pequena de copa redonda verde, entre os prédios do lado esquerdo do cartaz.
A árvore laranja tem, no cartaz, os ramos do lado esquerdo tapados por um prédio: o lado esquerdo é completado com o
espelho dos ramos do lado direito, em torno do eixo do tronco (os ramos originais visíveis mantêm-se).
Uso: python -I arvores.py <cartaz.jpg> <pasta-de-saída>"""
import sys
import numpy as np
from PIL import Image, ImageFilter
SRC, OUT = sys.argv[1], sys.argv[2]
J = Image.open(SRC).convert('RGB')
BOXES = {'laranja': (696, 2130, 1107, 2762), 'castanha': (1027, 2737, 1428, 3413), 'redonda': (1879, 2787, 2242, 3538), 'clara': (3051, 2591, 3502, 3558), 'pequena': (1097, 2286, 1340, 2749)}

def grow(mask, seed):
    comp = np.zeros_like(mask); comp[seed] = mask[seed]
    prev = -1
    while True:
        q = comp.copy(); q[1:] |= comp[:-1]; q[:-1] |= comp[1:]; q[:, 1:] |= comp[:, :-1]; q[:, :-1] |= comp[:, 1:]
        q &= mask; n = int(q.sum()); comp = q
        if n == prev: return comp
        prev = n

def fill_small_holes(keep, max_area=600):
    """Preenche os buracos pequenos dentro da árvore (grão claro do lápis), não os espaços entre ramos."""
    from collections import deque
    H, W = keep.shape
    seen = keep.copy()
    for y0 in range(H):
        for x0 in range(W):
            if seen[y0, x0]:
                continue
            q = deque([(y0, x0)]); seen[y0, x0] = True; pix = []; edge = False
            while q:
                y, x = q.popleft(); pix.append((y, x))
                if y in (0, H - 1) or x in (0, W - 1):
                    edge = True
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx]:
                        seen[ny, nx] = True; q.append((ny, nx))
            if not edge and len(pix) <= max_area:
                ys, xs = zip(*pix); keep[list(ys), list(xs)] = True
    return keep

def save(name, a, keep, bottom):
    keep = keep.copy(); keep[bottom:] = False
    keep = fill_small_holes(keep)
    m = Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    m = m.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    o = Image.fromarray(np.dstack([a.astype(np.uint8), np.asarray(m)]), 'RGBA')
    bb = o.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    o = o.crop(bb); o.save(f'{OUT}/arvore-{name}.png'); print(name, o.size)

for name, box in BOXES.items():
    a = np.asarray(J.crop(box)).astype(np.int16)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    H, W = r.shape
    if name == 'laranja':
        mask = (r > 170) & (g < 120) & (b < 90) & (r - g > 90)
        keep = grow(mask, (H // 2, W // 3)); save(name, a, keep, H - 22)        # sem a sombra no chão
    elif name == 'castanha':
        mask = (r > 70) & (r < 160) & (r - g > 18) & (g - b > 5) & (r - b > 35) & (g < 120)
        keep = grow(mask, (H // 2, W // 2)); save(name, a, keep, H - 40)        # base acima dos arbustos
    elif name == 'pequena':
        yy, xx = np.mgrid[:H, :W]
        crown = ((xx - 120) ** 2 + (yy - 119) ** 2) <= 101 ** 2                  # copa circular (tudo o que está dentro)
        trunk = (xx >= 103) & (xx <= 144)                                          # tronco (escuro junto à copa, claro em baixo)
        keep = crown | (trunk & (yy > 200)); save(name, a, keep, 446)
    elif name == 'clara':
        light = (g - r > 40) & (g > 105)                                          # verde-claro (o prédio atrás é mais escuro)
        yy, xx = np.mgrid[:H, :W]
        crown = ((xx - 209) / 194.0) ** 2 + ((yy - 270) / 258.0) ** 2 <= 1.0
        trunk = (xx >= 148) & (xx <= 266) & (yy > 380)
        keep = grow(light & (crown | trunk), (300, 209)); save(name, a, keep, 885)
    else:
        teal = (g - r > 25) & (b > r)
        yy, xx = np.mgrid[:H, :W]
        crown = ((xx - 172) / 150.0) ** 2 + ((yy - 238) / 212.0) ** 2 <= 1.0
        trunk = (xx >= 100) & (xx <= 250) & (yy > 380)
        keep = teal & (crown | trunk)
        keep = grow(keep, (300, 172)); save(name, a, keep, 690)                  # base no meio da relva


# ---------- árvore laranja completa (espelho do lado direito para o esquerdo) ----------
o = Image.open(f'{OUT}/arvore-laranja.png'); A = np.asarray(o).astype(np.int16)
al = A[..., 3]; base = np.where((al > 128)[-60:].any(0))[0]; axis = (base.min() + base.max()) / 2.0
pad = int(np.ceil(max(0, (A.shape[1] - axis) - axis))) + 2                 # largura que falta à esquerda
P = np.zeros((A.shape[0], A.shape[1] + pad, 4), np.int16); P[:, pad:] = A
ax = axis + pad
M = P[:, ::-1]                                                               # espelho em torno do centro da tela
shift = int(round(2 * ax - (P.shape[1] - 1)))                                # alinha o eixo do espelho com o tronco
M = np.roll(M, shift, axis=1)
xs = np.arange(P.shape[1])[None, :]
use = (xs < ax - 6) & (P[..., 3] < 128) & (M[..., 3] > 0)
P[use] = M[use]
full = Image.fromarray(P.astype(np.uint8), 'RGBA')
bb = full.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); full = full.crop(bb)
full.save(f'{OUT}/arvore-laranja.png'); print('laranja completa', full.size, 'eixo', round(axis, 1))
