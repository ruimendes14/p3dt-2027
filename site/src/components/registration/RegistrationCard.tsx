import { ArrowUpRight, Clock, Lock } from 'lucide-react'
import type { RegistrationOption } from '../../config/registration'
import { isRegistrationOpen, registrationMessages } from '../../config/registration'
import { cn } from '../../lib/cn'

/** Faixa de cor por modalidade (ocre, verde, tijolo) — sem numeração: as modalidades não têm ordem. */
const tones = ['bg-field', 'bg-teal', 'bg-brick']

export function RegistrationCard({ option, index }: { option: RegistrationOption; index: number }) {
  const open = isRegistrationOpen(option)
  return (
    <article
      data-reveal
      style={{ ['--reveal-delay' as string]: `${index * 90}ms` }}
      aria-labelledby={`insc-${option.id}`}
      className="flex h-full flex-col overflow-hidden rounded-[3px] border-2 border-charcoal bg-paper"
    >
      <div aria-hidden className={cn('grain h-4', tones[index % tones.length])} />
      <div className="flex flex-1 flex-col p-6">
        <h3 id={`insc-${option.id}`} className="text-[1.6rem] font-extrabold leading-[1.05] tracking-tight text-charcoal md:text-[min(1.6rem,2.85vw)]">
          {option.title}
        </h3>
        {option.detail && <p className="mt-2 font-semibold text-ochre-ink">{option.detail}</p>}
        <p className="mt-3 flex-1 text-muted">{option.description}</p>
        {open ? (
          <div className="mt-6">
            <a href={option.url} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className="btn btn-primary w-full justify-between">
              {option.cta}
              <ArrowUpRight aria-hidden size={18} />
            </a>
          </div>
        ) : option.status === 'closed' ? (
          <p className="mt-6 flex items-center gap-2 font-semibold text-muted">
            <Lock aria-hidden size={16} /> {registrationMessages.closed}
          </p>
        ) : (
          <p className="mt-6 flex items-center gap-2 font-semibold text-muted">
            <Clock aria-hidden size={16} className="shrink-0" /> {registrationMessages.soon}
          </p>
        )}
      </div>
    </article>
  )
}
