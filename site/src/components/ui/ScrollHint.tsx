import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '../../lib/cn'

/**
 * Faixa com deslize horizontal (menus de secções). Quando há mais conteúdo
 * à direita mostra um esbatido e uma seta; à esquerda, só o esbatido.
 * A seta é um atalho para rato/toque: o teclado percorre as ligações normalmente.
 */
export function ScrollHint({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ left: false, right: false })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () =>
      setEdge({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  return (
    <div className="relative">
      <div ref={ref} className={cn('no-scrollbar overflow-x-auto', className)}>
        {children}
      </div>
      <span
        aria-hidden
        className={cn('pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-cream to-transparent transition-opacity', edge.left ? 'opacity-100' : 'opacity-0')}
      />
      <button
        type="button"
        aria-hidden
        tabIndex={-1}
        onClick={() => ref.current?.scrollBy({ left: ref.current.clientWidth * 0.6, behavior: 'smooth' })}
        className={cn(
          'absolute inset-y-0 right-0 flex w-16 items-center justify-end bg-gradient-to-l from-cream via-cream/90 via-45% to-transparent pr-2 text-charcoal transition-opacity',
          edge.right ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <ChevronRight size={22} strokeWidth={2.5} />
      </button>
    </div>
  )
}
