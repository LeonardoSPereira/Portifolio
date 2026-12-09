import { describe, expect, it } from 'vitest'

import { resolveImageUrl } from './resolve-image-url'

describe('resolveImageUrl', () => {
  it('returns undefined when input is undefined or empty', () => {
    expect(resolveImageUrl(undefined)).toBeUndefined()
    expect(resolveImageUrl('')).toBeUndefined()
  })

  it('returns non-URL strings unchanged', () => {
    expect(resolveImageUrl('not-a-valid-url')).toBe('not-a-valid-url')
  })

  it('returns non-Google-Drive URLs unchanged', () => {
    const directUrl = 'https://lh3.googleusercontent.com/d/abc123'
    expect(resolveImageUrl(directUrl)).toBe(directUrl)
  })

  it('normalizes Google Drive /file/d/<ID>/view share URLs', () => {
    expect(
      resolveImageUrl(
        'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUv/view?usp=sharing',
      ),
    ).toBe('https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUv')
  })

  it('normalizes Google Drive query ?id=<ID> URLs', () => {
    expect(
      resolveImageUrl('https://drive.google.com/open?id=9ZyXwVuTsRqPoNmLk'),
    ).toBe('https://lh3.googleusercontent.com/d/9ZyXwVuTsRqPoNmLk')
  })

  it('returns unrecognized Google Drive URLs unchanged', () => {
    const driveHome = 'https://drive.google.com/drive/my-drive'
    expect(resolveImageUrl(driveHome)).toBe(driveHome)
  })
})
