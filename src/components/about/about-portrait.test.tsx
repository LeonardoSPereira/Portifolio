import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const { mockEnv } = vi.hoisted(() => ({
  mockEnv: {
    NEXT_PUBLIC_PROFILE_PHOTO_URL: undefined as string | undefined,
  },
}))

vi.mock('@/env', () => ({
  env: mockEnv,
}))

vi.mock('next/image', () => ({
  default: ({
    alt,
    src,
    className,
  }: {
    alt: string
    src: string
    className?: string
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} src={src} className={className} />
  ),
}))

import { AboutPortrait } from './about-portrait'

describe('AboutPortrait', () => {
  afterEach(() => {
    mockEnv.NEXT_PUBLIC_PROFILE_PHOTO_URL = undefined
  })

  it('renders a dark silhouette placeholder when NEXT_PUBLIC_PROFILE_PHOTO_URL is unset', () => {
    const { container } = render(<AboutPortrait alt="Portrait of Leonardo" />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('renders the normalized Google Drive image with alt text when configured', () => {
    mockEnv.NEXT_PUBLIC_PROFILE_PHOTO_URL =
      'https://drive.google.com/file/d/photo123/view?usp=sharing'

    render(
      <AboutPortrait
        alt="Portrait of Leonardo Pereira"
        className="custom-portrait"
      />,
    )

    const image = screen.getByRole('img', {
      name: 'Portrait of Leonardo Pereira',
    })
    expect(image).toHaveAttribute(
      'src',
      'https://lh3.googleusercontent.com/d/photo123',
    )
    expect(image).toHaveClass('object-cover', 'object-top')
  })
})
