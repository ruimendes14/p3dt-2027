import { partnerGroups, partners, partnerSlotsToConfirm, type Partner } from '../../config/partners'
import { cn } from '../../lib/cn'

function Logo({ p }: { p: Partner }) {
  const img = p.logo ? (
    <img
      src={p.logo}
      alt={p.name}
      width={p.logoSize?.[0]}
      height={p.logoSize?.[1]}
      loading="lazy"
      decoding="async"
      className="w-auto object-contain"
      style={{ height: `${3.1 * (p.scale ?? 1)}rem`, maxWidth: 'min(11rem, 100%)' }}
    />
  ) : (
    <span className="text-sm font-bold">{p.name}</span>
  )
  return (
    <li className="flex items-center">
      {p.url ? (
        <a href={p.url} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className="flex min-h-11 items-center transition-transform hover:-translate-y-0.5" title={p.name}>
          {img}
        </a>
      ) : (
        img
      )}
    </li>
  )
}

/**
 * Faixa de logótipos — eco direto do rodapé do cartaz.
 * `grouped`: duas colunas lado a lado (instituições organizadoras | colaboradoras), com o nível de título `headingLevel`.
 */
export function PartnerStrip({ showSlots = false, grouped = false, headingLevel = 'h3' }: { showSlots?: boolean; grouped?: boolean; headingLevel?: 'h2' | 'h3' | 'h4' }) {
  if (grouped) {
    const Heading = headingLevel
    return (
      <div className="grid gap-10 md:grid-cols-[3fr_2fr] md:gap-0">
        {partnerGroups.map((g, i) => (
          <section key={g.role} aria-labelledby={`inst-${g.role}`} className={cn(i > 0 && 'md:border-l-2 md:border-charcoal/15 md:pl-10', i === 0 && 'md:pr-10')}>
            <Heading id={`inst-${g.role}`} className="eyebrow mb-5">
              {g.title}
            </Heading>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
              {partners
                .filter((p) => p.role === g.role)
                .map((p) => (
                  <Logo key={p.id} p={p} />
                ))}
            </ul>
          </section>
        ))}
      </div>
    )
  }
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:justify-between">
      {partners.map((p) => (
        <Logo key={p.id} p={p} />
      ))}
      {showSlots &&
        Array.from({ length: partnerSlotsToConfirm }).map((_, i) => (
          <li key={`slot-${i}`} className="flex h-12 w-36 items-center justify-center rounded-[3px] border-2 border-dashed border-charcoal/35 text-center text-xs font-bold uppercase tracking-[0.08em] text-charcoal/60">
            Entidade a confirmar
          </li>
        ))}
    </ul>
  )
}
