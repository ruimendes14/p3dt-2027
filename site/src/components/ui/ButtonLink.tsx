import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ochre' | 'light'

type Props = {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
  icon?: boolean
}

/** Botão-ligação. Ligações externas (http) abrem num novo separador. */
export function ButtonLink({ to, children, variant = 'primary', className, icon = true }: Props) {
  const external = /^https?:\/\//.test(to)
  const cls = cn('btn', `btn-${variant}`, className)
  if (external) {
    return (
      <a href={to} className={cls} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela">
        {children}
        {icon && <ArrowUpRight aria-hidden size={18} strokeWidth={2.5} />}
      </a>
    )
  }
  return (
    <Link to={to} className={cls}>
      {children}
      {icon && <ArrowRight aria-hidden size={18} strokeWidth={2.5} />}
    </Link>
  )
}
