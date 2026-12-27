import test from 'node:test'
import assert from 'node:assert/strict'
import { startInstalledXR } from '../src/xr/installed.ts'

test('normal browser visits never request automatic VR',async()=>{
  let checks=0,starts=0
  const xr={isSessionSupported:async()=>{checks++;return true}}
  assert.equal(await startInstalledXR(false,xr,async()=>{starts++},()=>assert.fail('Unexpected error')),false)
  assert.equal(checks,0)
  assert.equal(starts,0)
})

test('installed apps enter supported immersive VR after initialization',async()=>{
  const calls:string[]=[]
  assert.equal(await startInstalledXR(true,{isSessionSupported:async mode=>{calls.push(mode);return true}},async()=>{calls.push('start')},()=>assert.fail('Unexpected error')),true)
  assert.deepEqual(calls,['immersive-vr','start'])
})

test('missing or unsupported XR leaves the browser controls available',async()=>{
  const start=async()=>assert.fail('Unsupported XR must not start')
  assert.equal(await startInstalledXR(true,undefined,start,()=>assert.fail('Unexpected error')),false)
  assert.equal(await startInstalledXR(true,{isSessionSupported:async()=>false},start,()=>assert.fail('Unexpected error')),false)
})

test('startup failures are reported without rejecting the app boot',async()=>{
  for(const duringSupport of [false,true]) {
    const failure=Error('Synthetic startup failure'),errors:unknown[]=[]
    const result=await startInstalledXR(true,{isSessionSupported:async()=>{if(duringSupport)throw failure;return true}},async()=>{throw failure},error=>errors.push(error))
    assert.equal(result,false)
    assert.deepEqual(errors,[failure])
  }
})
