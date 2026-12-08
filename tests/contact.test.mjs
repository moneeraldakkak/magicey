import assert from 'node:assert/strict'
import { test } from 'node:test'
import { whatsappLink } from '../app/utils/contact.ts'

test('WhatsApp contact supports international display formatting', () => {
  assert.equal(whatsappLink('+90 (555) 123-45-67'), 'https://wa.me/905551234567')
  assert.equal(whatsappLink(' 905551234567 '), 'https://wa.me/905551234567')
})

test('missing or malformed contact numbers leave WhatsApp disabled', () => {
  for (const value of ['', ' ', '05551234567', '123', 'not a number', 'https://example.com/905551234567', '905551234567?text=hello']) {
    assert.equal(whatsappLink(value), '')
  }
})
