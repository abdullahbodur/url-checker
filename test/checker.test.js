import test from 'node:test'
import assert from 'node:assert/strict'
import { setImmediate } from 'node:timers/promises'
import { lookup } from '../src/mock-server.js'
import { createChecker } from '../src/checker.js'

const base = 'https://example.org/'

const file = { exists: true, type: 'file' }
const folder = { exists: true, type: 'folder' }

function setup(t, respond = () => file) {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const paths = []
  const states = []
  const update = createChecker(url => {
    paths.push(url.pathname)
    return respond(url)
  }, state => states.push(state))
  return { paths, states, update }
}

test('checks immediately, then sends only the latest URL every 500 ms', t => {
  const { paths, update } = setup(t)
  update(base)
  assert.deepEqual(paths, ['/'])

  update(base + 'd')
  t.mock.timers.tick(499)
  update(base + 'do')
  assert.deepEqual(paths, ['/'])
  t.mock.timers.tick(1)
  assert.deepEqual(paths, ['/', '/do'])

  update(base + 'doc')
  update(base + 'docs')
  t.mock.timers.tick(500)
  assert.deepEqual(paths, ['/', '/do', '/docs'])
})

test('empty and invalid input never start a lookup', t => {
  const { paths, states, update } = setup(t)
  update('')
  update('example.org')
  t.mock.timers.tick(500)
  assert.deepEqual(paths, [])
  assert.deepEqual(states, ['idle', 'invalid'])
})

test('a failed lookup shows an error and the next lookup can succeed', async t => {
  const { states, update } = setup(t, url => {
    if (url.pathname === '/') return Promise.reject(new Error('offline'))
    return folder
  })

  update(base)
  await setImmediate()
  assert.equal(states.at(-1), 'error')

  update(base + 'docs')
  t.mock.timers.tick(500)
  await setImmediate()
  assert.equal(states.at(-1), 'folder')
})

for (const [path, expected] of [
  ['LICENSE', 'file'],
  ['docs', 'folder'],
  ['unknown', 'missing'],
]) {
  test(`maps the mock response for /${path} to ${expected}`, async t => {
    const { states, update } = setup(t, lookup)
    update(base + path)
    assert.deepEqual(states, ['checking'])
    t.mock.timers.runAll()
    await setImmediate()
    assert.deepEqual(states, ['checking', expected])
  })
}
