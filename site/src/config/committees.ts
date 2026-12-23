/**
 * COMISSÕES — transcrição do programa (V4).
 * Grafia preservada. Ver `editorialNote` para dúvidas a validar.
 */
import type { PersonId } from './people'

export type CommitteeMember = {
  name: string
  /** Registo em people.ts (fotografia), quando a pessoa também participa no programa. */
  personId?: PersonId
  /** Fotografia própria (public/img/committee/<ficheiro>.webp), para quem não está em people.ts.
   *  Origem: pasta «FOTOS CO CC» enviada pela organização (22/12/2026). Autoria não indicada. */
  photo?: string
  role?: string
  affiliation?: string
  editorialNote?: string
}

export const organizingCommittee: CommitteeMember[] = [
  { role: 'Coordenador', name: 'Hélder Santos', personId: 'helder-santos', affiliation: 'CEGOT | U. Porto' },
  { name: 'Helena Madureira', photo: 'helena-madureira', affiliation: 'CEGOT | U. Porto' },
  { name: 'Inês Rocha', photo: 'ines-rocha' },
  { name: 'Joana Calvet', photo: 'joana-calvet', affiliation: 'Chefe da Divisão de Planeamento Territorial na C. M. Maia' },
  { name: 'Jorge Ricardo Pinto', photo: 'jorge-ricardo-pinto', affiliation: 'CEGOT | ISCET' },
  { name: 'Luís Carvalho', photo: 'luis-carvalho', affiliation: 'CEF | U. Porto' },
  { name: 'Luís Meira', photo: 'luis-meira', affiliation: 'CEGOT' },
  { name: 'Márcio Ferreira', photo: 'marcio-ferreira', affiliation: 'CEGOT' },
  {
    name: 'Pedro Chamusca', photo: 'pedro-chamusca',
    affiliation: 'CEGOT | U. Porto',
    editorialNote: 'No documento original surge «Pedro chamusca» (minúscula). Apresentado com maiúscula inicial — confirmar.',
  },
  { name: 'Sofia Barreiros', photo: 'sofia-barreiros', affiliation: 'Chefe da Divisão Cultura na C. M. Maia' },
  { name: 'Thiago Mendes', photo: 'thiago-mendes', affiliation: 'CEGOT | FCEER' },
]

export const scientificCommittee: CommitteeMember[] = [
  { role: 'Presidente', name: 'José Alberto Rio Fernandes', personId: 'jose-alberto-rio-fernandes', affiliation: 'U. Porto' },
  { name: 'Ana Monteiro', personId: 'ana-monteiro', affiliation: 'U. Porto' },
  { name: 'João Ferrão', personId: 'joao-ferrao', affiliation: 'ICS Lisboa' },
  { name: 'Joaquim Oliveira Martins', personId: 'joaquim-oliveira-martins', affiliation: 'U. Paris-Dauphine-PSL | CEPII' },
  { name: 'José Reis', personId: 'jose-reis', affiliation: 'U. Coimbra' },
  { name: 'Oriol Nel·lo', personId: 'oriol-nello', affiliation: 'U. Barcelona' },
  { name: 'Rubén Lois González', personId: 'ruben-lois', affiliation: 'U. Santiago de Compostela' },
  { name: 'Teresa Sá Marques', personId: 'teresa-sa-marques', affiliation: 'U. Porto' },
]
