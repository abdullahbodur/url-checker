export function parseUrl(input) {
  const value = input.trim()
  // The URL constructor would silently fix typos like https:///example.org.
  if (!/^https?:\/\/[^/]/i.test(value) || /[\s\\]/.test(value)) return null

  try {
    return new URL(value)
  } catch {
    return null
  }
}
