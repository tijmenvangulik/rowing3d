import type { BIN, SceneGraphNode } from '../noclip/LuigisMansion/bin'
import { mat4, vec3 } from 'gl-matrix'
import type { NjsActionInstance } from '../noclip/JetSetRadio/Render'
import type { EMesh, EDomain } from "../noclip/psychonauts/plb"
import { convertToTriangleIndexBuffer } from "../noclip/gfx/helpers/TopologyHelpers"
import type { GndMap } from '../noclip/RagnarokOnline/gnd'
import type { CollisionList } from '../noclip/KatamariDamacy/bin'
import { survey } from './survey.mjs'
import type { Course } from './course'
import type { DriveSurface } from './freeDrive'
import type { SceneGfx } from '../noclip/viewer'

type SurveyFile={triangles:{texture?:number,vertices:number[][]}[]}
const files:Record<string,SurveyFile>=import.meta.env.MODE==='sunspire'?{}:import.meta.glob<SurveyFile>('../../surveys/*.mesh.json',{eager:true,import:'default'})
const charts=new Map<string,ReturnType<typeof survey>>()
export function sceneChart(map:string) {
  const file=files['../../surveys/'+map+'.mesh.json']
  if(!file) throw Error('Missing survey for '+map)
  if(!charts.has(map)) charts.set(map,survey(file.triangles))
  return charts.get(map)!
}

type Room={node:{translation:ArrayLike<number>,model:{sharedOutput:{
  indices:ArrayLike<number>,vertices:{x:number,y:number,z:number}[]
}}}}

export function snapDrive(scene:SceneGfx):DriveSurface {
  const {globals}=scene as SceneGfx & {globals:{level:{rooms:Room[]}}}
  const triangles=[]
  for(const {node} of globals.level.rooms) {
    const {indices,vertices}=node.model.sharedOutput
    const t=node.translation
    for(let i=0;i<indices.length;i+=3) {
      triangles.push({vertices:[0,1,2].map(j=>{
        const {x,y,z}=vertices[indices[i+j]]
        return [-z-t[2],-x-t[0],y+t[1]]
      })})
    }
  }
  const terrain=survey(triangles)
  return (pose,x,z)=>{
    const eye=pose[13]
    const heights=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>140).map(s=>s.floor+115)
    const y=heights.sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<85 && terrain.line([-pose[14],-pose[12],eye],[-z,-x,y])) return y
  }
}

// Lake Hylia uses an unskinned room in world coordinates.
export function lakeTerrain(scene:SceneGfx) {
  const {roomRenderers}=scene as SceneGfx & {roomRenderers:import('../noclip/OcarinaOfTime3D/render').RoomRenderer[]}
  const triangles=[]
  for(const {mesh} of roomRenderers) {
    const room=mesh.opaque
    if(!room) continue
    const positions=room.vatrChunk.position!.createTypedArray(Float32Array)
    for(const {position,prms} of room.sepds) {
      for(const {prm} of prms) {
        const indices=prm.indexType===5123?room.indexBuffer.createTypedArray(Uint16Array,prm.offset,prm.count)
          :room.indexBuffer.createTypedArray(Uint8Array,prm.offset,prm.count)
        for(let i=0;i<indices.length;i+=3) {
          triangles.push({vertices:[0,1,2].map(j=>{
            const k=position.start/4+indices[i+j]*3
            return [-positions[k+2],-positions[k],positions[k+1]]
          })})
        }
      }
    }
  }
  return survey(triangles)
}

// The viewer loads closed gates and breakable obstructions together with
// the scenery. These particular passages are open on the linked ride.
const openPassages:Record<string,string[]>={
  spot01:['c_s01tomegate_model.cmb'],
  spot05:['c_uruboss_saku_model.cmb'],
  spot12:['s12gate_model.cmb'],
  spot15:['spot15_saku_modelT.cmb'],
  spot18:['obj_186_model.cmb'],
}

