import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn'

/**
 * Ligação de destaque (classe .link-action): texto + bloco com a seta.
 * Para ligações com peso próprio mas que não são a ação principal da página (essas usam ButtonLink).
 * Ligações externas abrem numa nova janela; a indicação para leitores de ecrã vem de aria-describedby,
 * fora do texto da ligação, e por isso não é copiada com ele.
 */
export function ActionLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  const external = /^https?:\/\//.test(to)
  const body = (
    <>
      <span className="link-action__text">{children}</span>
      <span aria-hidden className="link-action__icon">
        {external ? <ArrowUpRight size={18} strokeWidth={2.5} /> : <ArrowRight size={18} strokeWidth={2.5} />}
      </span>
    </>
  )
  return external ? (
    <a href={to} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className={cn('link-action', className)}>
      {body}
    </a>
  ) : (
    <Link to={to} className={cn('link-action', className)}>
      {body}
    </Link>
  )
}
