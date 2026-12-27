import test from 'node:test'
import assert from 'node:assert/strict'
import { inspect, groupIsland, meshes, packIsland } from '../tools/check-overlaps.mjs'

test('packed overlap check distinguishes a shared edge from a collapsed height gap',()=>{
  const triangle=(y:number,blue:number,side:number)=>[
    0,5+y,0,1,0,blue, 1,5+y,0,1,0,blue, 0,5+y,side,1,0,blue,
  ]
  const check=(height:number,side:number)=>inspect(packIsland(new Float32Array([
    ...triangle(0,0,1),...triangle(height,1,side),
  ]))).length
  assert.equal(check(0,-1),0)
  assert.equal(check(.001,1),1)
  assert.equal(check(.005,1),0)
})

test('the reflection pass never receives a face flattened onto the waterline',()=>{
  const faces=new Float32Array([
    0,0,0,1,0,0, 1,.001,0,1,0,0, 0,0,1,1,0,0,
    0,0,0,1,0,0, 1,.01,0,1,0,0, 0,0,1,1,0,0,
  ])
  assert.equal(inspect(packIsland(faces)).length,1)
  const {groups,buffer}=groupIsland(faces)
  assert.equal(groups.at(-1).end,3)
  assert.equal(buffer.byteLength,3*12)
  assert.deepEqual(inspect(buffer),[])
})

for(const [name,mesh] of Object.entries(meshes)){
  test(name+' has no conflicting coplanar faces after packing',()=>{
    const hits=inspect(groupIsland(mesh().vertices).buffer)
    assert.deepEqual(hits.slice(0,5),[])
  })
}
