import type { PersonId } from './people'

/**
 * PROGRAMA — transcrição do documento «Programa P3DT 2027 PR V4.docx».
 * Estado: PROVISÓRIO. `pending: true` corresponde ao asterisco (*) do
 * original: «aguarda confirmação».
 *
 * Para atualizar: editar apenas este ficheiro. Os componentes do programa,
 * da homepage e da página de oradores leem estes dados.
 */

export type SessionKind =
  | 'reception'
  | 'opening'
  | 'subtheme'
  | 'keynote'
  | 'break'
  | 'roundtable'
  | 'comment'
  | 'meal'
  | 'fieldtrip'
  | 'closing'

export type Participant = {
  /** Uma ou mais pessoas que partilham a mesma linha no programa. */
  ids: PersonId[]
  /** Cargo / afiliação exatamente como no programa. */
  affiliation?: string
  pending?: boolean
}

export type Session = {
  id: string
  start: string | null
  end?: string
  kind: SessionKind
  title: string
  /** Complemento do título (ex.: nome da saída de campo). */
  detail?: string
  note?: string
  subtheme?: 1 | 2 | 3
  moderator?: Participant & { label: 'Moderador' | 'Moderadora' }
  participants?: Participant[]
  /** Lista textual de participantes (sem ligação a pessoas registadas). */
  attendees?: string[]
  highlight?: boolean
}

export type ProgramDay = {
  id: string
  iso: string
  label: string
  weekday: string
  /** true se o dia da semana consta do documento original. */
  weekdayInSource: boolean
  title: string
  /** Rótulo curto para os separadores em ecrãs pequenos. */
  shortTitle: string
  complementary?: boolean
  sessions: Session[]
}

const p = (ids: PersonId | PersonId[], affiliation?: string, pending = false): Participant => ({
  ids: Array.isArray(ids) ? ids : [ids],
  affiliation,
  pending,
})

export const programMeta = {
  status: 'Provisório – aguarda confirmação dos convidados',
  pendingLegend: '* aguarda confirmação',
  sourceDocument: 'Programa P3DT 2027 PR V4',
}

export const sessionKindLabels: Record<SessionKind, string> = {
  reception: 'Receção',
  opening: 'Abertura',
  subtheme: 'Subtema',
  keynote: 'Conferência',
  break: 'Intervalo',
  roundtable: 'Mesa-redonda',
  comment: 'Comentário final',
  meal: 'Almoço',
  fieldtrip: 'Saída de campo',
  closing: 'Encerramento',
}

