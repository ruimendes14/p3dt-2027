import { CalendarPlus, MapPin } from 'lucide-react'
import { event } from '../config/event'
import { assets } from '../config/assets'
import { programMeta, sessionKindLabels } from '../config/program'
import { subthemes } from '../config/subthemes'
import { PageHero } from '../components/ui/PageHero'
import { PendingTag } from '../components/ui/PendingTag'
import { ProgramTabs } from '../components/program/ProgramTabs'
import { downloadIcs } from '../lib/ics'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const legend: { kind: keyof typeof sessionKindLabels; color: string }[] = [
  { kind: 'keynote', color: 'bg-brick' },
  { kind: 'roundtable', color: 'bg-teal' },
  { kind: 'comment', color: 'bg-ochre' },
  { kind: 'opening', color: 'bg-petrol' },
  { kind: 'fieldtrip', color: 'bg-terracotta' },
  { kind: 'break', color: 'bg-sand' },
]

export default function Programme() {
  useDocumentMeta('/programa')
  return (
    <>
      <PageHero
        eyebrow="Programa · 31 de março a 2 de abril de 2027"
        title={
          <>
            Programa
            <span className="block text-charcoal">{event.theme.full}</span>
          </>
        }
        image={assets.illustration.coesaoSocial}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <PendingTag>{programMeta.status}</PendingTag>
          <span className="text-sm font-semibold">
            <span className="pending-star">*</span> aguarda confirmação
          </span>
        </div>
      </PageHero>

      <section className="pb-[var(--space-section)]">
        <div className="container-p3">
          <ProgramTabs />

          <aside className="mt-12 grid gap-8 border-t-[3px] border-charcoal pt-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h2 className="eyebrow mb-4">Legenda</h2>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {legend.map((l) => (
                  <li key={l.kind} className="flex items-center gap-2">
                    <span aria-hidden className={`h-3 w-3 rounded-full ${l.color}`} />
                    {sessionKindLabels[l.kind]}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow mb-4">Subtemas</h2>
              <ul className="space-y-1 text-sm">
                {subthemes.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="link-quiet text-teal-ink hover:text-brick">
                      {s.number}. {s.title}
                    </a>{' '}
                    <span className="text-muted">— {s.dayLabel}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h2 className="eyebrow mb-4">Local</h2>
              <p className="flex items-center gap-2 font-semibold">
                <MapPin aria-hidden size={16} className="shrink-0" />
                <span className="min-w-0">
                  {event.venue}, {event.city}
                </span>
              </p>
              <button type="button" onClick={downloadIcs} className="btn btn-secondary [overflow-wrap:anywhere]">
                <CalendarPlus aria-hidden size={18} /> Adicionar ao calendário
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
