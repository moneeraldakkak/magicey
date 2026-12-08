import assert from 'node:assert/strict'
import { test } from 'node:test'
import { windowRectDelta, windowMotionFrames } from '../app/utils/windowMotion.ts'

function projectedRect(layout, delta) {
  const width = layout.width * delta.scaleX
  const height = layout.height * delta.scaleY
  return { left: layout.left + layout.width / 2 + delta.x - width / 2, top: layout.top + layout.height / 2 + delta.y - height / 2, width, height }
}

function assertRect(actual, expected) {
  for (const key of ['left', 'top', 'width', 'height']) assert.ok(Math.abs(actual[key] - expected[key]) < 0.001, key)
}

test('minimize lands on the actual dock entry on desktop and mobile', () => {
  const window = { left: 170, top: 60, width: 750, height: 620 }
  for (const dock of [{ left: 1110, top: 810, width: 320, height: 44 }, { left: 10, top: 730, width: 370, height: 48 }]) {
    assertRect(projectedRect(window, windowRectDelta(dock, window)), dock)
  }
})

test('fullscreen scaling starts at the moved and resized window bounds', () => {
  const window = { left: 87, top: 113, width: 580, height: 460 }
  const fullscreen = { left: 0, top: 0, width: 1440, height: 900 }
  assertRect(projectedRect(fullscreen, windowRectDelta(window, fullscreen)), window)
  assert.deepEqual(windowRectDelta(fullscreen, fullscreen), { x: 0, y: 0, scaleX: 1, scaleY: 1 })
})

test('animation frames preserve the existing window positioning transform', () => {
  const rect = { left: 100, top: 100, width: 600, height: 400 }
  const [start, end] = windowMotionFrames(rect, rect, rect, 'matrix(1, 0, 0, 1, -300, -200)')
  assert.equal(start.transform, 'matrix(1, 0, 0, 1, -300, -200) translate(0px, 0px) scale(1, 1)')
  assert.deepEqual(start, end)
})
