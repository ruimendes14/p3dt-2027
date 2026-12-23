# Identidade visual — website P3DT 2027

O website é uma extensão digital do cartaz oficial (ilustração de Mariana Rio). A estrutura de conteúdos segue a lógica do World Urban Forum (hero com datas e CTA, faixa de informação essencial, temas, programa por dia, oradores, parceiros), mas o design é próprio.

Referência viva: página `/identidade` do site (interna: não aparece no menu nem no rodapé e tem `noindex`).

## Paleta (extraída do cartaz por amostragem)

| Nome | Variável | Hex | Uso |
|---|---|---|---|
| Creme | `--color-cream` | `#E7D7B3` | Fundo dominante (o papel do cartaz) |
| Papel | `--color-paper` | `#F3EAD6` | Cartões, áreas de leitura |
| Tijolo | `--color-brick` | `#8E3B1F` | Títulos, botão principal |
| Tijolo escuro | `--color-brick-deep` | `#6E2A14` | Hover |
| Ocre | `--color-ochre` | `#C99A3E` | Rótulos sobre escuro, grafismo |
| Ocre (texto) | `--color-ochre-ink` | `#765414` | Rótulos pequenos sobre creme |
| Campo | `--color-field` | `#BE903D` | Faixa de instituições, subtema 1 |
| Petróleo | `--color-petrol` | `#0A373E` | Contraste, rodapé, inscrições, subtema 3 |
| Verde | `--color-teal` | `#437E6B` | Natureza, mesas-redondas, subtema 2 |
| Verde (texto) | `--color-teal-ink` | `#2F6455` | Ligações sobre creme |
| Turquesa | `--color-turquoise` | `#65A188` | Ícones sobre petróleo |
| Terracota | `--color-terracotta` | `#E2501F` | Apontamentos, saídas de campo |
| Carvão | `--color-charcoal` | `#1E1A17` | Texto, estrutura, linhas |

### Contraste (WCAG 2.1)

- Carvão sobre creme: 12,2:1 · Tijolo sobre creme: 5,3:1 · Creme sobre tijolo: 6,3:1 · Creme sobre petróleo: 9,1:1 · Ocre sobre petróleo: 5,0:1.
- **Ocre e terracota sobre creme ficam abaixo de 3:1** — só em grafismo. Para texto, usar `ochre-ink` (4,8:1) e `terracotta-ink` (5,1:1).
- **Superfícies com texto** (fase 3): o verde de texto (subtema 2) usa `teal-ink` como fundo, porque papel sobre `teal` fica abaixo de 4,5:1. O cartão da saída de campo de 31 de março usa `terracotta-ink` com texto creme, porque carvão sobre `terracotta` fica em 4,4:1. `teal` e `terracotta` mantêm-se para faixas, ícones e grafismo.
- Sobre fundos escuros, texto pequeno em creme com pelo menos 80 % de opacidade (`text-cream/80`). Não usar `opacity-*` em texto informativo.
- Foco: contorno de 3 px `terracotta-ink` em todos os elementos focáveis (incluindo o painel das abas do programa).

## Tipografia

**Schibsted Grotesk** (Google Fonts, licença OFL), auto-alojada.

O cartaz usa uma grotesca pesada de terminais retos, «g» de um só andar e proporções ligeiramente largas. Schibsted Grotesk é a correspondência mais próxima no Google Fonts (alternativas avaliadas: Inter Tight — demasiado neutra; Bricolage Grotesque — demasiado expressiva; Hanken Grotesk — demasiado leve nos pesos altos). **Se a designer indicar a fonte exata do cartaz e ela tiver licença web, basta trocar `--font-sans` e `--font-display`.**

| Nível | Tamanho | Peso | Entrelinha |
|---|---|---|---|
| Display (hero) | clamp(2,85rem → 6,4rem) | 800 | 0,90 |
| H1 páginas | clamp(2,5rem → 5rem) | 800 | 0,96 |
| H2 secções | clamp(2rem → 3,5rem) | 800 | 1,0 |
| H3 | clamp(1,4rem → 1,9rem) | 800 | 1,1 |
| Lead | clamp(1,15rem → 1,4rem) | 400 | 1,45 |
| Corpo | 1,0625rem (17 px) | 400 | 1,6 |
| Rótulo | 0,8125rem, caixa-alta, +9% | 700 | 1,3 |

Regras: títulos em tijolo, com a segunda linha em carvão quando há duas partes (como «Territórios Periurbanos: / Sinergias e Tensões»); rótulos em ocre e caixa-alta, como o bloco «11.ª edição» do cartaz.

