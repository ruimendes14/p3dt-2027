import { Link } from 'react-router-dom'
import { assets } from '../config/assets'
import { program, type Participant, type Session } from '../config/program'
import { getPerson } from '../config/people'
import { Avatar } from '../components/people/Avatar'
import { subthemes } from '../config/subthemes'
import { PageHero } from '../components/ui/PageHero'
import { ScrollHint } from '../components/ui/ScrollHint'
import { buildSpeakerGroups } from '../lib/speakers'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { cn } from '../lib/cn'
import { ActionLink } from '../components/ui/ActionLink'

/* --------------------------------------------------------------- dados */
type SessionWithDay = Session & { dayLabel: string }
const allSessions: SessionWithDay[] = program.flatMap((d) => d.sessions.map((s) => ({ ...s, dayLabel: d.label })))
const byKind = (kind: Session['kind'], subtheme?: number) =>
  allSessions.filter((s) => s.kind === kind && (subtheme === undefined || s.subtheme === subtheme))

const toneHead = {
  field: 'bg-field text-charcoal',
  teal: 'bg-teal-ink text-paper',
  petrol: 'bg-petrol text-cream',
} as const

/* --------------------------------------------------------- componentes */
function Pending({ on }: { on?: boolean }) {
  if (!on) return null
  return (
    <>
      <span className="pending-star" aria-hidden>
        *
      </span>
      <span className="sr-only"> (aguarda confirmação)</span>
    </>
  )
}

/** Uma linha do programa (pode reunir duas pessoas com a mesma afiliação). */
function PeopleRow({ part, light }: { part: Participant; light?: boolean }) {
  return (
    <li className="flex items-center gap-4 py-3.5">
      <span className="flex -space-x-4">
        {part.ids.map((id) => (
          <Avatar key={id} id={id} />
        ))}
      </span>
      <span className="min-w-0">
        <span className="block text-[1.15rem] font-bold leading-snug">
          {part.ids.map((id, i) => (
            <span key={id}>
              {i > 0 && ' e '}
              {getPerson(id).name}
            </span>
          ))}
          <Pending on={part.pending} />
        </span>
        {part.affiliation && <span className={cn('mt-0.5 block text-[0.95rem] leading-snug', light ? 'text-cream/75' : 'text-muted')}>{part.affiliation}</span>}
      </span>
    </li>
  )
}

function RoleBlock({
  title,
  session,
  parts,
  level = 'h4',
}: {
  title: string
  session: SessionWithDay
  parts: Participant[]
  /** Nível do título: h4 dentro das mesas-redondas (sob h3); h3 diretamente sob um h2. */
  level?: 'h3' | 'h4'
}) {
  const Heading = level
  return (
    <div>
      <Heading className="flex flex-wrap items-baseline justify-between gap-x-3 border-b-2 border-charcoal pb-1.5">
        <span className="text-sm font-bold uppercase tracking-[0.08em]">{title}</span>
        <Link to={`/programa#${session.id}`} className="hit-area link-quiet text-sm text-teal-ink hover:text-brick">
          {session.dayLabel}, {session.start}
        </Link>
      </Heading>
      <ul className="divide-y divide-charcoal/10">
        {parts.map((p) => (
          <PeopleRow key={p.ids.join('+')} part={p} />
        ))}
      </ul>
    </div>
  )
}

/* ---------------------------------------------------------------- página */
const sections = [
  { id: 'abertura', label: 'Sessão de abertura' },
  { id: 'conferencistas', label: 'Conferencistas' },
  { id: 'mesas-redondas', label: 'Mesas-redondas e comentários' },
  { id: 'encerramento', label: 'Sessão de encerramento' },
]

/** Sessão institucional (abertura ou encerramento) como secção própria da página. */
function InstitutionalSession({ id, title, session }: { id: string; title: string; session?: SessionWithDay }) {
  if (!session?.participants) return null
  return (
    <section id={id} aria-labelledby={`t-${id}`} className="scroll-mt-32 pt-12 md:pt-14">
      <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-charcoal pb-4">
        <h2 id={`t-${id}`} className="h-section">
          {title}
        </h2>
        <Link to={`/programa#${session.id}`} className="hit-area link-quiet text-teal-ink hover:text-brick">
          {session.dayLabel}, {session.start}
        </Link>
      </div>
      <ul data-reveal className="grid gap-x-10 divide-y divide-charcoal/10 md:grid-cols-2 md:divide-y-0">
        {session.participants.map((p) => (
          <PeopleRow key={p.ids.join('+')} part={p} />
        ))}
      </ul>
    </section>
  )
}

