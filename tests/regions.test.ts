import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { buildSync } from 'esbuild'
import { regions } from '../src/game/regions.ts'
import { sunspire } from '../src/game/sunspire.ts'
import { coral } from '../src/game/coral.ts'
import { aurora } from '../src/game/aurora.ts'

test('the eight home maps have unique scenes, launch points and local assets',()=>{
  const courses=[aurora,sunspire,coral,...regions.map(region=>region.course)]
  assert.equal(courses.length,8)
  assert.equal(new Set(courses.map(c=>c.flavour)).size,courses.length)
  for(const course of courses) assert.match(course.flavour,/^[^\r\n]+[.!?]$/u,course.name)
  assert.equal(new Set(courses.map(c=>c.scene)).size,8)
  assert.equal(new Set(courses.map(c=>c.id)).size,8)
  for(const course of courses){
    assert.equal(course.spawns![0],course.start)
    for(const id of course.spawns!)assert.ok(course.nodes[id],id)
    assert.ok(existsSync('public/thumbnails/'+course.scene.split('/')[1]+'.jpg'),course.scene)
    assert.ok(existsSync('soundtracks/'+course.id+'.json'),course.scene)
  }
})

for(const {course} of regions)test(course.name+' can reach every passage from either direction',()=>{
  const turns=course.turns!
  const first=course.start+'>'+course.nodes[course.start][2][0]
  const reachable=new Set([first]),reverse=new Map<string,string[]>()
  for(const key of reachable){
    const [from,to]=key.split('>')
    const exits=turns[key]
    assert.ok(exits.length===1||exits.length===2,key)
    assert.ok(!exits.includes(from),key)
    for(const exit of exits){
      const next=to+'>'+exit
      reachable.add(next)
      if(!reverse.has(next))reverse.set(next,[])
      reverse.get(next)!.push(key)
    }
  }
  assert.equal(reachable.size,Object.keys(course.paths!).length*2)
  const home=new Set([first])
  for(const incoming of home)for(const previous of reverse.get(incoming)??[])home.add(previous)
  assert.equal(home.size,reachable.size)
  const cruise=new Set<string>()
  let edge=first
  while(!cruise.has(edge)){
    cruise.add(edge)
    const next=course.preferred![edge]
    assert.ok(turns[edge].includes(next),edge+' to '+next)
    edge=edge.split('>')[1]+'>'+next
  }
  assert.equal(edge,first)
  assert.ok(cruise.size>=20)
})

test('landmarks, rocks and shorelines leave room along the new courses',async()=>{
  const bundle=buildSync({entryPoints:['src/render/regions.ts'],bundle:true,format:'esm',write:false})
  const {regionalWorlds}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
  for(const {course,mesh} of regionalWorlds){
    const {vertices,drive}=mesh()
    assert.ok(vertices.length/18<85000,course.name)
    assert.ok(vertices.every((value:number)=>Number.isFinite(value)&&Math.abs(value)<400))
    for(const [key,path] of Object.entries(course.paths) as [string,number[][]][]){
      for(const [x,y,z] of path){
        for(const [a,b] of [[0,0],[.55,0],[-.55,0],[0,.55],[0,-.55]])
          assert.equal(drive({},(x+a)*100,(z+b)*100),y*100,key)
      }
    }
  }
})

test('place names are unambiguous and landmark sites stay off the route',async()=>{
  const {placeName}=await import('../src/game/placeNames.ts')
  const sites=JSON.parse((await import('node:fs')).readFileSync('src/render/sites.json','utf8'))
  for(const c of [sunspire,coral,aurora,...regions.map(r=>r.course)]){
    const ids=Object.keys(c.nodes)
    assert.equal(new Set(ids.map(id=>placeName(c,id))).size,ids.length,c.name)
    for(const [id,[,x,z]] of Object.entries(sites[c.id]) as [string,[string,number,number,number]][]){
      const [east,north]=c.nodes[id]
      assert.ok(Math.hypot(east-x,north+z)<40,id)
      for(const path of Object.values(c.paths!))
        for(const [a,,b] of path)assert.ok(Math.hypot(a-x,b-z)>9,id)
    }
  }
})
