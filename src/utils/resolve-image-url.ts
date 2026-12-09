const GOOGLE_DRIVE_FILE_PATH_PATTERN = /^\/file\/d\/([^/]+)/

export function resolveImageUrl(url: string | undefined): string | undefined {
  if (!url) {
    return undefined
  }

  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return url
  }

  if (parsed.hostname !== 'drive.google.com') {
    return url
  }

  const pathMatch = GOOGLE_DRIVE_FILE_PATH_PATTERN.exec(parsed.pathname)
  if (pathMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${pathMatch[1]}`
  }

  const queryId = parsed.searchParams.get('id')
  if (queryId) {
    return `https://lh3.googleusercontent.com/d/${queryId}`
  }

  return url
}
