import { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'

import { LOCALE_COOKIE_NAME } from '@/i18n/config'

import { config, proxy } from './proxy'

describe('proxy', () => {
  it('redirects root path using Accept-Language and sets NEXT_LOCALE cookie', () => {
    const request = new NextRequest('http://localhost:3000/', {
      headers: { 'accept-language': 'pt-BR,pt;q=0.9' },
    })

    const response = proxy(request)

    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe('http://localhost:3000/pt-br')
    expect(response.cookies.get(LOCALE_COOKIE_NAME)?.value).toBe('pt-br')
  })

  it('prioritizes existing NEXT_LOCALE cookie over Accept-Language and preserves sub-path and query', () => {
    const request = new NextRequest(
      'http://localhost:3000/projects?tag=frontend',
      {
        headers: {
          'accept-language': 'pt-BR,pt;q=0.9',
          cookie: `${LOCALE_COOKIE_NAME}=en-us`,
        },
      },
    )

    const response = proxy(request)

    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe(
      'http://localhost:3000/en-us/projects?tag=frontend',
    )
    expect(response.cookies.get(LOCALE_COOKIE_NAME)?.value).toBe('en-us')
  })

  it('normalizes mixed-case locale prefixes with a redirect and updates cookie', () => {
    const request = new NextRequest('http://localhost:3000/PT-BR/work')

    const response = proxy(request)

    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe(
      'http://localhost:3000/pt-br/work',
    )
    expect(response.cookies.get(LOCALE_COOKIE_NAME)?.value).toBe('pt-br')
  })

  it('passes through valid lowercase locale paths and syncs cookie when out of date', () => {
    const request = new NextRequest('http://localhost:3000/pt-br', {
      headers: {
        cookie: `${LOCALE_COOKIE_NAME}=en-us`,
      },
    })

    const response = proxy(request)

    expect(response.status).toBe(200)
    expect(response.cookies.get(LOCALE_COOKIE_NAME)?.value).toBe('pt-br')
  })

  it('does not rewrite cookie when it already matches the pathname locale', () => {
    const request = new NextRequest('http://localhost:3000/en-us', {
      headers: {
        cookie: `${LOCALE_COOKIE_NAME}=en-us`,
      },
    })

    const response = proxy(request)

    expect(response.status).toBe(200)
    expect(response.cookies.get(LOCALE_COOKIE_NAME)).toBeUndefined()
  })

  it('defines a matcher excluding static assets, metadata routes, and Next.js internals', () => {
    expect(config.matcher).toHaveLength(1)
    expect(config.matcher[0]).toContain('_next/static')
    expect(config.matcher[0]).toContain('_vercel')
    expect(config.matcher[0]).toContain('robots.txt')
    expect(config.matcher[0]).toContain('sitemap.xml')
    expect(config.matcher[0]).toContain('manifest.webmanifest')
    expect(config.matcher[0]).toContain('llms.txt')
  })
})
