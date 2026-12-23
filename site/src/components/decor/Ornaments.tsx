/**
 * Pequenos elementos gráficos em SVG, desenhados a partir das formas do
 * cartaz (árvores-leque, fileiras de horta, janelas). Puramente decorativos.
 */
type P = { className?: string }

export function Sprout({ className }: P) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden fill="none">
      <path d="M20 47V18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 26c-9 0-15-6-15-14 8 0 15 5 15 14Z" fill="currentColor" />
      <path d="M20 20c0-9 6-16 15-17 0 10-6 17-15 17Z" fill="currentColor" opacity=".75" />
    </svg>
  )
}

export function FanTree({ className }: P) {
  return (
    <svg viewBox="0 0 60 80" className={className} aria-hidden fill="none">
      <path d="M30 78V34" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 40 10 14M30 40 22 6M30 40l8-34M30 40l20-26M30 52 6 34M30 52l24-18" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  )
}

export function RoundTree({ className }: P) {
  return (
    <svg viewBox="0 0 60 80" className={className} aria-hidden>
      <ellipse cx="30" cy="30" rx="24" ry="28" fill="currentColor" />
      <path d="M30 78V20M30 40 18 28M30 34l12-12M30 52 16 42M30 48l14-10" stroke="var(--color-cream)" strokeOpacity=".45" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="27" y="50" width="6" height="30" fill="currentColor" />
    </svg>
  )
}

export function House({ className }: P) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden>
      <path d="M2 22 24 2l22 20v34H2Z" fill="currentColor" />
      <g fill="var(--color-cream)" opacity=".85">
        <rect x="10" y="26" width="8" height="10" />
        <rect x="30" y="26" width="8" height="10" />
        <rect x="19" y="40" width="10" height="16" />
      </g>
    </svg>
  )
}

/** Fileira de pequenas plantas — separador de secção. */
export function FieldRow({ className }: P) {
  const id = 'fieldrow-pattern'
  return (
    <svg className={className} width="100%" aria-hidden>
      <defs>
        <pattern id={id} width="28" height="24" patternUnits="userSpaceOnUse">
          <path d="M14 24V11" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14 16c-5 0-7.5-3.5-7.5-8 5 0 7.5 3.5 7.5 8Zm0-3.5c0-5 3.5-8 8-8 0 5-3.5 8-8 8Z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
