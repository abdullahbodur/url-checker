import test from 'node:test'
import assert from 'node:assert/strict'
import { parseUrl } from '../src/url.js'

test('accepts absolute HTTP and HTTPS URLs', () => {
  assert.equal(parseUrl(' HTTP://EXAMPLE.ORG ').href, 'http://example.org/')
  assert.equal(parseUrl('https://localhost:3000/a?q=b#c').pathname, '/a')
})

test('rejects incomplete addresses, unsupported schemes and malformed hosts', () => {
  for (const value of ['', '/a', 'example.org', 'ftp://host', 'https://',
    'https:///a', 'http://a b', 'http://a:70000', 'http://a\\b']) {
    assert.equal(parseUrl(value), null, value)
  }
})

test('rejects whitespace inside the address before URL normalization', () => {
  assert.equal(parseUrl('https://exam\nple.org'), null)
  assert.equal(parseUrl('https://example.org/my file'), null)
})
