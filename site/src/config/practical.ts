import { event } from './event'

/**
 * INFORMAÇÕES ÚTEIS — conteúdo centralizado.
 *
 * Cada informação tem um estado, apresentado com um indicador discreto:
 *   'identified' → informação identificada (fonte conhecida)
 *   'to-confirm' → identificada, mas sujeita a confirmação pela organização
 *   'soon'       → a disponibilizar brevemente (bloco preparado, sem conteúdo)
 *
 * Coordenadas: OpenStreetMap (consultado a 18/12/2026). Não inventar.
 * Ligações «ver no mapa»: Google Maps, por nome do local.
 * Para atualizar: editar apenas este ficheiro.
 */
/**
 * Estado editorial de cada bloco (identificada / a confirmar / a disponibilizar).
 * Não é mostrado no site desde a fase 1, mas fica registado para quem edita os dados.
 */
export type InfoStatus = 'identified' | 'to-confirm' | 'soon'

export type LinkItem = { label: string; url: string }
export type LatLng = [number, number]

const base = import.meta.env.BASE_URL
/**
 * Ligações para o Google Maps feitas pelo NOME do local, para abrirem a ficha do sítio
 * (ex.: a estação «Fórum Maia») e não um ponto de coordenadas.
 * As coordenadas servem só para o mapa interativo (OpenStreetMap).
 */
