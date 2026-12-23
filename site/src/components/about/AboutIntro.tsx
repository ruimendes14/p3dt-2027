import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Footprints, MessagesSquare, Mic, Users } from 'lucide-react'

/**
 * Página Sobre — «O que são as P3DT?» e «Mais do que um congresso académico convencional».
 * Texto do documento «Texto para pagina web», transcrito sem alterações; os elementos gráficos
 * (círculos, formatos, ponte) só repetem palavras do próprio texto e estão ocultos para leitores de ecrã.
 * Versão anterior (texto corrido com destaque): versoes-anteriores/sobre-2026-12-22/About.tsx
 */

const formats = [
  { label: 'Conferências', Icon: Mic },
  { label: 'Mesas-redondas', Icon: Users },
  { label: 'Debate', Icon: MessagesSquare },
  { label: 'Saídas de campo', Icon: Footprints },
]

/* ---------- Diagrama de Venn: posições calculadas a partir da geometria ---------- */

const R = 150
const CIRCLES = [
  { cx: 185, cy: 175, fill: 'var(--color-ochre)' }, // conhecimento científico
  { cx: 335, cy: 175, fill: 'var(--color-petrol)' }, // experiência institucional
  { cx: 260, cy: 300, fill: 'var(--color-clay)' }, // contacto direto com os territórios
] as const
/** Animação de entrada: cada círculo (e o seu rótulo) parte afastado do centro do diagrama,
 *  na direção que une esse centro ao centro do círculo, e encaixa na posição final. */
const CENTROID = { x: CIRCLES.reduce((a, c) => a + c.cx, 0) / 3, y: CIRCLES.reduce((a, c) => a + c.cy, 0) / 3 }
const SPREAD = 46
const entryStyle = (i: number): CSSProperties => {
  const c = CIRCLES[i]
  const len = Math.hypot(c.cx - CENTROID.x, c.cy - CENTROID.y)
  return {
    '--venn-x': `${(((c.cx - CENTROID.x) / len) * SPREAD).toFixed(2)}px`,
    '--venn-y': `${(((c.cy - CENTROID.y) / len) * SPREAD).toFixed(2)}px`,
    '--venn-delay': `${i * 140}ms`,
  } as CSSProperties
}
const FONT = 19
const LINE = 23

/** Folga de um ponto em relação a uma zona do diagrama (positiva dentro, negativa fora).
 *  `inside`: círculos a que o ponto tem de pertencer; os restantes têm de ficar de fora. */
function clearance(x: number, y: number, inside: number[]) {
  let m = Infinity
  CIRCLES.forEach((c, i) => {
    const d = Math.hypot(x - c.cx, y - c.cy)
    m = Math.min(m, inside.includes(i) ? R - d : d - R)
  })
  return m
}

/** Centro da caixa w×h que fica o mais afastada possível dos limites da zona (margem do próprio
 *  círculo e interseções com os outros). Entre as posições com a melhor folga mínima, escolhe a que
 *  equilibra melhor as folgas de lados opostos (esquerda/direita, cima/baixo). */
function placeBox(inside: number[], w: number, h: number) {
  const N = 8
  const side = (x: number, y: number, ax: 'l' | 'r' | 't' | 'b') => {
    let m = Infinity
    for (let k = 0; k <= N; k++) {
      const f = k / N - 0.5
      const px = ax === 'l' ? x - w / 2 : ax === 'r' ? x + w / 2 : x + f * w
      const py = ax === 't' ? y - h / 2 : ax === 'b' ? y + h / 2 : y + f * h
      m = Math.min(m, clearance(px, py, inside))
    }
    return m
  }
  const sides = (x: number, y: number) => ({ l: side(x, y, 'l'), r: side(x, y, 'r'), t: side(x, y, 't'), b: side(x, y, 'b') })
  const own = CIRCLES.filter((_, i) => inside.includes(i))
  const x0 = Math.min(...own.map((c) => c.cx)) - R, x1 = Math.max(...own.map((c) => c.cx)) + R
  const y0 = Math.min(...own.map((c) => c.cy)) - R, y1 = Math.max(...own.map((c) => c.cy)) + R
  const search = (xa: number, xb: number, ya: number, yb: number, step: number) => {
    const cands: { x: number; y: number; m: number; imb: number }[] = []
    for (let x = xa; x <= xb; x += step) for (let y = ya; y <= yb; y += step) {
      if (clearance(x, y, inside) <= 0) continue
      const s = sides(x, y)
      const m = Math.min(s.l, s.r, s.t, s.b)
      cands.push({ x, y, m, imb: Math.abs(s.l - s.r) + Math.abs(s.t - s.b) })
    }
    if (!cands.length) return null
    const best = Math.max(...cands.map((c) => c.m))
    // tolerância de 1 unidade na folga mínima para ganhar equilíbrio entre lados opostos
    return cands.filter((c) => c.m >= best - 1).sort((a, b) => a.imb - b.imb || b.m - a.m)[0]
  }
  const coarse = search(x0, x1, y0, y1, 3)
  if (!coarse) return { x: own[0].cx, y: own[0].cy }
  const fine = search(coarse.x - 6, coarse.x + 6, coarse.y - 6, coarse.y + 6, 0.5) ?? coarse
  return { x: fine.x, y: fine.y }
}

