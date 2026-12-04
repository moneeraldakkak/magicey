import assert from 'node:assert/strict'
import { test } from 'node:test'
import { selectVideos, driveEmbed } from '../app/utils/portfolio.ts'

test('collections preserve editorial order and ignore missing or duplicate IDs', () => {
  const videos = Array.from({ length: 9 }, (_, i) => ({ id: String(i) }))
  const selected = selectVideos(['8', '2', 'missing', '1', '2', '0', '3', '4', '5', '6'], videos)
  assert.deepEqual(selected.slice(0, 6).map(v => v.id), ['8', '2', '1', '0', '3', '4'])
  assert.deepEqual(selected.slice(6).map(v => v.id), ['5', '6'])
  assert.equal(new Set(selected.map(v => v.id)).size, selected.length)
})

test('empty and six-video collections have no remaining videos', () => {
  assert.deepEqual(selectVideos([], []), [])
  const videos = Array.from({ length: 6 }, (_, i) => ({ id: String(i) }))
  assert.equal(selectVideos(videos.map(v => v.id), videos).slice(6).length, 0)
})

test('Drive embeds accept file IDs and reject URLs or query injection', () => {
  assert.equal(driveEmbed('file_ID-123'), 'https://drive.google.com/file/d/file_ID-123/preview')
  assert.equal(driveEmbed('../private?x=1'), '')
  assert.equal(driveEmbed('https://example.com'), '')
})
