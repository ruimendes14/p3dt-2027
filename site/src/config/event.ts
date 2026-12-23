/**
 * DADOS GERAIS DO EVENTO
 * Fonte: «Programa P3DT 2027 PR V4.docx» e cartaz oficial.
 * Os campos a `null` ainda não foram disponibilizados: o site mostra
 * automaticamente um estado «a disponibilizar».
 */
export const event = {
  edition: 11,
  editionLabel: '11.ª edição',
  name: 'Conferências P3DT',
  shortName: 'P3DT',
  year: 2027,
  fullName: 'Políticas Públicas, Planeamento e Desenvolvimento Territorial',
  theme: {
    line1: 'Territórios Periurbanos:',
    line2: 'Sinergias e Tensões',
    full: 'Territórios Periurbanos: Sinergias e Tensões',
  },
  city: 'Maia',
  venue: 'Fórum da Maia',
  dates: {
    /** Datas ISO usadas na contagem decrescente e no calendário (.ics). */
    start: '2027-04-01T08:30:00+01:00',
    end: '2027-04-02T14:00:00+01:00',
    label: '1 e 2 de abril de 2027',
    short: '1–2 abril 2027',
    fieldTrip: {
      iso: '2027-03-31',
      label: '31 de março de 2027',
      short: '31 março',
    },
  },
  programStatus: 'Provisório – aguarda confirmação dos convidados',
  pendingNote: 'aguarda confirmação',

  /** Contactos — por disponibilizar. Preencher quando existirem. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
  },

  // O URL público definitivo do site (SEO/partilha) configura-se num único
  // local: `siteUrl` em src/config/seo.json.

  illustrationCredit: 'Ilustração do cartaz: Mariana Rio',
} as const

export type EventConfig = typeof event
