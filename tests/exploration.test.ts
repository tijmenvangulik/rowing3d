import test from 'node:test'
import assert from 'node:assert/strict'
import { Exploration } from '../src/game/exploration.ts'

function memory() {
  const entries=new Map<string,string>()
  return {
    getItem:(key:string)=>entries.get(key)??null,
    setItem:(key:string,value:string)=>entries.set(key,value)
  } as Storage
}
test('free travel persists locally and distinguishes stacked positions',()=>{
  const storage=memory()
  const map='Quake/free'
  const e=new Exploration(map,undefined,storage)
  const pose=new Float32Array(16)
  assert.deepEqual(e.points,[])
  pose[12]=32
  e.sample(pose)
  e.sample(pose)
  pose[13]=96
  e.sample(pose)
  assert.deepEqual(new Exploration(map,undefined,storage).points,[[1,0,0],[1,3,0]])
  assert.deepEqual(new Exploration('Quake/other',undefined,storage).points,[])
})
test('old quarter metre samples survive migration without revealing other seeds',()=>{
  const storage=memory()
  const id='Stillwater/Frostwater'
  const v={course:{id:'lake'}} as any
  storage.setItem('survey:lake',JSON.stringify(['A>B@12,0,-8']))
  const e=new Exploration(id,v,storage)
  assert.deepEqual(e.points,[[3,0,-2]])
  e.sample(new Float32Array(16))
  assert.deepEqual(new Exploration(id,v,storage).points,[[3,0,-2],[0,0,0]])
  assert.deepEqual(new Exploration(id,v,storage,45).points,[])
})
