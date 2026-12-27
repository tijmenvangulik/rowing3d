import { survey } from './survey.mjs'
import type { DriveSurface } from './freeDrive'
import type { SceneGfx } from '../noclip/viewer'
import type { AdtData } from '../noclip/WorldOfWarcraft/data'

// Renderer buffers are retained on the CPU. The original group offsets
// have already been consumed by the renderer when a world is ready.
type Tile=Omit<AdtData,'vertexBuffer'|'indexBuffer'> & {
  vertexBuffer:Float32Array
  indexBuffer:Uint16Array
}
type Offset={byteOffset:number}
type World=SceneGfx & {
  world:{adts:Tile[]}
  wmoRenderers:Map<number,{vertexBuffers:Offset[][],indexBuffers:Offset[]}>
}

// Use a bounded patch. Continents stream additional tiles as the rider moves.
// The viewer maps ADT (x,y,z) to (17066-y,z,17066-x).
export function warcraftTerrain(scene:SceneGfx,x:number,z:number,radius:number) {
  const {world,wmoRenderers}=scene as World
  const triangles:{vertices:number[][]}[]=[]
  const seen=new Set<number>()
  const vertex=(a:number,b:number,h:number)=>[(a-17066)*32,(b-17066)*32,h*32]
  function add(indices:Uint16Array,point:(i:number)=>number[],reverse=false) {
    for(let i=0;i+2<indices.length;i+=3) {
      const vertices=[point(indices[i]),point(indices[i+1]),point(indices[i+2])]
      if(reverse) vertices.reverse()
      if(vertices.some(([a,b])=>Math.abs(a/32+z)<=radius && Math.abs(b/32+x)<=radius))
        triangles.push({vertices})
    }
  }
  for(const tile of world.adts) {
    const {min,max}=tile.worldSpaceAABB
    if(17066-max[1]>x+radius || 17066-min[1]<x-radius ||
       17066-max[0]>z+radius || 17066-min[0]<z-radius) continue
    const v=tile.vertexBuffer
    add(tile.indexBuffer,i=>vertex(v[i*15+1],v[i*15+2],v[i*15+3]))
    for(const layer of tile.liquids) {
      const l=layer.vertices
      add(layer.indices,i=>vertex(l[i*6],l[i*6+1],l[i*6+2]),true)
    }
    for(const def of tile.lodWmoDefs()) {
      const renderer=wmoRenderers.get(def.wmoId)
      if(!renderer || seen.has(def.uniqueId)) continue
      seen.add(def.uniqueId)
      const {vertexBuffer,indexBuffer}=def.wmo
      const pos=new Float32Array(vertexBuffer.buffer,vertexBuffer.byteOffset,vertexBuffer.byteLength/4)
      const m=def.modelMatrix
      // Groups finish loading asynchronously. Their render order can
      // differ from the order of their ranges in the shared buffer.
      const groups=renderer.vertexBuffers.map((buffers,g)=>({
        buffers,start:renderer.indexBuffers[g].byteOffset/2
      })).sort((a,b)=>a.start-b.start)
      groups.forEach(({buffers,start},g)=>{
        const end=groups[g+1]?.start??indexBuffer.length
        add(indexBuffer.subarray(start,end),i=>{
          const offset=buffers[0].byteOffset/4+i*3
          const axis=(j:number)=>m[j]*pos[offset]+m[j+4]*pos[offset+1]+m[j+8]*pos[offset+2]+m[j+12]
          return vertex(axis(0),axis(1),axis(2))
        })
      })
    }
  }
  return survey(triangles)
}

export function warcraftDrive(scene:SceneGfx):DriveSurface {
  let terrain:ReturnType<typeof warcraftTerrain>|undefined
  let cx=0,cz=0
  return (pose,x,z)=>{
    if(!terrain || Math.hypot(x-cx,z-cz)>48) {
      cx=x
      cz=z
      terrain=warcraftTerrain(scene,x,z,80)
    }
    const eye=pose[13]
    const heights=terrain.surfaces(-32*z,-32*x).filter(s=>s.ceiling-s.floor>46).map(s=>s.floor/32+1.2)
    const y=heights.sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<.7 && terrain.line([-32*pose[14],-32*pose[12],32*eye],[-32*z,-32*x,32*y])) return y
  }
}

// The archive server can return a truncated range even with a successful
// HTTP status. Never pass a partial entry to the WebAssembly chunk parser.
export function checkedArchiveFetch(fetchData:import('../noclip/DataFetcher').DataFetcher['fetchData']):typeof fetchData {
  return async (path,options)=>{
    const expected=options?.rangeSize
    if(expected===undefined) return fetchData(path,options)
    let received=0
    for(let attempt=0;attempt<3;attempt++) {
      const data=await fetchData(path,options)
      received=data.byteLength
      if(received===Number(expected)) return data
    }
    throw Error(`Incomplete archive entry in ${path} at ${options?.rangeStart}. Expected ${expected} bytes, received ${received}.`)
  }
}
