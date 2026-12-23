import { assets } from './assets'

/**
 * INSTITUIÇÕES E PARCEIROS
 * Logótipos: U.Porto/FLUP, CEGOT e Maia extraídos do cabeçalho do programa
 * (alta resolução); Maia Cultura, IGAP e JN recortados do cartaz
 * (provisórios — pedir versões vetoriais). O P3DT não é uma instituição e não consta da lista.
 *
 * `role`: instituições organizadoras (Município da Maia, U. Porto, CEGOT) e
 * colaboradoras (IGAP, JN), conforme indicado pela organização.
 * `logo: null` mostra um espaço reservado discreto com o nome.
 */
export type Partner = {
  id: string
  name: string
  logo: string | null
  /** Dimensões intrínsecas do ficheiro do logótipo [largura, altura]. */
  logoSize?: readonly [number, number]
  logoProvisional?: boolean
  url: string | null
  /** Categoria indicada pela organização (22/12/2026). */
  role: 'organizadora' | 'colaboradora' | null
  /** Ajuste de tamanho visual para equilibrar logótipos (1 = normal). */
  scale?: number
}

export const partners: Partner[] = [
  // Como no cartaz: logótipo «Maia | Cultura». A versão simples (assets.logos.maia) está disponível em alta resolução.
  { id: 'cm-maia', name: 'Câmara Municipal da Maia — Maia Cultura', logo: assets.logos.maiaCultura, logoSize: assets.logoSize.maiaCultura, logoProvisional: true, url: 'https://www.cm-maia.pt/', role: 'organizadora', scale: 0.8 },
  { id: 'flup', name: 'Universidade do Porto — Faculdade de Letras (FLUP)', logo: assets.logos.uportoFlup, logoSize: assets.logoSize.uportoFlup, url: 'https://www.letras.up.pt/', role: 'organizadora', scale: 1.1 },
  { id: 'cegot', name: 'CEGOT — Centro de Estudos de Geografia e Ordenamento do Território', logo: assets.logos.cegot, logoSize: assets.logoSize.cegot, url: 'https://cegot.org/', role: 'organizadora', scale: 1.35 },
  { id: 'igap', name: 'IGAP', logo: assets.logos.igap, logoSize: assets.logoSize.igap, logoProvisional: true, url: 'https://www.igap.pt/', role: 'colaboradora', scale: 1 },
  { id: 'jn', name: 'Jornal de Notícias', logo: assets.logos.jn, logoSize: assets.logoSize.jn, logoProvisional: true, url: 'https://www.jn.pt/', role: 'colaboradora', scale: 0.8 },
]

/** Espaços reservados para entidades ainda por confirmar. */
export const partnerSlotsToConfirm = 2

/** Ligações institucionais do rodapé. */
export const partnerGroups = [
  { role: 'organizadora', title: 'Instituições organizadoras' },
  { role: 'colaboradora', title: 'Instituições colaboradoras' },
] as const

export const institutionalLinks = partners.filter((p) => p.url).map((p) => ({ label: p.name, url: p.url as string }))
