import { subthemes } from '../../config/subthemes'
import { cn } from '../../lib/cn'

const toneCls = {
  field: 'bg-field text-charcoal',
  teal: 'bg-teal-ink text-paper',
  petrol: 'bg-petrol text-cream',
} as const

export function SubthemeBanner({ number, time }: { number: 1 | 2 | 3; time: string | null }) {
  const s = subthemes.find((x) => x.number === number)!
  return (
    <div id={s.id} className={cn('grain relative scroll-mt-40 overflow-hidden rounded-[3px]', toneCls[s.tone])}>
      <div className="grid items-stretch sm:min-h-[13rem] sm:grid-cols-[1fr_minmax(0,40%)]">
        <div className="flex flex-col justify-center p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.12em]">
            {time ? `${time} · ` : ''}Subtema {s.number}
          </p>
          <p className="mt-2 text-[1.9rem] font-extrabold leading-[0.95] tracking-tight md:text-[2.6rem]">{s.title}</p>
        </div>
        {/* A ilustração preenche a coluna; a altura da faixa é dada pelo texto (mín. 13rem). */}
        <div className="relative h-36 sm:h-auto">
          <img src={s.image.src} alt="" width={s.image.width} height={s.image.height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        </div>
      </div>
    </div>
  )
}
