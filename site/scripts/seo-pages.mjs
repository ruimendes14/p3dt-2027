/**
 * Geração estática de SEO (plugin Vite, sem browser nem dependências).
 *
 * Fonte única: src/config/seo.json.
 *  - Em dev e no build, substitui o marcador <!--seo--> do index.html pelo
 *    cabeçalho da página inicial.
 *  - No fim do build, escreve:
 *      dist/<rota>/index.html  (cabeçalho próprio de cada página)
 *      dist/404.html           (página de erro, noindex)
 *      dist/robots.txt
 *      dist/sitemap.xml        (só quando siteUrl estiver definido)
 *      dist/_headers           (X-Robots-Tag; formato Netlify/Cloudflare Pages)
 *
 * Sem siteUrl (domínio por confirmar) NÃO se ativa a indexação: robots.txt
 * bloqueia tudo, todas as páginas levam «noindex» e não há sitemap, canonical
 * nem og:url (nunca se inventa um endereço público).
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SEO_FILE = join(ROOT, 'src', 'config', 'seo.json')
const START = '<!--seo:start-->'
const END = '<!--seo:end-->'

export function loadSeo() {
  const seo = JSON.parse(readFileSync(SEO_FILE, 'utf8'))
  if (seo.siteUrl !== null) {
    if (typeof seo.siteUrl !== 'string' || !/^https:\/\/[^/\s]+(\/[^\s]*[^/\s])?$/.test(seo.siteUrl)) {
      throw new Error(`seo.json: siteUrl inválido («${seo.siteUrl}»). Use null ou um endereço https sem barra final.`)
    }
  }
  return seo
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function pageTitle(seo, page) {
  return page.fullTitle ?? `${page.title} — ${seo.titleSuffix}`
}

/** Rotas públicas indexáveis (para o sitemap). */
export function publicRoutes(seo) {
  return Object.entries(seo.pages)
    .filter(([key, p]) => key.startsWith('/') && !p.noindex)
    .map(([key]) => key)
}

export function renderHead(seo, key) {
  const page = seo.pages[key]
  if (!page) throw new Error(`seo.json: rota sem metadados: ${key}`)
  const title = pageTitle(seo, page)
  const noindex = seo.siteUrl === null || page.noindex
  const url = seo.siteUrl && key.startsWith('/') && !page.noindex ? seo.siteUrl + (key === '/' ? '/' : key) : null
  // Sem siteUrl, o caminho relativo inclui a subpasta de publicação (`base` do Vite, ex.: /p3dt-2027/).
  const img = seo.siteUrl ? seo.siteUrl + seo.ogImage.path : (seo.base ?? '/').replace(/\/$/, '') + seo.ogImage.path
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    noindex ? `<meta name="robots" content="noindex, nofollow" />` : null,
    url ? `<link rel="canonical" href="${esc(url)}" />` : null,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${esc(seo.locale)}" />`,
    `<meta property="og:site_name" content="${esc(seo.siteName)}" />`,
    `<meta property="og:title" content="${esc(page.ogTitle ?? title)}" />`,
    `<meta property="og:description" content="${esc(page.ogDescription ?? page.description)}" />`,
    url ? `<meta property="og:url" content="${esc(url)}" />` : null,
    `<meta property="og:image" content="${esc(img)}" />`,
    `<meta property="og:image:width" content="${seo.ogImage.width}" />`,
    `<meta property="og:image:height" content="${seo.ogImage.height}" />`,
    `<meta property="og:image:alt" content="${esc(seo.ogImage.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean)
  return `${START}\n    ${tags.join('\n    ')}\n    ${END}`
}

function replaceHead(html, head) {
  const a = html.indexOf(START)
  const b = html.indexOf(END)
  if (a === -1 || b === -1) throw new Error('index.html: marcadores de SEO em falta')
  return html.slice(0, a) + head + html.slice(b + END.length)
}

function writeFile(path, content) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}

/** Escreve as páginas, 404, robots, sitemap e _headers em outDir (que já contém index.html). */
export function writeSeoFiles(outDir, seo) {
  const base = readFileSync(join(outDir, 'index.html'), 'utf8')
  for (const key of Object.keys(seo.pages)) {
    if (key === '/') continue
    const file = key === '404' ? join(outDir, '404.html') : join(outDir, key.slice(1), 'index.html')
    writeFile(file, replaceHead(base, renderHead(seo, key)))
  }
  writeFile(join(outDir, 'index.html'), replaceHead(base, renderHead(seo, '/')))

  if (seo.siteUrl) {
    writeFile(join(outDir, 'robots.txt'), `User-agent: *\nDisallow: /identidade\n\nSitemap: ${seo.siteUrl}/sitemap.xml\n`)
    const urls = publicRoutes(seo)
      .map((k) => `  <url><loc>${esc(seo.siteUrl + (k === '/' ? '/' : k))}</loc></url>`)
      .join('\n')
    writeFile(
      join(outDir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    )
    writeFile(join(outDir, '_headers'), `/identidade\n  X-Robots-Tag: noindex, nofollow\n/identidade/*\n  X-Robots-Tag: noindex, nofollow\n`)
  } else {
    // Domínio por confirmar: nada é indexável.
    writeFile(join(outDir, 'robots.txt'), `# Domínio definitivo por confirmar: indexação desativada.\n# Ver src/config/seo.json (siteUrl) e docs/PUBLICACAO.md.\nUser-agent: *\nDisallow: /\n`)
    writeFile(join(outDir, '_headers'), `/*\n  X-Robots-Tag: noindex, nofollow\n`)
  }
}

export function seoPages() {
  let outDir = 'dist'
  let isBuild = false
  let base = '/'
  return {
    name: 'p3dt-seo-pages',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
      base = config.base
      isBuild = config.command === 'build'
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<!--seo-->', renderHead({ ...loadSeo(), base }, '/'))
      },
    },
    closeBundle() {
      if (!isBuild) return
      writeSeoFiles(outDir, { ...loadSeo(), base })
    },
  }
}
