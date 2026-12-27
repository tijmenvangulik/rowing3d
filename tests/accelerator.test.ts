import test from 'node:test'
import assert from 'node:assert/strict'
import { Accelerator, type Ring } from '../src/game/accelerator.ts'
import { meridian } from '../src/game/regions.ts'
import { Rowing, boatDefaults } from '../src/game/rowing.ts'

const rings=meridian.course.rings!
function pass(a:Accelerator,r:Ring,direction=1,side=0) {
  const x=r.x-r.dz*side,z=r.z+r.dx*side
  const dx=r.dx*direction*.2,dz=r.dz*direction*.2
  return a.advance(.1,x-dx,z-dz,x+dx,z+dz)
}

test('all openings chain along the actual accelerator in both directions',()=>{
  const line=['Launch>Pulse','Pulse>Transit','Transit>Core','Core>Apex','Apex>Orbit']
  const points=line.flatMap(k=>meridian.course.paths![k])
  for(const route of [points,points.slice().reverse()]) {
    const a=new Accelerator(rings),hits=[]
    for(let i=1;i<route.length;i++) {
      const [x,,z]=route[i-1],[u,,v]=route[i]
      const hit=a.advance(.5,x,z,u,v)
      if(hit)hits.push(hit)
    }
    assert.equal(hits.length,14)
    assert.equal(hits.filter(h=>h.gold).length,3)
    assert.equal(hits.at(-1)!.chain,14)
    assert.ok(hits[1].duration>hits[0].duration)
    assert.ok(hits.find(h=>h.gold)!.acceleration>hits[0].acceleration)
  }
})

test('missing the opening, hovering, reversing and skipping rings do not build a chain',()=>{
  const a=new Accelerator(rings),r=rings[0]
  assert.equal(pass(a,r,1,r.radius),undefined)
  assert.equal(pass(a,r,1,3)?.chain,1)
  assert.equal(pass(a,r,-1),undefined)
  assert.equal(pass(a,rings[2])?.chain,1)
  assert.equal(pass(a,rings[3])?.chain,2)
  a.advance(6,0,0,0,0)
  assert.equal(a.pulse,undefined)
  assert.equal(pass(a,rings[4])?.chain,1)
  assert.equal(pass(a,rings[3],-1)?.chain,1)
})

test('power is gradual, temporary, bounded and independent of refresh rate',()=>{
  function ride(hz:number,gold:boolean,limit=6) {
    const boat=new Rowing({...boatDefaults,maxSpeed:limit})
    boat.stroke()
    const hit=pass(new Accelerator(rings),rings.find(r=>r.gold===gold)!)!
    const initial=boat.speed
    boat.boost(hit.acceleration,hit.duration)
    assert.equal(boat.speed,initial)
    for(let i=0;i<4*hz;i++) {
      boat.advance(1/hz)
      assert.ok(boat.speed<=limit)
    }
    assert.equal(boat.strokes,1)
    assert.equal(boat.boostRemaining,0)
    const speed=boat.speed
    boat.advance(1)
    assert.ok(Math.abs(boat.speed-speed*Math.exp(-boatDefaults.drag))<1e-9)
    return boat.distance
  }
  for(const limit of [2,6]) {
    assert.ok(ride(72,true,limit)>ride(72,false,limit))
    assert.ok(Math.abs(ride(72,true,limit)-ride(90,true,limit))<1e-8)
  }
})