export function openHyrulePassages(scene:SceneGfx,port:string) {
  const {roomRenderers}=scene as SceneGfx & {roomRenderers:import('../noclip/OcarinaOfTime3D/render').RoomRenderer[]}
  for(const room of roomRenderers) for(const actor of room.objectRenderers) {
    const model=actor.name.split('/').at(-1)!
    if(openPassages[port]?.includes(model)) actor.setVisible(false)
    const x=actor.modelMatrix[12]/64,z=actor.modelMatrix[14]/64
    if(port==='spot17' && model==='obj_ginbure_model.cmb' && Math.hypot(x,z+10)<1) actor.setVisible(false)
    if(model!=='obj_18b_stone_model.cmb') continue
    if(port==='spot17' && Math.hypot(x+7.88,z-16.72)<1) actor.setVisible(false)
    if((port==='spot03' && Math.hypot(x+23,z-7)<2) ||
       (port==='spot18' && (Math.hypot(x-6.5,z-16)<2 || Math.hypot(x+10.5,z-7)<2)))
      actor.setVisible(false)
  }
}

export function ocarinaDrive(scene:SceneGfx,port:string,terrain=lakeTerrain(scene)):DriveSurface {
  const withLake=port==='spot06'
  const lake=withLake ? sceneChart('hylia') : undefined
  // Water is a separate actor. Select the nearest level under bridges.
  return (pose,x,z)=>{
    const eye=pose[13]
    const heights=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>90 && (!withLake || s.floor>=-1313))
      .map(s=>s.floor+74)
    // The lowered Market drawbridge is a separate actor above the moat.
    if(port==='spot00' && Math.abs(x)<150 && z>=640 && z<=1088) heights.push(74)
    if(lake?.surfaces(-z/2,-x/2).length) heights.push(-1313+74)
    const y=heights.sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<55 && terrain.line([-pose[14],-pose[12],eye],[-z,-x,y])) return y
  }
}

// These static J3D maps use world-space vertices. Exclude the
// distant backdrop so large faces don't fill every spatial index bin.
export function staticJ3DTerrain(scene:SceneGfx,modelName='map/map/map') {
  const {modelInstances}=scene as SceneGfx & {modelInstances:import('../noclip/Common/JSYSTEM/J3D/J3DGraphBase').J3DModelInstance[]}
  const map=modelInstances.find(m=>m.name===modelName)
  if(!map) throw Error('Missing static terrain '+modelName)
  const triangles=[]
  for(const shape of map.modelData.bmd.shp1.shapes) {
    const layout=shape.loadedVertexLayout
    let base=0
    for(const {loadedVertexData:data} of shape.mtxGroups) {
      const indices=new Uint16Array(data.indexData)
      const points=new Float32Array(data.vertexBuffers[0])
      for(let i=0;i<data.totalIndexCount;i+=3) {
        const vertices=[0,2,1].map(j=>{
          const k=((indices[i+j]-base)*layout.vertexBufferStrides[0]+layout.vertexAttributeOffsets[9])/4
          return [-points[k+2],-points[k],points[k+1]]
        })
        if(vertices.some(([x,y])=>Math.abs(x)<13000 && Math.abs(y)<13000)) triangles.push({vertices})
      }
      base+=data.totalVertexCount
    }
  }
  return survey(triangles)
}

export function plazaDrive(scene:SceneGfx):DriveSurface {
  const terrain=staticJ3DTerrain(scene)
  const coast=sceneChart('plaza')
  return (pose,x,z)=>{
    const eye=pose[13]
    const heights=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>140 && s.floor>=0)
      .map(s=>s.floor+116)
    if(coast.surfaces(-z*.32,-x*.32).length) heights.push(116)
    const y=heights.sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<85 && terrain.line([-pose[14],-pose[12],eye],[-z,-x,y])) return y
  }
}

export function woodDrive(scene:SceneGfx):DriveSurface {
  const terrain=staticJ3DTerrain(scene,'model')
  return (pose,x,z)=>{
    const eye=pose[13]
    const y=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>24)
      .map(s=>s.floor+20).sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<12 && terrain.line([-pose[14],-pose[12],eye],[-z,-x,y])) return y
  }
}

// The shopping district is the first area. Its collision vertices use
// four floats per point and invert both Y and Z relative to the viewer.
export function townTerrain(scene:SceneGfx) {
  const {areaCollision}=scene as SceneGfx & {areaCollision:CollisionList[][][]}
  const triangles=[]
  for(const list of areaCollision[0][0]) for(const {vertices:v,isTriStrip} of list.groups) {
    const point=(i:number)=>[v[i*4+2],-v[i*4],-v[i*4+1]]
    for(let i=0;i+2<v.length/4;i+=isTriStrip?1:3) {
      const flip=isTriStrip?i%2:0
      triangles.push({vertices:[point(i+flip),point(i+1-flip),point(i+2)]})
    }
  }
  return survey(triangles)
}

