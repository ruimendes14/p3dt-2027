import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Footprints, MapPin, MessageSquareQuote, Mic, Users } from 'lucide-react'
import { assets } from '../../config/assets'
import { event } from '../../config/event'
import { subthemes, type Subtheme } from '../../config/subthemes'
import { Sprout } from '../decor/Ornaments'
import { cn } from '../../lib/cn'

/**
 * Página Sobre — «11.ª edição · 2027».
 * Toda a informação vem de config/event.ts e config/subthemes.ts (nada acrescentado):
 * título da edição em destaque; subtemas agrupados por dia, com recorte circular da ilustração
 * de cada um; local, datas e formato num «bilhete» com as datas em grande.
 * Versão anterior (lista de campos): versoes-anteriores/sobre-edicao-2026-12-22/About.tsx
 */

const tone: Record<Subtheme['tone'], { ring: string; num: string }> = {
  field: { ring: 'border-field', num: 'text-ochre-ink' },
  teal: { ring: 'border-teal', num: 'text-teal-ink' },
  petrol: { ring: 'border-petrol', num: 'text-petrol' },
}

/** Subtemas agrupados pelo dia em que são debatidos (ordem do programa). */
const days = subthemes.reduce<{ label: string; items: Subtheme[] }[]>((acc, s) => {
  const last = acc[acc.length - 1]
  if (last && last.label === s.dayLabel) last.items.push(s)
  else acc.push({ label: s.dayLabel, items: [s] })
  return acc
}, [])

/** Formato — a frase original, separada nos seus quatro elementos. */
const formats = [
  { label: 'Conferências', Icon: Mic },
  { label: 'Mesas-redondas com casos locais', Icon: Users },
  { label: 'Comentários finais', Icon: MessageSquareQuote },
  { label: 'Saídas de campo', Icon: Footprints },
]

/** Ilustração do cartaz para o canto inferior direito de um retângulo do bilhete (decorativa). As margens negativas (`bleed`)
 *  anulam o espaçamento interior da caixa, levando-a até à borda direita e ao fundo. */
function TicketImg({
  art,
  className,
  sizes,
  bleed,
}: {
  art: { src: string; srcSet?: string; width: number; height: number }
  className: string
  sizes: string
  bleed: string
}) {
  return (
    <img
      src={art.src}
      srcSet={art.srcSet}
      sizes={art.srcSet ? sizes : undefined}
      alt=""
      width={art.width}
      height={art.height}
      loading="lazy"
      decoding="async"
      className={cn('edition-art pointer-events-none block h-auto max-w-none shrink select-none', bleed, className)}
    />
  )
}

