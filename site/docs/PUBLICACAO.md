# Publicação do website P3DT 2027

> **Versão provisória publicada no GitHub Pages:** https://ruimendes14.github.io/p3dt-2027/ (repositório público `ruimendes14/p3dt-2027`).
> Cada alteração enviada para a branch `main` é publicada automaticamente pelo workflow `.github/workflows/deploy.yml` (build com `BASE_PATH=/p3dt-2027/`).
> A indexação continua desativada (`siteUrl: null` → `noindex`). As secções abaixo descrevem a publicação no domínio definitivo.
>
> Atualizar o site: `git add -A && git commit -m "…" && git push` na pasta do projeto. O estado da publicação vê-se no separador «Actions» do repositório.
> A pasta `material-recebido/` (documentos internos) não está no repositório público, apenas no computador local.

## 1. Antes de publicar (decisões da organização)

- [ ] **Domínio definitivo** (ex.: um subdomínio institucional). Não usar um domínio provisório com a indexação ativa.
- [ ] **Alojamento** com HTTPS (ver requisitos na secção 3).
- [ ] Validação das pendências editoriais em `docs/PENDENCIAS.md`. Prioridades: participantes com asterisco, contactos, titular dos direitos no rodapé e créditos.

## 2. Configurar o domínio (um único local)

Em `src/config/seo.json`:

```json
"siteUrl": "https://dominio-definitivo.pt"
```

Usar `https`, sem barra final. Se o site ficar numa subpasta, incluí-la (ex.: `https://dominio.pt/p3dt2027`) e alterar também `base` em `vite.config.ts` para `'/p3dt2027/'`.

Depois: `npm run build`. O build valida o endereço e recusa valores mal formados.

| | `siteUrl: null` (estado atual) | `siteUrl` definido |
|---|---|---|
| `robots.txt` | `Disallow: /` (nada indexável) | Permite tudo exceto `/identidade`; indica o sitemap |
| `<meta name="robots">` | `noindex, nofollow` em todas as páginas | Só em `/identidade` e `404.html` |
| `sitemap.xml` | Não é gerado | 7 páginas públicas (sem `/identidade`) |
| `canonical`, `og:url` | Ausentes | Endereços absolutos |
| `og:image` | Caminho relativo | Endereço absoluto |
| `_headers` | `X-Robots-Tag: noindex` em tudo | `X-Robots-Tag: noindex` em `/identidade` |

## 3. Requisitos do alojamento

O conteúdo de `dist/` é estático (HTML, CSS, JS e imagens). Não há servidor de aplicação nem base de dados.

1. **Uma pasta por página.** O build gera `dist/programa/index.html`, `dist/oradores/index.html`, etc. O servidor deve servir `/programa` a partir de `programa/index.html`. Os alojamentos estáticos habituais fazem-no por omissão. Alguns, como o Apache, redirecionam primeiro para `/programa/`. O site funciona nos dois casos.
2. **Páginas inexistentes → `404.html` com o código HTTP 404.** Não configurar nenhum «catch-all» que devolva `index.html` com 200: isso cria «soft 404» para os motores de busca.
3. **Redirecionamento permanente:** `/informacao-util` → `/informacoes-uteis` (301).
4. **HTTPS** obrigatório, com redirecionamento de `http` para `https`.
5. **Cache (recomendado):** `assets/*` (ficheiros com hash no nome) com `Cache-Control: public, max-age=31536000, immutable`; HTML sem cache longa (`no-cache`).
6. **Compressão** gzip ou brotli para HTML, CSS, JS e SVG.

### Configuração por tipo de alojamento

**Netlify / Cloudflare Pages:** já incluído. `public/_redirects` tem o 301. `dist/_headers` é gerado com `X-Robots-Tag`. `404.html` é usado automaticamente.

**Apache (`.htaccess` na raiz de `dist/`):**

```apache
ErrorDocument 404 /404.html
Redirect 301 /informacao-util /informacoes-uteis
<IfModule mod_headers.c>
  <FilesMatch "^(?!.*\.(js|css|webp|png|jpg|svg|woff2?)$)">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>
```

Enquanto não houver domínio definitivo, acrescentar `Header set X-Robots-Tag "noindex, nofollow"`.

**Nginx:**

```nginx
root /caminho/para/dist;
error_page 404 /404.html;
location = /informacao-util { return 301 /informacoes-uteis; }
location / { try_files $uri $uri/index.html =404; }
location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location ^~ /identidade { add_header X-Robots-Tag "noindex, nofollow"; try_files $uri $uri/index.html =404; }
```

## 4. Verificar depois de publicar

- [ ] As 7 páginas abrem diretamente pelo endereço (sem passar pela página inicial) e mostram título e descrição próprios no código-fonte.
- [ ] `/nao-existe` responde **404** e mostra a página «Página não encontrada».
- [ ] `/informacao-util` responde **301** para `/informacoes-uteis`.
- [ ] `/robots.txt` e `/sitemap.xml` respondem com o conteúdo correto (não com a página HTML).
- [ ] `/identidade` tem `noindex` e não aparece no sitemap.
- [ ] A pré-visualização de partilha (Facebook Sharing Debugger, LinkedIn Post Inspector) mostra a imagem `og-p3dt-2027.jpg`.
- [ ] Registar o domínio no Google Search Console e submeter o sitemap.
- [ ] Mapa: o mapa base usa os servidores públicos do OpenStreetMap, adequados a tráfego moderado. Com muito tráfego, mudar para um fornecedor de mapas dedicado.

## 5. Verificação local (antes de publicar)

```bash
npm run build
npx vite preview          # atenção: o preview do Vite devolve index.html para qualquer caminho
node scripts/interaction.mjs http://localhost:4173
node scripts/check.mjs http://localhost:4173 ./shots
```

O `vite preview` não reproduz as respostas 404 do alojamento. Para as testar, usar um servidor estático que siga as regras da secção 3.
