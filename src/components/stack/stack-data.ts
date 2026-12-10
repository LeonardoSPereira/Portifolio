export type CoreStackId =
  'react' | 'nextjs' | 'react-native' | 'expo' | 'typescript' | 'tailwind'

export type SecondaryStackId =
  | 'nodejs'
  | 'postgresql'
  | 'webrtc'
  | 'websockets'
  | 'sqlite-sync'
  | 'react-query'
  | 'orval-openapi'
  | 'docker'
  | 'design-systems'
  | 'motion'
  | 'vitest-jest'
  | 'playwright'
  | 'maestro'
  | 'mvvm-modules'
  | 'i18next'
  | 'github-actions'

export const CORE_STACK_RELATIONS: Record<
  CoreStackId,
  ReadonlyArray<SecondaryStackId>
> = {
  react: [
    'react-query',
    'orval-openapi',
    'design-systems',
    'motion',
    'vitest-jest',
    'playwright',
    'i18next',
  ],
  nextjs: [
    'websockets',
    'react-query',
    'orval-openapi',
    'nodejs',
    'postgresql',
    'docker',
    'design-systems',
    'motion',
    'vitest-jest',
    'playwright',
    'i18next',
    'github-actions',
  ],
  'react-native': [
    'webrtc',
    'websockets',
    'sqlite-sync',
    'react-query',
    'orval-openapi',
    'vitest-jest',
    'maestro',
    'mvvm-modules',
    'i18next',
    'github-actions',
  ],
  expo: [
    'webrtc',
    'websockets',
    'sqlite-sync',
    'react-query',
    'orval-openapi',
    'vitest-jest',
    'maestro',
    'mvvm-modules',
    'i18next',
    'github-actions',
  ],
  typescript: [
    'react-query',
    'orval-openapi',
    'nodejs',
    'vitest-jest',
    'playwright',
    'mvvm-modules',
    'github-actions',
  ],
  tailwind: ['design-systems', 'motion'],
}

export const STACK_REVEAL_EASE = [0.22, 1, 0.36, 1] as const
export const STACK_REVEAL_DURATION = 0.55
export const STACK_REVEAL_STAGGER = 0.08
export const STACK_VIEWPORT_CONFIG = { once: true, amount: 0.15 } as const

export function isCoreStackId(value: string): value is CoreStackId {
  return value in CORE_STACK_RELATIONS
}

export function isRelatedStackItem(
  activeCoreId: CoreStackId | null,
  itemId: string,
): boolean {
  if (!activeCoreId) {
    return false
  }

  return CORE_STACK_RELATIONS[activeCoreId].includes(itemId as SecondaryStackId)
}
