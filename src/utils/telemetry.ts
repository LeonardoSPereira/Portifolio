export const TELEMETRY_OPT_OUT_KEY = 'va-disable'

const SENSITIVE_QUERY_PARAMS = new Set([
  'token',
  'email',
  'key',
  'secret',
  'password',
  'auth',
  'code',
])

/**
 * Removes potentially sensitive query parameters from a telemetry URL while preserving
 * the origin, pathname, hash, and non-sensitive parameters (such as `utm_*` or `ref`).
 *
 * Unparseable URLs are returned unchanged rather than throwing.
 *
 * @param rawUrl - Raw URL captured by Vercel Analytics or Speed Insights.
 * @returns Sanitized URL string safe to transmit to telemetry endpoints.
 */
export function sanitizeTelemetryUrl(rawUrl: string): string {
  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    return rawUrl
  }

  for (const key of Array.from(parsed.searchParams.keys())) {
    if (SENSITIVE_QUERY_PARAMS.has(key.toLowerCase())) {
      parsed.searchParams.delete(key)
    }
  }

  return parsed.toString()
}

/**
 * Checks whether the current browser has opted out of telemetry via `localStorage`.
 *
 * Safely returns `false` during SSR or when storage access is restricted by browser settings.
 *
 * @returns `true` if `va-disable` is set in `localStorage`, otherwise `false`.
 */
export function isTelemetryOptedOut(): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    return Boolean(window.localStorage.getItem(TELEMETRY_OPT_OUT_KEY))
  } catch {
    return false
  }
}

/**
 * `beforeSend` filter shared by Vercel Web Analytics and Vercel Speed Insights.
 *
 * Drops the event when local opt-out is active; otherwise returns a shallow copy
 * with sensitive query parameters stripped from `event.url`.
 *
 * @param event - Incoming telemetry event containing a `url` field.
 * @returns The sanitized event, or `null` to drop it.
 */
export function filterTelemetryEvent<T extends { url: string }>(
  event: T,
): T | null {
  if (isTelemetryOptedOut()) {
    return null
  }

  return {
    ...event,
    url: sanitizeTelemetryUrl(event.url),
  }
}
