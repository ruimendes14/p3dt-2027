/**
 * ARQUIVO HISTÓRICO DAS EDIÇÕES
 * Ligações: documento «Histórico P3DT.docx».
 * Temas, datas e locais: recolhidos nas próprias páginas históricas
 * (consultadas a 18/12/2026). Campos a `null` = informação não encontrada —
 * o site não os mostra. Não preencher sem fonte.
 *
 * Os campos `poster`, `programme`, `photos`, `publications`, `videos` e
 * `documents` estão preparados para receber conteúdos futuros.
 */
export type ArchiveItem = { label: string; url: string }

export type Edition = {
  number: number
  year: number
  url: string
  urlLabel: string
  theme: string | null
  /** Designação do encontro quando difere do tema (ex.: colóquio). */
  eventTitle?: string
  dates: string | null
  place: string | null
  venue: string | null
  /** Nota factual adicional, com origem na página histórica. */
  note?: string
  poster: string | null
  programme: ArchiveItem | null
  photos: ArchiveItem[]
  publications: ArchiveItem[]
  videos: ArchiveItem[]
  documents: ArchiveItem[]
  current?: boolean
}

const empty = { poster: null, programme: null, photos: [], publications: [], videos: [], documents: [] }

export const editions: Edition[] = [
  {
    number: 1,
    year: 2016,
    url: 'https://sigarra.up.pt/flup/pt//noticias_geral.ver_noticia?P_NR=46282',
    urlLabel: 'Notícia FLUP (Sigarra)',
    theme: 'A Geografia na construção do futuro desejado',
    eventTitle: 'Colóquio Internacional',
    dates: '13 e 14 de outubro',
    place: 'Porto',
    venue: 'Auditório do Museu Nacional de Soares dos Reis',
    note: 'Organizado pelo CEGOT, através da linha «Políticas Públicas, Planeamento e Desenvolvimento do Território».',
    ...empty,
  },
  {
    number: 2,
    year: 2017,
    url: 'https://geografia-eie.wixsite.com/cegot',
    urlLabel: 'Website da edição',
    theme: 'Geografia: Emprego, Investigação e Empreendedorismo',
    dates: '19 de abril de 2017',
    place: 'Porto',
    venue: 'Anfiteatro Nobre da Faculdade de Letras da Universidade do Porto',
    note: 'Sessões dedicadas a emprego, investigação, ensino e administração pública em Geografia.',
    ...empty,
  },
  {
    number: 3,
    year: 2018,
    url: 'https://p3dt.weebly.com/',
    urlLabel: 'Website da edição',
    theme: 'Place-based policies',
    dates: '1 e 2 de março de 2018',
    place: 'Vila Nova de Gaia',
    venue: null,
    ...empty,
  },
  {
    number: 4,
    year: 2019,
    url: 'https://p3dt2019.weebly.com/',
    urlLabel: 'Website da edição',
    theme: 'Descentralização & Desenvolvimento',
    dates: '11 e 12 de abril de 2019',
    place: 'Ermesinde',
    venue: 'Fórum Cultural de Ermesinde',
    ...empty,
  },
  {
    number: 5,
    year: 2021,
    url: 'https://p3dt2021.weebly.com/',
    urlLabel: 'Website da edição',
    theme: 'Viver bem nas cidades',
    dates: '17 e 18 de setembro de 2021',
    place: 'Online',
    venue: null,
    ...empty,
  },
  {
    number: 6,
    year: 2022,
    url: 'https://p3dt2022.weebly.com/',
    urlLabel: 'Website da edição',
    theme: 'Cidade descarbonizada',
    dates: null,
    place: 'Matosinhos',
    venue: 'Salão Nobre dos Paços do Concelho de Matosinhos',
    ...empty,
  },
  {
    number: 7,
    year: 2023,
    url: 'https://p3dt2023.weebly.com/',
    urlLabel: 'Website da edição',
    theme: 'Cidades (intermédias) e encontros urbano-rurais',
    dates: null,
    place: 'Viana do Castelo',
    venue: 'Biblioteca Municipal',
    ...empty,
  },
  {
    number: 8,
    year: 2024,
    url: 'https://www.forumdascidades.pt/noticias/participe-nas-8as-conferencias-p3dt/',
    urlLabel: 'Notícia Fórum das Cidades',
    theme: 'Habitar na Cidade',
    dates: '18 e 19 de abril de 2024',
    place: 'Braga',
    venue: null,
    ...empty,
  },
  {
    number: 9,
    year: 2025,
    url: 'https://p3dt2025.weebly.com/',
    urlLabel: 'Website da edição',
    theme: 'Cidade e Turismo',
    dates: '23 e 24 de abril de 2025',
    place: 'Espinho',
    venue: 'Auditório do Centro Multimeios de Espinho',
    ...empty,
  },
  {
    number: 10,
    year: 2026,
    url: 'https://p3dt2026.weebly.com/',
    urlLabel: 'Website da edição',
    theme: 'Cidades de esperança. Esperança nas cidades',
    dates: '8 a 10 de abril de 2026',
    place: 'Gondomar',
    venue: 'Biblioteca Municipal de Gondomar',
    ...empty,
  },
]

export const currentEdition: Edition = {
  number: 11,
  year: 2027,
  url: '/',
  urlLabel: 'Edição atual',
  theme: 'Territórios Periurbanos: Sinergias e Tensões',
  dates: '1 e 2 de abril de 2027',
  place: 'Maia',
  venue: 'Fórum da Maia',
  ...empty,
  current: true,
}

export const archiveSourceNote =
  'Temas, datas e locais recolhidos nas páginas de cada edição (consultadas a 18 de dezembro de 2026). Campos sem fonte não são apresentados.'