export function townDrive(scene:SceneGfx):DriveSurface {
  return groundDrive(townTerrain(scene),58,72,25)
}

function groundDrive(terrain:ReturnType<typeof survey>,height:number,clearance:number,step:number):DriveSurface {
  return (pose,x,z)=>{
    const eye=pose[13]
    const y=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>clearance)
      .map(s=>s.floor+height).sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    if(y!==undefined && Math.abs(y-eye)<step && terrain.line([-pose[14],-pose[12],eye],[-z,-x,y])) return y
  }
}

// The viewer discards the CPU mesh after upload. Read the static, full
// detail ground once without changing its VAO or binding the LOD or water.
type GroundBuffer={buffer:{gl_buffer_pages:WebGLBuffer[],byteSize:number}}
function readGeometry<T>(gl:WebGL2RenderingContext,build:(read:(buffer:GroundBuffer)=>ArrayBuffer)=>T):T {
  const target=gl.COPY_READ_BUFFER
  const previous=gl.getParameter(gl.COPY_READ_BUFFER_BINDING)
  function read({buffer}:GroundBuffer) {
    const bytes=new Uint8Array(buffer.byteSize)
    gl.bindBuffer(target,buffer.gl_buffer_pages[0])
    gl.getBufferSubData(target,0,bytes)
    return bytes.buffer
  }
  try {
    return build(read)
  } finally {
    gl.bindBuffer(target,previous)
  }
}

export function spyroTerrain(scene:SceneGfx,gl:WebGL2RenderingContext) {
  const {levelRenderer}=scene as SceneGfx & {levelRenderer:{
    vertexBufferDescriptors:GroundBuffer[],indexBufferDescriptors:GroundBuffer[]
  }}
  return readGeometry(gl,read=>{
    const v=new Float32Array(read(levelRenderer.vertexBufferDescriptors[0]))
    const indices=new Uint32Array(read(levelRenderer.indexBufferDescriptors[0]))
    const point=(i:number)=>{
      const j=indices[i]*3
      return [v[j+1],-v[j],v[j+2]]
    }
    const triangles=[]
    for(let i=0;i<indices.length;i+=3) {
      const a=point(i),b=point(i+1),c=point(i+2)
      // Double-sided tiles have mixed winding. Keep vertical faces for clearance.
      const flip=(b[0]-a[0])*(c[1]-a[1])<(b[1]-a[1])*(c[0]-a[0])
      triangles.push({vertices:flip?[a,c,b]:[a,b,c]})
    }
    return survey(triangles)
  })
}

export function spyroDrive(scene:SceneGfx,gl:WebGL2RenderingContext):DriveSurface {
  return groundDrive(spyroTerrain(scene,gl),39,48,15)
}

// Geffen's ground grid steps directly between terraces. The stair
// treads, stalls and buildings are separately placed static models.
type CityMesh={vertexBufferDescriptors:GroundBuffer[],indexBufferDescriptor:GroundBuffer}
export function geffenTerrain(scene:SceneGfx,gl:WebGL2RenderingContext) {
  const {gnd,modelInstances}=scene as SceneGfx & {
    gnd:GndMap,modelInstances:{entry:CityMesh,worldMatrix:ArrayLike<number>}[]
  }
  const triangles:{vertices:number[][]}[]=[]
  function add(a:number[],b:number[],c:number[]) {
    const flip=(b[0]-a[0])*(c[1]-a[1])<(b[1]-a[1])*(c[0]-a[0])
    triangles.push({vertices:flip?[a,c,b]:[a,b,c]})
  }
  gnd.cells.forEach(({topSurface,height},i)=>{
    if(topSurface<0) return
    const [a,b,c,d]=height.map((h,k)=>[
      -10*(Math.floor(i/gnd.width)+(k>>1)),
      -10*(gnd.width-i%gnd.width-(k&1)),-h
    ])
    add(a,b,c)
    add(c,b,d)
  })
  return readGeometry(gl,read=>{
    const cache=new Map<CityMesh,{v:Float32Array,indices:Uint32Array}>()
    for(const {entry,worldMatrix:m} of modelInstances) {
      let data=cache.get(entry)
      if(!data) {
        data={v:new Float32Array(read(entry.vertexBufferDescriptors[0])),
          indices:new Uint32Array(read(entry.indexBufferDescriptor))}
        cache.set(entry,data)
      }
      const {v,indices}=data
      const point=(i:number)=>{
        const j=indices[i]*9 // position, UV, normal and packed color
        const axis=(k:number)=>m[k]*v[j]+m[k+4]*v[j+1]+m[k+8]*v[j+2]+m[k+12]
        return [-axis(2),-axis(0),axis(1)]
      }
      for(let i=0;i<indices.length;i+=3) add(point(i),point(i+1),point(i+2))
    }
    return survey(triangles)
  })
}

