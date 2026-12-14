import { env } from '@/env'
import { getDictionary } from '@/i18n/get-dictionary'
import { buildLlmsTxt } from '@/utils/build-llms-txt'
import { resolveSiteOrigin } from '@/utils/site-url'

export async function GET(): Promise<Response> {
  const dict = await getDictionary('en-us')

  const body = buildLlmsTxt({
    dict,
    origin: resolveSiteOrigin(),
    contactLinks: {
      contactEmail: env.NEXT_PUBLIC_CONTACT_EMAIL,
      githubUrl: env.NEXT_PUBLIC_GITHUB_URL,
      linkedinUrl: env.NEXT_PUBLIC_LINKEDIN_URL,
    },
  })

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
