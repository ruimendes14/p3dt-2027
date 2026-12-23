import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { assets } from '../config/assets'
import { editions, currentEdition, archiveSourceNote, type Edition } from '../config/editions'
import { PageHero } from '../components/ui/PageHero'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { cn } from '../lib/cn'

const archiveSlots: { key: keyof Pick<Edition, 'poster' | 'programme' | 'photos' | 'publications' | 'videos' | 'documents'>; label: string }[] = [
  { key: 'poster', label: 'Cartaz' },
  { key: 'programme', label: 'Programa' },
  { key: 'photos', label: 'Fotografias' },
  { key: 'publications', label: 'Publicações' },
  { key: 'videos', label: 'Vídeos' },
  { key: 'documents', label: 'Documentos' },
]

/** Só mostra os materiais de arquivo que existem (sem etiquetas vazias). */
function ArchiveChips({ e }: { e: Edition }) {
  const present = archiveSlots.filter(({ key }) => {
    const v = e[key]
    return Array.isArray(v) ? v.length > 0 : !!v
  })
  if (present.length === 0) return null
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Materiais de arquivo">
      {present.map(({ key, label }) => (
        <li key={key} className="rounded-full bg-charcoal px-2.5 py-1 text-xs font-bold uppercase tracking-[0.06em] text-cream">
          {label}
        </li>
      ))}
    </ul>
  )
}

function EditionLink({ e, className, children }: { e: Edition; className: string; children: ReactNode }) {
  if (e.current) {
    return (
      <Link to="/programa" className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={e.url} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className={className}>
      {children}
    </a>
  )
}

export default function History() {
  useDocumentMeta('/historico')
  const all = [...editions, currentEdition]
  const places = Array.from(new Set(all.map((e) => e.place).filter(Boolean))) as string[]
  return (
    <>
      <PageHero
        eyebrow="Histórico P3DT · 2016 — 2027"
        title={
          <>
            Onze edições,
            <span className="block text-charcoal">um território em debate</span>
          </>
        }
        intro="Desde 2016, as Conferências P3DT percorrem cidades do Norte de Portugal para debater políticas públicas, planeamento e desenvolvimento territorial. Cada edição abre a respetiva página histórica."
        image={assets.illustration.transicaoEcologica}
      />

      <section aria-label="Itinerário" className="border-y-2 border-charcoal bg-paper">
        <div className="container-p3 no-scrollbar flex items-center gap-x-4 overflow-x-auto py-5 text-lg font-extrabold uppercase tracking-tight whitespace-nowrap">
          {places.map((p, i) => (
            <span key={p} className="flex items-center gap-4">
              <span className={i === places.length - 1 ? 'text-brick' : ''}>{p}</span>
              {i < places.length - 1 && <span aria-hidden className="text-ochre">→</span>}
            </span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-p3">
          <ol className="relative">
            <span aria-hidden className="absolute bottom-0 left-[7rem] top-0 hidden w-[3px] bg-charcoal md:left-[11rem] sm:block" />
            {all.map((e) => {
              return (
                <li key={e.year} data-reveal className="relative grid gap-4 pb-8 sm:grid-cols-[7rem_1fr] sm:gap-10 md:grid-cols-[11rem_1fr]">
                  <div className="sm:pr-8 sm:text-right">
                    <p className={cn('text-[2.6rem] font-black leading-none tracking-tighter tabular-nums md:text-[3.6rem]', e.current && 'text-brick')}>
                      {e.year}
                    </p>
                  </div>
                  <span aria-hidden className={cn('absolute left-[7rem] top-4 hidden h-5 w-5 -translate-x-[9px] rounded-full ring-4 ring-cream sm:block md:left-[11rem] md:top-6', e.current ? 'bg-brick' : 'bg-charcoal')} />
                  <EditionLink
                    e={e}
                    className={cn(
                      'group block rounded-[3px] border-2 p-6 transition-all duration-300 sm:ml-4',
                      e.current ? 'border-brick bg-brick text-cream hover:bg-brick-deep' : 'border-charcoal bg-paper hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-charcoal)]',
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <p className={cn('text-xs font-bold uppercase tracking-[0.12em]', e.current ? 'text-cream' : 'text-ochre-ink')}>
                        {e.number}.ª edição{e.place ? ` · ${e.place}` : ''}
                      </p>
                      {e.current ? (
                        <span className="tag bg-ochre text-charcoal">Edição atual</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-sm font-semibold">
                          {e.urlLabel} <ArrowUpRight aria-hidden size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      )}
                    </div>
                    {e.theme ? (
                      <h2 className="mt-3 text-[min(1.7rem,7vw)] font-extrabold leading-[1.05] tracking-tight md:text-[2.2rem]">
                        {e.eventTitle && <span className="block text-base font-semibold opacity-75">{e.eventTitle}</span>}
                        {e.theme}
                      </h2>
                    ) : (
                      <h2 className="mt-3 text-[1.4rem] font-extrabold leading-tight opacity-70">{e.number}.ª edição — tema a documentar</h2>
                    )}
                    <p className={cn('mt-2', e.current ? 'text-cream' : 'text-muted')}>
                      {[e.dates, e.venue].filter(Boolean).join(' · ')}
                    </p>
                    {e.note && <p className={cn('mt-2 text-sm', e.current ? 'text-cream' : 'text-muted')}>{e.note}</p>}
                    {!e.current && <ArchiveChips e={e} />}
                  </EditionLink>
                </li>
              )
            })}
          </ol>
          <p className="mt-6 max-w-2xl text-sm text-muted">
            {archiveSourceNote} Cartazes, programas, fotografias e outros materiais serão acrescentados quando estiverem disponíveis.
          </p>
        </div>
      </section>
    </>
  )
}
