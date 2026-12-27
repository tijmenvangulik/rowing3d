import { vec3 } from 'gl-matrix'
import type { MeshInstance } from '../noclip/GrandTheftAuto3/render'
import type { SceneGfx } from '../noclip/viewer'
import type { DriveSurface } from './freeDrive'
import { survey } from './survey.mjs'

type City=SceneGfx & {renderers:{
  renderers?:{params:{water:boolean},meshes:MeshInstance[]}[]
}[]}

// A placement can occur in several texture passes. Keep its geometry once
// and partition by world bounds since a road's origin can be far off-road.
export function viceTerrain(scene:SceneGfx) {
  const placements=new Set<MeshInstance>()
  for(const area of (scene as City).renderers)
    for(const pass of area.renderers??[])
      if(!pass.params.water) for(const m of pass.meshes) if(!m.item.isLOD) placements.add(m)
  const point=vec3.create()
  const parts=Array.from(placements,({frags,modelMatrix})=>{
    let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
    for(const frag of frags) for(let i=0;i<frag.vertices;i++) {
      frag.fillPosition(point,i)
      vec3.transformMat4(point,point,modelMatrix)
      left=Math.min(left,point[0])
      right=Math.max(right,point[0])
      top=Math.min(top,point[2])
      bottom=Math.max(bottom,point[2])
    }
    return {left,right,top,bottom,frags,modelMatrix}
  })
  return (x:number,z:number,radius:number)=>{
    const triangles:{vertices:number[][]}[]=[]
    for(const {left,right,top,bottom,frags,modelMatrix} of parts) {
      if(left>x+radius||right<x-radius||top>z+radius||bottom<z-radius) continue
      for(const frag of frags) {
        const points=Array.from({length:frag.vertices},(_,i)=>{
          frag.fillPosition(point,i)
          vec3.transformMat4(point,point,modelMatrix)
          return [-32*point[2],-32*point[0],32*point[1]]
        })
        const idx=frag.indices
        for(let i=0;i+2<idx.length;i+=3)
          triangles.push({vertices:[points[idx[i]],points[idx[i+1]],points[idx[i+2]]]})
      }
    }
    return survey(triangles)
  }
}

export function viceDrive(scene:SceneGfx):DriveSurface {
  let patch:ReturnType<typeof viceTerrain>|undefined
  let terrain:ReturnType<typeof survey>|undefined
  let cx=0,cz=0
  return (pose,x,z)=>{
    if(!terrain||Math.hypot(x-cx,z-cz)>32) {
      patch??=viceTerrain(scene)
      terrain=patch(x,z,48)
      cx=x
      cz=z
    }
    const eye=pose[13]
    const y=terrain.surfaces(-32*z,-32*x).filter(s=>s.ceiling-s.floor>48)
      .map(s=>s.floor/32+1.2).sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<.6 && terrain.line([-32*pose[14],-32*pose[12],32*eye],[-32*z,-32*x,32*y])) return y
  }
}
