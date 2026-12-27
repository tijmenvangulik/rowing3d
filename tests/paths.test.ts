import test from 'node:test'
import assert from 'node:assert/strict'
import { sitePath } from '../src/paths.ts'

test('runtime assets stay under the project deployment prefix',()=>{
  for(const path of ['thumbnails/CoralBay.jpg','music/clear-waters.ogg','sounds/monsoon-rain.ogg','scout/e1m1/draft.json']) {
    assert.equal(sitePath(path,'/rowing/'),'/rowing/'+path)
    assert.equal(sitePath('/'+path,'/rowing/'),'/rowing/'+path)
    assert.equal(sitePath(path,'/'),'/'+path)
  }
})

test('local runtime paths default to the origin root',()=>{
  assert.equal(sitePath('data/Examples/mandrill.jpg'),'/data/Examples/mandrill.jpg')
})
