export const NAV_SECTION_IDS = [
  'home',
  'about',
  'work',
  'stack',
  'approach',
  'contact',
] as const

export type NavSectionId = (typeof NAV_SECTION_IDS)[number]

export function isNavSectionId(value: string): value is NavSectionId {
  return NAV_SECTION_IDS.includes(value as NavSectionId)
}

export function formatSectionIndex(index: number) {
  return String(index + 1).padStart(2, '0')
}
