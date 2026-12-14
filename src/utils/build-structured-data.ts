import { type Locale, LOCALE_HTML_LANG } from '@/i18n/config'
import type { Dictionary } from '@/i18n/get-dictionary'

export interface StructuredDataContactLinks {
  contactEmail: string
  githubUrl?: string
  linkedinUrl?: string
}

export interface BuildStructuredDataParams {
  locale: Locale
  dict: Dictionary
  origin: string
  contactLinks: StructuredDataContactLinks
}

/**
 * Builds a Schema.org `@graph` JSON-LD payload describing the portfolio `WebSite`,
 * `Person` profile, and `ItemList` of selected engineering work for search engines
 * and AI knowledge-graph consumers.
 *
 * @param params - Active locale, localized dictionary, canonical origin, and public links.
 * @returns A JSON-serializable Schema.org `@graph` object.
 */
export function buildStructuredData({
  locale,
  dict,
  origin,
  contactLinks,
}: BuildStructuredDataParams) {
  const pageUrl = `${origin}/${locale}`
  const websiteId = `${origin}/#website`
  const personId = `${origin}/#person`
  const workListId = `${pageUrl}#work`

  const sameAs = [contactLinks.githubUrl, contactLinks.linkedinUrl].filter(
    (url): url is string => Boolean(url),
  )

  const knowsAbout = Array.from(
    new Set([
      ...dict.stack.core.items.map((item) => item.name),
      ...dict.stack.backend.items.map((item) => item.name),
      ...dict.stack.systems.items.map((item) => item.name),
    ]),
  )

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: dict.metadata.siteName,
    url: pageUrl,
    jobTitle: dict.metadata.role,
    description: dict.metadata.description,
    email: `mailto:${contactLinks.contactEmail}`,
    knowsAbout,
    knowsLanguage: ['pt-BR', 'en-US'],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  const websiteNode = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: pageUrl,
    name: dict.metadata.title,
    description: dict.metadata.description,
    inLanguage: LOCALE_HTML_LANG[locale],
    author: {
      '@id': personId,
    },
  }

  const workListNode = {
    '@type': 'ItemList',
    '@id': workListId,
    name: dict.work.tablistLabel,
    itemListElement: dict.work.projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.summary,
        keywords: project.tags.join(', '),
      },
    })),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [websiteNode, personNode, workListNode],
  }
}
