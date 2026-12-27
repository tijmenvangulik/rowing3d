import type { RRES } from '../noclip/rres/brres'
import { Attr } from '../noclip/gx/gx_enum'

// The distant island mesh caps the stream and sea tunnels with black
// triangles. Keep the surrounding rock, even where it shares a draw call.
// Degenerate only the caps before GPU upload so the terrain survey and
// renderer consume the same indices, without changing draw ranges.
export function openIslandCaves(rres:RRES) {
  const island=rres.mdl0.find(model=>model.name==='WS2_common_island')
  for(const shape of island?.shapes??[]) {
    if(shape.name!=='polygon305' && shape.name!=='polygon364') continue
    const {loadedVertexData:data,loadedVertexLayout:layout}=shape
    const colors=new Uint8Array(data.vertexBuffers[0])
    const indices=new Uint16Array(data.indexData)
    const black=(i:number)=>{
      const offset=indices[i]*layout.vertexBufferStrides[0]+layout.vertexAttributeOffsets[Attr.CLR0]
      return colors[offset]===0 && colors[offset+1]===0 && colors[offset+2]===0 && colors[offset+3]===255
    }
    for(let i=0;i<data.totalIndexCount;i+=3)
      if(black(i)&&black(i+1)&&black(i+2)) indices.fill(indices[i],i,i+3)
  }
}
