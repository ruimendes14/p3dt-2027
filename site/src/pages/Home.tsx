import { Fragment, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarPlus, MapPin, Footprints } from 'lucide-react'
import { event } from '../config/event'
import { assets } from '../config/assets'
import { subthemes } from '../config/subthemes'
import { program, sessionKindLabels } from '../config/program'
import { getPerson } from '../config/people'
import { editions, currentEdition } from '../config/editions'
import { isRegistrationOpen, registrationMessages, registrationOptions } from '../config/registration'
import { ButtonLink } from '../components/ui/ButtonLink'
import { SectionHeading } from '../components/ui/SectionHeading'
import { EditionCard } from '../components/history/EditionCard'
import { PartnerStrip } from '../components/partners/PartnerStrip'
import { FieldRow, FanTree } from '../components/decor/Ornaments'
import { useEventPhase } from '../lib/useCountdown'
import { downloadIcs } from '../lib/ics'
import { buildSpeakerGroups } from '../lib/speakers'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { cn } from '../lib/cn'
import { kindIsRedundant } from '../lib/sessionLabel'
import { ActionLink } from '../components/ui/ActionLink'
import { PersonPeek } from '../components/program/PersonPeek'

/* ------------------------------------------------------------------ HERO */
// Por ordem cronológica: a saída de campo (31 de março) antecede as conferências.
const heroFacts = [
  { label: 'Saída de campo', big: '31 março', small: '2027', compact: '31 de março de 2027', accent: true },
  { label: 'Conferências', big: '1 e 2 abril', small: '2027', compact: '1 e 2 de abril de 2027' },
  { label: 'Local', big: 'Maia', small: 'Fórum da Maia', compact: 'Fórum da Maia, Maia' },
]

