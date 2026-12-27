import test from 'node:test'
import assert from 'node:assert/strict'
import { buildSync } from 'esbuild'
import { aurora } from '../src/game/aurora.ts'

test('Fjord branches accept every incoming heading and lead home',()=>{
  const turns=aurora.turns!
  const reverse=new Map<string,string[]>()
  for(const [key,exits] of Object.entries(turns)){
    const [a,b]=key.split('>')
    assert.ok(exits.length>=1&&exits.length<=2&&!exits.includes(a))
    for(const c of exits){
      const next=b+'>'+c
      assert.ok(turns[next])
      reverse.set(next,[...(reverse.get(next)??[]),key])
    }
  }
  for(const [key,to] of Object.entries(aurora.preferred!))assert.ok(turns[key].includes(to))
  const seen=new Set(['Haven>Ferry'])
  for(const edge of seen)for(const previous of reverse.get(edge)??[])seen.add(previous)
  assert.equal(seen.size,Object.keys(turns).length)
})

test('Fjord terrain, piers and ice leave room to row on every passage',async()=>{
  const bundle=buildSync({entryPoints:['src/render/aurora.ts'],bundle:true,format:'esm',write:false})
  const {fjordMesh}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
  const {vertices,drive}=fjordMesh()
  assert.ok(vertices.length/18<60000)
  assert.ok(vertices.every((n:number)=>Number.isFinite(n)&&Math.abs(n)<400))
  for(const [key,path] of Object.entries(aurora.paths!))
    for(const [x,y,z] of path)assert.equal(drive({},x*100,z*100),y*100,key)
})
