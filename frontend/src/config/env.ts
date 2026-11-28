/**
 * Validated, centralized access to frontend environment variables.
 *
 * Keep all `import.meta.env` lookups here so missing or malformed configuration
 * fails fast at startup rather than deep inside an API call.
 */
function parseApiBaseUrl(rawValue: string | undefined): string {
  const trimmed = rawValue?.trim()

  if (!trimmed) {
    throw new Error(
      'Missing VITE_API_BASE_URL. Copy frontend/.env.example to frontend/.env and set the backend URL.',
    )
  }

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    throw new Error(
      `Invalid VITE_API_BASE_URL "${trimmed}". Expected a full URL such as http://127.0.0.1:8000.`,
    )
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(
      `Invalid VITE_API_BASE_URL protocol "${parsed.protocol}". Expected http: or https:.`,
    )
  }

  // Strip trailing slashes so endpoint paths like "/api/health/" join cleanly.
  return trimmed.replace(/\/+$/, '')
}

export const env = {
  apiBaseUrl: parseApiBaseUrl(import.meta.env.VITE_API_BASE_URL),
} as const
