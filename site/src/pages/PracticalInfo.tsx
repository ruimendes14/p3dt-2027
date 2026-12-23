import { lazy, Suspense, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  Bus,
  Car,
  Footprints,
  Mail,
  MapPin,
  Navigation,
  ParkingCircle,
  Phone,
  Plane,
  TrainFront,
  TramFront,
} from 'lucide-react'
import { event } from '../config/event'
import {
  arrival,
  bus,
  fieldTripDetails,
  fieldTrips,
  mapPointKinds,
  mapPoints,
  metro,
  parking,
  practicalSections,
  support,
  train,
  venue,
} from '../config/practical'
import { ScrollHint } from '../components/ui/ScrollHint'
import { FanTree, House, RoundTree, Sprout } from '../components/decor/Ornaments'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { cn } from '../lib/cn'

const VenueMap = lazy(() => import('../components/practical/VenueMap'))

/* ------------------------------------------------------------ auxiliares */
function ExtLink({ href, children, variant = 'secondary', className }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'ochre' | 'light'; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className={cn('btn', `btn-${variant}`, className)}>
      {children}
      <ArrowUpRight aria-hidden size={18} />
    </a>
  )
}

function TextLink({ href, children, light }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className={cn('hit-area link-quiet inline-flex items-center gap-1', light ? 'text-ochre hover:text-cream' : 'text-teal-ink hover:text-brick')}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden size={15} />
    </a>
  )
}

/** Título de secção: o rótulo repete o nome usado no menu da página (orientação), o título é o conteúdo. */
function SectionHead({ id, eyebrow, title, light, aside }: { id: string; eyebrow: string; title: ReactNode; light?: boolean; aside?: ReactNode }) {
  return (
    <div data-reveal className="mb-8 grid gap-6 md:mb-10 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p className={cn('eyebrow mb-3', light && 'eyebrow-light')}>{eyebrow}</p>
        <h2 id={id} className={cn('h-section', light && 'text-cream')}>
          {title}
        </h2>
      </div>
      {aside && <div className={cn('md:col-span-4 md:text-right', light ? 'text-cream/80' : 'text-muted')}>{aside}</div>}
    </div>
  )
}

/** Campos preparados: os que têm valor aparecem em lista; os restantes numa única frase «a anunciar». */
function PreparedFields({ items, light, cols = 2 }: { items: { label: string; value: string | null }[]; light?: boolean; cols?: 1 | 2 }) {
  const known = items.filter((it) => it.value)
  const missing = items.filter((it) => !it.value)
  return (
    <>
      {known.length > 0 && (
        <ul className={cn('grid gap-x-6', cols === 2 && 'sm:grid-cols-2')}>
          {known.map((it) => (
            <li key={it.label} className={cn('flex items-start justify-between gap-4 border-b py-3', light ? 'border-cream/15' : 'border-charcoal/12')}>
              <span className="font-semibold">{it.label}</span>
              <span className="text-right">{it.value}</span>
            </li>
          ))}
        </ul>
      )}
      {missing.length > 0 && (
        <p className={cn('max-w-[68ch]', known.length > 0 && 'mt-4', light ? 'text-cream/80' : 'text-muted')}>
          A anunciar: {missing.map((it) => it.label.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' e $1')}.
        </p>
      )}
    </>
  )
}

const arrivalIcons = { car: Car, plane: Plane, tram: TramFront }

