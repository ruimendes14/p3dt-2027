/**
 * PARTICIPANTES
 * Registo único de pessoas referidas no programa. A afiliação/cargo de cada
 * intervenção está no próprio programa (`program.ts`), transcrita do original.
 *
 * Para acrescentar fotografia, biografia ou ligação institucional, basta
 * preencher os campos opcionais — os componentes adaptam-se automaticamente:
 *
 *   'maria-jose-roxo': {
 *     name: 'Maria José Roxo',
 *     photo: { src: '/img/speakers/maria-jose-roxo.webp', credit: '© Fonte' },
 *     bio: 'Texto validado…',
 *     links: [{ label: 'Perfil institucional', url: 'https://…' }],
 *   },
 *
 * NÃO preencher com informação não validada.
 */
export type Person = {
  name: string
  /**
   * `position`: enquadramento (CSS object-position) para manter o rosto
   * visível no recorte do cartão, ex.: 'center 20%'.
   * `credit`: autoria da fotografia (opcional até ser conhecida).
   * `source`: página de onde a fotografia foi obtida (registo interno; não é mostrada).
   */
  photo?: { src: string; credit?: string; position?: string; source?: string }
  bio?: string
  links?: { label: string; url: string }[]
  /** Nota editorial interna, apresentada na lista de pendências. */
  editorialNote?: string
}

/** Fotografia em public/img/speakers/<ficheiro>.webp (recorte quadrado centrado no rosto). */
const photo = (file: string, credit: string, source: string) => ({
  src: `${import.meta.env.BASE_URL}img/speakers/${file}.webp`,
  credit,
  source,
})

/** Fotografia cedida pela organização (ficheiro «Fotografias», 22/12/2026). Autoria não indicada. */
const orgPhoto = (file: string) => ({
  src: `${import.meta.env.BASE_URL}img/speakers/${file}.webp`,
  source: 'Organização — ficheiro «Fotografias» (22/12/2026)',
})

