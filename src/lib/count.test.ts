import assert from 'node:assert/strict'
import { test } from 'node:test'
import { countText } from './count.ts'

test('counts every number from 0 to its target and keeps the rest', () => {
  assert.equal(countText('30s → 2–3s', 0), '0s → 0–0s')
  assert.equal(countText('30s → 2–3s', 1), '30s → 2–3s')
  assert.equal(countText('300+', 0.5), '150+')
  assert.equal(countText('90%+', 1), '90%+')
})
