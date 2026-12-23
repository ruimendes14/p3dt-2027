import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Props = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  image?: { src: string; alt: string; width: number; height: number }
  tone?: 'cream' | 'petrol' | 'field'
  children?: ReactNode
}

/** Cabeçalho das páginas internas: tipografia forte + fragmento do cartaz. */
export function PageHero({ eyebrow, title, intro, image, tone = 'cream', children }: Props) {
  const dark = tone === 'petrol'
  return (
    <header
      className={cn(
        'grain relative overflow-hidden pt-[calc(var(--header-h)+2rem)] pb-10 md:pt-[calc(var(--header-h)+3rem)] md:pb-14',
        tone === 'cream' && 'bg-cream',
        tone === 'petrol' && 'bg-petrol text-cream',
        tone === 'field' && 'bg-field',
      )}
    >
      <div className="container-p3 grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-8">
          <p className={cn('eyebrow mb-4', dark && 'eyebrow-light', tone === 'field' && 'text-charcoal')}>{eyebrow}</p>
          <h1
            className={cn('display text-h1', dark && 'text-cream', tone === 'field' && 'text-charcoal')}
            style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--text-h1--line-height)' }}
          >
            {title}
          </h1>
          {intro && <div className={cn('lead mt-5 max-w-2xl', dark ? 'text-cream/85' : 'text-charcoal/80')}>{intro}</div>}
          {children}
        </div>
        {image && (
          <div className="hidden md:col-span-5 md:block lg:col-span-4">
            <div className="hero-figure ml-auto w-full max-w-md">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="hero-figure__img block h-auto w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
