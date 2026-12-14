import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { buildStructuredData } from './build-structured-data'

describe('buildStructuredData', () => {
  it('builds WebSite, Person, and ItemList JSON-LD nodes with optional social profiles', () => {
    const dict = enUsDictionary

    const graphDoc = buildStructuredData({
      locale: 'en-us',
      dict,
      origin: 'https://leonardopereira.dev',
      contactLinks: {
        contactEmail: 'hello@leonardopereira.dev',
        githubUrl: 'https://github.com/LeonardoSPereira',
        linkedinUrl: 'https://linkedin.com/in/leonardospereira',
      },
    })

    expect(graphDoc['@context']).toBe('https://schema.org')
    expect(graphDoc['@graph']).toHaveLength(3)

    const [website, person, itemList] = graphDoc['@graph'] as unknown as [
      Record<string, unknown>,
      Record<string, unknown>,
      Record<string, unknown>,
    ]

    expect(website).toMatchObject({
      '@type': 'WebSite',
      '@id': 'https://leonardopereira.dev/#website',
      url: 'https://leonardopereira.dev/en-us',
      inLanguage: 'en-US',
    })

    expect(person).toMatchObject({
      '@type': 'Person',
      '@id': 'https://leonardopereira.dev/#person',
      name: dict.metadata.siteName,
      jobTitle: dict.metadata.role,
      email: 'mailto:hello@leonardopereira.dev',
      sameAs: [
        'https://github.com/LeonardoSPereira',
        'https://linkedin.com/in/leonardospereira',
      ],
    })
    expect(person.knowsAbout).toContain('Next.js')
    expect(person.knowsAbout).toContain('PostgreSQL')
    expect(person.knowsAbout).toContain('Playwright')

    expect(itemList).toMatchObject({
      '@type': 'ItemList',
      '@id': 'https://leonardopereira.dev/en-us#work',
      name: dict.work.tablistLabel,
    })
    expect(itemList.itemListElement).toHaveLength(dict.work.projects.length)
  })

  it('omits sameAs when no social profile URLs are provided and localizes pt-br metadata', () => {
    const dict = ptBrDictionary

    const graphDoc = buildStructuredData({
      locale: 'pt-br',
      dict,
      origin: 'http://localhost:3000',
      contactLinks: {
        contactEmail: 'hello@leonardopereira.dev',
      },
    })

    const [website, person] = graphDoc['@graph'] as unknown as [
      Record<string, unknown>,
      Record<string, unknown>,
    ]

    expect(website.inLanguage).toBe('pt-BR')
    expect(person).not.toHaveProperty('sameAs')
    expect(person.jobTitle).toBe(dict.metadata.role)
  })
})
