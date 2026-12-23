import { useEffect } from 'react'

/**
 * Ativa as animações de entrada dos elementos [data-reveal], incluindo os
 * que surgem mais tarde (mudança de página ou de separador).
 */
export function useRevealAll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!('IntersectionObserver' in window) || reduce) {
      const showAll = () =>
        document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => el.classList.add('is-visible'))
      showAll()
      const mo = new MutationObserver(showAll)
      mo.observe(document.body, { childList: true, subtree: true })
      return () => mo.disconnect()
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )
    // Registo local a cada execução do efeito (não um atributo no DOM): com o
    // StrictMode o efeito corre duas vezes e um marcador persistente deixaria
    // elementos por observar — e invisíveis.
    const bound = new WeakSet<Element>()
    const scan = () =>
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => {
        if (bound.has(el)) return
        bound.add(el)
        io.observe(el)
      })
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])
}
