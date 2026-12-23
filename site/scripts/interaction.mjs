// Testes de interação: separadores do programa (teclado), ligações diretas e menu móvel.
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
// links abertos e modalidades por abrir, lidos da configuração das inscrições
const regSrc = readFileSync(new URL('../src/config/registration.ts', import.meta.url), 'utf8')
const regBlocks = [...regSrc.matchAll(/url:\s*'([^']*)',\s*status:\s*'(\w+)'/g)]
const REG_OPEN = regBlocks.filter((m) => m[2] === 'open' && m[1].trim()).map((m) => m[1])
const REG_SOON = regBlocks.filter((m) => m[2] === 'soon').length
const base = process.argv[2] || 'http://localhost:4173'
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 1280, height: 800 } })
const ok = (c, m) => console.log(c ? 'OK  ' : 'FALHA', m)
await p.goto(base + '/programa')
ok(await p.getAttribute('#tab-1-abril', 'aria-selected') === 'true', 'programa abre no 1 de abril')
await p.focus('#tab-1-abril'); await p.keyboard.press('ArrowRight')
ok(await p.getAttribute('#tab-2-abril', 'aria-selected') === 'true', 'seta direita → 2 de abril')
ok(await p.evaluate(() => document.activeElement?.id) === 'tab-2-abril', 'foco acompanha o separador')
await p.keyboard.press('Home')
ok(await p.getAttribute('#tab-31-marco', 'aria-selected') === 'true', 'Home → 31 de março')
await p.goto(base + '/programa#coesao-social'); await p.waitForTimeout(400)
ok(await p.getAttribute('#tab-2-abril', 'aria-selected') === 'true', '#coesao-social abre o 2 de abril')
ok(await p.evaluate(() => { const r = document.getElementById('coesao-social').getBoundingClientRect(); return r.top >= 0 && r.top < 500 }), 'desloca até à faixa do subtema 3')
await p.goto(base + '/programa#mesa-1'); await p.waitForTimeout(400)
ok(await p.getAttribute('#tab-1-abril', 'aria-selected') === 'true', 'ligação de orador #mesa-1 abre o dia certo')
await p.goto(base + '/'); 
ok((await p.locator('a[href="/inscricoes"]').count()) >= 2, 'CTA de inscrições presente')
// As expectativas seguem a configuração (src/config/registration.ts): só os links lá definidos e marcados como abertos podem aparecer.
ok((await p.locator('#hero-titulo ~ div a').first().getAttribute('href')) === (REG_OPEN.length ? '/inscricoes' : '/programa'), REG_OPEN.length ? 'ação principal do topo é «Inscrições» (há inscrições abertas)' : 'ação principal do topo é «Ver programa» enquanto as inscrições não abrem')
await p.goto(base + '/inscricoes'); await p.getByRole('heading', { level: 1 }).waitFor()
{
  const found = (await p.locator('a[href^="http"]:has-text("Inscrever")').evaluateAll((as) => as.map((a) => a.href))).sort()
  ok(JSON.stringify(found) === JSON.stringify([...REG_OPEN].sort()), `só as ligações de inscrição configuradas (${found.length} de ${REG_OPEN.length})`)
}
if (REG_OPEN.length) ok((await p.getByText('Ligação a disponibilizar brevemente').count()) === REG_SOON, `modalidades por abrir indicadas (${REG_SOON})`)
else ok(await p.getByText('As inscrições abrem brevemente').waitFor({ timeout: 5000 }).then(() => true, () => false), 'nota única de inscrições a abrir')
const m = await b.newPage({ viewport: { width: 390, height: 844 } })
await m.goto(base + '/')
await m.click('button[aria-label="Abrir menu"]')
ok(await m.isVisible('#menu-movel'), 'menu móvel abre')
await m.keyboard.press('Escape')
ok(!(await m.isVisible('#menu-movel')), 'Esc fecha o menu')
await m.click('button[aria-label="Abrir menu"]'); await m.click('#menu-movel >> text=Histórico')
await m.waitForURL('**/historico'); ok(!(await m.isVisible('#menu-movel')), 'navegar fecha o menu e abre /historico')
await b.close()
