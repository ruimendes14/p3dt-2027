import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { getPerson, type PersonId } from '../../config/people'

/**
 * Nome de um interveniente com pré-visualização da fotografia.
 * - Rato: a fotografia surge ao passar sobre o nome e desaparece ao sair.
 * - Toque: tocar no nome mostra/esconde; tocar fora, deslocar a página ou Esc fecha.
 * - Teclado: aparece com o foco (Tab) e fecha com Esc ou ao sair.
 * Sem fotografia disponível, mostra apenas o nome (sem interação).
 */
const W = 168 // largura da janela (px)
const GAP = 12

export function PersonPeek({ id }: { id: PersonId }) {
  const person = getPerson(id)
  const photo = person.photo
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<{ left: number; top: number; below: boolean; arrow: number } | null>(null)
  const btn = useRef<HTMLSpanElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const pointer = useRef<string>('mouse')
  const timer = useRef<number | undefined>(undefined)
  const popId = useId()

  const place = useCallback(() => {
    const el = btn.current
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.bottom < 0 || r.top > window.innerHeight) return setOpen(false)
    const h = card.current?.offsetHeight ?? W + 40
    const vw = document.documentElement.clientWidth
    const below = r.top - h - GAP < 8
    const center = r.left + Math.min(r.width, 160) / 2
    const left = Math.max(8, Math.min(center - W / 2, vw - W - 8))
    setPos({ left, top: below ? r.bottom + GAP : r.top - h - GAP, below, arrow: Math.max(14, Math.min(center - left, W - 14)) })
  }, [])

  const show = (delay = 70) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(true), delay)
  }
  const hide = (delay = 90) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), delay)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  useLayoutEffect(() => {
    if (open) place()
    else setPos(null)
  }, [open, place])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (!btn.current?.contains(e.target as Node)) setOpen(false)
    }
    // Ao tocar, deslocar a página fecha; com rato/teclado a janela acompanha o nome.
    const onScroll = () => (pointer.current === 'mouse' ? place() : setOpen(false))
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', place)
    }
  }, [open, place])

  if (!photo) return <>{person.name}</>

  return (
    <>
      <span
        ref={btn}
        role="button"
        tabIndex={0}
        className="person-peek"
        aria-expanded={open}
        aria-controls={open ? popId : undefined}
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && hide()}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && show(0)}
        onBlur={() => hide(0)}
        onClick={() => {
          // Com rato o hover já mostra a fotografia; o clique não a esconde.
          if (pointer.current === 'mouse') return show(0)
          window.clearTimeout(timer.current)
          setOpen((o) => !o)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            window.clearTimeout(timer.current)
            setOpen((o) => !o)
          }
        }}
      >
        {person.name}
      </span>
      {open &&
        createPortal(
          <div
            ref={card}
            id={popId}
            role="tooltip"
            className="person-peek__card"
            data-below={pos?.below || undefined}
            style={{
              width: W,
              left: pos?.left ?? 0,
              top: pos?.top ?? 0,
              visibility: pos ? 'visible' : 'hidden',
              ['--arrow' as string]: `${pos?.arrow ?? W / 2}px`,
            }}
          >
            <img
              src={photo.src}
              alt={`Fotografia de ${person.name}`}
              width={W - 16}
              height={W - 16}
              decoding="async"
              className="block aspect-square w-full rounded-[2px] object-cover"
              style={{ objectPosition: photo.position ?? 'center 25%' }}
            />
            <span className="mt-2 block text-center text-[0.8125rem] font-bold leading-tight">{person.name}</span>
          </div>,
          document.body,
        )}
    </>
  )
}
