import assert from 'node:assert/strict'
import test from 'node:test'
import { shoreDistances, waveLevels, waveSize, Wake } from '../src/render/waves.ts'

test('ripples filter down to a level surface at the horizon',()=>{
  const levels=waveLevels()
  assert.equal(levels.length,Math.log2(waveSize)+1)
  levels.forEach((data,i)=>assert.equal(data.length,4*(waveSize>>i)**2))
  for(const c of levels.at(-1)!.slice(0,3))assert.ok(Math.abs(c-128)<4)
  assert.ok(levels[0].some(v=>v<80))
})

test('only waterline edges form shallows and foam',()=>{
  const mesh=new Float32Array([
    -4,0,0,1,0,0, 4,0,0,1,0,0, 0,10,6,1,0,0,
    -4,3,10,0,1,0, 4,3,10,0,1,0, 0,6,12,0,1,0,
  ])
  const field=shoreDistances(mesh,{x:0,z:0,size:64,span:64})
  const at=(x:number,z:number)=>field[(z+32)*64+x+32]
  assert.equal(at(2,0),0)
  assert.ok(at(0,10)>at(0,4))
  assert.equal(at(0,20),255)
  assert.equal(at(0,-5),at(0,5))
})

test('wake is shared between eyes and decays with glide speed',()=>{
  const wake=new Wake()
  assert.equal(wake.update(1000,-92,234),0)
  const speed=wake.update(1100,-92,233.5)
  assert.ok(speed>0 && speed<5)
  assert.equal(wake.update(1100,-92,233.5),speed)
  assert.ok(wake.update(1200,-92,233.5)<speed)
  assert.equal(wake.update(1250,110,90),0)
  assert.equal(wake.update(3000,111,90),0)
})