/** Largura aproximada (Schibsted Grotesk 800 ≈ 0,56 em por carácter); substituída pela medida real no browser. */
const estimate = (t: string, size: number) => t.length * size * 0.56

const LABELS = [
  // dx: pequeno ajuste horizontal manual depois do cálculo automático
  { lines: ['Conhecimento', 'Científico'], zone: 0, color: 'var(--color-charcoal)', dx: 3 },
  { lines: ['Experiência', 'Institucional'], zone: 1, color: 'var(--color-cream)', dx: 0 },
  { lines: ['Contacto Direto', 'com os Territórios'], zone: 2, color: 'var(--color-charcoal)', dx: 0 },
]
const CORE_SIZE = 30

/** Posições: rótulos no centro da zona exclusiva de cada círculo; «P3DT» na interseção dos três. */
function layout(widths: number[], coreWidth: number) {
  return {
    labels: LABELS.map((l, i) => placeBox([l.zone], widths[i], LINE + FONT)),
    core: placeBox([0, 1, 2], coreWidth, CORE_SIZE),
  }
}

/** Três círculos sobrepostos: a «matriz comum» como combinação de três saberes. */
function MatrixDiagram() {
  const ref = useRef<SVGSVGElement>(null)
  const [pos, setPos] = useState(() =>
    layout(
      LABELS.map((l) => Math.max(...l.lines.map((t) => estimate(t, FONT)))),
      estimate('P3DT', CORE_SIZE),
    ),
  )
  // mede o texto real (depois de carregado o tipo de letra) e recalcula as posições
  useLayoutEffect(() => {
    const measure = () => {
      const svg = ref.current
      if (!svg) return
      const texts = [...svg.querySelectorAll('text')]
      const widths = texts.slice(0, LABELS.length).map((t) => Math.max(...[...t.querySelectorAll('tspan')].map((s) => s.getComputedTextLength())))
      const core = texts[LABELS.length]?.getComputedTextLength() ?? estimate('P3DT', CORE_SIZE)
      setPos(layout(widths, core))
    }
    measure()
    document.fonts?.ready.then(measure)
  }, [])
  // entrada: só com movimento permitido; dispara quando o diagrama entra no ecrã (uma vez)
  useLayoutEffect(() => {
    const svg = ref.current
    if (!svg || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    svg.classList.add('venn--armed')
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          svg.classList.add('is-in')
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(svg)
    return () => io.disconnect()
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 520 470" aria-hidden className="venn mx-auto w-full max-w-[30rem] overflow-visible" style={{ isolation: 'isolate' }}>
      {CIRCLES.map((c, i) => (
        <circle key={c.fill} cx={c.cx} cy={c.cy} r={R} fill={c.fill} className="venn-move" style={{ mixBlendMode: 'multiply', ...entryStyle(i) }} />
      ))}
      <g fontFamily="inherit" fontWeight="800" fontSize={FONT} textAnchor="middle" dominantBaseline="central">
        {LABELS.map((l, i) => (
          <text key={l.zone} fill={l.color} className="venn-move" style={entryStyle(l.zone)}>
            {l.lines.map((t, k) => (
              <tspan key={t} x={pos.labels[i].x + l.dx} y={pos.labels[i].y + (k - (l.lines.length - 1) / 2) * LINE}>
                {t}
              </tspan>
            ))}
          </text>
        ))}
        <text x={pos.core.x} y={pos.core.y} className="venn-core" fill="var(--color-cream)" fontSize={CORE_SIZE} fontWeight="900" letterSpacing="-0.5">
          P3DT
        </text>
      </g>
    </svg>
  )
}

export function WhatAreP3DT() {
  return (
    <section aria-labelledby="t-oque">
      <div className="container-p3 grid gap-12 py-[var(--space-section)] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="t-oque" className="h-section">
            O que são as P3DT?
          </h2>
          <div aria-hidden className="mt-6 hidden h-[6px] w-24 bg-ochre lg:block" />
        </div>
        <p
          data-reveal
          className="lead lg:col-span-8 first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-[4.6rem] first-letter:font-black first-letter:leading-[0.8] first-letter:text-brick"
        >
          As Conferências P3DT – Políticas Públicas, Planeamento e Desenvolvimento Territorial nasceram no seio do Grupo de Investigação 2
          (Cidades e Desenvolvimento Territorial) do CEGOT, com o propósito de aproximar a academia, as políticas públicas e a intervenção
          territorial. Desde as primeiras edições, assumem-se como um espaço de reflexão crítica e de debate sobre os desafios contemporâneos do
          desenvolvimento territorial, reunindo investigadores, decisores políticos, técnicos da administração pública, representantes
          institucionais e outros atores com intervenção direta no território. Ao longo das várias edições, têm abordado temas como
          descentralização e desenvolvimento, cidades intermédias e relações urbano-rurais, habitação, turismo urbano e, mais recentemente, os
          desafios sociais, económicos, ambientais e políticos que atravessam as cidades.
        </p>
      </div>

      {/* A matriz comum */}
      <div className="grain border-y-[3px] border-charcoal bg-paper">
        <div className="container-p3 grid items-center gap-12 py-[var(--space-section)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p data-reveal className="text-[1.6rem] font-extrabold leading-snug tracking-tight text-petrol md:text-[2rem]">
              Mantêm uma matriz comum: combinar conhecimento científico, experiência institucional e contacto direto com os territórios, através
              de conferências, mesas-redondas, debate e saídas de campo.
            </p>
            <ul aria-hidden className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t-2 border-charcoal/15 pt-8 sm:grid-cols-4">
              {formats.map(({ label, Icon }) => (
                <li key={label} className="flex min-w-0 flex-col items-center gap-3 text-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-petrol text-cream">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <span className="text-sm font-bold leading-tight">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="lg:col-span-6">
            <MatrixDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}

const pill =
  'shrink-0 rounded-full border-2 border-cream/70 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.04em] min-[360px]:px-3 min-[360px]:text-[0.66rem] text-cream sm:px-4 sm:py-1.5 sm:text-sm sm:tracking-[0.1em]'
const link = 'h-0 min-w-2 flex-1 border-t-2 border-dashed border-ochre'

export function BeyondCongress() {
  const hl = 'font-bold text-ochre'
  return (
    <section aria-labelledby="t-mais" className="grain bg-petrol py-[var(--space-section)] text-cream">
      <div className="container-p3 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="t-mais" className="h-section !text-cream">
            Mais do que um congresso académico <span className="text-ochre">convencional</span>
          </h2>
          {/* Ponte: teoria ↔ casos práticos; academia · política · sociedade */}
          <div aria-hidden className="mt-12 space-y-7">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 min-[360px]:gap-x-2 sm:gap-x-3">
              <span className={pill}>Teoria</span>
              <span className={link} />
              <span className={pill}>Casos práticos</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 min-[360px]:gap-x-2 sm:gap-x-3">
              <span className={pill}>Academia</span>
              <span className={link} />
              <span className={pill}>Política</span>
              <span className={link} />
              <span className={pill}>Sociedade</span>
            </div>
          </div>
        </div>
        <p data-reveal className="text-[1.15rem] leading-[1.6] text-cream/90 md:text-[1.25rem] lg:col-span-7">
          As P3DT procuram criar um espaço de <strong className={hl}>diálogo entre conhecimento e ação</strong>, onde os problemas territoriais
          são analisados a partir de diferentes escalas, disciplinas e experiências. A diversidade de temas e dos territórios que têm acolhido
          as diferentes edições traduz essa vocação: discutir políticas, planos, projetos e escolhas públicas a partir das realidades concretas
          dos lugares, procurando contribuir para decisões mais informadas e para formas de desenvolvimento territorial{' '}
          <strong className={hl}>
            socialmente mais justas, economicamente mais sustentáveis e ambientalmente mais responsáveis
          </strong>
          . É neste espírito que a 11.ª edição dá continuidade a um percurso já consolidado de{' '}
          <strong className={hl}>ligação entre teoria e casos práticos, entre academia, política e sociedade</strong>.
        </p>
      </div>
    </section>
  )
}
