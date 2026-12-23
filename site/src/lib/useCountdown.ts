import { useEffect, useState } from 'react'

/** Data civil (AAAA-MM-DD) no fuso de Lisboa, para contar dias de calendário e não blocos de 24 h. */
const lisbonDay = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(d)
const dayDiff = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000)

export type EventPhase =
  | { phase: 'before'; days: number } // dias de calendário até ao 1.º dia (≥ 1)
  | { phase: 'during'; day: number } // 1.º, 2.º… dia das conferências
  | { phase: 'after' }

/**
 * Estado das conferências em relação a hoje (fuso de Lisboa):
 * antes → dias que faltam; no(s) dia(s) do evento → «a decorrer»; depois do fim → «concluídas».
 */
export function useEventPhase(startIso: string, endIso: string): EventPhase {
  const calc = (): EventPhase => {
    const now = new Date()
    if (now.getTime() >= new Date(endIso).getTime()) return { phase: 'after' }
    const today = lisbonDay(now)
    const days = dayDiff(today, lisbonDay(new Date(startIso)))
    return days >= 1 ? { phase: 'before', days } : { phase: 'during', day: 1 - days }
  }
  const [state, setState] = useState(calc)
  useEffect(() => {
    const t = window.setInterval(() => setState(calc()), 60_000)
    return () => window.clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startIso, endIso])
  return state
}
