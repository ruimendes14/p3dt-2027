import type { Participant } from '../../config/program'
import { Fragment } from 'react'
import { PersonPeek } from './PersonPeek'
import { cn } from '../../lib/cn'

/** Nome(s) + afiliação conforme o programa; asterisco se aguarda confirmação. */
export function PersonLine({ participant, prefix, light, size = 'md' }: { participant: Participant; prefix?: string; light?: boolean; size?: 'md' | 'lg' }) {
  return (
    <p className={cn('leading-snug', size === 'lg' ? 'text-xl md:text-2xl' : 'text-base md:text-[1.05rem]')}>
      {prefix && <span className={cn('mr-1.5 text-sm font-semibold', light ? 'text-cream/70' : 'text-muted')}>{prefix}:</span>}
      <span className="font-bold">
        {participant.ids.map((id, i) => (
          <Fragment key={id}>
            {i > 0 && ' e '}
            <PersonPeek id={id} />
          </Fragment>
        ))}
        {participant.pending && (
          <>
            <span className="pending-star" aria-hidden>
              *
            </span>
            <span className="sr-only"> (aguarda confirmação)</span>
          </>
        )}
      </span>
      {participant.affiliation && (
        <span className={cn('block text-[0.92rem] font-normal md:inline', light ? 'text-cream/75' : 'text-muted')}>
          <span className="hidden md:inline"> </span>({participant.affiliation})
        </span>
      )}
    </p>
  )
}
