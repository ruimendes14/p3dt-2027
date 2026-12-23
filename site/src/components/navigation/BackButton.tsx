import { useLayoutEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { mainNav, registrationNav } from '../../config/navigation'
import { historyIndex, navHistory } from '../../lib/navHistory'

const labels: Record<string, string> = Object.fromEntries([...mainNav, registrationNav].map((n) => [n.to, n.label]))
labels['/identidade'] = 'Identidade visual'

/**
 * «← Voltar»: regressa à entrada anterior do histórico real (history.back()),
 * onde o ScrollManager repõe a posição de scroll e o URL repõe o estado (ex.: separador do programa).
 * Só aparece quando esta página foi alcançada seguindo uma ligação do site (entrada anterior
 * conhecida) e ainda não se regressou a ela: permite um único regresso de cada vez. Depois de
 * recuar, a página de chegada não mostra o botão até se seguir uma nova ligação.
 * Numa entrada direta (link externo, favorito, URL escrito) fica oculto.
 */
export function BackButton() {
  const location = useLocation()
  const navigate = useNavigate()
  const [prevPath, setPrevPath] = useState<string | null>(null)

  // Corre depois do registo feito pelo ScrollManager (irmão anterior na árvore) e antes da pintura.
  useLayoutEffect(() => {
    const entry = navHistory.get(location.key)
    const prevEntry = entry?.prev ? navHistory.get(entry.prev) : undefined
    setPrevPath(historyIndex() > 0 && entry?.canBack && prevEntry ? prevEntry.path : null)
  }, [location.key])

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('has-back', prevPath !== null)
  }, [prevPath])

  if (prevPath === null) return null
  const label = labels[prevPath] ?? 'Página anterior'
  const same = prevPath === location.pathname

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="back-btn"
      aria-label={same ? 'Voltar à posição anterior nesta página' : `Voltar à página anterior: ${label}`}
    >
      <ArrowLeft aria-hidden size={17} strokeWidth={2.5} className="back-btn__arrow" />
      <span>Voltar</span>
      {!same && <span className="back-btn__page">{label}</span>}
    </button>
  )
}