export function geffenDrive(scene:SceneGfx,gl:WebGL2RenderingContext):DriveSurface {
  return groundDrive(geffenTerrain(scene,gl),10,12,6)
}

// Central Area builds its batches asynchronously after texture preload.
// Keep the water surfaces, but allow travel through the two spray effects.
type TimberBatch={textureIndex:number,vertices:{x:number,y:number,z:number}[]}
export function timberTerrain(scene:SceneGfx) {
  const {level}=scene as SceneGfx & {level:{model:{drawCalls:TimberBatch[]}}}
  const batches=level.model.drawCalls
  if(!batches.length) return
  const triangles=[]
  for(const {vertices,textureIndex:texture} of batches) {
    if(texture===317 || texture===1305) continue
    for(let i=0;i<vertices.length;i+=3) {
      triangles.push({texture,vertices:vertices.slice(i,i+3).map(({x,y,z})=>[-z,-x,y])})
    }
  }
  return survey(triangles)
}

export function timberDrive(scene:SceneGfx,course:Course):DriveSurface {
  // Preserve the short transitions when the rider switches to free drive
  // above a ledge. Only support the surveyed strip across each gap.
  const scale=course.units!
  const crossings=['Creek>Ice','Snow>Rainbow','Rainbow>Arch','Falls>Lagoon']
  const glides=crossings.flatMap(key=>course.paths![key]).map(([x,y,z])=>[x*scale,y*scale,z*scale])
  let world:ReturnType<typeof survey>|undefined
  let drive:DriveSurface|undefined
  return (pose,x,z)=>{
    if(!drive) {
      const terrain=timberTerrain(scene)
      if(!terrain) return
      world=terrain
      drive=groundDrive(terrain,59,76,24)
    }
    let nearest=.75*scale, height
    for(const [px,py,pz] of glides) {
      if(Math.abs(py-pose[13])>24) continue
      const d=Math.hypot(px-x,pz-z)
      if(d<nearest) {
        nearest=d
        height=py
      }
    }
    if(height!==undefined && world!.line([-pose[14],-pose[12],pose[13]],[-z,-x,height])) return height
    return drive(pose,x,z)
  }
}

export function cabinTerrain(scene:SceneGfx) {
  const {sceneRenderers}=scene as SceneGfx & {sceneRenderers:{scene:{domain:EDomain}}[]}
  const triangles:{vertices:number[][]}[]=[]
  function model(mesh:EMesh) {
    for(const f of mesh.meshFrag) {
      const v=f.streamPosNrm.createTypedArray(Float32Array)
      const indices=convertToTriangleIndexBuffer(f.topology,f.streamIdx.createTypedArray(Uint16Array))
      for(let i=0;i<indices.length;i+=3) {
        // Camp meshes use reversed winding. Keep faces crossing the playable bounds.
        const vertices=[0,2,1].map(k=>{
          const j=indices[i+k]*4
          return [-v[j+2],-v[j],v[j+1]]
        })
        if([[4000,21000],[-2000,14500],[2600,8200]].some(([lo,hi],axis)=>
          vertices.every(p=>p[axis]<lo)||vertices.every(p=>p[axis]>hi))) continue
        triangles.push({vertices})
      }
    }
    mesh.submesh.forEach(model)
  }
  function visit(domain:EDomain) {
    domain.meshes.forEach(model)
    domain.subdomains.forEach(visit)
  }
  visit(sceneRenderers[0].scene.domain)
  return survey(triangles)
}

export function cabinDrive(scene:SceneGfx):DriveSurface {
  return groundDrive(cabinTerrain(scene),120,152,48)
}

