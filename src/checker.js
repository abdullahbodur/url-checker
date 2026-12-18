import { parseUrl } from './url.js'

export function createChecker(lookup, render, interval = 500) {
  let pendingUrl = null
  let timer = null

  async function check(url) {
    let result
    try {
      const { exists, type } = await lookup(url)
      result = exists ? type : 'missing'
    } catch {
      result = 'error'
    }

    render(result)
  }

  function runNext() {
    timer = null
    if (!pendingUrl) return

    // Space requests from their start time, even if a lookup is still running.
    timer = setTimeout(runNext, interval)
    check(pendingUrl)
    pendingUrl = null
  }

  return function update(input) {
    pendingUrl = parseUrl(input)

    if (!pendingUrl) {
      render(input.trim() ? 'invalid' : 'idle')
      return
    }

    render('checking')
    if (timer === null) runNext()
  }
}
