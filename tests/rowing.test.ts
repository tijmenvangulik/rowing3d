import test from 'node:test'
import assert from 'node:assert/strict'
import { Rowing, boatDefaults } from '../src/game/rowing.ts'
import { Motion, trackingDefaults } from '../src/game/motion.ts'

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

test('cadence averages stroke intervals and expires during a pause',()=>{
  const boat=new Rowing()
  boat.advance(10)
  boat.stroke()
  assert.equal(boat.spm,0)
  for(const seconds of [2,3,1]) {
    boat.advance(seconds)
    boat.stroke()
  }
  assert.equal(boat.strokes,4)
  assert.equal(boat.spm,30)
  boat.advance(4)
  assert.equal(boat.spm,15)
  boat.advance(6)
  assert.equal(boat.spm,0)
  boat.stroke()
  assert.equal(boat.spm,0)
  assert.equal(boat.strokes,5)
})

test('cadence uses elapsed time even when physics steps are capped',()=>{
  const boat=new Rowing()
  boat.stroke()
  boat.advance(.1,3)
  boat.stroke()
  assert.equal(boat.spm,20)
})


test('level five retains the original acceleration and drag',()=>{
  const boat=new Rowing()
  boat.stroke()
  assert.ok(Math.abs(boat.speed-1.6)<1e-9)
  boat.advance(1)
  assert.equal(boat.speed,1.6*Math.exp(-.35))
})

test('strength scales stroke distance independently of glide time and speed is capped',()=>{
  for(const drag of [.2,.5]) {
    const s={...boatDefaults,strokeMetres:6,strength:8,drag}
    const boat=new Rowing(s)
    boat.stroke()
    boat.advance(200)
    assert.ok(Math.abs(boat.distance-7.8)<1e-6)
    boat.stroke()
    s.maxSpeed=1
    boat.advance(.01)
    assert.ok(boat.speed<=1)
    boat.stroke()
    assert.equal(boat.speed,1)
  }
})

test('VR thresholds distinguish shorter strokes and ignore tracking gaps',()=>{
  function row(reachCm:number,driveCm:number,gap=false) {
    const motion=new Motion({...trackingDefaults,reachCm,driveCm})
    let strokes=0
    for(let i=0;i<=100;i++) {
      const z=-.14*Math.sin(i*Math.PI/100)
      if(motion.sample(z,gap && i===50?.3:.01)) strokes++
    }
    return strokes
  }
  assert.equal(row(16,20),0)
  assert.equal(row(8,20),0)
  assert.equal(row(8,8),1)
  assert.equal(row(8,8,true),0)
})

test('terrain changes glide but preserves impulse, idle starts and flat calibration',()=>{
  const run=(terrain:number,grade:number)=>{
    const boat=new Rowing({...boatDefaults,terrain})
    boat.advance(10,10,grade)
    assert.equal(boat.distance,0)
    boat.stroke()
    assert.equal(boat.speed,1.6)
    boat.advance(8,8,grade)
    return boat.distance
  }
  const flat=run(0,0)
  for(const grade of [-1,.25,0]) assert.equal(run(0,grade),flat)
  for(const level of [1,2,3]) {
    assert.equal(run(level,.005),flat)
    assert.ok(run(level,.15)<run(level-1,.15))
    assert.ok(run(level,-.15)>run(level-1,-.15))
  }
})

test('downhill coast respects the limit, carries into a climb and never reverses',()=>{
  const boat=new Rowing({...boatDefaults,terrain:3,maxSpeed:2})
  boat.stroke()
  boat.advance(30,30,-.4)
  assert.ok(boat.speed>1.9 && boat.speed<=2)
  assert.ok(boat.distance>50 && boat.distance<=60)
  const before=boat.distance
  boat.advance(30,30,.4)
  assert.ok(boat.speed>=0 && boat.speed<.001 && boat.distance>before)
  assert.equal(boat.strokes,1)
})

test('incline integration agrees across frame rates',()=>{
  const ride=(hz:number)=>{
    const boat=new Rowing()
    boat.stroke()
    for(const grade of [.12,0,-.23,.07]) {
      for(let i=0;i<3*hz;i++) boat.advance(1/hz,1/hz,grade)
    }
    return boat
  }
  const a=ride(72),b=ride(90)
  assert.ok(Math.abs(a.distance-b.distance)<1e-9)
  assert.ok(Math.abs(a.speed-b.speed)<1e-9)
})
