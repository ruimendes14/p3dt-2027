import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { mainNav, registrationNav } from '../../config/navigation'

/** Sequência das páginas = ordem do menu, com Inscrições no fim; da última volta-se ao Início. */
const sequence = [...mainNav, registrationNav]

/**
 * «Página seguinte»: no fim de cada página, alinhado à direita, sobre a faixa de árvores do rodapé.
 * Só nas páginas da sequência (não aparece no 404 nem na página interna /identidade).
 */
export function NextPageLink() {
  const { pathname } = useLocation()
  const i = sequence.findIndex((n) => n.to === pathname)
  if (i < 0) return null
  const next = sequence[(i + 1) % sequence.length]
  // Na última página (Inscrições) a sequência recomeça: o botão diz «Voltar ao Início», no mesmo formato.
  const restart = i === sequence.length - 1
  return (
    // Sem altura própria: o botão fica sobreposto à faixa de árvores do topo do rodapé, centrado na sua altura
    // (faixa 80/112/144px, botão 72px), alinhado à direita com o conteúdo. Não deixa espaço vazio antes do rodapé.
    <nav aria-label={restart ? 'Voltar ao Início' : 'Página seguinte'} className="container-p3 relative z-10 h-0">
      <Link to={next.to} className="next-page absolute right-[var(--space-gutter)] top-1 sm:top-5 md:top-9">
        <span className="next-page__text">
          {restart ? (
            <span className="next-page__title">Voltar ao Início</span>
          ) : (
            <>
              <span className="next-page__label">Página seguinte</span>
              <span className="next-page__title">{next.label}</span>
            </>
          )}
        </span>
        <span aria-hidden className="next-page__icon">
          <ArrowRight size={22} strokeWidth={2.5} />
        </span>
      </Link>
    </nav>
  )
}