export default function Speakers() {
  useDocumentMeta('/oradores')
  const ids = Array.from(new Set(buildSpeakerGroups().flatMap((g) => g.speakers.map((s) => s.id))))
  const total = ids.length
  const keynotes = byKind('keynote') // já pela ordem cronológica do programa
  const opening = byKind('opening')[0]
  const closing = byKind('closing')[0]

  return (
    <>
      <PageHero
        eyebrow="Oradores"
        title="Quem participa"
        intro={`${total} participantes nas conferências, mesas-redondas, moderação, comentários finais e sessões de abertura e encerramento.`}
        image={assets.illustration.coesaoSocial}
      >
        <p className="mt-6 max-w-2xl text-sm text-muted">
          De acordo com o programa provisório. <span className="pending-star">*</span> aguarda confirmação. As fotografias e biografias serão acrescentadas.
        </p>
      </PageHero>

      <nav aria-label="Grupos de oradores" className="sticky top-16 z-30 border-y-2 border-charcoal bg-cream/95 backdrop-blur-md">
        <ScrollHint className="container-p3">
          <ul className="flex gap-1 py-2">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-semibold hover:bg-charcoal hover:text-cream">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </ScrollHint>
      </nav>

      <div className="container-p3 pb-[var(--space-section)]">
        {/* -------------------------------------------- SESSÃO DE ABERTURA */}
        <InstitutionalSession id="abertura" title="Sessão de abertura" session={opening} />

        {/* ---------------------------------------------- CONFERENCISTAS */}
        <section id="conferencistas" aria-labelledby="t-conferencistas" className="scroll-mt-32 pt-14 md:pt-16">
          <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-charcoal pb-4">
            <h2 id="t-conferencistas" className="h-section">
              Conferencistas
            </h2>
            <p className="text-muted">Uma conferência por subtema.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {keynotes.map((k, i) => {
              const st = subthemes.find((x) => x.number === k.subtheme)!
              const part = k.participants![0]
              return (
                <article
                  key={k.id}
                  data-reveal
                  style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}
                  className="flex flex-col overflow-hidden rounded-[3px] border-2 border-charcoal bg-paper"
                >
                  <div className={cn('grain px-6 py-5', toneHead[st.tone])}>
                    <p className="text-sm font-bold uppercase tracking-[0.08em]">Subtema {st.number}</p>
                    <p className="mt-1 text-xl font-extrabold leading-tight">{st.title}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    {part.ids.map((id) => (
                      <div key={id} className="flex flex-col items-start gap-5">
                        <Avatar id={id} size="lg" className="border-[3px]" />
                        <h3 className="text-[1.65rem] font-extrabold leading-[1.05] tracking-tight">
                          {getPerson(id).name}
                          <Pending on={part.pending} />
                        </h3>
                      </div>
                    ))}
                    {part.affiliation && <p className="mt-4 text-muted">{part.affiliation}</p>}
                    <div className="mt-auto pt-6">
                      <ActionLink to={`/programa#${k.id}`}>
                        Conferência · {k.dayLabel}, {k.start}
                      </ActionLink>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* ------------------------------- MESAS-REDONDAS E COMENTÁRIOS */}
        <section id="mesas-redondas" aria-labelledby="t-mesas" className="scroll-mt-32 pt-14 md:pt-16">
          <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="t-mesas" className="h-section">
              Mesas-redondas e comentários
            </h2>
            <p className="text-muted">Moderação, participantes e comentário final de cada subtema.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {subthemes.map((st, i) => {
              const rt = byKind('roundtable', st.number)[0]
              const cm = byKind('comment', st.number)[0]
              return (
                <article key={st.id} data-reveal style={{ ['--reveal-delay' as string]: `${i * 80}ms` }} aria-labelledby={`mr-${st.id}`}>
                  <div className={cn('grain mb-6 rounded-[3px] px-5 py-4', toneHead[st.tone])}>
                    <p className="text-sm font-bold uppercase tracking-[0.08em]">
                      Subtema {st.number} · {st.dayLabel}
                    </p>
                    <h3 id={`mr-${st.id}`} className="mt-1 text-[1.5rem] font-extrabold leading-tight">
                      {st.title}
                    </h3>
                  </div>
                  <div className="space-y-6">
                    {rt?.moderator && <RoleBlock title={rt.moderator.label === 'Moderadora' ? 'Moderadora' : 'Moderador'} session={rt} parts={[rt.moderator]} />}
                    {rt?.participants && <RoleBlock title="Mesa-redonda" session={rt} parts={rt.participants} />}
                    {cm?.participants && <RoleBlock title="Comentário final" session={cm} parts={cm.participants} />}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* ---------------------------------------- SESSÃO DE ENCERRAMENTO */}
        <InstitutionalSession id="encerramento" title="Sessão de encerramento" session={closing} />

      </div>
    </>
  )
}
