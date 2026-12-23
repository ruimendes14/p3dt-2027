import { chromium } from 'playwright-core'
const [, , url, w = '390'] = process.argv
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: +w, height: 800 } })
await p.goto(url, { waitUntil: 'networkidle' })
console.log(await p.evaluate(() => {
  const W = window.innerWidth, out = []
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.right > W + 1 && !el.closest('.overflow-x-auto, .overflow-hidden')) out.push(`${el.tagName}.${(el.className?.baseVal ?? el.className).toString().slice(0, 80)} right=${Math.round(r.right)}`)
  })
  return out.slice(0, 15).join('\n')
}))
await b.close()
