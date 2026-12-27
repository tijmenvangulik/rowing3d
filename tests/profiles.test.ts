import test from 'node:test'
import assert from 'node:assert/strict'
import { Profiles, calibrationKey } from '../src/game/profiles.ts'
import { Exploration } from '../src/game/exploration.ts'

function memory() {
  const entries=new Map<string,string>()
  return {
    getItem:(key:string)=>entries.get(key)??null,
    setItem:(key:string,value:string)=>entries.set(key,value),
    removeItem:(key:string)=>entries.delete(key),
    key:(i:number)=>[...entries.keys()][i]??null,
    get length(){return entries.size}
  } as Storage
}

test('profiles retain legacy saves and isolate calibration and progress across reloads',()=>{
  const storage=memory()
  const profiles=new Profiles(storage)
  storage.setItem('explored:lake','["A>B"]')
  storage.setItem(calibrationKey,'{"strength":7}')
  profiles.create(' River ',storage.getItem(calibrationKey)!)
  assert.equal(profiles.data.getItem('explored:lake'),null)
  assert.equal(profiles.data.getItem(calibrationKey),'{"strength":7}')
  profiles.data.setItem('explored:lake','["B>C"]')
  profiles.data.setItem(calibrationKey,'{"strength":2}')
  const loaded=new Profiles(storage)
  assert.equal(loaded.active.name,'River')
  assert.throws(()=>loaded.create(' river ','{}'))
  assert.throws(()=>loaded.rename('  '))
  const id=loaded.active.id
  loaded.rename('Rower')
  loaded.select('')
  assert.equal(loaded.data.getItem(calibrationKey),'{"strength":7}')
  assert.equal(loaded.data.getItem('explored:lake'),'["A>B"]')
  loaded.select(id)
  assert.equal(loaded.data.getItem('explored:lake'),'["B>C"]')
  loaded.deleteActive()
  assert.equal(loaded.active.name,'Default')
  assert.equal(storage.length,3)
})

test('clearing a map removes legacy and modern progress only for the selected rider and seed',()=>{
  const profiles=new Profiles(memory())
  const id='Stillwater/Aurora',pose=new Float32Array(16)
  const v={course:{id:'lake'},key:'explored:lake',visited:new Set(['A>B'])} as any
  profiles.data.setItem(v.key,'["A>B"]')
  profiles.create('Another rider','{}')
  const data=profiles.data
  data.setItem(v.key,'["A>B"]')
  data.setItem('survey:lake','["A>B@12,0,-8"]')
  data.setItem('explored:other','["C>D"]')
  const e=new Exploration(id,v,data)
  assert.equal(e.points.length,1)
  e.sample(pose)
  new Exploration(id,v,data,45).sample(pose)
  e.clear(v)
  assert.equal(e.points.length,0)
  assert.equal(v.visited.size,0)
  assert.equal(data.getItem(v.key),null)
  assert.equal(new Exploration(id,v,data).points.length,0)
  assert.equal(new Exploration(id,v,data,45).points.length,1)
  assert.equal(data.getItem('explored:other'),'["C>D"]')
  e.sample(pose)
  assert.equal(e.points.length,1)
  profiles.select('')
  assert.equal(profiles.data.getItem(v.key),'["A>B"]')
})

test('game saves round-trip only the selected rider and restore test map access',()=>{
  const storage=memory()
  const p=new Profiles(storage)
  storage.setItem('unrelated','skip')
  p.data.setItem('explored:lake','["A>B"]')
  const locked=p.exportSave()
  p.create('River','{"strength":9}')
  p.testMaps=true
  const records={
    'explored:island':['B>C'],
    'survey:lake':['B>C@0,0,0'],
    'footprint:lake/45':[[1,2,3]],
    'rowing.ride.v1.20.1':{started:20,maps:{lake:{metres:7,seconds:4,strokes:2}}}
  }
  for(const [k,v] of Object.entries(records)) p.data.setItem(k,JSON.stringify(v))
  const file=p.exportSave()
  assert.deepEqual(JSON.parse(file).records,records)
  const restored=new Profiles(memory())
  restored.importSave(file)
  assert.equal(restored.testMaps,true)
  assert.equal(restored.exportSave(),file)
  assert.equal(new Profiles(storage).testMaps,true)
  p.importSave(locked)
  assert.equal(p.active.name,'Default (2)')
  assert.equal(p.testMaps,false)
  assert.deepEqual(JSON.parse(locked).records,{'explored:lake':['A>B']})
  p.select('')
  assert.equal(p.data.getItem('explored:lake'),'["A>B"]')
})

test('invalid saves and partial writes leave the current profile untouched',()=>{
  const storage=memory()
  const p=new Profiles(storage)
  p.testMaps=true
  const file=p.exportSave()
  const save=JSON.parse(file)
  for(const records of [{'rowing.profiles.v1':[]},{'footprint:bad':[null]},{'explored:lake':{}}])
    assert.throws(()=>p.importSave(JSON.stringify({...save,records})))
  assert.throws(()=>p.importSave('{"rides":[]}'))
  const set=storage.setItem
  storage.setItem=(key,value)=>{
    if(key==='rowing.profiles.v1') throw Error('quota')
    set(key,value)
  }
  assert.throws(()=>p.importSave(file),/quota/)
  assert.equal(storage.length,1)
  assert.equal(p.entries.length,1)
  assert.equal(p.exportSave(),file)
})
