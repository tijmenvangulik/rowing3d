import test from 'node:test'
import assert from 'node:assert/strict'
import { mat4 } from 'gl-matrix'
import { FreeDrive } from '../src/game/freeDrive.ts'

test('free drive measures actual grade in world units and clears it on collision',()=>{
  for(const scale of [32,64,100]) {
    const drive=new FreeDrive(mat4.create(),[],scale,(_,x,z)=>z < -6*scale ? undefined : .2*z)
    for(let i=0;i<50;i++) drive.advance(.1,0,.05)
    assert.ok(Math.abs(drive.grade+.2)<.002)
    drive.advance(2,0,.05)
    assert.ok(drive.blocked)
    assert.equal(drive.grade,0)
    mat4.rotateY(drive.pose,drive.pose,Math.PI)
    for(let i=0;i<50;i++) drive.advance(.1,0,.05)
    assert.ok(Math.abs(drive.grade-.2)<.002)
  }
})
