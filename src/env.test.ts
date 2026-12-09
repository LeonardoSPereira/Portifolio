import { afterEach, describe, expect, it, vi } from 'vitest'

describe('env', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('parses valid client environment variables including optional site URL', async () => {
    vi.stubEnv('NEXT_PUBLIC_CONTACT_EMAIL', 'contact@example.com')
    vi.stubEnv('NEXT_PUBLIC_GITHUB_URL', 'https://github.com/example')
    vi.stubEnv('NEXT_PUBLIC_LINKEDIN_URL', 'https://linkedin.com/in/example')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://leonardopereira.dev')
    vi.stubEnv(
      'NEXT_PUBLIC_PROFILE_PHOTO_URL',
      'https://drive.google.com/file/d/abc123/view',
    )
    vi.resetModules()

    const { env } = await import('./env')

    expect(env.NEXT_PUBLIC_CONTACT_EMAIL).toBe('contact@example.com')
    expect(env.NEXT_PUBLIC_GITHUB_URL).toBe('https://github.com/example')
    expect(env.NEXT_PUBLIC_LINKEDIN_URL).toBe('https://linkedin.com/in/example')
    expect(env.NEXT_PUBLIC_SITE_URL).toBe('https://leonardopereira.dev')
    expect(env.NEXT_PUBLIC_PROFILE_PHOTO_URL).toBe(
      'https://drive.google.com/file/d/abc123/view',
    )
  })

  it('treats empty optional URLs as undefined', async () => {
    vi.stubEnv('NEXT_PUBLIC_CONTACT_EMAIL', 'contact@example.com')
    vi.stubEnv('NEXT_PUBLIC_GITHUB_URL', '')
    vi.stubEnv('NEXT_PUBLIC_LINKEDIN_URL', '')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '')
    vi.stubEnv('NEXT_PUBLIC_PROFILE_PHOTO_URL', '')
    vi.resetModules()

    const { env } = await import('./env')

    expect(env.NEXT_PUBLIC_CONTACT_EMAIL).toBe('contact@example.com')
    expect(env.NEXT_PUBLIC_GITHUB_URL).toBeUndefined()
    expect(env.NEXT_PUBLIC_LINKEDIN_URL).toBeUndefined()
    expect(env.NEXT_PUBLIC_SITE_URL).toBeUndefined()
    expect(env.NEXT_PUBLIC_PROFILE_PHOTO_URL).toBeUndefined()
  })
})
