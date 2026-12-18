import { createChecker } from './checker.js'
import { lookup } from './mock-server.js'

const input = document.querySelector('#url')
const result = document.querySelector('#result')
const messages = {
  idle: 'Checks the sample catalog as you type.',
  invalid: 'Enter a complete URL starting with http:// or https://.',
  checking: 'Checking the catalog…',
  file: 'File found',
  folder: 'Folder found',
  missing: 'Not found in the sample catalog.',
  error: 'Could not check the URL. Try again.',
}

function render(state) {
  const invalid = state === 'invalid'
  input.setAttribute('aria-invalid', String(invalid))

  result.dataset.state = state
  result.textContent = messages[state]
}

const update = createChecker(lookup, render)

function checkInput() {
  update(input.value)
}

input.addEventListener('input', checkInput)

checkInput()
