import { getPerson, type PersonId } from '../../config/people'
import { cn } from '../../lib/cn'

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-ZÀ-Ý]/.test(w))
    .map((w) => w[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join('')

const sizes = {
  sm: { cls: 'h-[48px] w-[48px] text-sm', px: 48 },
  md: { cls: 'h-[80px] w-[80px] text-lg', px: 80 },
  xl: { cls: 'h-[96px] w-[96px] text-2xl', px: 96 },
  lg: { cls: 'h-[128px] w-[128px] text-3xl sm:h-[144px] sm:w-[144px]', px: 144 },
} as const

/** Fotografia quando existe; caso contrário, iniciais num círculo neutro (igual para todos). Decorativa (alt=""): o nome está ao lado. */
export function Avatar({ id, name, src, size = 'md', className }: { id?: PersonId; name?: string; src?: string; size?: keyof typeof sizes; className?: string }) {
  const p = id ? getPerson(id) : undefined
  const photo = p?.photo ?? (src ? { src, position: undefined as string | undefined } : undefined)
  const label = p?.name ?? name ?? ''
  const { cls, px } = sizes[size]
  return photo ? (
    <img
      src={photo.src}
      alt=""
      width={px}
      height={px}
      loading="lazy"
      decoding="async"
      className={cn('shrink-0 rounded-full border-2 border-charcoal object-cover', cls, className)}
      style={{ objectPosition: photo.position ?? 'center 25%' }}
    />
  ) : (
    <span aria-hidden className={cn('flex shrink-0 items-center justify-center rounded-full border-2 border-charcoal/25 bg-sand/60 font-extrabold text-charcoal/70', cls, className)}>
      {initials(label)}
    </span>
  )
}
