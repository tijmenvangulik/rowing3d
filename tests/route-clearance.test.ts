import test from 'node:test'
import assert from 'node:assert/strict'
import { meshes } from '../tools/check-overlaps.mjs'
import { survey } from '../src/game/survey.mjs'
import { sunspire } from '../src/game/sunspire.ts'
import { coral } from '../src/game/coral.ts'
import { aurora } from '../src/game/aurora.ts'
import { regions } from '../src/game/regions.ts'

// Projecting only the sample points onto the floor misses vertical faces
// between them, including the old wall across the Fern Cave side entrance.
for(const course of [sunspire,coral,aurora,...regions.map(r=>r.course)]){
  test(course.name+' leaves each seated segment clear of the rendered scenery',()=>{
    const make=meshes[course.scene.split('/')[1]]??meshes[course.id]
    const data=make().vertices
    const triangles=[]
    const world=([x,y,z]:number[])=>[-z*32,-x*32,y*32]
    for(let i=0;i<data.length;i+=18){
      const vertices=[i,i+6,i+12].map(j=>world([data[j],data[j+1],data[j+2]]))
      triangles.push({vertices})
    }
    const mesh=survey(triangles)
    for(const [key,path] of Object.entries(course.paths!)){
      for(let i=1;i<path.length;i++){
        assert.ok(mesh.line(world(path[i-1]),world(path[i])),key+' at segment '+i)
      }
    }
  })
}
