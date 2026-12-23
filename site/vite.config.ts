import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// @ts-expect-error — módulo JS (sem tipos) partilhado com o build.
import { seoPages } from './scripts/seo-pages.mjs'

// `base` pode ser alterado (ex.: '/p3dt2027/') se o site for publicado numa subpasta.
// Nesse caso, o `siteUrl` de src/config/seo.json deve incluir a mesma subpasta.
export default defineConfig({
  // Em produção no GitHub Pages o workflow define BASE_PATH=/p3dt-2027/; localmente mantém-se '/'.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss(), seoPages()],
})
