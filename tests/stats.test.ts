import test from 'node:test'
import assert from 'node:assert/strict'
import { Profiles } from '../src/game/profiles.ts'
import { RideLog, summary } from '../src/game/stats.ts'

function setup() {
  const items=new Map<string,string>()
  const storage={
    get length(){return items.size},
    key:(i:number)=>[...items.keys()][i]??null,
    getItem:(key:string)=>items.get(key)??null,
    setItem:(key:string,value:string)=>items.set(key,value),
    removeItem:(key:string)=>items.delete(key)
  } as Storage
  return new Profiles(storage)
}

test('crossings split one ride across maps, including glides and return visits',()=>{
  const profiles=setup()
  const log=new RideLog(profiles.data)
  log.stroke('A')
  log.advance('A',3,1,false)
  log.advance('B',2,1,false)
  log.stroke('B')
  log.advance('A',1,1,false)
  log.flush()
  log.flush()
  const next=new RideLog(profiles.data)
  next.stroke('A')
  next.advance('A',5,2,false)
  const rides=next.history(profiles)
  assert.equal(rides.length,2)
  assert.deepEqual(summary(rides).total,{metres:11,seconds:5,strokes:3})
  assert.equal(summary(rides).longest,6)
  assert.equal(summary(rides,'A').longest,5)
  assert.deepEqual(summary(rides,'B').total,{metres:2,seconds:1,strokes:1})
  assert.equal(summary(rides,'B').rows.length,1)
  assert.equal(summary(rides,'',Date.now()+1).rows.length,0)
})

test('cruise, residual cruise glide and idle time do not inflate effort',()=>{
  const profiles=setup()
  const log=new RideLog(profiles.data)
  log.advance('A',5,1,true)
  assert.deepEqual(log.history(profiles),[])
  log.stroke('A')
  log.advance('A',2,1,false)
  log.advance('A',0,100,false)
  log.advance('A',5,1,true)
  log.advance('A',3,1,false)
  log.stroke('A')
  log.advance('A',1,1,false)
  assert.deepEqual(summary(log.history(profiles)).total,{metres:3,seconds:2,strokes:2})
})

test('checkpoints stay with their original rider across switches and renames',()=>{
  const profiles=setup()
  const first=new RideLog(profiles.data)
  first.stroke('A')
  profiles.create('River','{}')
  first.flush()
  const second=new RideLog(profiles.data)
  assert.deepEqual(second.history(profiles),[])
  second.stroke('B')
  second.flush()
  profiles.rename('Sky')
  assert.equal(new RideLog(profiles.data).history(profiles)[0].maps.B.strokes,1)
  profiles.deleteActive()
  assert.equal(new RideLog(profiles.data).history(profiles)[0].maps.A.strokes,1)
})
