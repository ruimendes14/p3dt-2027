/**
 * IMAGENS E LOGÓTIPOS
 * Todos os fragmentos de ilustração foram recortados do cartaz oficial
 * (ilustração de Mariana Rio). Substituir pelos ficheiros finais da designer
 * mantendo as mesmas chaves.
 */
const base = import.meta.env.BASE_URL

const img = (path: string) => `${base}img/${path}`

export const assets = {
  poster: {
    src: img('poster/cartaz-p3dt-2027.webp'),
    srcSmall: img('poster/cartaz-p3dt-2027-sm.webp'),
    alt: 'Cartaz oficial das 11.ªs Conferências P3DT 2027: ilustração de uma paisagem periurbana com prédios coloridos, um comboio, árvores e um agricultor a regar a horta, com o título «Territórios Periurbanos: Sinergias e Tensões».',
    width: 1400,
    height: 1980,
  },
  og: img('og-p3dt-2027.jpg'),
  illustration: {
    cidadeVertical: {
      src: img('illustration/cidade-vertical.webp'),
      srcSet: `${img('illustration/cidade-vertical-600.webp')} 600w, ${img('illustration/cidade-vertical.webp')} 900w`,
      width: 900,
      height: 2950,
      alt: 'Ilustração de prédios coloridos empilhados, com árvores nos terraços, sobre um comboio com passageiros.',
    },
    campoPanorama: {
      src: img('illustration/campo-panorama-1200.webp'),
      srcSet: [800, 1200, 1600].map((w) => `${img(`illustration/campo-panorama-${w}.webp`)} ${w}w`).concat(`${img('illustration/campo-panorama.webp')} 2200w`).join(', '),
      width: 2200,
      height: 700,
      alt: 'Ilustração de campos agrícolas em fileiras, com um agricultor a regar a horta.',
    },
    agricultura: {
      src: img('illustration/agricultura.webp'),
      width: 900,
      height: 726,
      alt: 'Agricultor de chapéu a regar a horta com um regador.',
    },
    transicaoEcologica: {
      src: img('illustration/transicao-ecologica.webp'),
      width: 1100,
      height: 486,
      alt: 'Bosque ilustrado com árvores em tons de verde-petróleo e um tronco castanho.',
    },
    coesaoSocial: {
      src: img('illustration/coesao-social.webp'),
      width: 1100,
      height: 389,
      alt: 'Comboio com passageiros à janela, um ciclista e um peão numa rua de prédios.',
    },
    /** Os mesmos prédios espelhados (corte do cartaz do lado direito): na capa da página inicial, encostados ao bordo
     *  direito do ecrã, no lugar da torre de prédios do lado direito do cartaz. */
    edificiosEspelho: {
      src: img('illustration/edificios-espelho-1000.webp'),
      srcSet: `${img('illustration/edificios-espelho-600.webp')} 600w, ${img('illustration/edificios-espelho-1000.webp')} 1000w`,
      width: 1000,
      height: 1028,
      alt: 'Ilustração do cartaz: prédios da Maia com a Torre Lidador, uma casa de telhado laranja e árvores.',
    },
    /** Prédios da coluna direita do cartaz (recorte de cidade-vertical.webp, sem fundo, cortados pela linha dos telhados,
     *  com o passeio e o peão). No 3.º cartão dos subtemas (≥ 768px), sobre a carruagem `comboioDireita`. */
    prediosDireita: {
      src: img('illustration/predios-direita-900.webp'),
      srcSet: `${img('illustration/predios-direita-450.webp')} 450w, ${img('illustration/predios-direita-900.webp')} 900w`,
      width: 900,
      height: 1203,
      alt: 'Ilustração do cartaz: prédios coloridos de vários andares e um peão no passeio.',
    },
    /** Os mesmos prédios de `prediosDireita`, extraídos de novo do cartaz original (material-recebido/imagens/2027_P3DT-cartaz.jpg)
     *  com a zona completa: inclui à esquerda o prédio creme quadriculado, o ciclista e o prédio laranja e verde inteiro.
     *  No bilhete da 11.ª edição (Sobre), no retângulo do Local. */
    prediosCompleto: {
      src: img('illustration/predios-completo-800.webp'),
      srcSet: `${img('illustration/predios-completo-400.webp')} 400w, ${img('illustration/predios-completo-800.webp')} 800w`,
      width: 800,
      height: 840,
      alt: 'Ilustração do cartaz: prédios coloridos de vários andares, um ciclista e um peão no passeio.',
    },
    /** A carruagem com os passageiros, extraída de novo do cartaz original com a frente arredondada e a via por baixo, sem fundo,
     *  e alongada com a repetição de um troço de duas janelas (9 janelas em vez de 7; ver carruagem-longa-extensao.py).
     *  No bilhete da 11.ª edição (Sobre), no Local, por baixo de `prediosCompleto` (a paragem de metro do Fórum). */
    carruagem: {
      src: img('illustration/carruagem-longa-1200.webp'),
      srcSet: `${img('illustration/carruagem-longa-600.webp')} 600w, ${img('illustration/carruagem-longa-1200.webp')} 1200w`,
      width: 1200,
      height: 193,
      alt: 'Ilustração do cartaz: carruagem com passageiros à janela.',
    },
    /** Árvores do cartaz original, isoladas pela cor e sem fundo (originais-imagens/ilustracoes/arvores-extracao.py):
     *  apontamentos no canto inferior esquerdo dos retângulos do bilhete da 11.ª edição (Sobre). */
    /** (a laranja tem o lado esquerdo completado com o espelho do direito: no cartaz está tapado por um prédio) */
    arvoreLaranja: { src: img('illustration/arvore-laranja-completa.webp'), width: 264, height: 300, alt: 'Ilustração do cartaz: árvore laranja de ramos abertos.' },
    arvorePequena: { src: img('illustration/arvore-pequena.webp'), width: 142, height: 300, alt: 'Ilustração do cartaz: árvore pequena de copa redonda verde.' },
    arvoreRedonda: { src: img('illustration/arvore-redonda.webp'), width: 135, height: 300, alt: 'Ilustração do cartaz: árvore de copa redonda verde-escura.' },
    arvoreClara: { src: img('illustration/arvore-clara.webp'), width: 132, height: 300, alt: 'Ilustração do cartaz: árvore de copa oval verde-clara.' },
    /** Parte de cima da mesma coluna (cidade-vertical.webp): o jardim suspenso com a estufa, as árvores e as casas pequenas que
     *  ficavam por cima de `prediosDireita` — sem fundo, topo limpo pela laje do telhado e base direita. No bilhete da 11.ª edição (Sobre), no retângulo das Conferências. */
    prediosTopo: {
      src: img('illustration/predios-topo-jardim.webp'),
      width: 559,
      height: 434,
      alt: 'Ilustração do cartaz: um jardim suspenso com estufa sobre um prédio, árvores e casas pequenas.',
    },
    /** Carruagem com os passageiros, da mesma ilustração (cidade-vertical.webp, linhas 1722–1944): mesma escala dos prédios. */
    comboioDireita: {
      src: img('illustration/comboio-direita.webp'),
      width: 900,
      height: 222,
      alt: 'Comboio com passageiros à janela.',
    },
    /** Só a carruagem com os passageiros (recorte de coesao-social.webp): no 3.º cartão dos subtemas, a partir de 768px,
     *  para os prédios do cartaz assentarem no tejadilho do comboio, como no grupo da direita do cartaz. */
    coesaoComboio: {
      src: img('illustration/coesao-social-comboio.webp'),
      width: 660,
      height: 199,
      alt: 'Comboio com passageiros à janela.',
    },
    /** Grupo de prédios do lado esquerdo do cartaz, recortado sem o fundo (PNG mestre e script de extração em
     *  originais-imagens/ilustracoes/). A torre mais alta é a Torre Lidador. Na página inicial, sobre os cartões dos subtemas. */
    edificios: {
      src: img('illustration/edificios-900.webp'),
      srcSet: `${img('illustration/edificios-480.webp')} 480w, ${img('illustration/edificios-900.webp')} 900w`,
      width: 900,
      height: 925,
      alt: 'Ilustração do cartaz: prédios da Maia com a Torre Lidador ao centro, uma casa de telhado laranja e árvores.',
    },
    skyline: {
      src: img('illustration/skyline.webp'),
      width: 1000,
      height: 1374,
      alt: 'Prédios altos e casas ilustradas com árvores.',
    },
    paisagem: {
      src: img('illustration/paisagem.webp'),
      width: 1400,
      height: 1196,
      alt: 'Paisagem periurbana ilustrada: cidade, bosque e campos agrícolas.',
    },
    bosqueFaixa: {
      src: img('illustration/bosque-faixa.webp'),
      srcSet: `${img('illustration/bosque-faixa-1100.webp')} 1100w, ${img('illustration/bosque-faixa.webp')} 2200w`,
      width: 2200,
      height: 480,
      alt: '',
    },
  },
  /** Dimensões intrínsecas dos logótipos (para reservar espaço e evitar saltos). */
  logoSize: {
    p3dt: [314, 136],
    uportoFlup: [800, 278],
    cegot: [412, 208],
    maia: [741, 226],
    maiaCultura: [512, 123],
    igap: [200, 107],
    jn: [138, 117],
  },
  logos: {
    p3dt: img('logos/p3dt.png'),
    uportoFlup: img('logos/uporto-flup.png'),
    cegot: img('logos/cegot.png'),
    maia: img('logos/maia.png'),
    maiaCultura: img('logos/maia-cultura.png'),
    igap: img('logos/igap.png'),
    jn: img('logos/jn.png'),
  },
} as const
