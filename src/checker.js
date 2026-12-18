import { parseUrl } from './url.js'

export function createChecker(lookup, render, interval = 500) {
  let inputVersion = 0
  let pendingUrl = null
  let timer = null

  async function check(url, version) {
    let result
    try {
      const { exists, type } = await lookup(url)
      result = exists ? type : 'missing'
    } catch {
      result = 'error'
    }

    if (version === inputVersion) {
      render(result)
    }
  }

  function runNext() {
    timer = null
    if (!pendingUrl) return

    // Space requests from their start time, even if a lookup is still running.
    timer = setTimeout(runNext, interval)
    check(pendingUrl, inputVersion)
    pendingUrl = null
  }

  return function update(input) {
    // Even clearing the field should invalidate an in-flight response.
    inputVersion++
    pendingUrl = parseUrl(input)

    if (!pendingUrl) {
      render(input.trim() ? 'invalid' : 'idle')
      return
    }

    render('checking')
    if (timer === null) runNext()
  }
}
