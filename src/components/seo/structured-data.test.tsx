import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { StructuredData } from './structured-data'

describe('StructuredData', () => {
  it('renders an application/ld+json script tag and escapes angle brackets', () => {
    const { container } = render(
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          name: 'Leonardo </script><script>alert(1)</script>',
        }}
      />,
    )

    const script = container.querySelector('script[type="application/ld+json"]')
    expect(script).not.toBeNull()
    expect(script?.innerHTML).not.toContain('</script>')
    expect(script?.innerHTML).toContain('\\u003c/script>')
    expect(JSON.parse(script?.innerHTML ?? '{}')).toEqual({
      '@context': 'https://schema.org',
      name: 'Leonardo </script><script>alert(1)</script>',
    })
  })
})