// Stage meshes are instanced. Transform each instance into survey coordinates.
export function streetTerrain(scene:SceneGfx) {
  const {actions}=scene as SceneGfx & {actions:NjsActionInstance[]}
  const triangles:{vertices:number[][]}[]=[]
  for(const action of actions) for(const object of action.objects) {
    const m=object.modelMatrix
    for(const {mesh} of object.data.model?.meshes??[]) {
      const points=mesh.vertexData.positions.map(([x,y,z])=>{
        const at=(i:number)=>x*m[i]+y*m[i+4]+z*m[i+8]+m[i+12]
        return [-at(2),-at(0),at(1)]
      })
      const indices=mesh.indexData
      for(let i=0;i<indices.length;i+=3) {
        const vertices=[points[indices[i]],points[indices[i+1]],points[indices[i+2]]]
        // Exclude the sky dome surrounding the district.
        if(vertices.every(([a,b,c])=>Math.abs(a)<2800 && Math.abs(b)<2800 && Math.abs(c)<900))
          triangles.push({vertices})
      }
    }
  }
  return survey(triangles)
}

export function streetDrive(scene:SceneGfx):DriveSurface {
  return groundDrive(streetTerrain(scene),10,12,4)
}

export function lanternTerrain(scene:SceneGfx,gl:WebGL2RenderingContext) {
  const {mapData}=scene as SceneGfx & {mapData:{
    vertexBuffer:GroundBuffer['buffer'],indexBuffer:GroundBuffer['buffer'],
    mapDrawCalls:{firstIndex:number,indexCount:number}[]
  }}
  return readGeometry(gl,read=>{
    const v=new Float32Array(read({buffer:mapData.vertexBuffer}))
    const indices=new Uint32Array(read({buffer:mapData.indexBuffer}))
    // Kingdom Hearts rotates the room by pi around Z. Skip sky draw calls.
    const point=(i:number)=>{
      const j=indices[i]*21
      return [-v[j+2],v[j],-v[j+1]]
    }
    const triangles=[]
    for(const {firstIndex,indexCount} of mapData.mapDrawCalls)
      for(let i=firstIndex;i<firstIndex+indexCount;i+=3)
        triangles.push({vertices:[point(i),point(i+1),point(i+2)]})
    return survey(triangles)
  })
}

export function lanternDrive(scene:SceneGfx,gl:WebGL2RenderingContext):DriveSurface {
  const terrain=lanternTerrain(scene,gl)
  const ground=groundDrive(terrain,80,100,36)
  return (pose,x,z)=>{
    // Match the short descent from the terrace without pulling riders
    // already on the alley floor up onto the glide.
    if(x>365 && x<540 && z>=520 && z<=1260) {
      const y=320+(z-520)*400/740
      if(Math.abs(pose[13]-y)<36 && terrain.line([-pose[14],-pose[12],pose[13]],[-z,-x,y])) return y
    }
    return ground(pose,x,z)
  }
}

// Keep the island in metres while surveying. Its kilometre-wide tiles
// would otherwise occupy hundreds of thousands of spatial bins.
type IslandMesh={vertexData:ArrayLike<number>,indexData:ArrayLike<number>}
type IslandTile={modelMatrix:mat4,uvctData:{uvct:{mesh:IslandMesh}},sobjRenderers:{
  modelMatrix:mat4,model:{parts:{mesh:IslandMesh}[],partParentIndices:number[],
  uvmd:{partPlacements:mat4[]}}
}[]}

export function holidayTerrain(scene:SceneGfx) {
  const {uvtrRenderers}=scene as SceneGfx & {uvtrRenderers:{uvctRenderers:IslandTile[]}[]}
  const triangles:{vertices:number[][]}[]=[]
  function add({vertexData:v,indexData:indices}:IslandMesh,m:mat4) {
    const points=[]
    for(let j=0;j<v.length;j+=9) {
      const [x,y,z]=vec3.transformMat4(vec3.create(),[v[j],v[j+1],v[j+2]],m)
      points.push([y,-x,z])
    }
    for(let i=0;i<indices.length;i+=3)
      triangles.push({vertices:[points[indices[i]],points[indices[i+1]],points[indices[i+2]]]})
  }
  for(const tile of uvtrRenderers[0].uvctRenderers) {
    add(tile.uvctData.uvct.mesh,tile.modelMatrix)
    for(const {model,modelMatrix} of tile.sobjRenderers) {
      const base=mat4.mul(mat4.create(),tile.modelMatrix,modelMatrix)
      const transforms:mat4[]=[]
      model.parts.forEach(({mesh},i)=>{
        const parent=transforms[model.partParentIndices[i]]??base
        transforms[i]=mat4.mul(mat4.create(),parent,model.uvmd.partPlacements[i])
        add(mesh,transforms[i])
      })
    }
  }
  return survey(triangles)
}