/* ------------------------------------------------------------------ PÁGINA */
export default function PracticalInfo() {
  useDocumentMeta('/informacoes-uteis')
  const [selected, setSelected] = useState<string | null>(null)

  const showOnMap = (id: string) => {
    setSelected(null)
    requestAnimationFrame(() => setSelected(id))
    document.getElementById('mapa')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <>
      {/* ============================================================ HERO */}
      <header className="grain relative overflow-hidden bg-cream pt-[calc(var(--header-h)+2rem)] md:pt-[calc(var(--header-h)+3rem)]">
        <RoundTree className="absolute right-[6%] top-28 hidden h-40 w-28 text-teal/30 lg:block" />
        <FanTree className="absolute right-[15%] top-40 hidden h-32 w-24 text-turquoise/30 lg:block" />
        <div className="container-p3 relative">
          <p className="eyebrow mb-4">Guia de participação · P3DT 2027</p>
          <h1 className="display" style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--text-h1--line-height)' }}>
            Informações
            <span className="block text-charcoal">úteis</span>
          </h1>
          <p className="lead mt-5 max-w-2xl text-charcoal/80">
            Tudo o que precisa de saber para participar nas 11.ªs Conferências P3DT, na Maia.
          </p>

          <dl className="mt-8 grid max-w-4xl border-t-[3px] border-charcoal sm:grid-cols-3">
            <div className="border-b border-charcoal/20 py-4 sm:border-b-0 sm:border-r sm:pr-5">
              <dt className="eyebrow">Conferências</dt>
              <dd className="mt-1 text-[1.5rem] font-black leading-tight tracking-tight">1 e 2 de abril de 2027</dd>
            </div>
            <div className="border-b border-charcoal/20 py-4 sm:border-b-0 sm:border-r sm:px-5">
              <dt className="eyebrow">Local</dt>
              <dd className="mt-1 text-[1.5rem] font-black leading-tight tracking-tight">
                {venue.name}
                <span className="block text-base font-semibold tracking-normal text-muted">Maia, Portugal</span>
              </dd>
            </div>
            <div className="py-4 sm:pl-5">
              <dt className="eyebrow">Saída de campo</dt>
              <dd className="mt-1 text-[1.5rem] font-black leading-tight tracking-tight text-terracotta-ink">31 de março de 2027</dd>
            </div>
          </dl>

          <div className="pb-8" />
        </div>
      </header>

      {/* ===================================================== ÍNDICE INTERNO */}
      <nav aria-label="Secções da página" className="sticky top-16 z-30 border-y-2 border-charcoal bg-cream/95 backdrop-blur-md">
        <ScrollHint className="container-p3">
        <ol className="flex gap-1 py-2">
          {practicalSections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-[0.95rem] font-semibold hover:bg-charcoal hover:text-cream">
                {s.label}
              </a>
            </li>
          ))}
        </ol>
        </ScrollHint>
      </nav>

      {/* ======================================================= 01 LOCALIZAÇÃO */}
      <section id="localizacao" aria-labelledby="t-localizacao" className="section scroll-mt-32">
        <div className="container-p3">
          <SectionHead id="t-localizacao" eyebrow="Localização" title="Onde estamos" />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <figure data-reveal className="relative lg:col-span-7">
              <img
                src={venue.photo.src}
                srcSet={`${venue.photo.srcSmall} 800w, ${venue.photo.srcMedium} 1200w, ${venue.photo.src} 1536w`}
                sizes="(min-width: 1024px) 58vw, 100vw"
                width={venue.photo.width}
                height={venue.photo.height}
                alt={venue.photo.alt}
                loading="eager"
                decoding="async"
                className="aspect-[5/3] w-full rounded-[3px] border-2 border-charcoal object-cover shadow-[12px_12px_0_0_var(--color-charcoal)]"
              />
              <figcaption className="mt-6 text-sm text-muted">
                {venue.name}, exterior{venue.photo.credit ? ` · Fotografia: ${venue.photo.credit}` : ''}
              </figcaption>
            </figure>

            <div data-reveal className="flex flex-col lg:col-span-5">
              <MapPin aria-hidden className="text-brick" size={32} />
              <p className="mt-4 text-[2.4rem] font-black leading-[0.95] tracking-tight md:text-[3rem]">{venue.name}</p>
              <address className="mt-5 text-lg not-italic leading-relaxed">
                {venue.street}
                <br />
                {venue.postcode}
                <br />
                {venue.country}
              </address>

              <div className="mt-8 flex flex-wrap gap-3">
                <ExtLink href={venue.mapUrl} variant="primary">
                  Ver no Google Maps
                </ExtLink>
                <ExtLink href={venue.directionsUrl}>
                  <Navigation aria-hidden size={18} /> Obter direções
                </ExtLink>
              </div>

              <div className="mt-auto border-t-2 border-charcoal pt-5 max-lg:mt-10">
                <p className="flex items-center gap-3 font-semibold">
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-charcoal text-sm font-black" style={{ background: metro.colour }}>
                    {metro.line}
                  </span>
                  Metro: estação {metro.station}, junto ao Fórum
                </p>
              </div>
            </div>
          </div>

          {/* Mapa */}
          <div id="mapa" className="mt-16 grid scroll-mt-32 gap-6 lg:grid-cols-12">
            <div className="relative h-[380px] overflow-hidden rounded-[3px] border-2 border-charcoal sm:h-[460px] lg:col-span-8 lg:h-[520px]">
              <Suspense fallback={<div className="flex h-full items-center justify-center bg-sand text-sm text-muted">A carregar o mapa…</div>}>
                <VenueMap selected={selected} onSelect={setSelected} />
              </Suspense>
            </div>
            <div className="lg:col-span-4">
              <h3 className="eyebrow mb-4">Legenda</h3>
              <ol className="space-y-1">
                {mapPoints.map((p, i) => {
                  const k = mapPointKinds[p.kind]
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => showOnMap(p.id)}
                        aria-pressed={selected === p.id}
                        className={cn('flex w-full items-center gap-3 rounded-[3px] px-2 py-2.5 text-left transition-colors hover:bg-paper', selected === p.id && 'bg-paper')}
                      >
                        <span
                          aria-hidden
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-charcoal text-sm font-black"
                          style={{ background: k.color, color: k.text }}
                        >
                          {i + 1}
                        </span>
                        <span className="min-w-0 leading-tight">
                          <span className="block font-bold">{p.name}</span>
                          <span className="block text-sm text-muted">
                            {k.label} · {p.detail}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-4 text-xs text-muted">Mapa: OpenStreetMap · ligações externas: Google Maps. Selecione um ponto para o centrar no mapa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= 02 COMO CHEGAR */}
      <section id="como-chegar" aria-labelledby="t-chegar" className="section grain scroll-mt-32 bg-paper">
        <div className="container-p3">
          <SectionHead id="t-chegar" eyebrow="Como chegar" title="Chegar à Maia" />
          <div className="grid gap-6 lg:grid-cols-12">
            {arrival.map((a, i) => {
              const Icon = arrivalIcons[a.icon]
              return (
                <article
                  key={a.id}
                  data-reveal
                  style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
                  className={cn(
                    'flex flex-col rounded-[3px] p-6 md:p-8',
                    i === 0 ? 'bg-charcoal text-cream lg:col-span-5 lg:row-span-2' : 'border-2 border-charcoal lg:col-span-7',
                  )}
                >
                  <Icon aria-hidden size={34} className={i === 0 ? 'text-ochre' : 'text-brick'} />
                  <h3 className={cn('mt-5 font-extrabold leading-tight tracking-tight', i === 0 ? 'text-[2.2rem]' : 'text-[1.7rem]')}>{a.title}</h3>
                  {a.paragraphs.map((p) => (
                    <p key={p} className={cn('mt-3', i === 0 ? 'text-cream/85' : 'text-charcoal/85')}>
                      {p}
                    </p>
                  ))}
                  {a.badges && (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Vias de acesso">
                      {a.badges.map((b) => (
                        <li key={b} className="rounded-[4px] border-2 border-cream bg-petrol px-3.5 py-1.5 text-xl font-black tracking-tight text-cream">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {i === 0 && (
                    <div aria-hidden className="mt-auto hidden items-end gap-3 pt-10 text-cream/20 lg:flex">
                      <FanTree className="h-20 w-14" />
                      <House className="h-14 w-12 text-terracotta/50" />
                      <RoundTree className="h-24 w-16" />
                      <House className="h-10 w-9" />
                      <FanTree className="h-16 w-12 text-turquoise/35" />
                      <span className="mb-1 h-[3px] flex-1 bg-cream/20" />
                    </div>
                  )}
                  <div className={cn('flex flex-wrap gap-3 pt-6', i === 0 && 'max-lg:mt-auto')}>
                    {a.links.map((l) =>
                      i === 0 ? (
                        <ExtLink key={l.url} href={l.url} variant="ochre">
                          <Navigation aria-hidden size={18} /> {l.label}
                        </ExtLink>
                      ) : (
                        <TextLink key={l.url} href={l.url}>
                          {l.label}
                        </TextLink>
                      ),
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* =================================================== 03 TRANSPORTES */}
      <section id="transportes" aria-labelledby="t-transportes" className="section grain relative scroll-mt-32 overflow-hidden bg-petrol text-cream">
        <Sprout className="absolute -right-4 bottom-10 hidden h-40 w-32 text-teal/40 lg:block" />
        <div className="container-p3">
          <SectionHead id="t-transportes" eyebrow="Transportes públicos" title="Metro, autocarro e comboio" light />

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Metro — destaque */}
            <article data-reveal className="relative overflow-hidden rounded-[3px] bg-cream p-6 text-charcoal md:p-10 lg:col-span-7">
              <div className="flex items-start justify-between gap-4">
                <span className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.1em]">
                  <TramFront aria-hidden size={22} /> Metro do Porto
                </span>
              </div>
              <div className="mt-6 flex items-center gap-5">
                <span
                  aria-hidden
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[3px] border-charcoal text-[2.6rem] font-black"
                  style={{ background: metro.colour }}
                >
                  {metro.line}
                </span>
                <div>
                  <p className="text-lg font-bold">
                    {metro.lineName} — {metro.colourName}
                  </p>
                  <p className="text-sm text-muted">{metro.terminals}</p>
                </div>
              </div>
              <p className="eyebrow mt-6">Estação</p>
              <p className="text-[3rem] font-black leading-none tracking-tighter md:text-[4.4rem]">{metro.station}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-sm font-bold text-cream">
                <MapPin aria-hidden size={16} className="text-ochre" /> {metro.highlight}
              </p>
              {/* traçado de linha decorativo */}
              <div aria-hidden className="mt-8 flex items-center">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className="flex flex-1 items-center">
                    <span className={cn('h-4 w-4 shrink-0 rounded-full border-[3px] border-charcoal', i === 4 ? 'h-6 w-6 bg-brick' : 'bg-cream')} />
                    {i < 6 && <span className="h-[5px] flex-1" style={{ background: metro.colour }} />}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ExtLink href={metro.url}>Metro do Porto</ExtLink>
                <button type="button" onClick={() => showOnMap('metro')} className="btn btn-secondary">
                  <MapPin aria-hidden size={18} /> Ver no mapa
                </button>
              </div>
            </article>

            <div className="grid gap-6 lg:col-span-5">
              <article data-reveal className="rounded-[3px] border-2 border-cream/40 p-6 md:p-8">
                <Bus aria-hidden size={30} className="text-ochre" />
                <h3 className="mt-4 text-[1.7rem] font-extrabold tracking-tight">Autocarros</h3>
                <ul className="mt-3 flex gap-2" aria-label="Linhas a validar">
                  {bus.lines.map((l) => (
                    <li key={l} className="rounded-[3px] border-2 border-dashed border-ochre px-3 py-1 text-lg font-black text-ochre">
                      {l}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-cream/85">{bus.text}</p>
                <p className="mt-2 text-sm text-cream/65">{bus.note}</p>
                <p className="mt-5">
                  <TextLink href={bus.url} light>
                    Rede STCP
                  </TextLink>
                </p>
              </article>
              <article data-reveal className="rounded-[3px] border-2 border-cream/40 p-6 md:p-8">
                <TrainFront aria-hidden size={30} className="text-ochre" />
                <h3 className="mt-4 text-[1.7rem] font-extrabold tracking-tight">Comboio</h3>
                <p className="mt-3 text-cream/85">{train.text}</p>
                <p className="mt-5">
                  <TextLink href={train.url} light>
                    CP — Comboios de Portugal
                  </TextLink>
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= 04 ESTACIONAMENTO */}
      <section id="estacionamento" aria-labelledby="t-estacionamento" className="section scroll-mt-32">
        <div className="container-p3">
          <SectionHead id="t-estacionamento" eyebrow="Estacionamento" title={parking.name} />
          <article data-reveal className="grain relative overflow-hidden rounded-[3px] bg-field p-6 md:p-10">
            <span aria-hidden className="pattern-windows absolute inset-0 text-charcoal/[0.07]" />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <ParkingCircle aria-hidden size={40} className="text-charcoal" />
                <p className="mt-4 text-lg font-semibold">{parking.type}</p>
                <dl className="mt-6 grid grid-cols-2 gap-6 border-t-[3px] border-charcoal pt-6">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.08em] min-[22.5em]:text-sm">{parking.capacityNote}</dt>
                    <dd className="text-[4.2rem] font-black leading-none tracking-tighter tabular-nums md:text-[5.6rem]">{parking.capacity}</dd>
                    <dd className="font-semibold">lugares</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-bold uppercase tracking-[0.08em]">Pisos</dt>
                    <dd className="text-[4.2rem] font-black leading-none tracking-tighter tabular-nums md:text-[5.6rem]">{parking.floors}</dd>
                    <dd className="font-semibold">pisos</dd>
                  </div>
                </dl>
              </div>
              <div className="flex flex-col justify-end lg:col-span-5">
                <p className="text-lg">{parking.intro}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ExtLink href={parking.locationUrl} variant="secondary">
                    <MapPin aria-hidden size={18} /> Ver localização
                  </ExtLink>
                  <button type="button" onClick={() => showOnMap('parque')} className="btn btn-secondary">
                    Ver no mapa da página
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ================================================== 05 SAÍDAS DE CAMPO */}
      <section id="saidas-de-campo" aria-labelledby="t-saidas" className="section grain relative scroll-mt-32 overflow-hidden bg-petrol text-cream">
        <FanTree className="absolute -left-4 top-16 hidden h-48 w-36 text-teal/40 lg:block" />
        <div className="container-p3">
          <SectionHead
            id="t-saidas"
           
            eyebrow="Saídas de campo"
            title="Conhecer o território"
            light
            aside={<p>Uma componente essencial do programa P3DT: o debate continua no terreno.</p>}
          />
          <div className="grid gap-6 md:grid-cols-2">
            {fieldTrips.map((f, i) => (
              <article key={f.id} data-reveal style={{ ['--reveal-delay' as string]: `${i * 90}ms` }} className={cn('flex flex-col rounded-[3px] p-6 md:p-8', i === 0 ? 'bg-terracotta-ink text-cream' : 'border-2 border-cream/50')}>
                <div className="flex items-end gap-4">
                  <span className="text-[5.5rem] font-black leading-[0.8] tracking-tighter">{f.day}</span>
                  <span className="pb-1">
                    <span className="block text-sm font-bold uppercase tracking-[0.1em]">{f.month} 2027</span>
                    <span className="block text-lg font-extrabold tabular-nums">{f.time}</span>
                  </span>
                </div>
                <h3 className="mt-6 text-[1.7rem] font-extrabold leading-tight tracking-tight">{f.title}</h3>
                {f.note && (
                  <p className={cn('mt-2 flex items-center gap-2 font-semibold', i === 0 ? '' : 'text-cream/85')}>
                    <Footprints aria-hidden size={18} /> {f.note}
                  </p>
                )}
                {f.mapPointId && (
                  <button type="button" onClick={() => showOnMap(f.mapPointId!)} className="btn btn-light mt-6 self-start">
                    <MapPin aria-hidden size={18} /> Torre Lidador no mapa
                  </button>
                )}
              </article>
            ))}
          </div>
          <div data-reveal className="mt-8 rounded-[3px] border-2 border-cream/25 p-6 md:p-8">
            <h3 className="eyebrow eyebrow-light mb-2">Informação logística</h3>
            <PreparedFields items={fieldTripDetails} light />
          </div>
        </div>
      </section>

      {/* ===================================================== 06 CONTACTOS */}
      <section id="contactos" aria-labelledby="t-contactos" className="section scroll-mt-32">
        <div className="container-p3">
          <SectionHead id="t-contactos" eyebrow="Contactos e apoio" title="Precisa de ajuda?" />
          <div data-reveal className="grid overflow-hidden rounded-[3px] border-2 border-charcoal md:grid-cols-12">
            <div className="bg-brick p-6 text-paper md:col-span-5 md:p-10">
              <p className="text-[1.9rem] font-extrabold leading-tight tracking-tight">Organização das {event.name}</p>
              <ul className="mt-6 space-y-2">
                {support.topics.map((t) => (
                  <li key={t} className="before:mr-2 before:text-ochre before:content-['—']">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center bg-paper p-6 md:col-span-7 md:p-10">
              {support.email || support.phone ? (
                <dl className="divide-y divide-charcoal/15">
                  {support.email && (
                    <div className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0">
                      <dt className="flex items-center gap-3 font-bold">
                        <Mail aria-hidden size={20} className="text-brick" /> Email
                      </dt>
                      <dd>
                        <a href={`mailto:${support.email}`} className="link-quiet text-teal-ink hover:text-brick">
                          {support.email}
                        </a>
                      </dd>
                    </div>
                  )}
                  {support.phone && (
                    <div className="flex flex-wrap items-center justify-between gap-3 py-4 last:pb-0">
                      <dt className="flex items-center gap-3 font-bold">
                        <Phone aria-hidden size={20} className="text-brick" /> Telefone
                      </dt>
                      <dd>
                        <a href={`tel:${support.phone.replace(/\s/g, '')}`} className="link-quiet text-teal-ink hover:text-brick">
                          {support.phone}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              ) : (
                <>
                  <p className="flex items-center gap-3 text-lg font-bold">
                    <Mail aria-hidden size={20} className="text-brick" />
                    <Phone aria-hidden size={20} className="text-brick" />
                    Email e telefone a anunciar
                  </p>
                  <p className="mt-3 text-muted">Os contactos da organização serão publicados nesta página e no rodapé do website.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
