# Pendências e informação a validar

## 1. Links de inscrição

Estado das três modalidades (`src/config/registration.ts`); as que não têm link mostram «Ligação a disponibilizar brevemente»:

- [x] Formação para professores — grupos 200 e 420 — https://forms.gle/XZdgAzjXpHCM99cz7 (ativo desde 23-12-2026)
- [ ] Formação para a Administração Pública
- [x] Inscrição sem formação — https://forms.gle/RDz4K3ZiuHf1SaMW9 (ativo desde 23-12-2026)
- [ ] Condições de cada modalidade (valores, creditação, prazos). O site não indica nenhuma.
- [ ] Rever os textos curtos de cada modalidade (redigidos a partir das designações).

## 2. Confirmações de oradores (asterisco no programa)

- [ ] Álvaro Santos (Presidente da CCDR-N), na sessão de abertura
- [ ] Luís Ramos (UTAD | Presidente da Estrutura de Missão “Agência para o PTRR”), na mesa-redonda 1
- [ ] Joan Martínez-Alier (ICTA - U. Autònoma de Barcelona), na conferência do subtema 2
- [ ] Pedro Duarte (Presidente da Junta Metropolitana do Porto), na sessão de encerramento
- [ ] Manuel Castro Almeida (Ministro da Economia e da Coesão Territorial), na sessão de encerramento

## 3. Dúvidas editoriais (mantida a transcrição original)

| Ponto | No documento | Decisão no site |
|---|---|---|
| Presidente da C. M. Maia | «António da Silva Tiago» (abertura) e «Antónia da Silva Tiago» (encerramento) | Mantidas as duas grafias. **Validar.** |
| Comentário final do subtema 1 | «Rúben Lois» no programa; «Rubén Lois González» na Comissão Científica | Mantidas as duas formas. **Validar** acento e nome. |
| Oriol Nel·lo | «U. Autònoma de Barcelona» no programa; «U. Barcelona» na Comissão Científica | Mantidas as duas. **Confirmar a afiliação.** |
| Oriol Nel·lo | A linha do programa começa por «Nome:» | Prefixo omitido (parece um resto do modelo do documento). |
| Mesa-redonda do subtema 3 | «Moderador: Teresa Sá Marques» | Mantido «Moderador». Confirmar se deve ser «Moderadora» (a do subtema 2 diz «Moderadora: Ana Monteiro»). |
| Joan Martínez-Alier | «Joan Martínez-Alier: (ICTA - U. Autònoma de Barcelona)», com dois pontos | Dois pontos omitidos. |
| Fernando Allende Álvarez | «U. Autonoma de Madrid», sem acento | Mantido. Confirmar «Autónoma». |
| Joana Calvet | «Joana Calvet Ferreira» (mesa-redonda); «Joana Calvet» (Comissão Organizadora) | Mesma pessoa (confirmado a 23-12-2026); nomes mantidos. Confirmar a forma do nome. |
| Pedro Chamusca | «Pedro chamusca» (minúscula) | Apresentado com maiúscula. Confirmar. |
| Silva Peneda | «ex. Ministro Segurança Social» | Mantido. Confirmar «ex-Ministro da Segurança Social». |
| Subtema 2 e subtema 3 | Sem hora associada ao título | Faixa do subtema mostrada sem hora. |
| Dia da semana | Só o 1 de abril tem dia da semana no documento («quinta-feira») | O site acrescenta «quarta-feira» (31 mar) e «sexta-feira» (2 abr), confirmados pelo calendário de 2027. |
| Caixa | «receção», «intervalo para café» em minúsculas | Mostrados com maiúscula inicial (só tipografia). |

## 4. Textos editoriais preliminares (sujeitos a validação)

Estão assinalados no site com uma nota «proposta editorial preliminar, sujeita a validação»:

- [x] Apresentação na homepage: substituída a 22/12/2026 pelo texto do documento «Texto para pagina web» («Compreender as sinergias e tensões dos territórios periurbanos»). A nota de texto preliminar foi retirada.
- [ ] Os três textos curtos dos subtemas (`src/config/subthemes.ts`). A nota no site foi retirada a pedido a 22/12/2026, mas os textos continuam por validar.
- [ ] Frase de continuidade temática na página Sobre.
- [x] Texto institucional «O que são as P3DT» e nova secção «Mais do que um congresso académico convencional» (página Sobre): texto do documento «Texto para pagina web», 22/12/2026.

## 5. Informação logística (página «Informações úteis», `src/config/practical.ts`)

