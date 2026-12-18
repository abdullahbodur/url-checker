import test from 'node:test'
import assert from 'node:assert/strict'
import { lookup } from '../src/mock-server.js'

for (const [address, type] of [
  ['https://example.org/LICENSE', 'file'],
  ['https://example.org/docs', 'folder'],
  ['https://other.example/docs', null],
]) {
  test(`looks up ${address} asynchronously`, async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const response = lookup(new URL(address))
    assert.ok(response instanceof Promise)
    t.mock.timers.runAll()
    assert.deepEqual(await response, { exists: type !== null, type })
  })
}
