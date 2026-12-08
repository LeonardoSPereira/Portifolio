import { afterEach, describe, expect, it, vi } from 'vitest'

describe('env', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('parses valid client environment variables', async () => {
    vi.stubEnv('NEXT_PUBLIC_CONTACT_EMAIL', 'contact@example.com')
    vi.stubEnv('NEXT_PUBLIC_GITHUB_URL', 'https://github.com/example')
    vi.stubEnv('NEXT_PUBLIC_LINKEDIN_URL', 'https://linkedin.com/in/example')
    vi.resetModules()

    const { env } = await import('./env')

    expect(env.NEXT_PUBLIC_CONTACT_EMAIL).toBe('contact@example.com')
    expect(env.NEXT_PUBLIC_GITHUB_URL).toBe('https://github.com/example')
    expect(env.NEXT_PUBLIC_LINKEDIN_URL).toBe('https://linkedin.com/in/example')
  })

  it('treats empty optional social URLs as undefined', async () => {
    vi.stubEnv('NEXT_PUBLIC_CONTACT_EMAIL', 'contact@example.com')
    vi.stubEnv('NEXT_PUBLIC_GITHUB_URL', '')
    vi.stubEnv('NEXT_PUBLIC_LINKEDIN_URL', '')
    vi.resetModules()

    const { env } = await import('./env')

    expect(env.NEXT_PUBLIC_CONTACT_EMAIL).toBe('contact@example.com')
    expect(env.NEXT_PUBLIC_GITHUB_URL).toBeUndefined()
    expect(env.NEXT_PUBLIC_LINKEDIN_URL).toBeUndefined()
  })
})
