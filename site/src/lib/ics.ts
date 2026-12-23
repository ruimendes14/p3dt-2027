import { event } from '../config/event'

/** Gera um ficheiro .ics com os três dias do evento (programa provisório). */
export function downloadIcs() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//P3DT//P3DT 2027//PT',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:p3dt-2027-conferencias@p3dt',
    'DTSTAMP:20261218T000000Z',
    'DTSTART;VALUE=DATE:20270401',
    'DTEND;VALUE=DATE:20270403',
    `SUMMARY:P3DT 2027 — ${event.theme.full}`,
    `LOCATION:${event.venue}\\, ${event.city}`,
    `DESCRIPTION:${event.editionLabel} das ${event.name} — ${event.fullName}. Programa provisório.`,
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:p3dt-2027-saida-campo@p3dt',
    'DTSTAMP:20261218T000000Z',
    'DTSTART;VALUE=DATE:20270331',
    'DTEND;VALUE=DATE:20270401',
    'SUMMARY:P3DT 2027 — Saída de campo ao concelho da Maia',
    'DESCRIPTION:14h30 – 20h30. Limitada aos formandos e convidados.',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'p3dt-2027.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
