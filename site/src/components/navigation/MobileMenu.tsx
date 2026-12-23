import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'
import { mainNav, registrationNav } from '../../config/navigation'
import { event } from '../../config/event'
import { assets } from '../../config/assets'
import { cn } from '../../lib/cn'

type Props = { open: boolean; onClose: () => void }

export function MobileMenu({ open, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const first = panel.current?.querySelector<HTMLElement>('a, button')
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a, button'))
        const a = f[0]
        const z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault()
          z.focus()
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault()
          a.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={panel}
      id="menu-movel"
      role="dialog"
      aria-modal="true"
      aria-label="Menu principal"
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-petrol text-cream xl:hidden"
    >
      <div className="container-p3 flex h-[var(--header-h)] items-center justify-between">
        <span className="eyebrow eyebrow-light">P3DT 2027 · Menu</span>
        <button
          type="button"
          onClick={onClose}
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-cream/40 hover:border-cream"
          aria-label="Fechar menu"
        >
          <X aria-hidden size={22} />
        </button>
      </div>
      <nav aria-label="Principal (móvel)" className="container-p3 flex-1 pt-6">
        <ul className="space-y-1">
          {mainNav.map((item, i) => (
            <li key={item.to} style={{ animation: `fade-in .5s ${i * 40}ms both` }}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-baseline justify-between border-b border-cream/15 py-4 text-[2rem] font-extrabold leading-none tracking-tight',
                    isActive ? 'text-ochre' : 'text-cream',
                  )
                }
              >
                {item.label}
                {item.description && <span className="hidden text-sm font-medium text-cream/60 sm:inline">{item.description}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
        <NavLink to={registrationNav.to} onClick={onClose} className="btn btn-ochre mt-8 w-full justify-center">
          {registrationNav.label}
          <ArrowRight aria-hidden size={18} />
        </NavLink>
        <p className="mt-8 text-sm text-cream/70">
          {event.venue} · {event.dates.label}
          <br />
          Saída de campo: {event.dates.fieldTrip.label}
        </p>
      </nav>
      <img
        src={assets.illustration.bosqueFaixa.src}
        srcSet={assets.illustration.bosqueFaixa.srcSet}
        sizes="100vw"
        width={assets.illustration.bosqueFaixa.width}
        height={assets.illustration.bosqueFaixa.height}
        alt=""
        loading="lazy"
        decoding="async"
        className="mt-8 h-28 w-full object-cover object-top opacity-90" />
    </div>
  )
}