function SubthemeItem({ s }: { s: Subtheme }) {
  const t = tone[s.tone]
  return (
    <li>
      <Link
        to={`/programa#${s.id}`}
        className="edition-sub group grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-5 md:grid-cols-1 md:justify-items-start md:gap-y-5"
      >
        <span aria-hidden className={cn('relative block aspect-square w-full overflow-hidden rounded-full border-[5px] bg-paper md:w-[min(11rem,100%)]', t.ring)}>
          <img
            src={s.image.src}
            alt=""
            width={s.image.width}
            height={s.image.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
          />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className={cn('text-[2.6rem] font-black leading-none tracking-tighter md:text-[3.4rem]', t.num)}>0{s.number}</span>
          <span className="mt-1 flex items-start gap-1.5 text-[1.55rem] font-extrabold leading-[1.05] tracking-tight md:text-[1.85rem]">
            <span className="underline decoration-transparent decoration-2 underline-offset-[0.18em] transition-colors group-hover:decoration-current group-focus-visible:decoration-current">
              {s.title}
            </span>
            <ArrowUpRight aria-hidden size={20} strokeWidth={2.5} className="mt-1 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
          </span>
          <span className="sr-only">, {s.dayLabel}</span>
        </span>
      </Link>
    </li>
  )
}

export function EditionOverview() {
  return (
    <section aria-labelledby="t-edicao" className="relative overflow-hidden pt-[var(--space-section)] pb-[calc(var(--space-section)*0.6)]">
      <div className="container-p3">
        {/* Título da edição */}
        <div data-reveal className="max-w-5xl">
          <p className="eyebrow mb-4">{event.editionLabel} · 2027</p>
          <h2
            id="t-edicao"
            className="min-w-0 text-[min(clamp(2.3rem,1.4rem+3.4vw,4.25rem),11.5vw)] font-black leading-[0.98] tracking-[-0.03em] text-brick"
          >
            {event.theme.line1} <span className="block text-charcoal">{event.theme.line2}</span>
          </h2>
        </div>

        {/* Subtemas por dia */}
        <div className="mt-12 md:mt-16">
          <h3 data-reveal className="eyebrow mb-6 flex items-center gap-3">
            <Sprout className="h-5 w-4 text-teal" />
            Subtemas
          </h3>
          <div className="grid gap-12 md:grid-cols-3 md:gap-x-8 lg:gap-x-12">
            {days.map((d, gi) => (
              <div
                key={d.label}
                data-reveal
                style={{ ['--reveal-delay' as string]: `${gi * 140}ms` }}
                className={cn('min-w-0', d.items.length === 2 && 'md:col-span-2', d.items.length === 3 && 'md:col-span-3')}
              >
                {/* cabeçalho do dia: data + linha que abrange os subtemas desse dia */}
                <p className="mb-6 flex items-center gap-3 text-[0.8125rem] font-bold uppercase tracking-[0.09em]">
                  <CalendarDays aria-hidden size={18} strokeWidth={2.4} className="shrink-0 text-brick" />
                  <span className="shrink-0">{d.label}</span>
                  <span aria-hidden className="edition-day-line h-[3px] flex-1 bg-charcoal" />
                </p>
                <ol
                  start={d.items[0].number}
                  className={cn('grid gap-6 md:gap-x-8 lg:gap-x-12', d.items.length === 2 && 'md:grid-cols-2', d.items.length === 3 && 'md:grid-cols-3')}
                >
                  {d.items.map((s) => (
                    <SubthemeItem key={s.id} s={s} />
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* Bilhete: local, datas e formato */}
        <div data-reveal className="edition-ticket relative mt-12 md:mt-16">
          {/* Ordem cronológica: local · 31 de março · 1 e 2 de abril. Cada retângulo leva, no canto inferior direito, ilustrações
              do cartaz ligadas ao que lá acontece:
              – Local: os prédios coloridos com o ciclista e o peão sobre a carruagem do metro (a paragem de metro do Fórum);
              – Saída de campo: os prédios da Maia com a Torre Lidador (o território percorrido);
              – Conferências: o jardim suspenso com árvores sobre os prédios (a cidade e a natureza, tema da edição).
              À esquerda, em cada um, árvores do cartaz (laranja; verde-clara e redonda; três pequenas verdes, decrescentes).
              As ilustrações estão no fluxo da caixa (nunca tapam o texto), encostadas à borda direita e assentes no fundo. */}
          <dl className="grid rounded-[3px] border-[3px] border-charcoal bg-paper md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.1fr]">
            <div className="flex flex-col gap-3 overflow-hidden border-b-[3px] border-dashed border-charcoal/35 p-6 md:p-7 lg:border-b-0 lg:border-r-[3px]">
              <dt className="eyebrow flex items-center gap-2 text-charcoal">
                <MapPin aria-hidden size={17} strokeWidth={2.5} className="text-brick" />
                Local
              </dt>
              <dd className="text-[1.7rem] font-extrabold leading-[1.1] tracking-tight md:text-[2rem]">{event.venue}</dd>
              <dd aria-hidden className="mt-auto flex items-end justify-between gap-3 pt-3">
                <TicketImg art={assets.illustration.arvoreLaranja} sizes="5.4rem" className="w-[5.4rem]" bleed="-mb-6 md:-mb-7" />
                {/* os prédios com o ciclista e o peão assentes na carruagem do metro, como no cartaz (mesma escala e mesma
                    borda direita: a carruagem, alongada, tem 1578/1148 da largura dos prédios e a frente sobressai à esquerda) */}
                <span className="-mr-6 -mb-6 flex w-[9.5rem] shrink-0 flex-col items-end md:-mr-7 md:-mb-7">
                  <TicketImg art={assets.illustration.prediosCompleto} sizes="9.5rem" className="w-full" bleed="" />
                  <TicketImg art={assets.illustration.carruagem} sizes="13rem" className="w-[137.5%]" bleed="" />
                </span>
              </dd>
            </div>
            <div className="flex flex-col gap-2 overflow-hidden border-b-[3px] border-dashed border-charcoal/35 p-6 md:border-l-[3px] md:p-7 lg:border-b-0 lg:border-l-0 lg:border-r-[3px]">
              <dt className="eyebrow flex items-center gap-2 text-charcoal">
                <Footprints aria-hidden size={17} strokeWidth={2.5} className="text-brick" />
                Saída de campo
              </dt>
              <dd aria-hidden className="flex items-baseline gap-2 text-teal-ink">
                <span className="whitespace-nowrap text-[4.2rem] font-black leading-none tracking-tighter">31</span>
                <span className="text-xl font-extrabold">março</span>
              </dd>
              <dd className="font-semibold">
                {event.dates.fieldTrip.label} <span className="font-normal text-muted">(limitada aos formandos e convidados)</span>
              </dd>
              <dd aria-hidden className="mt-auto flex items-end justify-between gap-3 pt-3">
                <span className="-mb-6 flex items-end gap-2.5 md:-mb-7">
                  <TicketImg art={assets.illustration.arvoreClara} sizes="2.9rem" className="w-[2.9rem]" bleed="" />
                  <TicketImg art={assets.illustration.arvoreRedonda} sizes="2.35rem" className="w-[2.35rem]" bleed="" />
                </span>
                <TicketImg art={assets.illustration.edificiosEspelho} sizes="8.5rem" className="w-[8.5rem]" bleed="-mr-6 mb-[calc(-1.5rem-0.6rem)] md:-mr-7 md:mb-[calc(-1.75rem-0.6rem)]" />
              </dd>
            </div>
            <div className="relative flex flex-col gap-2 overflow-hidden p-6 md:col-span-2 md:p-7 md:pr-[13rem] lg:col-span-1 lg:pr-7">
              <dt className="eyebrow flex items-center gap-2 text-charcoal">
                <Mic aria-hidden size={17} strokeWidth={2.5} className="text-brick" />
                Conferências
              </dt>
              <dd aria-hidden className="flex items-baseline gap-2 text-brick">
                <span className="whitespace-nowrap text-[4.2rem] font-black leading-none tracking-tighter">1–2</span>
                <span className="text-xl font-extrabold">abril</span>
              </dd>
              <dd className="font-semibold">{event.dates.label}</dd>
              {/* no tablet esta caixa ocupa a largura toda: as ilustrações passam para o canto, ao lado do texto */}
              <dd aria-hidden className="mt-auto flex items-end justify-between gap-4 pt-3 md:absolute md:bottom-0 md:right-0 md:pt-0 lg:static lg:pt-3">
                {/* fila de três árvores, cada uma mais pequena do que a anterior */}
                <span className="-mb-6 flex items-end gap-2 md:mb-0 lg:-mb-7">
                  <TicketImg art={assets.illustration.arvorePequena} sizes="2.7rem" className="w-[2.7rem]" bleed="" />
                  <TicketImg art={assets.illustration.arvorePequena} sizes="2.15rem" className="w-[2.15rem]" bleed="" />
                  <TicketImg art={assets.illustration.arvorePequena} sizes="1.7rem" className="w-[1.7rem]" bleed="" />
                </span>
                <TicketImg art={assets.illustration.prediosTopo} sizes="11rem" className="w-44" bleed="-mr-6 -mb-6 md:mr-0 md:mb-0 lg:-mr-7 lg:-mb-7" />
              </dd>
            </div>
            <div className="flex flex-col gap-4 border-t-[3px] border-charcoal p-6 md:col-span-2 md:p-7 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8">
              <dt className="eyebrow shrink-0 text-charcoal">Formato</dt>
              <dd>
                <ul className="flex flex-wrap gap-2.5">
                  {formats.map(({ label, Icon }) => (
                    <li
                      key={label}
                      className="inline-flex items-center gap-2 rounded-[1.25rem] border-2 border-charcoal bg-cream px-3.5 py-1.5 text-[0.95rem] font-semibold"
                    >
                      <Icon aria-hidden size={16} strokeWidth={2.4} className="shrink-0 text-brick" />
                      {label}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
