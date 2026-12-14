import { describe, expect, it, vi } from 'vitest'

const { mockEnv } = vi.hoisted(() => ({
  mockEnv: {
    NEXT_PUBLIC_CONTACT_EMAIL: 'hello@leonardopereira.dev',
    NEXT_PUBLIC_GITHUB_URL: 'https://github.com/LeonardoSPereira',
    NEXT_PUBLIC_LINKEDIN_URL: 'https://linkedin.com/in/leonardospereira',
    NEXT_PUBLIC_SITE_URL: 'https://leonardopereira.dev',
  },
}))

vi.mock('next/root-params', () => ({
  lang: vi.fn(),
}))

vi.mock('@/env', () => ({
  env: mockEnv,
}))

import { GET } from './route'

describe('GET /llms.txt', () => {
  it('returns markdown profile with utf-8 markdown content-type and cache headers', async () => {
    const response = await GET()
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe(
      'text/markdown; charset=utf-8',
    )
    expect(response.headers.get('Cache-Control')).toBe(
      'public, max-age=3600, s-maxage=86400',
    )
    expect(body).toContain('# Leonardo Pereira — Portfolio')
    expect(body).toContain('https://leonardopereira.dev/en-us')
    expect(body).toContain('mailto:hello@leonardopereira.dev')
    expect(body).toContain('https://github.com/LeonardoSPereira')
  })
})
