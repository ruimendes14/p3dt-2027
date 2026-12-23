import { sessionKindLabels, type Session } from '../config/program'

const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Verdadeiro quando o título da sessão já diz o tipo («Conferência», «Mesa-redonda», «Sessão de abertura»…). */
export const kindIsRedundant = (s: Pick<Session, 'kind' | 'title'>) => norm(s.title).includes(norm(sessionKindLabels[s.kind]))
