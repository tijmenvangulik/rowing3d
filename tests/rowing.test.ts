import test from 'node:test'
import assert from 'node:assert/strict'
import { Rowing } from '../src/game/rowing.ts'

test('starts stationary and limits repeated strokes', () => {
  const boat = new Rowing()
  boat.advance(2)
  assert.equal(boat.distance, 0)
  for (let i = 0; i < 20; i++) boat.stroke()
  assert.equal(boat.speed, 6)
  boat.advance(1)
  assert.ok(boat.speed > 0 && boat.speed < 6)
})

test('coasting covers the same distance at different frame rates', () => {
  function coast(hz: number) {
    const boat = new Rowing()
    boat.stroke()
    for (let i = 0; i < hz; i++) boat.advance(1 / hz)
    return boat.distance
  }
  assert.ok(coast(72) > 1)
  assert.ok(Math.abs(coast(72) - coast(90)) < 1e-10)
})
