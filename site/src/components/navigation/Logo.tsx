import { Link } from 'react-router-dom'
import { assets } from '../../config/assets'
import { cn } from '../../lib/cn'

export function Logo({ light, compact }: { light?: boolean; compact?: boolean }) {
  return (
    <Link to="/" className="group flex min-h-11 items-center gap-3" aria-label="P3DT 2027 — página inicial">
      <img
        src={assets.logos.p3dt}
        alt=""
        width={314}
        height={136}
        className={cn('w-auto transition-all duration-300', compact ? 'h-8' : 'h-9 md:h-10', light && 'invert-[.92] sepia-[.2]')}
      />
      <span className={cn('flex flex-col leading-none', light ? 'text-cream' : 'text-charcoal')}>
        <span className="text-[1.35rem] font-extrabold tracking-tight">2027</span>
        <span className={cn('mt-0.5 text-xs font-bold uppercase tracking-[0.04em] min-[360px]:tracking-[0.1em]', light ? 'text-ochre' : 'text-ochre-ink')}>
          11.ª edição · Maia
        </span>
      </span>
    </Link>
  )
}
