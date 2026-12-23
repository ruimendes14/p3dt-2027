import { useEffect } from 'react'
import seo from '../config/seo.json'

type PageMeta = {
  title: string | null
  fullTitle?: string
  ogTitle?: string
  description: string
  ogDescription?: string
  noindex?: boolean
}

export type SeoRoute = keyof typeof seo.pages

const pages = seo.pages as Record<SeoRoute, PageMeta>
const siteUrl = seo.siteUrl as string | null

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string | null) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (value === null) {
    el?.remove()
    return
  }
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

const meta = (key: 'name' | 'property', id: string, value: string | null) =>
  setTag(
    `meta[${key}="${id}"]`,
    () => {
      const m = document.createElement('meta')
      m.setAttribute(key, id)
      return m
    },
    'content',
    value,
  )

/**
 * Título, descrição, robots, canonical e Open Graph de cada página, a partir
 * da fonte única src/config/seo.json (a mesma usada no HTML gerado no build).
 * Repõe sempre todos os valores, para que a navegação interna não deixe
 * metadados da página anterior.
 */
export function useDocumentMeta(route: SeoRoute) {
  useEffect(() => {
    const page = pages[route]
    const title = page.fullTitle ?? `${page.title} — ${seo.titleSuffix}`
    const url = siteUrl && route.startsWith('/') && !page.noindex ? siteUrl + (route === '/' ? '/' : route) : null
    document.title = title
    meta('name', 'description', page.description)
    meta('name', 'robots', siteUrl === null || page.noindex ? 'noindex, nofollow' : null)
    meta('property', 'og:title', page.ogTitle ?? title)
    meta('property', 'og:description', page.ogDescription ?? page.description)
    meta('property', 'og:url', url)
    setTag(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement('link')
        l.rel = 'canonical'
        return l
      },
      'href',
      url,
    )
  }, [route])
}
