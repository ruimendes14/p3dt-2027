import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { program } from '../../config/program'
import { subthemes } from '../../config/subthemes'
import { DayTimeline } from './DayTimeline'
import { cn } from '../../lib/cn'

/** Determina o dia a partir do hash (#1-abril ou #agricultura-periurbana). */
function dayFromHash(hash: string) {
  const h = decodeURIComponent(hash.replace('#', ''))
  if (program.some((d) => d.id === h)) return h
  const st = subthemes.find((s) => s.id === h)
  if (st) return st.dayId
  const session = program.find((d) => d.sessions.some((s) => s.id === h))
  return session?.id ?? '1-abril'
}

export function ProgramTabs() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const [active, setActive] = useState(() => dayFromHash(hash))
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (hash) setActive(dayFromHash(hash))
  }, [hash])

  const select = (id: string, focus = false) => {
    setActive(id)
    navigate({ hash: id }, { replace: true, preventScrollReset: true })
    if (focus) tabs.current[program.findIndex((d) => d.id === id)]?.focus()
  }

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = program.length
    let next = -1
    if (e.key === 'ArrowRight') next = (i + 1) % n
    if (e.key === 'ArrowLeft') next = (i - 1 + n) % n
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = n - 1
    if (next >= 0) {
      e.preventDefault()
      select(program[next].id, true)
    }
  }

  const day = program.find((d) => d.id === active) ?? program[1]

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-[var(--space-gutter)] border-y-2 border-charcoal bg-cream/95 px-[var(--space-gutter)] backdrop-blur-md">
        <div role="tablist" aria-label="Dias do programa" className="flex">
          {program.map((d, i) => {
            const selected = d.id === active
            const [num, month] = d.label.split(' de ')
            return (
              <button
                key={d.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                role="tab"
                id={`tab-${d.id}`}
                aria-selected={selected}
                aria-controls={`painel-${d.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(d.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  'group relative flex min-w-0 flex-1 flex-col items-start gap-1 border-r border-charcoal/15 px-1.5 py-3 text-left min-[19em]:px-2.5 transition-colors last:border-r-0 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-4',
                  selected ? 'bg-charcoal text-cream' : 'hover:bg-paper',
                )}
              >
                <span className="text-[2.2rem] font-black leading-none tracking-tighter tabular-nums sm:text-[3rem]">{num}</span>
                <span className="flex min-w-0 max-w-full flex-col leading-tight">
                  <span className={cn('text-xs font-bold uppercase tracking-[0.08em]', selected ? 'text-ochre' : 'text-ochre-ink')}>
                    <span className="min-[19em]:hidden">{month.slice(0, 3)}</span>
                    <span className="hidden min-[19em]:inline">{month}</span>
                    <span className="hidden sm:inline"> · {d.weekday.split('-')[0]}</span>
                  </span>
                  <span className="hidden text-[0.8rem] font-semibold min-[19em]:inline sm:hidden">{d.shortTitle}</span>
                  <span className="hidden text-base font-semibold sm:inline">{d.complementary ? `${d.title} · complementar` : d.title}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {program.map((d) => (
        <section
          key={d.id}
          role="tabpanel"
          id={`painel-${d.id}`}
          aria-labelledby={`tab-${d.id}`}
          hidden={d.id !== day.id}
          tabIndex={0}
          className="pt-8 md:pt-10"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow">
                {d.label} de 2027 · {d.weekday}
              </p>
              <h2 className="mt-2 text-h2 font-extrabold tracking-tight text-brick" style={{ fontSize: 'var(--text-h2)', lineHeight: 1 }}>
                {d.title}
              </h2>
            </div>
            {d.complementary && (
              <p className="max-w-sm text-sm text-muted">Atividade complementar às conferências de 1 e 2 de abril.</p>
            )}
          </div>
          <DayTimeline day={d} />
        </section>
      ))}
    </div>
  )
}
