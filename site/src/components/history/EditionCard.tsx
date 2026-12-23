import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import type { Edition } from '../../config/editions'
import { cn } from '../../lib/cn'

/** Cartão de edição — elemento clicável para a página histórica. */
export function EditionCard({ e, compact }: { e: Edition; compact?: boolean }) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className={cn('text-xs font-bold uppercase tracking-[0.12em]', e.current ? 'text-cream' : 'text-ochre-ink')}>
          {e.number}.ª edição
        </span>
        {e.current ? (
          <span className="tag bg-ochre text-charcoal">Edição atual</span>
        ) : (
          <ArrowUpRight aria-hidden size={20} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        )}
      </div>
      <p className={cn('mt-3 font-black leading-[0.85] tracking-tighter tabular-nums', compact ? 'text-[3.4rem]' : 'text-[4.25rem] md:text-[5rem]')}>
        {e.year}
      </p>
      {e.theme ? (
        <p className={cn('mt-4 font-bold leading-tight', compact ? 'text-base' : 'text-lg')}>
          {e.eventTitle && <span className="block text-sm font-semibold opacity-75">{e.eventTitle}</span>}«{e.theme}»
        </p>
      ) : (
        <p className="mt-4 text-sm font-medium opacity-70">Tema a documentar</p>
      )}
      {!compact && (e.place || e.dates) && (
        <p className={cn('mt-2 text-sm', e.current ? 'text-cream' : 'text-muted')}>
          {[e.place, e.dates].filter(Boolean).join(' · ')}
        </p>
      )}
      <p className={cn('mt-auto pt-5 text-xs font-semibold uppercase tracking-[0.08em]', e.current ? 'text-cream' : 'text-charcoal/70')}>
        {e.current ? (
          <span className="inline-flex items-center gap-1">
            Ver programa <ArrowRight aria-hidden size={14} />
          </span>
        ) : (
          e.urlLabel
        )}
      </p>
    </>
  )

  const cls = cn(
    'group flex h-full flex-col rounded-[3px] border-2 p-5 transition-all duration-300',
    e.current
      ? 'border-brick bg-brick text-cream hover:bg-brick-deep'
      : 'border-charcoal bg-paper text-charcoal hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--color-charcoal)]',
  )

  if (e.current) {
    return (
      <Link to="/programa" className={cls} aria-label={`${e.number}.ª edição, ${e.year} — edição atual: ${e.theme}. Ver programa`}>
        {content}
      </Link>
    )
  }
  return (
    <a
      href={e.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
      aria-label={`${e.number}.ª edição, ${e.year}${e.theme ? ` — ${e.theme}` : ''}. Abrir ${e.urlLabel} numa nova janela`}
    >
      {content}
    </a>
  )
}
