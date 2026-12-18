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
  input.classList.toggle('is-invalid', invalid)

  result.classList.toggle('text-danger', invalid || state === 'error')
  result.classList.toggle('text-success', state === 'file' || state === 'folder')
  result.dataset.state = state
  result.textContent = messages[state]
}

const update = createChecker(lookup, render)

function checkInput() {
  update(input.value)
}

input.addEventListener('input', checkInput)

for (const button of document.querySelectorAll('.examples button')) {
  button.addEventListener('click', () => {
    input.value = button.value
    input.focus()
    checkInput()
  })
}

checkInput()
