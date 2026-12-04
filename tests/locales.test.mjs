import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const readLocale = code => JSON.parse(readFileSync(new URL(`../i18n/locales/${code}.json`, import.meta.url), 'utf8').replace(/^\uFEFF/, ''))
const keys = (value, prefix = '') => Object.entries(value).flatMap(([key, item]) => typeof item === 'object' ? keys(item, `${prefix}${key}.`) : [`${prefix}${key}`]).sort()

test('English and Arabic expose the same copy and accessibility labels', () => {
  assert.deepEqual(keys(readLocale('en')), keys(readLocale('ar')))
})