/** Pixel transparente: «src» de recurso da torre em ecrãs onde está oculta. */
const BLANK_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      // --strip-h: altura da faixa de campos; a torre termina onde a faixa começa.
      className="hero grain relative overflow-hidden bg-cream [--strip-h:150px] sm:[--strip-h:240px] md:[--strip-h:280px] lg:[--strip-h:clamp(8.5rem,19svh,13rem)] xl:[--strip-h:clamp(8.5rem,19svh,15rem)]"
    >
      {/* Prédios do cartaz com a Torre Lidador, espelhados: o corte do próprio cartaz fica do lado do bordo direito do ecrã.
          Assentam na faixa de campos (7% da base por trás da faixa) e a largura deixa o título em três linhas (≥ 1024px).
          <picture> com media: em ecrãs < 1024px estão ocultos e o ficheiro não é descarregado. */}
      <picture className="contents">
        <source media="(min-width: 1024px)" srcSet={assets.illustration.edificiosEspelho.srcSet} sizes="min(31vw, 480px)" />
        <img
          src={BLANK_PIXEL}
          alt={assets.illustration.edificiosEspelho.alt}
          width={assets.illustration.edificiosEspelho.width}
          height={assets.illustration.edificiosEspelho.height}
          className="hero-edificios pointer-events-none hidden select-none [animation:rise_1.2s_var(--ease-out-soft)_both] lg:block"
          fetchPriority="high"
        />
      </picture>

      <div className="container-p3 relative pt-[calc(var(--header-h)+1rem)] sm:pt-[calc(var(--header-h)+2.5rem)] md:pt-[calc(var(--header-h)+3.5rem)] lg:pt-[calc(var(--header-h)+clamp(1.25rem,4.5svh,3.5rem))]">
        <div className="hero-copy">
          <p className="eyebrow mb-3 [animation:rise_.9s_var(--ease-out-soft)_both] sm:mb-6 md:text-[0.95rem] lg:mb-4">
            11.ª edição das Conferências P3DT 2027
          </p>
          <h1
            id="hero-titulo"
            className="display [animation:rise_1s_.08s_var(--ease-out-soft)_both]"
            // Limitado também pela altura do ecrã (svh), para a capa caber em ecrãs baixos.
            style={{ fontSize: 'clamp(2.5rem, min(6.1vw, 10svh), 6.4rem)', lineHeight: 0.9 }}
          >
            <span className="block">Territórios</span>
            <span className="block">Periurbanos:</span>
            <span className="block text-charcoal">Sinergias e&nbsp;Tensões</span>
          </h1>
          <p className="caps mt-4 max-w-xl text-[0.9rem] font-semibold leading-snug text-ochre-ink [animation:rise_1s_.16s_var(--ease-out-soft)_both] sm:mt-7 sm:text-[1.05rem] md:text-[1.2rem] lg:mt-5 lg:max-w-4xl">
            Políticas Públicas, Planeamento e Desenvolvimento Territorial
          </p>

          <dl className="mt-5 grid max-w-3xl border-t-[3px] border-charcoal [animation:rise_1s_.24s_var(--ease-out-soft)_both] sm:mt-10 sm:grid-cols-[1.1fr_1.3fr_1fr] lg:mt-7">
            {heroFacts.map((f, i) => (
              <div
                key={f.label}
                className={cn(
                  'grid grid-cols-1 items-baseline gap-x-2 gap-y-0.5 min-[19em]:grid-cols-[8.25rem_1fr] min-[19em]:gap-2 border-b border-charcoal/15 py-2 sm:block sm:border-b-0 sm:py-4 lg:py-3',
                  i < heroFacts.length - 1 && 'sm:border-r sm:border-charcoal/20',
                  i === 0 ? 'sm:pr-5' : 'sm:px-5',
                  i === heroFacts.length - 1 && 'sm:pr-0',
                )}
              >
                <dt className="eyebrow">{f.label}</dt>
                <dd className="sm:mt-1">
                  <span className={cn('font-bold sm:hidden', f.accent && 'text-terracotta-ink')}>{f.compact}</span>
                  <span
                    className={cn(
                      'hidden text-[2rem] font-black uppercase leading-none tracking-tight sm:block',
                      f.accent && 'text-terracotta-ink',
                    )}
                  >
                    {f.big}
                  </span>
                  <span className="mt-1 hidden font-semibold uppercase tracking-[0.06em] sm:block">{f.small}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap gap-3 [animation:rise_1s_.32s_var(--ease-out-soft)_both] sm:mt-9 lg:mt-7">
            {/* Enquanto as inscrições não abrem, a ação principal é o programa. */}
            {registrationOptions.some(isRegistrationOpen) ? (
              <>
                <ButtonLink to="/inscricoes">Inscrições</ButtonLink>
                <ButtonLink to="/programa" variant="secondary">
                  Ver programa
                </ButtonLink>
              </>
            ) : (
              <>
                <ButtonLink to="/programa">Ver programa</ButtonLink>
                <ButtonLink to="/inscricoes" variant="secondary">
                  Inscrições
                </ButtonLink>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Faixa de campos com o agricultor — base do cartaz */}
      <div className="relative mt-6 sm:mt-12 md:mt-14 lg:mt-[clamp(1.5rem,5svh,3.5rem)]">
        <img
          src={assets.illustration.campoPanorama.src}
          srcSet={assets.illustration.campoPanorama.srcSet}
          sizes="100vw"
          width={assets.illustration.campoPanorama.width}
          height={assets.illustration.campoPanorama.height}
          alt={assets.illustration.campoPanorama.alt}
          className="block h-[var(--strip-h)] w-full object-cover object-[42%_40%] lg:object-[42%_18%]"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}

/* ----------------------------------------------------- FAIXA DE FACTOS */
const small = 'text-sm font-semibold uppercase leading-tight tracking-[0.08em] text-cream/85'
const big = 'text-[3.5rem] font-black leading-none tracking-tighter text-ochre tabular-nums'

function KeyFacts() {
  const status = useEventPhase(event.dates.start, event.dates.end)
  return (
    <section aria-label="Informação essencial" className="bg-petrol text-cream">
      <div className="container-p3 grid items-center gap-6 py-8 sm:grid-cols-2 xl:grid-cols-12">
        <div className="order-1 xl:col-span-3">
          {status.phase === 'before' ? (
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className={small}>{status.days === 1 ? 'Falta' : 'Faltam'}</span>
              <span className={big}>{status.days}</span>
              <span className={small}>
                {status.days === 1 ? 'dia' : 'dias'} até às
                <br />
                conferências
              </span>
            </p>
          ) : status.phase === 'during' ? (
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className={big}>Hoje</span>
              <span className={small}>
                {status.day}.º dia das
                <br />
                conferências
              </span>
            </p>
          ) : (
            <p>
              <span className="block text-xl font-extrabold text-ochre">Conferências concluídas</span>
              <span className="mt-1 block text-sm text-cream/75">
                {event.dates.label} · {event.venue}
              </span>
            </p>
          )}
        </div>
        <ul className="order-2 grid gap-4 text-[0.95rem] sm:order-3 sm:col-span-2 sm:grid-cols-3 sm:border-t sm:border-cream/15 sm:pt-6 xl:order-2 xl:col-span-6 xl:border-t-0 xl:pt-0">
          <li className="flex gap-3">
            <MapPin aria-hidden className="mt-0.5 shrink-0 text-turquoise" size={18} />
            <span>
              <strong className="block text-cream">{event.venue}</strong>
              <span className="text-cream/75">{event.city}</span>
            </span>
          </li>
          <li className="flex gap-3">
            <CalendarPlus aria-hidden className="mt-0.5 shrink-0 text-turquoise" size={18} />
            <span>
              <strong className="block text-cream">1 e 2 de abril</strong>
              <span className="text-cream/75">Conferências e mesas-redondas</span>
            </span>
          </li>
          <li className="flex gap-3">
            <Footprints aria-hidden className="mt-0.5 shrink-0 text-turquoise" size={18} />
            <span>
              <strong className="block text-cream">31 de março</strong>
              <span className="text-cream/75">Saída de campo</span>
            </span>
          </li>
        </ul>
        <div className="order-3 sm:order-2 sm:text-right xl:order-3 xl:col-span-3">
          <button type="button" onClick={downloadIcs} className="btn btn-light max-w-full text-left [overflow-wrap:anywhere]">
            <CalendarPlus aria-hidden size={18} />
            Adicionar ao calendário
          </button>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- APRESENTAÇÃO */
function Presentation() {
  return (
    <section aria-labelledby="apresentacao" className="section">
      <div className="container-p3 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div data-reveal>
            <h2 id="apresentacao" className="h-section">
              Compreender as sinergias e tensões dos territórios periurbanos
            </h2>
          </div>
          <div data-reveal className="prose-p3 mt-10 text-[1.12rem] leading-relaxed">
            <p className="lead first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-[4.6rem] first-letter:font-black first-letter:leading-[0.8] first-letter:text-brick">
              Os territórios periurbanos constituem hoje espaços estratégicos de transformação, interface e articulação territorial.
              Situados entre a cidade consolidada e os espaços rurais, apresentam configurações complexas, onde coexistem habitação,
              atividades económicas, infraestruturas, agricultura, espaços naturais e múltiplas formas de uso do solo.
            </p>
            <p>
              A 11.ª edição das Conferências P3DT – Políticas Públicas, Planeamento e Desenvolvimento Territorial, subordinada ao tema
              «Territórios Periurbanos: Sinergias e Tensões», propõe uma reflexão crítica sobre estes territórios, procurando compreender
              simultaneamente as oportunidades que resultam das complementaridades entre urbano e rural e as tensões associadas à sua
              transformação.
            </p>
            <p>
              Ao longo de dois dias, no {event.venue}, o programa organiza-se em torno dos subtemas Agricultura Periurbana, Transição
              Ecológica e Coesão Social, através de conferências, mesas-redondas, apresentação de experiências e casos locais, comentários
              finais e saídas de campo.
            </p>
          </div>
          <p
            data-reveal
            className="mt-8 border-l-[6px] border-ochre pl-6 text-[1.35rem] font-extrabold leading-snug tracking-tight text-petrol md:text-[1.6rem]"
          >
            Mantendo a matriz que tem caracterizado as Conferências P3DT, pretende aproximar investigação científica, políticas públicas e
            intervenção territorial, promovendo o diálogo entre a academia, os decisores e os atores sociais.
          </p>
          <div data-reveal className="mt-10">
            <ButtonLink to="/sobre" variant="secondary">
              Sobre as P3DT
            </ButtonLink>
          </div>
        </div>

        <figure data-reveal className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <a
              href={assets.poster.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="desc-nova-janela"
              className="group block rotate-[1.5deg] transition-transform duration-500 hover:rotate-0"
            >
              <img
                src={assets.poster.srcSmall}
                srcSet={`${assets.poster.srcSmall} 640w, ${assets.poster.src} 1400w`}
                sizes="(min-width: 1024px) 34vw, 90vw"
                width={640}
                height={905}
                alt={assets.poster.alt}
                loading="lazy"
                decoding="async"
                className="w-full shadow-[14px_14px_0_0_var(--color-charcoal)]"
              />
            </a>
            <figcaption className="mt-8 flex items-center justify-between gap-4 text-sm text-muted">
              <span>Cartaz oficial · {event.illustrationCredit.replace('Ilustração do cartaz: ', 'ilustração de ')}</span>
              <a
                href={assets.poster.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="desc-nova-janela"
                className="hit-area link-quiet text-teal-ink hover:text-brick"
              >
                Ver cartaz
              </a>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ SUBTEMAS */
const subthemeTone = {
  field: 'bg-field text-charcoal',
  teal: 'bg-teal-ink text-paper',
  petrol: 'bg-petrol text-cream',
} as const

/* Telemóvel: prédios do cartaz com a Torre Lidador, assentes no 1.º cartão (a cidade e as suas margens).
   A base fica 7% por trás do cartão (o cartão está à frente), para nenhum prédio parecer suspenso; a aresta esquerda
   é o corte do próprio cartaz e alinha com o bordo esquerdo do cartão. */
function SubthemeBuildings({ className }: { className?: string }) {
  const b = assets.illustration.edificios
  return (
    <img
      src={b.src}
      srcSet={b.srcSet}
      sizes="52vw"
      width={b.width}
      height={b.height}
      alt={b.alt}
      loading="lazy"
      decoding="async"
      className={cn('pointer-events-none block h-auto translate-y-[7%] select-none', className)}
    />
  )
}

/* ≥ 768px: prédios da coluna direita do cartaz (antiga ilustração da capa), cortados pela linha dos telhados,
   com o passeio e o peão; assentam no tejadilho da carruagem do 3.º cartão, que vem da mesma ilustração
   (mesma escala, continua exatamente onde o passeio acaba). A aresta direita é o corte do cartaz. */
function SubthemeCity({ className }: { className?: string }) {
  const b = assets.illustration.prediosDireita
  return (
    <img
      src={b.src}
      srcSet={b.srcSet}
      sizes="28vw"
      width={b.width}
      height={b.height}
      alt={b.alt}
      loading="lazy"
      decoding="async"
      className={cn('pointer-events-none block h-auto translate-y-px select-none', className)}
    />
  )
}

function Subthemes() {
  return (
    <section aria-labelledby="subtemas" className="section relative overflow-hidden bg-paper">
      <FieldRow className="absolute inset-x-0 top-3 h-6 text-teal/50" />
      <div className="container-p3">
        {/* Título e introdução nas duas primeiras colunas; a terceira fica para os prédios, que assentam no 3.º cartão.
            No telemóvel, os prédios assentam no 1.º cartão, com a introdução ao lado. */}
        <div data-reveal className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-x-4 md:mb-10 md:grid-cols-3 md:gap-x-5 lg:gap-x-7">
          <h2 id="subtemas" className="h-section col-span-2">
            Agricultura, ecologia e sociedade nas margens da cidade
          </h2>
          <SubthemeBuildings className="relative z-0 col-start-1 row-start-2 mt-6 w-full self-end md:hidden" />
          <p className="col-start-2 row-start-2 mt-6 self-end pb-8 text-muted md:text-[length:var(--text-lead)] md:leading-[var(--text-lead--line-height)] md:col-span-2 md:col-start-1 md:mt-5 md:max-w-xl md:pb-0">
            Cada subtema reúne uma conferência, uma mesa-redonda com um caso local e um comentário final.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3 md:gap-5 lg:gap-7">
          {subthemes.map((s, i) => (
            <div
              key={s.id}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 110}ms` }}
              className={cn('relative flex flex-col', i === 1 && 'md:mt-10', i === 2 && 'md:mt-20')}
            >
              {/* 3.º cartão (≥ 768px): a ilustração fica só com a carruagem e os prédios assentam no tejadilho.
                  O espaço que a ilustração perde passa para cima do cartão (3/4 − 222/900 da largura),
                  para o texto manter o ritmo desencontrado dos três cartões. */}
              {i === 2 && <div aria-hidden className="hidden pt-[50.33%] md:block" />}
              <div className="relative flex flex-1 flex-col">
                {i === 2 && <SubthemeCity className="absolute inset-x-0 bottom-full hidden w-full md:block" />}
                <article
                  className={cn('grain group relative z-10 flex flex-1 flex-col overflow-hidden rounded-[3px]', subthemeTone[s.tone])}
                >
                  <picture className="relative block overflow-hidden">
                    {i === 2 && <source media="(min-width: 768px)" srcSet={assets.illustration.comboioDireita.src} />}
                    <img
                      src={s.image.src}
                      alt={i === 2 ? assets.illustration.comboioDireita.alt : s.image.alt}
                      width={s.image.width}
                      height={s.image.height}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]',
                        i === 2 && 'md:aspect-[900/222]',
                      )}
                    />
                  </picture>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[3.8rem] font-black leading-none tracking-tighter opacity-90">0{s.number}</span>
                      <span className="text-xs font-bold uppercase tracking-[0.1em]">{s.dayLabel}</span>
                    </div>
                    <h3 className="mt-3 text-[1.85rem] font-extrabold leading-[1.02] tracking-tight">{s.title}</h3>
                    <p className="mt-3 flex-1">{s.summary}</p>
                    <Link
                      to={`/programa#${s.id}`}
                      className="hit-area mt-6 inline-flex items-center gap-2 self-start border-b-2 border-current pb-0.5 text-sm font-bold uppercase tracking-[0.06em]"
                    >
                      Ver no programa
                      <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------- DESTAQUE DO PROGRAMA */
function ProgramPreview() {
  const fieldDay = program[0]
  const mainDays = program.slice(1)
  return (
    <section aria-labelledby="programa-destaque" className="section">
      <div className="container-p3">
        <SectionHeading
          id="programa-destaque"

          title="Dois dias de conferências e debate"
          align="split"
          aside={
            <p className="text-sm text-muted md:text-right">
              Programa provisório · <span className="pending-star">*</span> aguarda confirmação
            </p>
          }
        />
        <ol className="grid gap-6 lg:grid-cols-3">
          {/* 31 de março — saída de campo (primeiro, por ordem cronológica) */}
          <li data-reveal className="flex flex-col overflow-hidden rounded-[3px] border-2 border-dashed border-terracotta-ink/70">
            <img
              src={assets.illustration.skyline.src}
              alt=""
              width={assets.illustration.skyline.width}
              height={assets.illustration.skyline.height}
              loading="lazy"
              decoding="async"
              className="h-44 w-full object-cover object-[50%_75%]"
            />
            <article className="flex flex-1 flex-col p-5" aria-labelledby="dia-31-marco">
              <p className="eyebrow text-terracotta-ink">Atividade complementar</p>
              <p className="mt-2 text-[3.6rem] font-black leading-[0.8] tracking-tighter">31</p>
              <p className="eyebrow mt-2">março · {fieldDay.weekday}</p>
              <h3 id="dia-31-marco" className="mt-4 text-xl font-extrabold leading-tight">
                {fieldDay.sessions[0].title}
              </h3>
              <p className="mt-1 font-semibold tabular-nums">
                {fieldDay.sessions[0].start} – {fieldDay.sessions[0].end}
              </p>
              <p className="mt-1 text-muted">{fieldDay.sessions[0].note}</p>
              <div className="mt-auto pt-5">
                <ActionLink to="/programa#31-marco" className="text-sm">
                  Detalhes da saída de campo
                </ActionLink>
              </div>
            </article>
          </li>

          {mainDays.map((d, i) => {
            const dayThemes = subthemes.filter((st) => st.dayId === d.id)
            return (
              <li
                key={d.id}
                data-reveal
                style={{ ['--reveal-delay' as string]: `${(i + 1) * 100}ms` }}
                className="flex flex-col overflow-hidden rounded-[3px] border-2 border-charcoal bg-paper"
              >
                {/* Ilustração dos subtemas do dia (uma ou duas, lado a lado) */}
                <div className="flex h-44 border-b-2 border-charcoal">
                  {dayThemes.map((st) => (
                    <img
                      key={st.id}
                      src={st.image.src}
                      alt=""
                      width={st.image.width}
                      height={st.image.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full min-w-0 flex-1 object-cover object-[50%_35%]"
                    />
                  ))}
                </div>
                <article aria-labelledby={`dia-${d.id}`} className="flex flex-1 flex-col">
                  {/* Cabeçalho com a mesma altura nos dois dias: o subtema fica ao lado do número (até duas linhas, que cabem
                      na altura do número) e a data por baixo, para que as linhas divisórias dos dois cartões fiquem alinhadas. */}
                  <header className="border-b-2 border-charcoal p-5">
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-x-4">
                      <p className="text-[3.6rem] font-black leading-[0.8] tracking-tighter">{d.label.split(' ')[0]}</p>
                      <h3
                        id={`dia-${d.id}`}
                        className="max-w-[13rem] justify-self-end text-right text-sm font-bold leading-tight text-brick"
                      >
                        {d.title}
                      </h3>
                    </div>
                    <p className="eyebrow mt-2">abril · {d.weekday}</p>
                  </header>
                  <ol className="divide-y divide-charcoal/10 px-5">
                    {d.sessions
                      .filter((s) => ['opening', 'keynote', 'roundtable', 'fieldtrip', 'closing'].includes(s.kind))
                      .map((s) => {
                        const names = s.kind === 'keynote' ? s.participants?.[0] : undefined
                        const showKind = !kindIsRedundant(s)
                        return (
                          <li key={s.id} className="grid grid-cols-[3.6rem_1fr] gap-3 py-3">
                            <span className="font-extrabold tabular-nums">{s.start}</span>
                            <span>
                              {(showKind || s.subtheme || names) && (
                                <span className="block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                                  {(showKind || names) && sessionKindLabels[s.kind]}
                                  {(showKind || names) && s.subtheme ? ' · ' : ''}
                                  {s.subtheme ? `Subtema\u00a0${s.subtheme}` : ''}
                                </span>
                              )}
                              <span className="font-semibold leading-snug">
                                {names ? (
                                  <>
                                    {names.ids.map((id, k) => (
                                      <Fragment key={id}>
                                        {k > 0 && ' e '}
                                        <PersonPeek id={id} />
                                      </Fragment>
                                    ))}
                                    {names.pending && <span className="pending-star">*</span>}
                                  </>
                                ) : (
                                  <>
                                    {s.title}
                                    {s.detail ? ` ${s.detail}` : ''}
                                  </>
                                )}
                              </span>
                            </span>
                          </li>
                        )
                      })}
                  </ol>
                </article>
              </li>
            )
          })}
        </ol>
        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink to="/programa">Ver programa completo</ButtonLink>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------- ORADORES */
function Speakers() {
  const groups = buildSpeakerGroups()
  const keynotes = groups.find((g) => g.id === 'conferencistas')!.speakers
  const total = new Set(groups.flatMap((g) => g.speakers.map((s) => s.id))).size
  return (
    <section aria-labelledby="oradores-destaque" className="section grain bg-cream">
      <div className="container-p3">
        <SectionHeading
          id="oradores-destaque"
          title="Conferencistas"
          align="split"
          intro="Uma conferência para cada subtema. As mesas-redondas, a moderação e os comentários finais estão na página dos oradores."
        />
        <ol className="border-t-[3px] border-charcoal">
          {keynotes.map((s, i) => {
            const a = s.appearances[0]
            const st = subthemes.find((x) => x.number === a.subtheme)
            const photo = getPerson(s.id).photo
            return (
              <li key={s.id} data-reveal style={{ ['--reveal-delay' as string]: `${i * 90}ms` }} className="border-b-2 border-charcoal/80">
                <Link
                  to={`/programa#${a.sessionId}`}
                  className="group grid items-center gap-x-5 gap-y-3 py-6 sm:grid-cols-[auto_1fr] md:grid-cols-[auto_minmax(0,1fr)_minmax(0,16rem)] md:gap-x-8 md:py-7"
                >
                  {photo ? (
                    <img
                      src={photo.src}
                      alt=""
                      width={176}
                      height={176}
                      loading="lazy"
                      decoding="async"
                      className="h-28 w-28 rounded-full border-[3px] border-charcoal object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-36 sm:w-36 lg:h-44 lg:w-44"
                      style={{ objectPosition: photo.position ?? 'center 25%' }}
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="h-28 w-28 rounded-full border-[3px] border-charcoal/25 bg-sand/60 sm:h-36 sm:w-36 lg:h-44 lg:w-44"
                    />
                  )}
                  <span className="min-w-0">
                    <span className="block text-sm font-bold uppercase tracking-[0.1em] text-ochre-ink">
                      Subtema {a.subtheme} · {st?.title}
                    </span>
                    <span className="mt-2 block text-[clamp(2.2rem,1rem+3.2vw,3.4rem)] font-extrabold leading-[0.95] tracking-tight transition-colors group-hover:text-brick">
                      {s.name}
                      {a.pending && (
                        <>
                          <span className="pending-star" aria-hidden>
                            *
                          </span>
                          <span className="sr-only"> (aguarda confirmação)</span>
                        </>
                      )}
                    </span>
                  </span>
                  <span className="flex items-baseline justify-between gap-4 text-muted sm:col-start-2 md:col-start-3">
                    <span>{a.affiliation}</span>
                    <ArrowRight aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1" size={22} />
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>

        <div data-reveal className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <ButtonLink to="/oradores" variant="secondary">
            Todos os oradores ({total})
          </ButtonLink>
          {keynotes.some((s) => s.appearances.some((a) => a.pending)) && (
            <p className="text-sm text-muted">
              <span className="pending-star">*</span> aguarda confirmação
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- INSCRIÇÕES */
function Registration() {
  const open = registrationOptions.some(isRegistrationOpen)
  return (
    <section aria-labelledby="inscricoes-destaque" className="grain relative overflow-hidden bg-petrol py-12 text-cream md:py-14">
      <FanTree className="absolute -right-6 top-6 hidden h-56 w-40 text-teal/40 lg:block" />
      <div className="container-p3 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div data-reveal className="lg:col-span-7">
          <h2 id="inscricoes-destaque" className="h-section text-cream">
            {open ? 'Inscrições abertas' : 'As inscrições abrem brevemente'}
          </h2>
          <p className="mt-5 max-w-2xl text-cream/85">{registrationMessages.general}</p>
          <div className="mt-8">
            <ButtonLink to="/inscricoes" variant="light">
              {open ? 'Inscrever-me' : 'Ver modalidades'}
            </ButtonLink>
          </div>
        </div>
        <div data-reveal className="lg:col-span-5">
          <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-ochre">Três modalidades</h3>
          <ul className="mt-3 divide-y divide-cream/15 border-y border-cream/15">
            {registrationOptions.map((o) => (
              <li key={o.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                <span className="text-lg font-bold">{o.title}</span>
                {o.detail && <span className="text-sm text-cream/75">{o.detail}</span>}
                {/* com uma modalidade já aberta, as outras dizem que a ligação vem a seguir */}
                {open && !isRegistrationOpen(o) && (
                  <span className="w-full text-sm text-cream/75">
                    {o.status === 'closed' ? registrationMessages.closed : registrationMessages.soon}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-sm text-cream/75">
            <Footprints aria-hidden size={18} className="mt-0.5 shrink-0 text-ochre" />A saída de campo de 31 de março é limitada aos
            formandos e convidados.
          </p>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- HISTÓRICO */
function History() {
  const scroller = useRef<HTMLDivElement>(null)
  const scrollBy = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  const all = [...editions, currentEdition]
  return (
    <section aria-labelledby="historico-destaque" className="section overflow-hidden">
      <div className="container-p3">
        <SectionHeading
          id="historico-destaque"

          title="Onze edições a pensar o território"
          align="split"
          aside={
            <div className="flex items-center gap-3 md:justify-end">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-charcoal hover:bg-charcoal hover:text-cream"
                aria-label="Edições anteriores"
              >
                <ArrowLeft aria-hidden size={20} />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-charcoal hover:bg-charcoal hover:text-cream"
                aria-label="Edições seguintes"
              >
                <ArrowRight aria-hidden size={20} />
              </button>
            </div>
          }
        />
      </div>
      <div className="relative">
        <div aria-hidden className="absolute inset-x-0 top-[3.1rem] h-[3px] bg-charcoal" />
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6"
          style={{
            paddingInline: 'max(var(--space-gutter), calc((100vw - var(--container)) / 2 + var(--space-gutter)))',
            scrollPaddingInline: 'var(--space-gutter)',
          }}
          role="list"
          aria-label="Edições das Conferências P3DT"
        >
          {all.map((e) => (
            <div key={e.year} role="listitem" className="relative w-[15.5rem] shrink-0 snap-start pt-10">
              <span
                aria-hidden
                className={cn(
                  'absolute left-5 top-[2.45rem] h-4 w-4 rounded-full ring-4 ring-cream',
                  e.current ? 'bg-brick' : 'bg-charcoal',
                )}
              />
              <EditionCard e={e} compact />
            </div>
          ))}
        </div>
      </div>
      <div className="container-p3 mt-6">
        <ButtonLink to="/historico" variant="secondary">
          Arquivo de edições
        </ButtonLink>
      </div>

      <div className="container-p3 mt-12 md:mt-14">
        <div className="border-t-[3px] border-charcoal pt-6">
          <PartnerStrip grouped headingLevel="h2" />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useDocumentMeta('/')
  return (
    <>
      <Hero />
      <KeyFacts />
      <Presentation />
      <Subthemes />
      <ProgramPreview />
      <Speakers />
      <Registration />
      <History />
    </>
  )
}