## Espaçamento e grelha

- Contentor máximo 1320 px; margem lateral fluida `clamp(1,25rem, 4vw, 3rem)`.
- Grelha de 12 colunas, composições assimétricas (7+5, 4+8).
- Ritmo vertical de secções `clamp(4,5rem, 10vw, 9rem)`.

## Componentes

- **Botões**: primário (tijolo), secundário (contorno carvão), ocre e claro (sobre petróleo). Altura mínima de 48 px. Não há botões «a disponibilizar»: enquanto uma ligação não existe, o botão não aparece e a página tem uma nota.
- **Ligações** (além dos botões), em dois níveis:
  - *Destaque* — `ActionLink` / `.link-action`: texto em verde de leitura sobre papel, contorno de 2 px e bloco com a seta (→ interna, ↗ externa); no hover enche a verde com sombra sólida curta. Usado nas fontes das citações (Sobre), nos cartões de conferência (Oradores) e nas ligações para as saídas de campo (Início, Inscrições).
  - *Discreta* — `.link-quiet`: cor + negrito, sem sublinhado permanente; ao passar o rato ou com foco muda para tijolo e mostra o sublinhado. Horários das sessões, «Ver cartaz», listas de subtemas, contactos, ligações de texto das Informações úteis.
  - *No meio de uma frase* — `.link-inline`: sublinhado fino e esbatido, para não depender só da cor (WCAG 1.4.1).
  - Ligações que abrem numa nova janela: a indicação para leitores de ecrã vem de `aria-describedby="desc-nova-janela"` (elemento oculto no `Layout`), fora do texto da ligação, para não ser copiada.
- **«← Voltar»** (`BackButton`, `.back-btn`): botão fixo no canto inferior esquerdo, em papel com contorno e sombra sólida curta, com o nome da página anterior. Usa o histórico real (`history.back()`); o `ScrollManager` (Layout) guarda a posição de scroll de cada entrada e repõe-na ao regressar — também com os botões do browser e após recarregar. O estado dos separadores do programa vem do URL (#dia). Permite um único regresso de cada vez: só aparece numa página alcançada por uma ligação do site; depois de recuar (pelo botão do site ou do browser), a página de chegada não o mostra até se seguir uma nova ligação. Numa entrada direta fica oculto. Os botões «Voltar»/«Avançar» do browser funcionam normalmente.
- **«Página seguinte»** (`NextPageLink`, `.next-page`): no fim de cada página, alinhado à direita, antes do rodapé; mesma linguagem da ligação de destaque, em maior. Segue a ordem do menu (Início → Sobre → Programa → Oradores → Informações úteis → Histórico → Inscrições) e da última volta ao Início. Não aparece no 404 nem em /identidade.
- **Informação provisória**: uma nota discreta em texto simples por página ou secção. O selo `PendingTag` (contorno tracejado ocre + relógio) fica reservado a um estado global da página (ex.: «programa provisório»).
- **Numeração e rótulos**: números só nos dias, subtemas (1–3) e datas; um rótulo em caixa-alta por página (topo) e nos títulos de secção apenas quando acrescenta orientação (Informações úteis). Rótulos de dados, rodapé e tipos de sessão mantêm a caixa-alta.
- **Toque e leitura**: texto mínimo de 12 px; áreas de toque de 44 px (`.hit-area` para ligações de texto isoladas).
- **Asterisco** (`.pending-star`): terracota, com texto alternativo «aguarda confirmação» para leitores de ecrã.
- **Cartões**: contorno de 2 px em carvão e sombra sólida deslocada no hover (sem sombras difusas nem cartões brancos genéricos).
- **Separadores**: linha de 3 px em carvão; linha fina a 22%; fileira de rebentos em SVG.
- **Ornamentos SVG**: árvore-leque, árvore redonda, casa, rebento — desenhados a partir das formas do cartaz.
- **Textura**: grão de papel em SVG (`.grain`), a 16%, em modo multiply.

## Ilustração

Os fragmentos usados foram recortados do cartaz em resolução máxima (agricultor, bosque, comboio com passageiros, torre de prédios, faixa de campos). São provisórios: a designer deve fornecer as peças em camadas (ver `PARA-A-DESIGNER.md`).

Não fazer: fotografias de banco de imagens, gradientes, ícones empresariais, recolorir a ilustração.

## Movimento

Entradas suaves de 0,8 s ao scroll (`data-reveal`), elevação de 2 px nos botões. Tudo é desligado com `prefers-reduced-motion`.
