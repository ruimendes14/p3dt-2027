import { Clock3 } from 'lucide-react'
import { cn } from '../../lib/cn'

/** Indicação discreta de conteúdo provisório ou a disponibilizar. */
export function PendingTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('tag tag-pending', className)}>
      <Clock3 aria-hidden size={13} strokeWidth={2.5} />
      {children}
    </span>
  )
}
