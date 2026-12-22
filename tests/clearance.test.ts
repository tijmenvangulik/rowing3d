import test from 'node:test'
import assert from 'node:assert/strict'
import {survey} from '../src/game/survey.mjs'
import {cameraRisks,inspectionPose} from '../tools/clearance.mjs'

// +/-X in the mesh corresponds to -/+Z in the viewer.
const course={units:32,paths:{'A>B':[[0,0,0],[0,0,-4]]},turns:{'A>B':[],'B>A':[]}}
function post(y:number,z=0){
  return survey([{texture:4,vertices:[[64,y,z],[65,y,z+1],[64,y,z+2]]}])
}
test('a thin triangle missed by the centreline is flagged on opposite sides in reverse',()=>{
  const mesh=post(-11)
  assert.ok(mesh.line([0,0,0],[128,0,0]))
  const warnings=cameraRisks(mesh,course)
  assert.deepEqual(warnings.map((r:any)=>r.side),['right','left'])
  assert.ok(warnings[0].from<2 && warnings[0].to>2)
  assert.equal(warnings[0].texture,4)
  assert.equal(inspectionPose(warnings[0]).length,5)
  assert.equal(cameraRisks(mesh,course,{camera:{side:.05}}).length,0)
})
test('headroom, off-course faces and deliberate crossings are separate cases',()=>{
  assert.equal(cameraRisks(post(0,6),course)[0].side,'above')
  assert.equal(cameraRisks(post(0,32),course).length,0)
  assert.equal(cameraRisks(post(28),course).length,0)
  const sheet={...course,float:['A>B']}
  assert.deepEqual(cameraRisks(post(0),sheet,{passThroughTextures:[4]}).map((r:any)=>r.allowed),[true,true])
})
test('DM3 camera check clears the polished route but detects an exaggerated lean',async t=>{
  const {level,maps}=await import('../tools/levels.mjs')
  if(!maps.includes('dm3')) return t.skip('Local mesh unavailable')
  const {readFileSync}=await import('node:fs')
  const mesh=level('dm3')
  const data=JSON.parse(readFileSync('routes/authored/dm3.json','utf8'))
  assert.equal(cameraRisks(mesh,data).length,0)
  assert.ok(cameraRisks(mesh,data,{camera:{side:.6}}).some((r:any)=>r.edge==='Steps>Yard'))
})
