import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { compile, profile } from '../tools/plan.mjs'
import { decisions,overlap } from '../tools/routeReview.mjs'
import { gaps } from '../tools/gaps.mjs'
import { traceFloor } from '../tools/floor.mjs'
import { survey } from '../src/game/survey.mjs'
import { layerAt,layerHeights } from '../src/game/layers.mjs'
import { quakeMesh } from '../src/game/quakeMesh.mjs'

const read=(file:string)=>JSON.parse(readFileSync(file,'utf8'))
test('plain triangles supply stacked floors, UVs, support and wall checks',()=>{
  const floor=(z:number)=>({texture:7,vertices:[[0,0,z,0,0],[256,0,z,256,0],[0,256,z,0,256]]})
  const mesh=survey([floor(0),floor(128),{texture:3,vertices:[[64,0,0],[64,128,0],[64,0,128]]}])
  const levels=mesh.surfaces(24,32)
  assert.deepEqual(layerHeights([levels]),[174,46])
  assert.equal(layerAt(levels,46)?.floor,0)
  assert.equal(layerAt(levels,174)?.floor,128)
  assert.equal(levels[0].u,24)
  assert.equal(mesh.line([32,16,46],[96,16,46]),false)
  assert.equal(mesh.line([32,16,174],[96,16,174]),true)
  assert.throws(()=>traceFloor(mesh,[[32,16,174],[260,16,174]],'test'),/missing tread/)
  assert.throws(()=>traceFloor({...mesh,avoid:[7]},[[32,16,174],[48,16,174]],'test'),/missing tread/)
})

test('Brass Tide gives both starts six full laps without retracing and an optional eastern circuit',()=>{
  const c=read('routes/authored/e2m7.json')
  assert.deepEqual(c.spawns,['Steps','Watch'])
  for(const spawn of c.spawns){
    const start=spawn+'>'+c.nodes[spawn][2][0]
    assert.equal(c.turns[start].length,2)
    const metres=profile(c.paths[start]).metres
    assert.ok(metres>=8 && metres<=18)
    const covered=new Set()
    let laps=0
    function walk(key:string,used:Set<string>,length:number){
      if(key===start && used.size) { assert.ok(length>200); laps++; return }
      const [a,b]=key.split('>')
      const physical=c.paths[key]?key:b+'>'+a
      // Other choices can switch direction after completing a subloop.
      if(used.has(physical)) return
      covered.add(physical)
      for(const next of c.turns[key]) walk(b+'>'+next,new Set(used).add(physical),length+profile(c.paths[physical]).metres)
    }
    walk(start,new Set(),0)
    assert.equal(laps,6)
    assert.equal(covered.size,Object.keys(c.paths).length)
  }
  const east=['Gallery','Gate','Basin','Landing','Ring','Tower','Gallery','Gate']
  for(let i=2;i<east.length;i++) assert.ok(c.turns[east[i-2]+'>'+east[i-1]].includes(east[i]))
  for(const {arms} of decisions(c)){
    assert.ok(arms[0].angle>arms[1].angle)
    for(const arm of arms) assert.ok(arm.metres>=8 && Math.abs(arm.angle)<=90)
  }
})
test('route overlap distinguishes stacked floors',()=>{
  const path=(z:number)=>({paths:{leg:[[0,z,0],[20,z,0]]}})
  assert.equal(overlap(path(0),path(.2)),100)
  assert.equal(overlap(path(0),path(5)),0)
})
for(const map of ['e1m1','e2m7']){
  const path='public/data/Quake/id1/maps/'+map+'.bsp'
  test(map+' compiles against static triangles',{skip:!existsSync(path)},()=>{
    const b=readFileSync(path)
    const world=quakeMesh(new DataView(b.buffer,b.byteOffset,b.byteLength))
    const plan=read('plans/'+map+'.json')
    const result=compile(plan,world)
    assert.ok(JSON.stringify(result)===JSON.stringify(read('routes/authored/'+map+'.json')),'stale compiled route')
    if(map==='e1m1'){
      assert.deepEqual(result.turns['Inlet>Split'],['Tunnel','Bridge'])
      assert.equal(result.paths['Split>Tunnel'].at(-1)[1],-280/32)
      assert.equal(result.paths['Split>Bridge'].at(-1)[1],-162/32)
      assert.equal(world.line(plan.nodes.Bridge,plan.nodes.Tunnel),false)
      plan.nodes.Tunnel[2]=-215
      assert.throws(()=>compile(plan,world),/blocked/)
    }else{
      const before=compile(read('tests/fixtures/e2m7-before-bridge.json'),world)
      const missed=(course:any)=>gaps(world,course).some((r:any)=>r.cells.some(([x,y,z]:number[])=>x===832&&y===1824&&z<0))
      assert.ok(missed(before))
      assert.ok(!missed(result))
      assert.throws(()=>compile({...plan,spawns:['Missing']},world),/Invalid spawn/)
      assert.throws(()=>compile({...plan,passThroughTextures:[]},world),/blocked/)
      const shared=Object.keys(plan.edges).find(key=>!plan.float.includes(key))!
      plan.edges[shared.split('>').reverse().join('>')]=plan.edges[shared].slice().reverse()
      assert.throws(()=>compile(plan,world),/Draw shared track once/)
    }
  })
}
