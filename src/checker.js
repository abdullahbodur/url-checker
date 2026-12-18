import { parseUrl } from './url.js'

export function createChecker(lookup, render) {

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

  return function update(input) {
    const url = parseUrl(input)

    if (!url) {
      render(input.trim() ? 'invalid' : 'idle')
      return
    }

    render('checking')
    check(url)
  }
}
