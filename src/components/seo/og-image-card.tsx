import type { Locale } from '@/i18n/config'

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const

export interface OgImageCardProps {
  locale: Locale
  statusBadge: string
  headline: string
  description: string
  role: string
  host: string
}

/**
 * Renders a Satori-compatible 1200x630 Open Graph / Twitter social preview card
 * matching the portfolio's obsidian-and-lime aerospace telemetry visual identity.
 */
export function OgImageCard({
  locale,
  statusBadge,
  headline,
  description,
  role,
  host,
}: OgImageCardProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 64px',
        backgroundColor: '#090a09',
        backgroundImage:
          'radial-gradient(circle at 82% 24%, rgba(163, 230, 53, 0.16), transparent 48%), radial-gradient(circle at 15% 88%, rgba(163, 230, 53, 0.08), transparent 42%)',
        color: '#f4f4f5',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 128 128"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="124"
              height="124"
              rx="32"
              fill="#0d0f0d"
              stroke="#a3e635"
              strokeOpacity="0.45"
              strokeWidth="4"
            />
            <path
              d="M24 92C35 77 48.8 70 64 70C79.2 70 93 77 104 92"
              stroke="#a3e635"
              strokeWidth="7.2"
              strokeLinecap="round"
            />
            <path d="M64 24L83 61L64 53L45 61L64 24Z" fill="#f4f4f5" />
            <circle cx="64" cy="70" r="6.4" fill="#d9ff70" />
          </svg>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            <span
              style={{
                fontSize: '20px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#f4f4f5',
              }}
            >
              LEONARDO PEREIRA
            </span>
            <span
              style={{
                fontSize: '14px',
                letterSpacing: '0.16em',
                color: '#82828c',
              }}
            >
              {role.toUpperCase()}
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '8px 16px',
            borderRadius: '9999px',
            border: '1px solid rgba(163, 230, 53, 0.35)',
            backgroundColor: 'rgba(163, 230, 53, 0.1)',
            color: '#a3e635',
            fontSize: '14px',
            fontWeight: 700,
            letterSpacing: '0.14em',
          }}
        >
          {locale.toUpperCase()}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '22px',
          maxWidth: '940px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            alignSelf: 'flex-start',
            padding: '8px 16px',
            borderRadius: '9999px',
            border: '1px solid rgba(163, 230, 53, 0.3)',
            backgroundColor: '#0d0f0d',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '9999px',
              backgroundColor: '#a3e635',
            }}
          />
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#a3e635',
            }}
          >
            {statusBadge}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: '64px',
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            color: '#f4f4f5',
          }}
        >
          {headline}
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: '26px',
            lineHeight: 1.4,
            color: '#a1a1aa',
          }}
        >
          {description}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '24px',
          borderTop: '1px solid rgba(163, 230, 53, 0.24)',
          width: '100%',
        }}
      >
        <span
          style={{
            fontSize: '16px',
            letterSpacing: '0.08em',
            color: '#a1a1aa',
          }}
        >
          REACT · NEXT.JS · REACT NATIVE · EXPO · TYPESCRIPT
        </span>
        <span
          style={{
            fontSize: '16px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: '#a3e635',
          }}
        >
          {host}
        </span>
      </div>
    </div>
  )
}
