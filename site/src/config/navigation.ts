export type NavItem = { label: string; to: string; description?: string }

export const mainNav: NavItem[] = [
  { label: 'Início', to: '/' },
  { label: 'Sobre as P3DT', to: '/sobre', description: 'As conferências, o tema de 2027 e as comissões' },
  { label: 'Programa', to: '/programa', description: '31 de março · 1 e 2 de abril' },
  { label: 'Oradores', to: '/oradores', description: 'Conferencistas, mesas-redondas e sessões' },
  { label: 'Informações úteis', to: '/informacoes-uteis', description: 'Local, transportes, estacionamento e saídas de campo' },
  { label: 'Histórico', to: '/historico', description: 'As edições desde 2016' },
]

export const registrationNav: NavItem = { label: 'Inscrições', to: '/inscricoes' }

/** Rodapé. A página interna de identidade visual (/identidade) não é ligada publicamente. */
export const secondaryNav: NavItem[] = [...mainNav.slice(1), registrationNav]