**Local**
- [ ] Morada: «Rua Engenheiro Duarte Pacheco, n.º 131, 4470-174 Cidade da Maia» (indicada pela organização). No OpenStreetMap, o Fórum da Maia aparece na Praça do Doutor José Vieira de Carvalho, com o código postal 4470-202. **Confirmar a morada oficial e o código postal.**
- [ ] Crédito da fotografia do exterior do Fórum da Maia (campo `venue.photo.credit`)

**Transportes**
- [ ] Autocarros: linhas 600 e 604 apresentadas como «possibilidades a validar»; confirmar operador, percursos, paragens e horários para abril de 2027
- [ ] Vias rodoviárias (A3, A4, A41, VRI): confirmar a referência
- [x] Metro: Linha C (verde), estação Fórum Maia, Campanhã ↔ ISMAI (confirmado no OpenStreetMap)

**Estacionamento (Parque Central da Maia)**
- [ ] Confirmar a capacidade (667 lugares) e o número de pisos (6) apresentados como «publicados»
- [ ] Tarifários, horários, lugares para pessoas com mobilidade condicionada, postos de carregamento elétrico

**Saídas de campo**
- [ ] 31 de março: pontos de encontro, transporte, condições de participação e recomendações
- [ ] 1 de abril, «Maia 360° — Torre Lidador»: pontos de encontro e condições. O site já marca a Torre Lidador no mapa (posição do OpenStreetMap).
- Jantar oficial: retirado do programa a pedido da organização (22/12/2026).

**Mapa**
- Coordenadas de todos os pontos retiradas do OpenStreetMap a 18/12/2026. O mapa base usa os servidores públicos do OpenStreetMap, adequados a tráfego moderado. Se o site tiver muitas visitas, convém mudar para um fornecedor de mapas dedicado.
- As ligações externas dos pontos («Ver no Google Maps», «Abrir no Google Maps», «Ver localização» do estacionamento) abrem o Google Maps pelo nome do local (ex.: «Estação de Metro Fórum Maia»), e não pelas coordenadas. O mapa interativo continua a usar o OpenStreetMap.
- As secções Alojamento, Restauração e Acessibilidade foram retiradas da página a pedido da organização, tal como os pontos dos hotéis no mapa. Se voltarem a ser precisas, podem ser repostas.

## 6. Contactos

- [ ] Email e telefone da organização (`src/config/event.ts`)
- [ ] Redes sociais, se existirem

## 7. Fotografias e biografias

**Atualização de 22/12/2026.** Foram integradas as 10 fotografias do ficheiro «Fotografias» enviado pela organização: Ana Monteiro, Arlindo Cunha, Artur Branco, Emília Santos, Filipe Batista e Silva, Hélder Santos, José Reis, Luís Ramos, Mário Nuno Neves e Pedro Duarte. Substituem as anteriores (cópias em `versoes-anteriores/fotografias-oradores-2026-12-22/`; originais em `originais-imagens/fotografias-oradores/`). Autoria não indicada. Ficam resolvidas, para estas pessoas, as fotografias antigas ou de baixa resolução e a dúvida sobre a identidade de Ana Monteiro. A fotografia de Artur Branco tem apenas 200 px.

**Comissão Organizadora (22/12/2026).** Integradas as 9 fotografias da pasta «FOTOS CO CC» (`public/img/committee/`; originais em `originais-imagens/fotografias-comissao-organizadora/`). Autoria não indicada.
- [x] Inês Rocha: fotografia enviada a 22/12/2026 e integrada (original de 200 px, já apertado ao rosto)
- [ ] Confirmar o nome «Thiago Mendes»: o ficheiro chama-se «Thiago Monteiro»
- [x] Joana Calvet (Comissão Organizadora) é Joana Calvet Ferreira (mesa-redonda do subtema 1): a mesma fotografia é usada no Programa e na página Oradores (23-12-2026)
- [ ] Fotografias pequenas na origem: Luís Meira (147 px) e Sofia Barreiros (200 px). Chegam para o tamanho atual (48 px)

**Créditos retirados.** A pedido da organização, a nota de créditos das fotografias foi retirada da página Oradores (a fonte continua registada em `people.ts`). **Atenção:** as fotografias do Wikimedia Commons com licença CC BY / CC BY-SA (Maria José Roxo, José Alberto Rio Fernandes, Rúben Lois, Joan Martínez-Alier, Manuel Castro Almeida, Paulo Fernandes) exigem a atribuição da autoria. Antes de publicar: repor uma nota discreta de créditos, substituí-las por fotografias cedidas, ou obter autorização.


