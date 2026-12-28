import test from 'node:test'
import assert from 'node:assert/strict'
import { ErgometerLink, findHost, parseMessage } from '../src/ergometer.ts'

const data=(speed:number,distance:number)=>({speed,distance,strokesPerMinute:24,strokeCount:1})
function run(link:ErgometerLink,seconds:number) {
  let metres=0
  for(let i=0;i<Math.round(seconds*60);i++) metres+=link.advance(1/60)
  return metres
}
// Row at a fixed speed with a monitor update every interval.
function row(link:ErgometerLink,speed:number,seconds:number,from=0,interval=.5) {
  let metres=0
  for(let t=0;t<seconds;t+=interval) {
    link.data(data(speed,from+t*speed))
    metres+=run(link,interval)
  }
  return metres
}

test('the boat reaches the monitor speed smoothly',()=>{
  const link=new ErgometerLink()
  link.data(data(4,0))
  const first=link.advance(1/60)
  assert.ok(first<.01)
  row(link,4,20)
  assert.ok(Math.abs(link.speed-4)<.1,String(link.speed))
})

test('metres follow the monitor, also with one update per stroke',()=>{
  for(const interval of [.5,2.5]) {
    const metres=row(new ErgometerLink(),4,300,0,interval)
    assert.ok(Math.abs(metres-1200)<3,interval+': '+metres)
  }
})

test('the monitor distance corrects a speed that is a little off',()=>{
  const link=new ErgometerLink()
  let metres=0
  for(let t=0;t<200;t+=.5) { link.data(data(4,t*4.2));metres+=run(link,.5) }
  assert.ok(Math.abs(metres-840)<5,String(metres))
})

test('a new interval keeps the boat moving forward',()=>{
  const link=new ErgometerLink()
  row(link,4,30)
  link.data(data(4,0))
  for(let i=0;i<60;i++) assert.ok(link.advance(1/60)>0)
  assert.ok(Math.abs(link.speed-4)<.3)
})

test('the boat stops when the monitor is silent, and an old speed does not return',()=>{
  const link=new ErgometerLink()
  row(link,4,20)
  run(link,4)
  assert.ok(link.speed>3)
  run(link,20)
  assert.equal(link.speed,0)
  assert.equal(link.strokesPerMinute,0)
  link.stroke()
  assert.equal(run(link,2),0)
})

test('messages with the same distance do not slow the boat or keep it going',()=>{
  const link=new ErgometerLink()
  let metres=0
  for(let t=0;t<60;t++) {
    link.data(data(4,t*4));metres+=run(link,.5)
    link.data(data(4,t*4));metres+=run(link,.5)
    if(t>10) assert.ok(Math.abs(link.speed-4)<.1,String(link.speed))
  }
  assert.ok(Math.abs(metres-240)<4,String(metres))
  for(let i=0;i<60;i++) { link.data(data(4,236));run(link,.5) }
  assert.equal(link.speed,0)
})

test('a large gap is not chased',()=>{
  const link=new ErgometerLink()
  row(link,4,10)
  link.data(data(4,5000))
  run(link,2)
  assert.ok(link.speed<4.1)
})

test('invalid messages are ignored',()=>{
  const ok={target:'rowing3d',type:'data',...data(4,10)}
  assert.deepEqual(parseMessage(ok),{type:'data',data:data(4,10)})
  assert.deepEqual(parseMessage({target:'rowing3d',type:'stroke'}),{type:'stroke'})
  for(const bad of [null,'x',{},{...ok,target:'other'},{...ok,speed:NaN},{...ok,speed:'4'},{...ok,distance:-1},{...ok,type:'other'},{...ok,strokeCount:undefined}])
    assert.equal(parseMessage(bad),undefined)
  assert.deepEqual(parseMessage({...ok,speed:99}),{type:'data',data:data(15,10)})
})

test('only the iframe and the window of the plugin have a host',()=>{
  const app={} as Window
  const open=(name:string,opener:Window|null,parent?:Window)=>{
    const w={name,opener} as {name:string,opener:Window|null,parent:Window}
    w.parent=parent??w as unknown as Window
    return findHost(w)
  }
  assert.equal(open('',null,app),app)
  assert.equal(open('ergometerspace_rowing3d',app),app)
  assert.equal(open('other',app),undefined)
  assert.equal(open('ergometerspace_rowing3d',null),undefined)
  assert.equal(open('',null),undefined)
})
