import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Props = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  align?: 'left' | 'split'
  light?: boolean
  className?: string
  aside?: ReactNode
}

export function SectionHeading({ eyebrow, title, intro, id, align = 'left', light, className, aside }: Props) {
  return (
    <div
      data-reveal
      className={cn(
        'mb-8 md:mb-10',
        align === 'split' && 'grid gap-6 md:grid-cols-12 md:items-end',
        className,
      )}
    >
      <div className={cn(align === 'split' && 'md:col-span-7')}>
        {eyebrow && <p className={cn('eyebrow mb-3', light && 'eyebrow-light')}>{eyebrow}</p>}
        <h2 id={id} className={cn('h-section', light && 'text-cream')}>
          {title}
        </h2>
      </div>
      {(intro || aside) && (
        <div className={cn(align === 'split' ? 'md:col-span-5' : 'mt-4 max-w-2xl', light ? 'text-cream/85' : 'text-muted')}>
          {intro && <div className="lead">{intro}</div>}
          {aside}
        </div>
      )}
    </div>
  )
}
