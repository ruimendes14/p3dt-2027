import { Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { useRevealAll } from '../../lib/useReveal'
import { historyIndex, navHistory } from '../../lib/navHistory'
import { BackButton } from '../navigation/BackButton'
import { NextPageLink } from '../navigation/NextPageLink'

/**
 * Posição de scroll por entrada do histórico:
 * - guarda a posição enquanto se faz scroll e no momento em que se clica numa ligação;
 * - ao regressar (botão «Voltar» do site ou do browser — navegação POP) repõe a posição guardada;
 * - numa navegação nova vai para a âncora (#) ou para o topo.
 */
function ScrollManager() {
  const location = useLocation()
  const navType = useNavigationType()
  const keyRef = useRef(location.key)
  const pathRef = useRef<string | null>(null)
  const restoring = useRef(false)
  const idxRef = useRef<number | null>(null)
  const leavingKey = useRef<string | null>(null)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    let raf = 0
    let unfreeze = 0
    const save = () => {
      if (restoring.current || leavingKey.current === keyRef.current) return
      navHistory.setY(keyRef.current, window.scrollY)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(save)
    }
    // Antes de seguir uma ligação: guarda a posição exata (fase de captura, antes do router).
    // Se a ligação leva a outra página do site, a posição desta fica congelada até a navegação
    // terminar: o scroll que acontece entretanto (ex.: ir para uma âncora) já pertence ao destino.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      save()
      const url = new URL(a.href, window.location.href)
      const internal = url.origin === window.location.origin && !a.target && !a.hasAttribute('download')
      if (internal && url.pathname !== window.location.pathname && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
        leavingKey.current = keyRef.current
        window.clearTimeout(unfreeze)
        unfreeze = window.setTimeout(() => { leavingKey.current = null }, 1500)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', save)
    document.addEventListener('click', onClick, true)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(unfreeze)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', save)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  useLayoutEffect(() => {
    const { key, pathname, hash } = location
    const prevKey = keyRef.current
    const prevPath = pathRef.current
    const savedY = navHistory.get(key)?.y

    const idx = historyIndex()
    const prevIdx = idxRef.current
    if (navType === 'PUSH') {
      // ligação seguida dentro do site: esta página passa a permitir um regresso
      navHistory.record(key, pathname, prevKey !== key ? prevKey : undefined)
      navHistory.setCanBack(key, prevKey !== key)
    } else if (navType === 'REPLACE') {
      // REPLACE (ex.: separador do programa) substitui a entrada atual: herda a entrada anterior e o direito de regresso
      const old = navHistory.get(prevKey)
      navHistory.record(key, pathname, old?.prev)
      navHistory.setCanBack(key, !!old?.canBack)
    } else {
      navHistory.record(key, pathname, undefined)
      // chegou-se aqui a recuar (botão «Voltar» do site ou do browser): sem novo regresso a partir desta página.
      // Avançar no browser ou recarregar mantém o que a entrada já tinha.
      if (prevIdx !== null && idx < prevIdx) navHistory.setCanBack(key, false)
    }
    idxRef.current = idx
    keyRef.current = key
    leavingKey.current = null
    pathRef.current = pathname

    // Regresso (ou recarregamento) com posição conhecida: repõe-na quando a página já tiver altura suficiente.
    if (navType === 'POP' && typeof savedY === 'number') {
      restoring.current = true
      const start = performance.now()
      let raf = 0
      const stop = () => {
        restoring.current = false
        cancelAnimationFrame(raf)
        window.removeEventListener('wheel', stop)
        window.removeEventListener('touchstart', stop)
        window.removeEventListener('keydown', stop)
      }
      const tick = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        if (max >= savedY - 2 || performance.now() - start > 2500) {
          window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior })
          // segunda passagem: tipos de letra e imagens podem ajustar a altura no frame seguinte
          raf = requestAnimationFrame(() => {
            window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior })
            stop()
            navHistory.setY(key, window.scrollY)
          })
        } else raf = requestAnimationFrame(tick)
      }
      // o utilizador mexeu-se: não insistir
      window.addEventListener('wheel', stop, { passive: true })
      window.addEventListener('touchstart', stop, { passive: true })
      window.addEventListener('keydown', stop)
      tick()
      return stop
    }

    // Mudança de separador (REPLACE na mesma página): não mexe no scroll.
    if (navType === 'REPLACE' && prevPath === pathname) return
    if (navType === 'POP' && prevPath === pathname && !hash) return

    // Página nova começa no topo; se houver âncora (#), desloca até ela assim que existir
    // (tenta durante até 2 s: a página pode ainda estar a carregar). Âncoras sem elemento
    // (ex.: #31-marco, que só escolhe o separador do programa) ficam no topo.
    if (prevPath !== pathname) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      let t = 0
      const go = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView()
        else if (tries++ < 40) t = window.setTimeout(go, 50)
      }
      t = window.setTimeout(go, 60)
      return () => window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key])
  return null
}

export function Layout() {
  useRevealAll()
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Saltar para o conteúdo
      </a>
      <ScrollManager />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {/* Suspense só à volta do conteúdo: cabeçalho, rodapé, ScrollManager e «Voltar» não se desmontam
            enquanto o código de uma página carrega (preserva o registo do histórico e o scroll). */}
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
          <NextPageLink />
        </Suspense>
      </main>
      <Footer />
      <BackButton />
      {/* Descrição partilhada pelas ligações que abrem numa nova janela (aria-describedby).
          Fica fora do texto das ligações, por isso não entra na seleção nem no que se copia. */}
      <span id="desc-nova-janela" hidden>
        Abre numa nova janela
      </span>
    </>
  )
}
