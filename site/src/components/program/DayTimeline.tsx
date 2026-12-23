import type { ProgramDay } from '../../config/program'
import { SessionItem } from './SessionItem'

export function DayTimeline({ day }: { day: ProgramDay }) {
  return (
    <ol className="relative" aria-label={`Programa de ${day.label}`}>
      {day.sessions.map((s) => (
        <SessionItem key={s.id} s={s} />
      ))}
    </ol>
  )
}
