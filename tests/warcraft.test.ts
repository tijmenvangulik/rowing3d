import test from 'node:test'
import assert from 'node:assert/strict'
import type { NamedArrayBufferSlice } from '../src/noclip/DataFetcher.ts'
import { checkedArchiveFetch, warcraftTerrain } from '../src/game/warcraft.ts'

test('streamed building groups use buffer order even when loaded in reverse',()=>{
  const worldSpaceAABB={min:[17060,17060],max:[17080,17080]}
  const modelMatrix=[1,0,0,0,0,1,0,0,0,0,1,0,17066,17066,0,1]
  const vertexBuffer=new Float32Array([0,0,1,4,0,1,0,4,1, 0,0,5,4,0,5,0,4,5])
  const wmo={vertexBuffer,indexBuffer:new Uint16Array([0,1,2,0,1,2])}
  const tile={worldSpaceAABB,indexBuffer:[],liquids:[],
    lodWmoDefs:()=>[{uniqueId:1,wmoId:1,wmo,modelMatrix}]}
  const renderer={vertexBuffers:[[{byteOffset:36}],[{byteOffset:0}]],
    indexBuffers:[{byteOffset:6},{byteOffset:0}]}
  const scene={world:{adts:[tile]},wmoRenderers:new Map([[1,renderer]])}
  const mesh=warcraftTerrain(scene as unknown as Parameters<typeof warcraftTerrain>[0],0,0,8)
  assert.deepEqual(mesh.surfaces(32,32).map(s=>s.floor).sort((a,b)=>a-b),[32,160])
})

test('world archive retries truncated ranges and rejects persistent short reads',async()=>{
  const sizes=[166,238880,12,12,12,7]
  const read=checkedArchiveFetch(async()=>({byteLength:sizes.shift()!}) as NamedArrayBufferSlice)
  const options={rangeStart:200961882,rangeSize:238880}
  assert.equal((await read('data4.baa',options)).byteLength,238880)
  await assert.rejects(read('data4.baa',options),/Expected 238880 bytes, received 12/)
  assert.equal((await read('index.shp')).byteLength,7)
  assert.deepEqual(sizes,[])
})
