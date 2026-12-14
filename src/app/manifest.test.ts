import { describe, expect, it } from 'vitest'

import manifest from './manifest'

describe('manifest', () => {
  it('returns web app manifest metadata aligned with the obsidian theme', () => {
    expect(manifest()).toEqual({
      name: 'Leonardo Pereira — Portfolio',
      short_name: 'Leonardo Pereira',
      description:
        'Software engineer crafting complex ideas into intuitive interfaces.',
      start_url: '/',
      display: 'standalone',
      background_color: '#090a09',
      theme_color: '#090a09',
      icons: [
        {
          src: '/icon.svg',
          sizes: 'any',
          type: 'image/svg+xml',
        },
      ],
    })
  })
})
