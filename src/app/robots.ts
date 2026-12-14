import type { MetadataRoute } from 'next'

import { isSiteIndexable, resolveSiteOrigin } from '@/utils/site-url'

const AI_SEARCH_USER_AGENTS = [
  'OAI-SearchBot', // OpenAI (ChatGPT Search)
  'GPTBot', // OpenAI (GPT crawler / model indexing)
  'Claude-SearchBot', // Anthropic (Claude Search)
  'ClaudeBot', // Anthropic (Claude crawler / model indexing)
  'PerplexityBot', // Perplexity AI Search
  'Applebot-Extended', // Apple (Apple Intelligence / Siri)
]

export default function robots(): MetadataRoute.Robots {
  if (!isSiteIndexable()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    }
  }

  const origin = resolveSiteOrigin()

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: AI_SEARCH_USER_AGENTS,
        allow: '/',
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  }
}
