/**
 * LINKS DE INSCRIÇÃO — CONFIGURAÇÃO CENTRALIZADA
 *
 * Quando os links estiverem disponíveis:
 *   1. colar o endereço em `url`;
 *   2. mudar `status` de 'soon' para 'open'.
 * Para encerrar uma modalidade: `status: 'closed'`.
 *
 * Um botão só fica ativo se `status === 'open'` E `url` estiver preenchido.
 */
export type RegistrationStatus = 'soon' | 'open' | 'closed'

export type RegistrationOption = {
  id: string
  title: string
  detail?: string
  description: string
  url: string
  status: RegistrationStatus
  /** Texto do botão quando ativo. */
  cta: string
}

export const registrationOptions: RegistrationOption[] = [
  {
    id: 'formacao-professores',
    title: 'Formação para professores',
    detail: 'Grupos 200 e 420',
    description: 'Inscrição nas conferências com ação de formação dirigida a professores dos grupos 200 e 420.',
    url: 'https://forms.gle/XZdgAzjXpHCM99cz7',
    status: 'open',
    cta: 'Inscrever-me — professores',
  },
  {
    id: 'formacao-administracao-publica',
    title: 'Formação para a Administração Pública',
    description: 'Inscrição nas conferências com ação de formação dirigida à Administração Pública.',
    url: '',
    status: 'soon',
    cta: 'Inscrever-me — Administração Pública',
  },
  {
    id: 'sem-formacao',
    title: 'Inscrição sem formação',
    description: 'Participação nas conferências sem frequência de ação de formação.',
    url: 'https://forms.gle/RDz4K3ZiuHf1SaMW9',
    status: 'open',
    cta: 'Inscrever-me',
  },
]

export const registrationMessages = {
  soon: 'Ligação a disponibilizar brevemente',
  closed: 'Inscrições encerradas',
  general:
    'Participação gratuita mediante inscrição obrigatória no formulário apropriado (Formação para professores; Formação para a Administração Pública; Inscrição sem formação).',
}

export const isRegistrationOpen = (o: RegistrationOption) => o.status === 'open' && o.url.trim() !== ''
