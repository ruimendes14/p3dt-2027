# Website P3DT 2027

Website oficial das **11.ªs Conferências P3DT — Políticas Públicas, Planeamento e Desenvolvimento Territorial**
«Territórios Periurbanos: Sinergias e Tensões» · Fórum da Maia · 1 e 2 de abril de 2027 (saída de campo a 31 de março).

## Tecnologias

| | |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite |
| Estilos | Tailwind CSS v4 (tokens em `src/styles/index.css`) |
| Ícones | Lucide (`lucide-react`) |
| Rotas | React Router |
| Tipografia | Schibsted Grotesk (OFL), auto-alojada via `@fontsource` — sem pedidos a servidores externos |
| Testes visuais | `playwright-core` com o Chrome instalado (`scripts/check.mjs`) |

## Executar localmente

Requer Node.js 20 ou mais recente.

```bash
cd site
npm install
npm run dev        # desenvolvimento: http://localhost:5173
npm run build      # gera a versão de produção em dist/
npm run preview    # serve dist/ em http://localhost:4173
```

Verificação automática (capturas desktop/mobile, erros de consola, pedidos falhados e overflow horizontal), com `npm run preview` a correr:

```bash
node scripts/check.mjs http://localhost:4173 ./shots
```

## Publicação

Ver **`docs/PUBLICACAO.md`** (requisitos do alojamento, domínio, verificação).

Resumo: `npm run build` gera em `dist/` uma pasta por página (`/programa/index.html`…) com título, descrição e Open Graph próprios, `404.html`, `robots.txt` e, quando houver domínio, `sitemap.xml`. O endereço público configura-se **num único local**: `siteUrl` em `src/config/seo.json`. Enquanto for `null`, a indexação fica desativada.

## Estrutura

```
site/
├─ public/img/               imagens (cartaz, fragmentos da ilustração, logótipos, imagem de partilha)
├─ scripts/check.mjs         verificação visual e funcional
├─ scripts/interaction.mjs   testes de interação
├─ scripts/seo-pages.mjs     geração das páginas estáticas, 404, robots e sitemap (plugin Vite)
├─ docs/                     identidade visual, lista para a designer, pendências
└─ src/
   ├─ config/                ← TODO O CONTEÚDO EDITÁVEL
   │  ├─ event.ts            dados gerais, datas, contactos
   │  ├─ program.ts          programa (dias, sessões, horários, participantes)
   │  ├─ people.ts           participantes (fotografia, biografia, ligações)
   │  ├─ subthemes.ts        os três subtemas
   │  ├─ committees.ts       comissões organizadora e científica
   │  ├─ editions.ts         arquivo histórico das edições
   │  ├─ registration.ts     LINKS DE INSCRIÇÃO
   │  ├─ practical.ts        informação útil e saídas de campo
   │  ├─ partners.ts         instituições e logótipos
   │  ├─ assets.ts           caminhos, dimensões e variantes das imagens
   │  ├─ seo.json            SEO: domínio (siteUrl), títulos e descrições de cada página
   │  └─ navigation.ts       menus
   ├─ components/
   │  ├─ layout/             Header, Footer, Layout
   │  ├─ navigation/         Logo, MobileMenu
   │  ├─ program/            ProgramTabs, DayTimeline, SessionItem, PersonLine, SubthemeBanner
   │  ├─ history/            EditionCard
   │  ├─ registration/       RegistrationCard, RegistrationOptions
   │  ├─ partners/           PartnerStrip
   │  ├─ ui/                 ButtonLink, PageHero, PendingTag, SectionHeading, ScrollHint
   │  └─ decor/              ornamentos SVG
   ├─ lib/                   utilitários (contagem, .ics, SEO, animações, oradores)
   ├─ pages/                 Home, About, Programme, Speakers, Registration, PracticalInfo, History, DesignSystem, NotFound
   └─ styles/index.css       sistema de design (variáveis CSS e componentes)
```

## Como atualizar os conteúdos

Todo o conteúdo está em `src/config/`. Não é preciso mexer nos componentes.

### Introduzir os links de inscrição

Em `src/config/registration.ts`, para cada modalidade:

```ts
url: 'https://endereco-do-formulario',
status: 'open',          // 'soon' = a disponibilizar · 'open' = ativo · 'closed' = encerradas
```

O botão só fica ativo quando `status` é `'open'` **e** `url` está preenchido. Os botões aparecem na homepage e na página Inscrições.

### Confirmar um orador

Em `src/config/program.ts`, retirar o `true` final da linha do participante:

```ts
p('alvaro-santos', 'Presidente da CCDR-N', true)   // aguarda confirmação (*)
p('alvaro-santos', 'Presidente da CCDR-N')         // confirmado
```

O asterisco desaparece do programa, da homepage e da página de oradores.

### Acrescentar fotografia, biografia ou ligação de um orador

Colocar a imagem em `public/img/speakers/` (WebP, 800×800 px) e editar `src/config/people.ts`:

```ts
'maria-jose-roxo': {
  name: 'Maria José Roxo',
  photo: { src: '/img/speakers/maria-jose-roxo.webp', credit: '© Autor/Fonte' },
  bio: 'Biografia validada…',
  links: [{ label: 'Perfil institucional', url: 'https://…' }],
},
```

### Informações úteis

Todo o conteúdo está em `src/config/practical.ts`: morada, pontos do mapa, transportes, estacionamento, saídas de campo e contactos. A página tem seis secções, sem numeração; o menu da página desliza no telemóvel (`ScrollHint`).

- Cada informação tem um estado interno (`'identified'`, `'to-confirm'`, `'soon'`) para controlo editorial; o site já não mostra indicadores de estado.
- Os campos preparados (tarifários, logística das saídas de campo…) têm `value: null`. Os que têm texto aparecem; os restantes são resumidos numa única frase «A anunciar: …».
- Mapa: os pontos estão em `mapPoints` (coordenadas do OpenStreetMap). Novos pontos aparecem no mapa e na legenda. O mapa interativo usa o OpenStreetMap; as ligações externas (`url`, `venue.mapUrl`, `parking.locationUrl`) abrem o Google Maps pelo nome do local, através do auxiliar `gmaps(nome)`.

### Contactos

Em `src/config/event.ts`: `contact.email` e `contact.phone`. O rodapé atualiza-se.

### Arquivo histórico

Em `src/config/editions.ts`, cada edição tem campos preparados (`poster`, `programme`, `photos`, `publications`, `videos`, `documents`). Cada rótulo só aparece quando houver conteúdo.

### Títulos e descrições das páginas (SEO)

Em `src/config/seo.json`. O mesmo ficheiro alimenta o HTML gerado no build e a atualização do título durante a navegação.

### Imagens

Ao substituir uma imagem, manter as dimensões indicadas em `src/config/assets.ts` (ou atualizá-las). As ilustrações grandes têm variantes mais leves (ex.: `campo-panorama-800.webp`, `-1200`, `-1600`) que o browser escolhe consoante o ecrã. Os originais substituídos estão em `../originais-imagens/`.

### Futuras edições

Para 2028: atualizar `event.ts`, `program.ts`, `subthemes.ts`, `registration.ts`; acrescentar 2027 a `editions.ts` e substituir `currentEdition`.