- [x] Fotografias de Hélder Santos e Teresa Sá Marques (integradas; resolução de origem ≈ 500–600 px. Pedir versões ≥ 800 px, se existirem)
- [ ] Crédito/autoria das fotografias de Hélder Santos e Teresa Sá Marques (campo `credit` em `people.ts`)
- [x] Fotografias de mais 20 participantes (21 registos) obtidas em fontes públicas e integradas em `public/img/speakers/`, com crédito e fonte em `people.ts` (campos `credit` e `source`); os créditos aparecem agrupados no fundo da página Oradores
- [ ] **Autorização antes de publicar:** as fotografias do Wikimedia Commons têm licença livre (CC BY / CC BY-SA / domínio público), e o crédito já está no site. As restantes são fotografias institucionais sem licença aberta e precisam de autorização da instituição ou da própria pessoa: Comissão Europeia (European Week of Regions and Cities), Academia das Ciências de Lisboa, Universidad Autónoma de Madrid, Fundação Francisco Manuel dos Santos, CES-UC, IGOP-UAB e Câmara Municipal da Maia
- [ ] Fotografias antigas, a substituir se possível: Arlindo Cunha (1999), Silva Peneda (c. 2005), José Reis (c. 2008, 123 px)
- [ ] Fotografias de baixa resolução (≈150 px): António/Antónia Tiago, Emília Santos, Mário Nuno Neves (site da CM Maia) e Oriol Nel·lo
- [ ] António da Silva Tiago (sessão de abertura) e Antónia da Silva Tiago (encerramento) usam a mesma fotografia, a do presidente da CM Maia. A grafia não foi alterada; confirmar se são a mesma pessoa
- [ ] Sem fotografia (o site mostra as iniciais): Marta Miranda Pereira
- [ ] Biografias curtas validadas
- [ ] Ligações institucionais

## 8. Logótipos e instituições

- [ ] Logótipos vetoriais: P3DT (usado no cabeçalho e no rodapé), Maia / Maia Cultura, IGAP, JN (os atuais foram recortados do cartaz)
- [x] Papel de cada entidade (22/12/2026): organizadoras (Município da Maia, Universidade do Porto, CEGOT) e colaboradoras (IGAP, JN). A P3DT foi retirada das listas de instituições.
- [ ] Outras entidades a confirmar (estão previstos dois espaços em `partners.ts`, ocultos no site: `showSlots` desativado)
- [ ] **cegot.org** (fase 3: continua a responder 403 a pedidos automáticos): o servidor recusa pedidos automáticos (Cloudflare), por isso não foi possível confirmar a ligação de forma automática. Verificar num browser.

## 9. Arquivo histórico

Informação recolhida nas páginas de cada edição a 18/12/2026:

- [ ] 2.ª edição (2017): o tema não foi encontrado na página. Indicada como «tema a documentar».
- [ ] 6.ª (2022) e 7.ª (2023): datas não encontradas
- [x] 8.ª (2024): a ligação do Fórum das Cidades redirecionava; atualizada para o endereço final (`/noticias/participe-nas-8as-conferencias-p3dt/`), verificado a 18/12/2026 (8.ªs Conferências, «Habitar na Cidade», 18 e 19 de abril de 2024, Braga)
- [ ] 1.ª edição (2016): a página da FLUP indica o encontro como «Colóquio Internacional». Confirmar que deve ser contado como 1.ª edição P3DT, como diz o documento «Histórico P3DT».
- [ ] Cartazes, programas, fotografias, publicações e vídeos de cada edição

## 10. Publicação

- [ ] **Domínio definitivo.** Indicar em `siteUrl`, em `src/config/seo.json` (único local). Enquanto estiver a `null`, o build bloqueia a indexação: `robots.txt` com `Disallow: /`, `noindex` em todas as páginas, sem sitemap nem canonical. Ver `docs/PUBLICACAO.md`.
- [ ] Alojamento: confirmar que serve `404.html` com o código 404, as pastas `/<rota>/index.html` e o redirecionamento 301 de `/informacao-util` (ver `docs/PUBLICACAO.md`)
- [ ] Titular dos direitos indicado no rodapé («© 2027 Conferências P3DT»): mantido até confirmação institucional
- [ ] Política de privacidade, se houver estatísticas ou formulários
- [ ] Crédito e autorização de uso da ilustração de Mariana Rio no site
