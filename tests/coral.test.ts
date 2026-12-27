import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { channels, coral, places, level, streetLevel } from '../src/game/coral.ts'

test('Coral Bay has more unique links and choices than the Vice City course',()=>{
  const baseline=JSON.parse(readFileSync('routes/authored/vice.json','utf8'))
  assert.ok(channels.length>Object.keys(baseline.paths).length)
  assert.equal(new Set(channels.map(pair=>pair.slice().sort().join(':'))).size,channels.length)
  const forks=Object.values(coral.nodes).filter(n=>n[2].length===3)
  assert.ok(forks.length>Object.values(baseline.nodes).filter((n:any)=>n[2].length>1).length)
  assert.ok(channels.filter(([a,b])=>level(a)&&level(b)).length>channels.length/2)
  for(const [key,exit] of Object.entries(coral.preferred!))assert.ok(coral.turns![key].includes(exit))
})

test('Each incoming direction can reach every other without U-turns and lists left first',()=>{
  const turns=coral.turns!
  for(const [key,exits] of Object.entries(turns)){
    const [from,to]=key.split('>')
    assert.ok(!exits.includes(from))
    const seen=new Set([key])
    for(const step of seen){
      const dest=step.split('>')[1]
      for(const exit of turns[step])seen.add(dest+'>'+exit)
    }
    assert.equal(seen.size,channels.length*2)
    if(exits.length===2){
      const [x,z]=places[from],[u,v]=places[to]
      const bearing=(name:string)=>{
        const [s,t]=places[name]
        return Math.atan2((u-x)*(t-v)-(v-z)*(s-u),(u-x)*(s-u)+(v-z)*(t-v))
      }
      assert.ok(bearing(exits[0])<bearing(exits[1]),key)
    }
  }
})

test('Street, ramp and water centerlines agree with free drive',()=>{
  for(const [key,path] of Object.entries(coral.paths!))
    for(const [x,y,z] of path)assert.ok(Math.abs(y-1.05-(streetLevel(x,z)??0))<.001,key)
})

async function mesh(){
  const {buildSync}=await import('esbuild')
  const bundle=buildSync({entryPoints:['src/render/coral.ts'],bundle:true,format:'esm',write:false})
  const {coralMesh}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
  return coralMesh()
}

test('Beach walk and downtown have curved approaches, with packed geometry inside the render volume',async()=>{
  const {vertices,drive}=await mesh()
  assert.ok(vertices.length/18<90000)
  assert.ok(vertices.every((n:number)=>Number.isFinite(n)&&Math.abs(n)<400))
  assert.equal(coral.start,'Cabana')
  for(const name of ['Surfside>Cabana','Central>Plaza']){
    const path=coral.paths![name]
    const [x,,z]=path[0],[u,,v]=path.at(-1)!
    const deviation=Math.max(...path.map(([a,,b])=>Math.abs((a-x)*(v-z)-(b-z)*(u-x))/Math.hypot(u-x,v-z)))
    assert.ok(deviation>2,name)
  }
  for(const [name,path] of Object.entries(coral.paths!))
    for(const [x,y,z] of path)assert.ok(drive({13:y*100},100*x,100*z)!==undefined,name)
})

test('harbour ramps have pavement on the slope and open water beyond the toe',async()=>{
  const {vertices:v}=await mesh()
  const asphalt:number[]=[]
  for(let i=0;i<v.length;i+=18){
    if([72,69,94].every((c,j)=>Math.round(v[i+3+j]*255)===c))asphalt.push(i)
  }
  // Test the rendered triangles against the rider's path in world coordinates.
  function paved(x:number,z:number){
    return asphalt.some(i=>{
      const u=v[i+6]-v[i],w=v[i+8]-v[i+2],s=v[i+12]-v[i],t=v[i+14]-v[i+2]
      const dx=x-v[i],dz=z-v[i+2],det=u*t-w*s
      const a=(dx*t-dz*s)/det,b=(dz*u-dx*w)/det
      return a>=0 && b>=0 && a+b<=1
    })
  }
  for(const [a,b] of channels){
    if(level(a)===level(b))continue
    const path=coral.paths![a+'>'+b]
    for(const i of [5,12,19,32,45,52,59]){
      const [x,y,z]=path[i]
      assert.equal(paved(x,z),y>1.05,a+'>'+b+' at '+i+'/64')
    }
  }
})