const gmaps = (place: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`
const directions = (place: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`

/* ---------------------------------------------------------------- LOCAL */
const VENUE: LatLng = [41.234094, -8.622944] // OSM way 1347406472 «Fórum da Maia»

export const venue = {
  name: event.venue,
  street: 'Rua Engenheiro Duarte Pacheco, n.º 131',
  postcode: '4470-174 Cidade da Maia',
  country: 'Portugal',
  addressStatus: 'to-confirm' as InfoStatus,
  addressNote: 'Morada sujeita a confirmação pela organização.',
  coords: VENUE,
  photo: {
    src: `${base}img/venue/forum-da-maia.webp`,
    srcSmall: `${base}img/venue/forum-da-maia-800.webp`,
    srcMedium: `${base}img/venue/forum-da-maia-1200.webp`,
    width: 1536,
    height: 922,
    alt: 'Exterior do Fórum da Maia: edifício de volumes geométricos revestido a pedra clara, com uma galeria de pilares e uma fonte em primeiro plano.',
    credit: null as string | null,
  },
  mapUrl: gmaps('Fórum da Maia, Maia'),
  directionsUrl: directions('Fórum da Maia, Maia'),
}

/* ----------------------------------------------------------- PONTOS NO MAPA */
export type MapPointKind = 'venue' | 'metro' | 'parking' | 'fieldtrip'

export type MapPoint = {
  id: string
  name: string
  kind: MapPointKind
  coords: LatLng
  detail: string
  url: string
}

export const mapPointKinds: Record<MapPointKind, { label: string; color: string; text: string }> = {
  venue: { label: 'Local do evento', color: 'var(--color-brick)', text: 'var(--color-paper)' },
  metro: { label: 'Metro', color: '#8BC63E', text: 'var(--color-charcoal)' },
  parking: { label: 'Estacionamento', color: 'var(--color-petrol)', text: 'var(--color-cream)' },
  fieldtrip: { label: 'Saída de campo', color: 'var(--color-terracotta)', text: 'var(--color-charcoal)' },
}

export const mapPoints: MapPoint[] = [
  { id: 'forum', name: 'Fórum da Maia', kind: 'venue', coords: VENUE, detail: 'Local das conferências', url: gmaps('Fórum da Maia, Maia') },
  {
    id: 'metro',
    name: 'Estação Fórum Maia',
    kind: 'metro',
    coords: [41.2343304, -8.623958],
    detail: 'Metro do Porto · Linha C',
    url: gmaps('Estação de Metro Fórum Maia, Maia'),
  },
  {
    id: 'parque',
    name: 'Parque Central da Maia',
    kind: 'parking',
    coords: [41.233931, -8.62475],
    detail: 'Entrada do parque subterrâneo',
    url: gmaps('[P] Parque Central da Maia, Maia'),
  },
  {
    id: 'torre-lidador',
    name: 'Torre Lidador',
    kind: 'fieldtrip',
    coords: [41.2334006, -8.6220289],
    detail: 'Saída de campo «Maia 360°» · 1 de abril',
    url: gmaps('Torre Lidador, Maia'),
  },
]

/* ------------------------------------------------------------ COMO CHEGAR */
export type ArrivalOption = {
  id: string
  title: string
  icon: 'car' | 'plane' | 'tram'
  status: InfoStatus
  paragraphs: string[]
  badges?: string[]
  links: LinkItem[]
}

export const arrival: ArrivalOption[] = [
  {
    id: 'automovel',
    title: 'De automóvel',
    icon: 'car',
    status: 'identified',
    paragraphs: ['A Maia tem ligações à rede rodoviária da Área Metropolitana do Porto.'],
    badges: ['A3', 'A4', 'A41', 'VRI'],
    links: [{ label: 'Obter direções', url: venue.directionsUrl }],
  },
  {
    id: 'porto',
    title: 'A partir do Porto',
    icon: 'tram',
    status: 'identified',
    paragraphs: ['O Metro do Porto liga a cidade do Porto à Maia. A estação Fórum Maia, servida pela Linha C, fica junto ao local do evento.'],
    links: [{ label: 'Metro do Porto', url: 'https://www.metrodoporto.pt/' }],
  },
  {
    id: 'aviao',
    title: 'De avião',
    icon: 'plane',
    status: 'identified',
    paragraphs: [
      'O aeroporto de referência é o Aeroporto Francisco Sá Carneiro, situado no próprio concelho da Maia.',
      'A partir do aeroporto, a deslocação pode ser feita de metro, táxi ou TVDE.',
    ],
    links: [{ label: 'Aeroporto Francisco Sá Carneiro', url: 'https://www.aeroportoporto.pt/' }],
  },
]

/* ---------------------------------------------------- TRANSPORTES PÚBLICOS */
export const metro = {
  line: 'C',
  lineName: 'Linha C',
  colourName: 'Verde',
  colour: '#8BC63E',
  station: 'Fórum Maia',
  /** Extremos da linha segundo o OpenStreetMap. */
  terminals: 'Campanhã ↔ ISMAI',
  highlight: 'A estação mais próxima do Fórum da Maia.',
  status: 'identified' as InfoStatus,
  url: 'https://www.metrodoporto.pt/',
}

export const bus = {
  lines: ['600', '604'],
  status: 'to-confirm' as InfoStatus,
  text: 'As linhas 600 e 604 são possibilidades de ligação a validar.',
  note: 'Percursos, paragens e horários para abril de 2027 sujeitos a confirmação.',
  url: 'https://www.stcp.pt/',
}

export const train = {
  status: 'identified' as InfoStatus,
  text: 'Quem chega de comboio pode utilizar a rede do Metro do Porto para chegar à Maia. Consulte os percursos ferroviários e as ligações disponíveis.',
  url: 'https://www.cp.pt/',
}

/* ---------------------------------------------------------- ESTACIONAMENTO */
export const parking = {
  name: 'Parque Central da Maia',
  status: 'identified' as InfoStatus,
  type: 'Parque de estacionamento subterrâneo',
  capacity: 667,
  capacityNote: 'Capacidade publicada',
  floors: 6,
  intro: 'Referência de estacionamento para quem se desloca de automóvel.',
  locationUrl: gmaps('[P] Parque Central da Maia, Maia'),
  /** Campos preparados — preencher `value` e mudar o estado quando confirmado. */
  pending: [
    { label: 'Tarifários', value: null as string | null },
    { label: 'Horários', value: null as string | null },
    { label: 'Lugares para pessoas com mobilidade condicionada', value: null as string | null },
    { label: 'Postos de carregamento elétrico', value: null as string | null },
  ],
}

/* ---------------------------------------------------------- SAÍDAS DE CAMPO */
export const fieldTrips = [
  {
    id: 'saida-31-marco',
    date: '31 de março de 2027',
    day: '31',
    month: 'março',
    time: '14h30 – 20h30',
    title: 'Saída de campo ao concelho da Maia',
    note: 'Atividade limitada aos formandos e convidados.',
    mapPointId: null as string | null,
  },
  {
    id: 'saida-1-abril',
    date: '1 de abril de 2027',
    day: '1',
    month: 'abril',
    time: '17h15 – 18h30',
    title: 'Saída de campo «Maia 360° — Torre Lidador»',
    note: null as string | null,
    mapPointId: 'torre-lidador' as string | null,
  },
]

/** Informação logística preparada (comum às duas saídas). */
export const fieldTripDetails = [
  { label: 'Pontos de encontro', value: null as string | null },
  { label: 'Transporte', value: null as string | null },
  { label: 'Condições de participação', value: null as string | null },
  { label: 'Recomendações aos participantes', value: null as string | null },
]

/* ------------------------------------------------------- CONTACTOS E APOIO */
export const support = {
  email: event.contact.email,
  phone: event.contact.phone,
  topics: ['Contacto da organização', 'Esclarecimento de dúvidas', 'Apoio aos participantes'],
}

/* --------------------------------------------------------- NAVEGAÇÃO INTERNA */
export const practicalSections = [
  { id: 'localizacao', label: 'Localização' },
  { id: 'como-chegar', label: 'Como chegar' },
  { id: 'transportes', label: 'Transportes públicos' },
  { id: 'estacionamento', label: 'Estacionamento' },
  { id: 'saidas-de-campo', label: 'Saídas de campo' },
  { id: 'contactos', label: 'Contactos e apoio' },
]
