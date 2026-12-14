import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { buildLlmsTxt } from './build-llms-txt'

describe('buildLlmsTxt', () => {
  it('formats profile, canonical links, selected work, stack, method, and contact links', () => {
    const dict = enUsDictionary

    const result = buildLlmsTxt({
      dict,
      origin: 'https://leonardopereira.dev',
      contactLinks: {
        contactEmail: 'hello@leonardopereira.dev',
        githubUrl: 'https://github.com/LeonardoSPereira',
        linkedinUrl: 'https://linkedin.com/in/leonardospereira',
      },
    })

    expect(result).toContain(`# ${dict.metadata.title}`)
    expect(result).toContain(`> ${dict.metadata.description}`)
    expect(result).toContain('https://leonardopereira.dev/en-us')
    expect(result).toContain('https://leonardopereira.dev/pt-br')
    expect(result).toContain('https://leonardopereira.dev/sitemap.xml')
    expect(result).toContain(dict.about.lead)
    expect(result).toContain(dict.work.projects[0].title)
    expect(result).toContain(dict.stack.core.items[0].name)
    expect(result).toContain(dict.stack.backend.items[0].name)
    expect(result).toContain(dict.stack.systems.items[0].name)
    expect(result).toContain(dict.approach.steps[0].title)
    expect(result).toContain('mailto:hello@leonardopereira.dev')
    expect(result).toContain('https://github.com/LeonardoSPereira')
    expect(result).toContain('https://linkedin.com/in/leonardospereira')
  })

  it('omits optional GitHub and LinkedIn lines when not configured', () => {
    const dict = enUsDictionary

    const result = buildLlmsTxt({
      dict,
      origin: 'http://localhost:3000',
      contactLinks: {
        contactEmail: 'hello@leonardopereira.dev',
      },
    })

    expect(result).toContain('mailto:hello@leonardopereira.dev')
    expect(result).not.toContain('**GitHub:**')
    expect(result).not.toContain('**LinkedIn:**')
  })
})