export const program: ProgramDay[] = [
  {
    id: '31-marco',
    iso: '2027-03-31',
    label: '31 de março',
    weekday: 'quarta-feira',
    weekdayInSource: false,
    title: 'Saída de campo',
    shortTitle: 'Saída de campo',
    complementary: true,
    sessions: [
      {
        id: 'saida-campo-concelho',
        start: '14h30',
        end: '20h30',
        kind: 'fieldtrip',
        title: 'Saída de campo ao concelho da Maia',
        note: '(limitada aos formandos e convidados)',
        highlight: true,
      },
    ],
  },
  {
    id: '1-abril',
    iso: '2027-04-01',
    label: '1 de abril',
    weekday: 'quinta-feira',
    weekdayInSource: true,
    title: 'Agricultura Periurbana e Transição Ecológica',
    shortTitle: 'Subtemas 1 e 2',
    sessions: [
      { id: 'rececao', start: '8h30', kind: 'reception', title: 'Receção' },
      {
        id: 'abertura',
        start: '9h15',
        kind: 'opening',
        title: 'Sessão de abertura',
        highlight: true,
        participants: [
          p('helder-santos', 'Coord. Comissão Organizadora'),
          p('mario-nuno-neves', 'Vereador do Ordenamento Territorial da C. M. Maia'),
          p('antonio-da-silva-tiago', 'Presidente da C. M. Maia'),
          p('alvaro-santos', 'Presidente da CCDR-N', true),
        ],
      },
      { id: 'subtema-1', start: '10h00', kind: 'subtheme', subtheme: 1, title: 'Subtema 1 – Agricultura Periurbana' },
      {
        id: 'conferencia-1',
        start: '10h00',
        kind: 'keynote',
        subtheme: 1,
        title: 'Conferência',
        highlight: true,
        participants: [p('maria-jose-roxo', 'NOVA FCSH - UNL')],
      },
      { id: 'cafe-1', start: '10h30', kind: 'break', title: 'Intervalo para café' },
      {
        id: 'mesa-1',
        start: '10h45',
        kind: 'roundtable',
        subtheme: 1,
        title: 'Mesa-redonda',
        moderator: { ...p('jose-reis', 'U. Coimbra'), label: 'Moderador' },
        participants: [
          p(['joana-calvet-ferreira', 'marta-miranda-pereira'], 'Caso local - Laboratório Agroflorestal da Maia'),
          p('arlindo-cunha', 'U. Católica | ex-Ministro da Agricultura'),
          p('luis-ramos', 'UTAD | Presidente da Estrutura de Missão “Agência para o PTRR”', true),
        ],
      },
      {
        id: 'comentario-1',
        start: '12h30',
        kind: 'comment',
        subtheme: 1,
        title: 'Comentário final',
        participants: [p('ruben-lois', 'U. Santiago de Compostela')],
      },
      { id: 'almoco-1', start: '12h45', kind: 'meal', title: 'Almoço' },
      { id: 'subtema-2', start: null, kind: 'subtheme', subtheme: 2, title: 'Subtema 2 – Transição Ecológica' },
      {
        id: 'conferencia-2',
        start: '14h45',
        kind: 'keynote',
        subtheme: 2,
        title: 'Conferência',
        highlight: true,
        participants: [p('joan-martinez-alier', 'ICTA - U. Autònoma de Barcelona', true)],
      },
      { id: 'cafe-2', start: '15h15', kind: 'break', title: 'Intervalo para café' },
      {
        id: 'mesa-2',
        start: '15h30',
        kind: 'roundtable',
        subtheme: 2,
        title: 'Mesa-redonda',
        moderator: { ...p('ana-monteiro', 'U. Porto'), label: 'Moderadora' },
        participants: [
          p('artur-branco', 'Caso local - Corredor Verde do Leça'),
          p('paulo-fernandes', 'Estrutura de Missão para as zonas afetadas pela depressão Kristin'),
          p('fernando-allende-alvarez', 'U. Autonoma de Madrid'),
        ],
      },
      {
        id: 'comentario-2',
        start: '17h00',
        kind: 'comment',
        subtheme: 2,
        title: 'Comentário final',
        participants: [p('joaquim-oliveira-martins', 'U. Paris-Dauphine-PSL | CEPII')],
      },
      {
        id: 'saida-torre-lidador',
        start: '17h15',
        end: '18h30',
        kind: 'fieldtrip',
        title: 'Saída de campo',
        detail: '“Maia 360° - Torre Lidador”',
        highlight: true,
      },
    ],
  },
  {
    id: '2-abril',
    iso: '2027-04-02',
    label: '2 de abril',
    weekday: 'sexta-feira',
    weekdayInSource: false,
    title: 'Coesão Social',
    shortTitle: 'Subtema 3',
    sessions: [
      { id: 'subtema-3', start: null, kind: 'subtheme', subtheme: 3, title: 'Subtema 3 – Coesão Social' },
      {
        id: 'conferencia-3',
        start: '10h00',
        kind: 'keynote',
        subtheme: 3,
        title: 'Conferência',
        highlight: true,
        participants: [p('oriol-nello', 'U. Autònoma de Barcelona')],
      },
      { id: 'cafe-3', start: '10h30', kind: 'break', title: 'Intervalo para café' },
      {
        id: 'mesa-3',
        start: '10h45',
        kind: 'roundtable',
        subtheme: 3,
        title: 'Mesa-redonda',
        moderator: { ...p('teresa-sa-marques', 'U. Porto'), label: 'Moderador' },
        participants: [
          p('emilia-santos', 'Vice-Presidente da C. M. da Maia | Maia Capital Europeia do Voluntariado'),
          p('silva-peneda', 'ex. Ministro Segurança Social | ex-Presidente do Conselho Económico e Social'),
          p('filipe-batista-e-silva', 'European Commission, Joint Research Centre, Ispra'),
        ],
      },
      {
        id: 'comentario-3',
        start: '12h30',
        kind: 'comment',
        subtheme: 3,
        title: 'Comentário final',
        participants: [p('joao-ferrao', 'ICS Lisboa')],
      },
      {
        id: 'encerramento',
        start: '13h00',
        kind: 'closing',
        title: 'Sessão de encerramento',
        highlight: true,
        participants: [
          p('jose-alberto-rio-fernandes', 'Presidente da Comissão Científica'),
          p('antonia-da-silva-tiago', 'Presidente da C. M. Maia'),
          p('pedro-duarte', 'Presidente da Junta Metropolitana do Porto', true),
          p('manuel-castro-almeida', 'Ministro da Economia e da Coesão Territorial', true),
        ],
      },
    ],
  },
]

export const getDay = (id: string) => program.find((d) => d.id === id)
