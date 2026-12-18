import { parseUrl } from './url.js'

const input = document.querySelector('#url')
const result = document.querySelector('#result')

input.addEventListener('input', () => {
  const invalid = input.value.trim() && !parseUrl(input.value)
  result.textContent = invalid ? 'Enter a complete HTTP or HTTPS URL.' : ''
})
