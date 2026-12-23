import { Coffee, UtensilsCrossed, MapPinned, DoorOpen } from 'lucide-react'
import type { Session } from '../../config/program'
import { sessionKindLabels } from '../../config/program'
import { PersonLine } from './PersonLine'
import { SubthemeBanner } from './SubthemeBanner'
import { cn } from '../../lib/cn'
import { kindIsRedundant } from '../../lib/sessionLabel'

const kindColor: Record<Session['kind'], string> = {
  reception: 'text-muted',
  opening: 'text-petrol',
  subtheme: 'text-charcoal',
  keynote: 'text-brick',
  break: 'text-muted',
  roundtable: 'text-teal-ink',
  comment: 'text-ochre-ink',
  meal: 'text-muted',
  fieldtrip: 'text-terracotta-ink',
  closing: 'text-petrol',
}

const dotColor: Record<Session['kind'], string> = {
  reception: 'bg-sand',
  opening: 'bg-petrol',
  subtheme: 'bg-charcoal',
  keynote: 'bg-brick',
  break: 'bg-sand',
  roundtable: 'bg-teal',
  comment: 'bg-ochre',
  meal: 'bg-sand',
  fieldtrip: 'bg-terracotta',
  closing: 'bg-petrol',
}

const minorIcon = { break: Coffee, meal: UtensilsCrossed, reception: DoorOpen } as const

export function SessionItem({ s }: { s: Session }) {
  if (s.kind === 'subtheme' && s.subtheme) {
    return (
      <li className="py-5">
        <SubthemeBanner number={s.subtheme} time={s.start} />
      </li>
    )
  }

  const minor = s.kind === 'break' || s.kind === 'meal' || s.kind === 'reception'
  // Evita repetir o tipo quando o título já o diz («Conferência», «Mesa-redonda», «Sessão de abertura»…)
  const showKind = !kindIsRedundant(s)
  const MinorIcon = minor ? minorIcon[s.kind as keyof typeof minorIcon] : null

  return (
    <li id={s.id} className="group grid scroll-mt-40 grid-cols-1 gap-x-4 min-[19em]:grid-cols-[4.6rem_1fr] sm:grid-cols-[7.5rem_1fr] sm:gap-x-8">
      {/* Hora */}
      {/* Texto muito ampliado num ecrã estreito: a hora passa para cima da sessão (o ponto de quebra em em acompanha o tamanho de letra). */}
      <div className={cn('pl-6 text-left min-[19em]:pl-0 min-[19em]:text-right', minor ? 'pt-3' : 'pt-5')}>
        {s.start && (
          <p className={cn('font-extrabold tabular-nums leading-none tracking-tight', minor ? 'text-lg text-muted' : 'text-2xl sm:text-[2rem]')}>
            {s.start}
          </p>
        )}
        {s.end && <p className="mt-1.5 text-sm font-semibold tabular-nums text-muted">até {s.end}</p>}
      </div>

      {/* Conteúdo com linha temporal */}
      <div className={cn('relative border-l-2 border-charcoal/15 pl-6 sm:pl-8', minor ? 'py-3' : 'py-5')}>
        <span
          aria-hidden
          className={cn(
            'absolute -left-[7px] rounded-full ring-4 ring-cream',
            minor ? 'top-[1.1rem] h-3 w-3 -left-[7px]' : 'top-[1.6rem] h-3 w-3',
            dotColor[s.kind],
          )}
        />
        {minor ? (
          <p className="flex items-center gap-2 text-[1.05rem] font-semibold text-muted">
            {MinorIcon && <MinorIcon aria-hidden size={18} className="shrink-0" />}
            <span className="min-w-0">{s.title}</span>
          </p>
        ) : (
          <article
            className={cn(
              'rounded-[3px] transition-colors',
              s.kind === 'fieldtrip' && 'border-2 border-dashed border-terracotta/60 bg-paper/60 p-5',
            )}
          >
            {(showKind || s.subtheme) && (
              <p className={cn('mb-1.5 text-xs font-bold uppercase tracking-[0.12em]', kindColor[s.kind])}>
                {showKind && sessionKindLabels[s.kind]}
                {showKind && s.subtheme && <span className="text-muted"> · </span>}
                {s.subtheme && <>Subtema {s.subtheme}</>}
              </p>
            )}
            <h3 className="text-[1.45rem] font-extrabold leading-tight tracking-tight sm:text-[1.7rem]">
              {s.kind === 'fieldtrip' && <MapPinned aria-hidden size={22} className="mr-2 inline -translate-y-0.5 text-terracotta-ink" />}
              {s.title}
              {s.detail && <span className="block text-brick">{s.detail}</span>}
            </h3>
            {s.note && <p className="mt-1 text-muted">{s.note}</p>}

            {s.moderator && (
              <div className="mt-4">
                <PersonLine participant={s.moderator} prefix={s.moderator.label} />
              </div>
            )}
            {s.participants && (
              <ul className={cn('mt-4 space-y-3', s.moderator && 'border-t border-charcoal/10 pt-4')}>
                {s.participants.map((p, i) => (
                  <li key={i}>
                    <PersonLine participant={p} size={s.kind === 'keynote' ? 'lg' : 'md'} />
                  </li>
                ))}
              </ul>
            )}
            {s.attendees && (
              <ul className="mt-3 grid gap-1 text-muted sm:grid-cols-2">
                {s.attendees.map((a) => (
                  <li key={a} className="before:mr-2 before:text-brick before:content-['—']">
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </article>
        )}
      </div>
    </li>
  )
}
