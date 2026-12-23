// Verificação visual e funcional: capturas de ecrã (desktop/mobile), erros de consola e ligações internas.
// Uso: node scripts/check.mjs <baseUrl> <outDir> [rotas...]
import { chromium } from 'playwright-core'

const [, , base = 'http://localhost:4173', out = './shots', ...only] = process.argv
const routes = only.length ? only : ['/', '/sobre', '/programa', '/oradores', '/inscricoes', '/informacoes-uteis', '/historico', '/identidade', '/nao-existe']
const browser = await chromium.launch({ channel: 'chrome' })
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
const errors = []
for (const [vp, size] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  // A página /nao-existe responde 404 de propósito (quando servida por um alojamento real): não é um erro.
  page.on('console', (m) => m.type() === 'error' && !(m.location().url ?? '').includes('nao-existe') && errors.push(`[${vp}] console: ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`[${vp}] pageerror: ${e.message}`))
  // ERR_ABORTED = pedido cancelado pelo browser ao mudar de página (não é um ficheiro em falta).
  page.on('requestfailed', (r) => r.failure()?.errorText !== 'net::ERR_ABORTED' && errors.push(`[${vp}] requestfailed: ${r.url()} ${r.failure()?.errorText ?? ''}`))
  page.on('response', (r) => r.status() >= 400 && !r.url().includes('nao-existe') && errors.push(`[${vp}] HTTP ${r.status()}: ${r.url()}`))
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'networkidle' })
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((res) => setTimeout(res, 80)) }
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
    await page.waitForTimeout(1000)
    const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity === '0').length)
    if (hidden) errors.push(`[${vp}] ${r}: ${hidden} elemento(s) [data-reveal] invisível(eis)`)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 1) errors.push(`[${vp}] ${r}: overflow horizontal de ${overflow}px`)
    const name = (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_')) + '-' + vp
    await page.screenshot({ path: `${out}/${name}.png`, fullPage: true })
  }
  await ctx.close()
}
await browser.close()
console.log(errors.length ? errors.join('\n') : 'Sem erros de consola, pedidos falhados ou overflow.')
