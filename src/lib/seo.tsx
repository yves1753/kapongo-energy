import { useEffect } from 'react'
import { SITE_URL } from './site'

type SeoProps = {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
  jsonLd?: unknown
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.content = content
}

export function Seo({ title, description, path, image = '/photos/conductor-stringing-1280.jpg', noindex, jsonLd }: SeoProps) {
  const json = JSON.stringify(jsonLd ?? null)
  const url = `${SITE_URL}${path}`

  useEffect(() => {
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', path === '/' ? 'website' : 'article')
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', `${SITE_URL}${image}`)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', `${SITE_URL}${image}`)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    const existing = document.getElementById('page-jsonld')
    if (json === 'null') {
      existing?.remove()
      return
    }
    const script = existing ?? document.createElement('script')
    script.id = 'page-jsonld'
    script.setAttribute('type', 'application/ld+json')
    script.textContent = json
    if (!existing) document.head.appendChild(script)
  }, [title, description, path, image, noindex, json, url])

  return null
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function organizationLd() {
  return {
    '@type': 'Organization',
    name: 'KAPONGO ENERGY CORPORATION LIMITED',
    url: SITE_URL,
    email: 'kapongoenergcorp@gmail.com',
    telephone: '+255684635039',
    foundingDate: '2017',
    areaServed: 'TZ',
    description:
      'Electrical engineering and contracting company in Tanzania specializing in electrical installations, power distribution, rural electrification and maintenance.',
  }
}
