import { survey } from '../src/game/survey.mjs'

// Standalone authoring input. Geometry alone is sufficient. Optional textures
// use indexed texels and an RGB palette for the overhead view.
export function meshFile({triangles,textures=[],palette=[]}) {
  if(!triangles?.length) throw Error('Empty survey mesh')
  const mod=(n,size)=>(Math.floor(n)%size+size)%size
  function texel({texture,u,v}) {
    const t=textures[texture]
    if(t) return t.pixels[mod(v,t.height)*t.width+mod(u,t.width)]
  }
  return {...survey(triangles),triangles:()=>triangles,texel,palette}
}
