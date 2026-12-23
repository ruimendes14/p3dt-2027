import { program, type Participant, type Session } from '../config/program'
import { people, type PersonId } from '../config/people'

export type Appearance = {
  sessionId: string
  dayId: string
  dayLabel: string
  time: string | null
  sessionTitle: string
  role: string
  affiliation?: string
  pending: boolean
  subtheme?: 1 | 2 | 3
}

export type SpeakerEntry = {
  id: PersonId
  name: string
  appearances: Appearance[]
}

export type SpeakerGroupId = 'conferencistas' | 'mesas-redondas' | 'moderadores' | 'comentarios' | 'abertura-encerramento'

const roleByKind: Partial<Record<Session['kind'], { group: SpeakerGroupId; role: string }>> = {
  keynote: { group: 'conferencistas', role: 'Conferência' },
  roundtable: { group: 'mesas-redondas', role: 'Mesa-redonda' },
  comment: { group: 'comentarios', role: 'Comentário final' },
  opening: { group: 'abertura-encerramento', role: 'Sessão de abertura' },
  closing: { group: 'abertura-encerramento', role: 'Sessão de encerramento' },
}

export const speakerGroups: { id: SpeakerGroupId; title: string; description: string }[] = [
  { id: 'conferencistas', title: 'Conferencistas', description: 'Uma conferência por subtema.' },
  { id: 'mesas-redondas', title: 'Mesas-redondas', description: 'Participantes nas três mesas-redondas.' },
  { id: 'moderadores', title: 'Moderação', description: 'Moderadores das mesas-redondas.' },
  { id: 'comentarios', title: 'Comentários finais', description: 'Comentário de encerramento de cada subtema.' },
  { id: 'abertura-encerramento', title: 'Sessões de abertura e encerramento', description: '1 e 2 de abril.' },
]

/** Constrói os grupos de oradores a partir do programa (fonte única). */
export function buildSpeakerGroups() {
  const groups = new Map<SpeakerGroupId, Map<PersonId, SpeakerEntry>>()
  speakerGroups.forEach((g) => groups.set(g.id, new Map()))

  const add = (group: SpeakerGroupId, part: Participant, a: Omit<Appearance, 'affiliation' | 'pending'>) => {
    part.ids.forEach((id) => {
      const m = groups.get(group)!
      const entry = m.get(id) ?? { id, name: people[id].name, appearances: [] }
      entry.appearances.push({ ...a, affiliation: part.affiliation, pending: !!part.pending })
      m.set(id, entry)
    })
  }

  program.forEach((day) =>
    day.sessions.forEach((s) => {
      const base = { sessionId: s.id, dayId: day.id, dayLabel: day.label, time: s.start, sessionTitle: s.title, subtheme: s.subtheme }
      const r = roleByKind[s.kind]
      if (r) s.participants?.forEach((p) => add(r.group, p, { ...base, role: r.role }))
      if (s.moderator) add('moderadores', s.moderator, { ...base, role: `${s.moderator.label} · Mesa-redonda` })
    }),
  )

  return speakerGroups.map((g) => ({ ...g, speakers: Array.from(groups.get(g.id)!.values()) }))
}
