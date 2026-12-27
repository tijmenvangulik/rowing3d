import { survey } from './survey.mjs'
import footprint from '../../surveys/WuhuIsland.mesh.json'
import { Attr } from '../noclip/gx/gx_enum'
import type { MDL0ModelInstance } from '../noclip/rres/render'
import type { SceneGfx } from '../noclip/viewer'
import type { DriveSurface } from './freeDrive'

export const wuhuScene='WiiSportsResort/WuhuIsland'
export const islandChart=import.meta.env.MODE==='sunspire'?undefined:survey(footprint.triangles)
let water:ReturnType<typeof survey>|undefined

// The authoring footprint is flat. Use the rendered island for actual heights,
// including the roads under the rock arches. Survey space is [-Z, -X, Y].
export function islandTerrain(scene:SceneGfx) {
  const {modelInstances}=scene as SceneGfx & {modelInstances:MDL0ModelInstance[]}
  return modelTerrain(modelInstances)
}

function modelTerrain(modelInstances:MDL0ModelInstance[]) {
  const triangles=[]
  for(const model of modelInstances) {
    const name=model.mdl0Model.mdl0.name
    if(name==='WS2_common_vr'||name==='WS2_common_sea') continue
    for(const {shape,sortVizNode:node} of model.shapeInstances) {
      if(!node.visible) continue
      const m=model.getNodeToWorldMatrixReference(shape.mtxIdx<0?node.mtxId:shape.mtxIdx)
      const {loadedVertexData:data,loadedVertexLayout:layout}=shape
      const indices=new Uint16Array(data.indexData)
      const pos=new Float32Array(data.vertexBuffers[0])
      const vertex=(i:number)=>{
        const at=(indices[i]*layout.vertexBufferStrides[0]+layout.vertexAttributeOffsets[Attr.POS])/4
        const x=pos[at],y=pos[at+1],z=pos[at+2]
        const axis=(k:number)=>m[k]*x+m[k+4]*y+m[k+8]*z+m[k+12]
        return [-axis(2),-axis(0),axis(1)]
      }
      // Reverse GX winding for the survey's upward-facing surfaces.
      for(let i=0;i<data.totalIndexCount;i+=3)
        triangles.push({vertices:[vertex(i),vertex(i+2),vertex(i+1)]})
    }
  }
  return survey(triangles)
}

export function islandDrive(scene:SceneGfx):DriveSurface {
  const levels=water??=survey(footprint.triangles.filter(t=>t.texture!==1))
  let terrain:ReturnType<typeof islandTerrain>|undefined
  return (pose,x,z)=>{
    // Joint transforms become available after the first rendered frame.
    terrain??=islandTerrain(scene)
    const eye=pose[13]
    const heights=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>46).map(s=>s.floor+36)
    for(const surface of levels.surfaces(-z,-x))
      heights.push(surface.texture===2 ? 1369+36 : 36)
    const y=heights.sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y===undefined || Math.abs(y-eye)>32) return
    if(terrain.line([-pose[14],-pose[12],eye],[-z,-x,y])) return y
  }
}

export function kartDrive(scene:SceneGfx,units:number):DriveSurface {
  const {baseObjects}=scene as SceneGfx & {baseObjects:{visible:boolean,modelInstance?:MDL0ModelInstance}[]}
  // Racing hazards occupy the seated path through the maze and bridges.
  for(const object of baseObjects) {
    const name=object.modelInstance?.mdl0Model.mdl0.name
    if(name==="wanwan" || name==="itembox" || name==="choropu") object.visible=false
  }
  let terrain:ReturnType<typeof modelTerrain>|undefined
  return (pose,x,z)=>{
    terrain??=modelTerrain(baseObjects.flatMap(({modelInstance:m})=>
      m && ['course','gardentreeDS'].includes(m.mdl0Model.mdl0.name)?[m]:[]))
    const eye=pose[13]
    const heights=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>1.4*units)
      .map(s=>s.floor+1.16*units)
    const y=heights.sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<units && terrain.line([-pose[14],-pose[12],eye],[-z,-x,y])) return y
  }
}
