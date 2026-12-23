import { assets } from './assets'

/**
 * OS TRÊS SUBTEMAS
 * Títulos: programa oficial. Os textos `summary` são EDITORIAIS PRELIMINARES,
 * redigidos a partir dos títulos — sujeitos a validação pela organização
 * (`summaryValidated: false` mostra essa indicação no site).
 */
export type Subtheme = {
  id: 'agricultura-periurbana' | 'transicao-ecologica' | 'coesao-social'
  number: 1 | 2 | 3
  title: string
  dayId: string
  dayLabel: string
  summary: string
  summaryValidated: boolean
  image: { src: string; alt: string; width: number; height: number }
  tone: 'field' | 'teal' | 'petrol'
}

export const subthemes: Subtheme[] = [
  {
    id: 'agricultura-periurbana',
    number: 1,
    title: 'Agricultura Periurbana',
    dayId: '1-abril',
    dayLabel: '1 de abril',
    summary:
      'Hortas, campos e explorações nas franjas da cidade: a agricultura como produtora de alimento, de paisagem e de relações de proximidade entre o urbano e o rural.',
    summaryValidated: false,
    image: assets.illustration.agricultura,
    tone: 'field',
  },
  {
    id: 'transicao-ecologica',
    number: 2,
    title: 'Transição Ecológica',
    dayId: '1-abril',
    dayLabel: '1 de abril',
    summary:
      'Corredores verdes, sistemas naturais e adaptação climática: o periurbano como território decisivo para uma transição ecológica justa.',
    summaryValidated: false,
    image: assets.illustration.transicaoEcologica,
    tone: 'teal',
  },
  {
    id: 'coesao-social',
    number: 3,
    title: 'Coesão Social',
    dayId: '2-abril',
    dayLabel: '2 de abril',
    summary:
      'Quem vive, trabalha e se desloca entre a cidade e o campo: acesso, mobilidade, participação e coesão nas comunidades periurbanas.',
    summaryValidated: false,
    image: assets.illustration.coesaoSocial,
    tone: 'petrol',
  },
]
