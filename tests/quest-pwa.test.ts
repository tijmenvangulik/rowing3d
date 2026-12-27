import test from 'node:test'
import assert from 'node:assert/strict'
import { invocation } from '../tools/quest-pwa.mjs'

const setup={directory:'/private/stillwater',repository:'/project/rowing',javaHome:'/jdk',androidHome:'/sdk'}
test('Quest packaging pins Meta Bubblewrap and uses the hosted app manifest',()=>{
  const call=invocation('init',setup)
  assert.ok(call.args.includes('--package=@meta-quest/bubblewrap-cli@1.24.1'))
  assert.ok(call.args.includes('--manifest=https://traverseda.github.io/rowing/manifest.webmanifest'))
  assert.ok(call.args.includes('--metaquest'))
  assert.equal(call.project,'/private/stillwater/android')
  assert.equal(call.config,'/private/stillwater/bubblewrap-config.json')
})
test('package updates reuse the existing project instead of initializing a new identity',()=>{
  for(const command of ['build','install']) {
    const call=invocation(command,setup)
    assert.ok(call.args.includes(command))
    assert.equal(call.project,'/private/stillwater/android')
    assert.ok(!call.args.includes('init'))
  }
})
test('keys and generated packages cannot be placed inside the repository',()=>{
  for(const directory of ['/','/project','/project/rowing','/project/rowing/quest','relative',''])
    assert.throws(()=>invocation('init',{...setup,directory}))
  assert.throws(()=>invocation('init',{...setup,javaHome:undefined}))
  assert.throws(()=>invocation('init',{...setup,androidHome:undefined}))
  assert.throws(()=>invocation('upload',setup))
})
