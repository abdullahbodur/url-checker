const resources = new Map([
  ['https://example.org/', 'folder'],
  ['https://example.org/docs', 'folder'],
  ['https://example.org/docs/guide.pdf', 'file'],
  ['https://example.org/LICENSE', 'file'],
])

export async function lookup(url) {
  await new Promise(resolve => setTimeout(resolve, 300))
  // Fragments stay in the browser. The mock serves static paths.
  const key = url.origin + url.pathname
  const type = resources.get(key) ?? null
  return { exists: type !== null, type }
}