export function holidayDrive(scene:SceneGfx,course:Course):DriveSurface {
  const terrain=holidayTerrain(scene)
  const scale=course.units!
  const climb=['Junction>Ridge','Ridge>Castle'].map(k=>course.paths![k])
  return (pose,x,z)=>{
    const eye=pose[13]/scale
    x/=scale
    z/=scale
    const floors=terrain.surfaces(-z,-x).filter(s=>s.ceiling-s.floor>1.5)
    let y=floors.map(s=>s.floor+1.25).sort((a,b)=>Math.abs(a-eye)-Math.abs(b-eye))[0]
    // Carry free drive across the short ledges along the waterfall climb.
    y=glideHeight(climb,x,z,eye)??y
    if(y!==undefined && Math.abs(y-eye)<.65 &&
      terrain.line([-pose[14]/scale,-pose[12]/scale,eye],[-z,-x,y])) return y*scale
  }
}

// Course points are in metres. Limit support to a one metre strip and
// stay on the rider's current level when a path crosses another floor.
function glideHeight(paths:NonNullable<Course['paths']>[string][],x:number,z:number,eye:number) {
  let nearest=1, y
  for(const path of paths) for(let i=1;i<path.length;i++) {
    const a=path[i-1],b=path[i]
    const dx=b[0]-a[0],dz=b[2]-a[2]
    if(!dx && !dz) continue
    const t=Math.min(1,Math.max(0,((x-a[0])*dx+(z-a[2])*dz)/(dx*dx+dz*dz)))
    const d=Math.hypot(x-a[0]-t*dx,z-a[2]-t*dz)
    const h=a[1]+t*(b[1]-a[1])
    if(d<nearest && Math.abs(h-eye)<.65) {
      nearest=d
      y=h
    }
  }
  return y
}

export function craterDrive(scene:SceneGfx,gl:WebGL2RenderingContext,course:Course):DriveSurface {
  const terrain=spyroTerrain(scene,gl)
  const ground=groundDrive(terrain,39,48,15)
  const scale=course.units!
  const crossings=Object.values(course.paths!)
  return (pose,x,z)=>{
    const height=glideHeight(crossings,x/scale,z/scale,pose[13]/scale)
    if(height!==undefined && terrain.line([-pose[14],-pose[12],pose[13]],[-z,-x,height*scale]))
      return height*scale
    return ground(pose,x,z)
  }
}

// Room nodes already contain world transforms. Keep the ground floor
// and staircase landing, including walls that span the floor boundaries.
export function manorTerrain(scene:SceneGfx) {
  const {bins}=scene as SceneGfx & {bins:BIN[]}
  const triangles:{vertices:number[][]}[]=[]
  function visit(node:SceneGraphNode) {
    for(const {batch} of node.parts) {
      const {loadedVertexData:data,loadedVertexLayout:layout}=batch
      const v=new Float32Array(data.vertexBuffers[0])
      const indices=new Uint16Array(data.indexData)
      const stride=layout.vertexBufferStrides[0]/4
      const offset=layout.vertexAttributeOffsets[9]/4 // GX.Attr.POS
      const points=[]
      for(let j=offset;j<v.length;j+=stride) {
        const [x,y,z]=vec3.transformMat4(vec3.create(),[v[j],v[j+1],v[j+2]],node.modelMatrix)
        points.push([-z,-x,y])
      }
      for(let i=0;i<indices.length;i+=3) {
        const vertices=[points[indices[i]],points[indices[i+2]],points[indices[i+1]]]
        if(!vertices.every(p=>p[2]>1200) && !vertices.every(p=>p[2]<-150))
          triangles.push({vertices})
      }
    }
    node.children.forEach(visit)
  }
  for(const bin of bins) visit(bin.rootNode)
  return survey(triangles)
}

export function manorDrive(scene:SceneGfx,course:Course):DriveSurface {
  const terrain=manorTerrain(scene)
  const ground=groundDrive(terrain,100,125,41)
  const stairs=['Foyer>East','East>West','West>Foyer'].map(k=>course.paths![k])
  const scale=course.units!
  return (pose,x,z)=>{
    const height=glideHeight(stairs,x/scale,z/scale,pose[13]/scale)
    if(height!==undefined && terrain.line([-pose[14],-pose[12],pose[13]],[-z,-x,height*scale]))
      return height*scale
    return ground(pose,x,z)
  }
}
