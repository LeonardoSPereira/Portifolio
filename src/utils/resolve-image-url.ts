// Matches Google Drive share paths such as `/file/d/<FILE_ID>/view`.
const GOOGLE_DRIVE_FILE_PATH_PATTERN = /^\/file\/d\/([^/]+)/

/**
 * Normalizes an external image URL so Google Drive share links resolve to a direct image endpoint.
 *
 * Supports both `/file/d/<id>/...` share links and `?id=<id>` query links, converting them to
 * `https://lh3.googleusercontent.com/d/<id>` for `next/image`. Non-Drive or unparseable URLs
 * are returned unchanged.
 *
 * @param url - Raw image URL or Google Drive share link.
 * @returns A direct image URL suitable for `next/image`, or `undefined` if no URL was provided.
 */
export function resolveImageUrl(url: string | undefined): string | undefined {
  if (!url) {
    return undefined
  }

  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    // Preserve relative paths or non-URL strings without throwing.
    return url
  }

  if (parsed.hostname !== 'drive.google.com') {
    return url
  }

  // Handle standard Drive share URLs (`/file/d/<FILE_ID>/view`).
  const pathMatch = GOOGLE_DRIVE_FILE_PATH_PATTERN.exec(parsed.pathname)
  if (pathMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${pathMatch[1]}`
  }

  // Handle legacy Drive links that pass the file identifier via `?id=<FILE_ID>`.
  const queryId = parsed.searchParams.get('id')
  if (queryId) {
    return `https://lh3.googleusercontent.com/d/${queryId}`
  }

  return url
}
