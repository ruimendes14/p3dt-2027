import { Footprints, Info } from 'lucide-react'
import { assets } from '../config/assets'
import { event } from '../config/event'
import { isRegistrationOpen, registrationMessages, registrationOptions } from '../config/registration'
import { PageHero } from '../components/ui/PageHero'
import { RegistrationOptions } from '../components/registration/RegistrationOptions'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { ActionLink } from '../components/ui/ActionLink'

export default function Registration() {
  useDocumentMeta('/inscricoes')
  return (
    <>
      <PageHero
        eyebrow="Inscrições"
        title={
          <>
            Participar nas
            <span className="block text-charcoal">P3DT 2027</span>
          </>
        }
        intro={`${event.venue}, ${event.dates.label}. Escolha a modalidade de inscrição.`}
        image={assets.illustration.agricultura}
      >
        {!registrationOptions.some(isRegistrationOpen) && (
          <p className="mt-6 max-w-2xl border-l-4 border-ochre pl-4 font-semibold">
            As inscrições abrem brevemente. As ligações para cada modalidade serão publicadas nesta página.
          </p>
        )}
      </PageHero>

      <section className="pb-[var(--space-section)]">
        <div className="container-p3">
          <h2 className="sr-only">Modalidades de inscrição</h2>
          <RegistrationOptions />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div data-reveal className="flex gap-4 rounded-[3px] bg-paper p-6">
              <Info aria-hidden className="mt-1 shrink-0 text-teal-ink" />
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold">Condições de inscrição</h3>
                <p className="mt-2 text-muted">{registrationMessages.general}</p>
              </div>
            </div>
            <div data-reveal className="flex gap-4 rounded-[3px] border-2 border-dashed border-terracotta-ink/60 p-6">
              <Footprints aria-hidden className="mt-1 shrink-0 text-terracotta-ink" />
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold">Saída de campo · 31 de março</h3>
                <p className="mt-2 text-muted">
                  14h30 – 20h30 — Saída de campo ao concelho da Maia (limitada aos formandos e convidados).
                </p>
                <ActionLink to="/informacoes-uteis#saidas-de-campo" className="mt-4 text-sm">
                  Informação sobre as saídas de campo
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