export const people = {
  'helder-santos': {
    name: 'Hélder Santos',
    photo: orgPhoto('helder-santos'),
  },
  'mario-nuno-neves': {
    name: 'Mário Nuno Neves',
    photo: orgPhoto('mario-nuno-neves'),
  },
  'antonio-da-silva-tiago': {
    name: 'António da Silva Tiago',
    photo: photo('antonio-da-silva-tiago', 'Câmara Municipal da Maia', 'https://www.cm-maia.pt/institucional/camara-municipal/executivo-municipal'),
    editorialNote:
      'Na sessão de abertura o programa indica «António da Silva Tiago»; na sessão de encerramento, «Antónia da Silva Tiago». Mantida a transcrição original — validar.',
  },
  'antonia-da-silva-tiago': {
    name: 'Antónia da Silva Tiago',
    photo: photo('antonio-da-silva-tiago', 'Câmara Municipal da Maia', 'https://www.cm-maia.pt/institucional/camara-municipal/executivo-municipal'),
    editorialNote:
      'Grafia diferente da indicada na sessão de abertura («António da Silva Tiago»). Mantida a transcrição original — validar.',
  },
  'alvaro-santos': {
    name: 'Álvaro Santos',
    photo: photo('alvaro-santos', 'European Week of Regions and Cities (Comissão Europeia)', 'https://eu-regions-week.europa.eu/programme/current-edition/63243/person/63879'),
  },
  'maria-jose-roxo': {
    name: 'Maria José Roxo',
    photo: photo('maria-jose-roxo', 'Gonçalo F. Santos / Ciência Viva, CC BY-SA 4.0, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Maria_Jos%C3%A9_Roxo.jpg'),
  },
  'jose-reis': {
    name: 'José Reis',
    photo: orgPhoto('jose-reis'),
  },
  'joana-calvet-ferreira': {
    name: 'Joana Calvet Ferreira',
    // Mesma pessoa que «Joana Calvet» da Comissão Organizadora (confirmado pela organização, 23/12/2026): mesma fotografia.
    photo: { src: `${import.meta.env.BASE_URL}img/committee/joana-calvet.webp`, source: 'Organização — ficheiro «FOTOS CO CC»' },
    editorialNote: 'Na Comissão Organizadora surge como «Joana Calvet» (mesma pessoa, confirmado). Confirmar a forma do nome a usar.',
  },
  'marta-miranda-pereira': { name: 'Marta Miranda Pereira' },
  'arlindo-cunha': {
    name: 'Arlindo Cunha',
    photo: orgPhoto('arlindo-cunha'),
  },
  'luis-ramos': { name: 'Luís Ramos', photo: orgPhoto('luis-ramos') },
  'ruben-lois': {
    name: 'Rúben Lois',
    photo: photo('ruben-lois', 'Nós Televisión, CC BY-SA 3.0, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Rub%C3%A9n_Lois.jpg'),
    editorialNote:
      'No programa: «Rúben Lois»; na Comissão Científica: «Rubén Lois González». Confirmar grafia e forma do nome.',
  },
  'joan-martinez-alier': {
    name: 'Joan Martínez-Alier',
    photo: photo('joan-martinez-alier', 'Txolo, CC BY-SA 3.0, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Joan_martinez_alier.png'),
  },
  'ana-monteiro': {
    name: 'Ana Monteiro',
    photo: orgPhoto('ana-monteiro'),
  },
  'artur-branco': { name: 'Artur Branco', photo: orgPhoto('artur-branco') },
  'paulo-fernandes': {
    name: 'Paulo Fernandes',
    photo: photo('paulo-fernandes', 'Agência Lusa, CC BY 3.0, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Paulo_Fernandes_(Presidente_da_C%C3%A2mara_Municipal_do_Fund%C3%A3o).png'),
  },
  'fernando-allende-alvarez': {
    name: 'Fernando Allende Álvarez',
    photo: photo('fernando-allende-alvarez', 'Universidad Autónoma de Madrid', 'https://www.uam.es/fyl/facultad/departamentos/geografia/fernando-allende-alvarez'),
    editorialNote: 'Afiliação transcrita como no original: «U. Autonoma de Madrid» (sem acento). Confirmar.',
  },
  'joaquim-oliveira-martins': {
    name: 'Joaquim Oliveira Martins',
    photo: photo('joaquim-oliveira-martins', 'Fundação Francisco Manuel dos Santos', 'https://ffms.pt/en/authors/joaquim-oliveira-martins'),
  },
  'oriol-nello': {
    name: 'Oriol Nel·lo',
    photo: photo('oriol-nello', 'IGOP — Universitat Autònoma de Barcelona', 'https://igop.uab.cat/en/2024/09/27/oriol-nel%C2%B7lo'),
    editorialNote:
      'No programa: «U. Autònoma de Barcelona»; na Comissão Científica: «U. Barcelona». O programa inclui ainda o prefixo «Nome:», omitido no site. Confirmar afiliação.',
  },
  'teresa-sa-marques': {
    name: 'Teresa Sá Marques',
    photo: { src: `${import.meta.env.BASE_URL}img/speakers/teresa-sa-marques.webp`, position: 'center 0%' },
    editorialNote: 'O programa indica «Moderador:» (e não «Moderadora:»). Mantido — confirmar.',
  },
  'emilia-santos': {
    name: 'Emília Santos',
    photo: orgPhoto('emilia-santos'),
  },
  'silva-peneda': {
    name: 'Silva Peneda',
    photo: photo('silva-peneda', 'Manuel de Sousa, domínio público, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Silva_Peneda_na_Exponor.JPG'),
  },
  'filipe-batista-e-silva': {
    name: 'Filipe Batista e Silva',
    photo: orgPhoto('filipe-batista-e-silva'),
  },
  'joao-ferrao': {
    name: 'João Ferrão',
    photo: photo('joao-ferrao', 'Academia das Ciências de Lisboa', 'https://www.acad-ciencias.pt/eng/scholars/joao-ferrao/'),
  },
  'jose-alberto-rio-fernandes': {
    name: 'José Alberto Rio Fernandes',
    photo: photo('jose-alberto-rio-fernandes', 'Ji-Elle, CC BY-SA 4.0, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Alberto_Rio_Fernandes-FIG_2022.jpg'),
  },
  'pedro-duarte': {
    name: 'Pedro Duarte',
    photo: orgPhoto('pedro-duarte'),
  },
  'manuel-castro-almeida': {
    name: 'Manuel Castro Almeida',
    photo: photo('manuel-castro-almeida', 'Agência Lusa, CC BY 3.0, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Manuel_Castro_Almeida_(Ag%C3%AAncia_Lusa).png'),
  },
} satisfies Record<string, Person>

export type PersonId = keyof typeof people

export const getPerson = (id: PersonId): Person => people[id]
