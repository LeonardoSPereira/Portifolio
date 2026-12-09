import { createEnv } from '@t3-oss/env-nextjs'

import { z } from '@/lib/zod'

export const env = createEnv({
  client: {
    NEXT_PUBLIC_GITHUB_URL: z.url().optional(),
    NEXT_PUBLIC_LINKEDIN_URL: z.url().optional(),
    NEXT_PUBLIC_CONTACT_EMAIL: z.email(),
    NEXT_PUBLIC_SITE_URL: z.url().optional(),
    NEXT_PUBLIC_PROFILE_PHOTO_URL: z.url().optional(),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_GITHUB_URL: process.env.NEXT_PUBLIC_GITHUB_URL,
    NEXT_PUBLIC_LINKEDIN_URL: process.env.NEXT_PUBLIC_LINKEDIN_URL,
    NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_PROFILE_PHOTO_URL: process.env.NEXT_PUBLIC_PROFILE_PHOTO_URL,
  },
  emptyStringAsUndefined: true,
})
