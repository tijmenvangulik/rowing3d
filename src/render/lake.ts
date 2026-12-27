import { StereoLake, stereoProgram } from './multiview'
import type { DeviceProgram } from '../noclip/Program'
import type { Camera } from '../noclip/Camera'
import { setAttachmentStateSimple } from '../noclip/gfx/helpers/GfxMegaStateDescriptorHelpers'
import { GfxBlendFactor } from '../noclip/gfx/platform/GfxPlatform'
import { regionalWorlds } from './regions'
import { EyeCamera } from '../xr/session'
import { spawn } from '../maps'
import { mat4, vec3 } from 'gl-matrix'
import { GfxRenderHelper } from '../noclip/gfx/render/GfxRenderHelper'
import { GfxRenderInstList } from '../noclip/gfx/render/GfxRenderInstManager'
import { GfxrAttachmentSlot as Slot } from '../noclip/gfx/render/GfxRenderGraph'
import { GfxBufferUsage, GfxBufferFrequencyHint, GfxDevice, GfxFormat, GfxVertexBufferFrequency } from '../noclip/gfx/platform/GfxPlatform'
import { createBufferFromData } from '../noclip/gfx/helpers/BufferHelpers'
import { AntialiasingMode, makeBackbufferDescSimple, standardFullClearRenderPassDescriptor } from '../noclip/gfx/helpers/RenderGraphHelpers'
import { fillMatrix4x4, fillVec4 } from '../noclip/gfx/helpers/UniformBufferHelpers'
import { colorNewFromRGBA8 as tint, White } from '../noclip/Color'
import type { SceneGfx, ViewerRenderInput } from '../noclip/viewer'
import type { SceneGroup } from '../noclip/SceneBase'
import { units, type Track, type Course } from '../game/course'
import { Pilot } from '../game/pilot'
import { aurora } from '../game/aurora'
import { fjordMesh } from './aurora'
import { coral } from '../game/coral'
import { coralMesh } from './coral'
import { sunspire } from '../game/sunspire'
import { sunspireMesh } from './sunspire'
import { AABB } from '../noclip/Geometry'
import { groupIsland, indexIsland, shadowSize, sunlightMap } from './solar'
import { Sunlight } from './lagoon'
import { Wake } from './waves'
import { type WaterStyle, lagoon, polar, sunset, Rain, Water, waterTextures, waterTexture } from './water'

// Tracks are immutable within a voyage. Both eyes reuse the same anchors.
const anchors=new WeakMap<Track,vec3[]>()
function trail(track:Track) {
  const cached=anchors.get(track)
  if(cached)return cached
  const points:vec3[]=[]
  for(let d=4;d<track.length;d+=7) {
    const p=track.at(d)
    vec3.scale(p,p,units)
    const tangent=vec3.sub(vec3.create(),track.at(d+.1),track.at(d-.1))
    vec3.normalize(tangent,tangent)
    p[0]-=155*tangent[2]
    p[2]+=155*tangent[0]
    p[1]-=105
    points.push(p)
  }
  anchors.set(track,points)
  return points
}

export class Lake implements SceneGfx {
  readonly helper: GfxRenderHelper
  readonly rightHelper: GfxRenderHelper
  private readonly list=new GfxRenderInstList()
  private readonly buffer
  private readonly indices
  private readonly layout
  private readonly textures
  private readonly wake=new Wake()
  private readonly programs
  private stereoPrograms?:ReturnType<Lake['compile']>
  private stereo?:StereoLake
  renderPath='per-eye'
  private stereoFailed=new Set<boolean>()
  private readonly style:WaterStyle

  private compile(device:GfxDevice,multiview:boolean) {
    const style=this.style
    const program=(shader:DeviceProgram)=>this.helper.renderCache.createProgram(
      multiview?stereoProgram(shader,device.queryVendorInfo()):shader)
    return {water:program(new Water(style)),reflection:program(new Water(style,true)),
      shore:program(new Sunlight(style)),rain:style.rain?program(new Rain()):null}
  }
  private readonly cells:{start:number,end:number,bounds:AABB,mirror:AABB}[]=[]
  readonly pilot: Pilot
  constructor(device:GfxDevice,world:World) {
    this.helper=new GfxRenderHelper(device)
    const cache=this.helper.renderCache
    // Keep per-eye uniform uploads, marker geometry and intermediate render
    // targets separate. Meshes, textures and compiled pipelines are shared.
    this.rightHelper=new GfxRenderHelper(device,null,cache)
    const {course,style}=world
    this.style=style
    this.programs=this.compile(device,false)
    const {vertices:verts,drive}=world.mesh()
    this.pilot=new Pilot(course,[],spawn,drive)
    this.textures=waterTextures(this.helper,verts,style.bounds)
    const {buffer,groups}=groupIsland(verts)
    for(const {start,end,min,max} of groups){
      const bounds=new AABB(min[0]*units,min[1]*units,min[2]*units,max[0]*units,max[1]*units,max[2]*units)
      const mirror=new AABB(bounds.min[0],-bounds.max[1],bounds.min[2],bounds.max[0],-bounds.min[1],bounds.max[2])
      this.cells.push({start,end,bounds,mirror})
    }
    this.textures.push(waterTexture(this.helper,shadowSize,[sunlightMap(verts)]))
    const indexed=indexIsland(buffer)
    this.buffer=createBufferFromData(device,GfxBufferUsage.Vertex,GfxBufferFrequencyHint.Static,indexed.vertices)
    this.indices=createBufferFromData(device,GfxBufferUsage.Index,GfxBufferFrequencyHint.Static,indexed.indices)
    this.layout=cache.createInputLayout({
      vertexAttributeDescriptors:[
        {location:0,format:GfxFormat.S16_RGBA_NORM,bufferIndex:0,bufferByteOffset:0},
        {location:1,format:GfxFormat.U8_RGBA_NORM,bufferIndex:0,bufferByteOffset:8},
      ],
      vertexBufferDescriptors:[{byteStride:12,frequency:GfxVertexBufferFrequency.PerVertex}],
      indexBufferFormat:GfxFormat.U32_R,
    })
  }

  render(device:GfxDevice, input:ViewerRenderInput) {
    const cam=input.camera
    const h=cam instanceof EyeCamera && cam.eye==='right'?this.rightHelper:this.helper
    const msaa=input.antialiasingMode===AntialiasingMode.MSAAx4
    const pair=cam instanceof EyeCamera && (!msaa || cam.pair?.msaa) && !this.stereoFailed.has(msaa)?cam.pair:undefined
    const {backbufferWidth:w,backbufferHeight:height}=input
    if(pair && (!this.stereo || this.stereo.width!==w || this.stereo.height!==height || !!this.stereo.msaa!==msaa)) {
      this.stereo?.destroy()
      this.stereo=new StereoLake(pair.gl,w,height,this.helper,msaa?pair.msaa:undefined)
      if(!this.stereo.initialize(pair.ext)) {
        this.stereo.destroy()
        this.stereo=undefined
        this.stereoFailed.add(msaa)
      }
    }
    const stereo=pair && this.stereo
    this.renderPath=(stereo?'multiview':'per-eye')+(msaa?'-4x':'-fxaa')
    const view=pair && pair.cameras[1]===cam?1:0
    if(!stereo || view===0) this.prepareWorld(device,h,input,stereo && pair?pair.cameras:[cam])
    const graph=h.renderGraph.newGraphBuilder()
    const target=(slot:Slot,name:string)=>graph.createRenderTargetID(makeBackbufferDescSimple(slot,input,standardFullClearRenderPassDescriptor),name)
    const color=target(Slot.Color0,'Lake'), depth=target(Slot.DepthStencil,'Depth')
    graph.pushPass(pass=>{
      pass.setDebugName(this.pilot.voyage.course.name)
      pass.attachRenderTargetID(Slot.Color0,color)
      pass.attachRenderTargetID(Slot.DepthStencil,depth)
      pass.exec(renderer=>{
        const draw=()=>this.list.drawOnPassRenderer(h.renderCache,renderer)
        if(stereo) stereo.resolve(view,renderer,draw)
        else draw()
      })
    })
    h.debugDraw.beginFrame(cam.projectionMatrix,cam.viewMatrix,input.backbufferWidth,input.backbufferHeight)
    this.details(h,input.time/1000)
    h.debugDraw.pushPasses(graph,color,depth)
    h.antialiasingSupport.pushPasses(graph,input,color)
    graph.resolveRenderTargetToExternalTexture(color,input.onscreenTexture)
    h.prepareToRender()
    graph.execute()
  }

  private prepareWorld(device:GfxDevice,h:GfxRenderHelper,input:ViewerRenderInput,cameras:Camera[]) {
    const eye=input.camera instanceof EyeCamera?input.camera.head:input.camera.worldMatrix.slice(12,15)
    const boat=this.pilot.pose
    const x=boat[12]/units,z=boat[14]/units
    const pulse=this.pilot.accelerator?.pulse
    const speed=this.wake.update(input.time,x,z)
    const programs=cameras.length===2?(this.stereoPrograms??=this.compile(device,true)):this.programs
    const template=h.pushTemplateRenderInst()
    template.setAllowSkippingIfPipelineNotReady(false)
    template.setBindingLayouts([{numSamplers:this.textures.length,numUniformBuffers:1}])
    template.setSamplerBindings(0,this.textures)
    const instance=(mode:number)=>{
      const inst=h.renderInstManager.newRenderInst()
      const shared=20*cameras.length
      const data=inst.allocateUniformBufferF32(0,shared+8)
      for(let i=0;i<cameras.length;i++) {
        const {worldMatrix:m,clipFromWorldMatrix:clip}=cameras[i]
        fillMatrix4x4(data,16*i,mode===0?mat4.invert(mat4.create(),clip):clip)
        const scale=mode===1?units:1
        fillVec4(data,16*cameras.length+4*i,m[12]/scale,m[13]/scale,m[14]/scale,input.time*.001)
      }
      fillVec4(data,shared,x,z,-boat[8]*speed,-boat[10]*speed)
      if(pulse) fillVec4(data,shared+4,pulse.x,pulse.z,pulse.age,pulse.gold?1:-1)
      else fillVec4(data,shared+4,0,0,0,0)
      return inst
    }
    const draw=(mode:number,start=0,end=0)=>{
      const inst=instance(mode)
      if(mode===0) {
        inst.setGfxProgram(programs.water)
        inst.setVertexInput(null,null,null)
        inst.setMegaStateFlags({depthWrite:false})
        inst.setDrawCount(3)
      } else {
        inst.setGfxProgram(mode<0?programs.reflection:programs.shore)
        inst.setVertexInput(this.layout,[{buffer:this.buffer,byteOffset:0}],{buffer:this.indices,byteOffset:0})
        inst.setDrawCount(end-start,start)
      }
      this.list.submitRenderInst(inst)
    }
    // Render the sky and water at far depth last so opaque ground and
    // reflected triangles can reject the background before shading.
    const radius=(cameras.length===2?72:105)*units
    const visible=(mode:number)=>{
      let start=-1,end=0
      for(const cell of this.cells) {
        const bounds=mode<0?cell.mirror:cell.bounds
        if(!cameras.some(camera=>camera.frustum.contains(bounds)))continue
        if(mode<0) {
          const dx=Math.max(0,bounds.min[0]-eye[0],eye[0]-bounds.max[0])
          const dz=Math.max(0,bounds.min[2]-eye[2],eye[2]-bounds.max[2])
          if(dx*dx+dz*dz>radius*radius)continue
        }
        if(start<0)start=cell.start
        else if(cell.start>end) {
          draw(mode,start,end)
          start=cell.start
        }
        end=cell.end
      }
      if(start>=0)draw(mode,start,end)
    }
    visible(1)
    if(eye[1]<1600)visible(-1)
    draw(0)
    if(programs.rain){
      const inst=instance(2)
      inst.setGfxProgram(programs.rain)
      inst.setVertexInput(null,null,null)
      inst.setMegaStateFlags(setAttachmentStateSimple({depthWrite:false},{
        blendSrcFactor:GfxBlendFactor.SrcAlpha,blendDstFactor:GfxBlendFactor.OneMinusSrcAlpha,
      }))
      inst.setDrawCount(2100*3)
      this.list.submitRenderInst(inst)
    }
    h.renderInstManager.popTemplate()
  }

  private details(helper:GfxRenderHelper,time:number) {
    const draw=helper.debugDraw, route=this.pilot.voyage
    if(import.meta.env.DEV && this.pilot.trails && this.pilot.review) return this.pilot.review(draw)
    const solid={flags:0}, gold=tint(0xffbb55ff), green=tint(0x68e2cbff)
    const eye=this.pilot.pose
    const pos=vec3.create(),normal=vec3.fromValues(0,0,1)
    if(this.pilot.trails) for(const {from,to,track} of route.trails) {
      const color=route.explored(from,to)?green:gold
      for(const [i,p] of trail(track).entries()) {
        vec3.set(normal,eye[12]-p[0],0,eye[14]-p[2])
        if(vec3.squaredLength(normal)>9000**2)continue
        vec3.normalize(normal,normal)
        vec3.copy(pos,p)
        pos[1]+=12+3*Math.sin(time*2+4+i*7)
        draw.drawDiscSolidN(pos,normal,13,color,8,solid)
        draw.drawLine(pos,[pos[0],pos[1]+31,pos[2]],White,White,solid)
      }
      if(this.pilot.editing) {
        for(let i=1;i<track.points.length;i++)
          draw.drawLine(vec3.scale(vec3.create(),track.points[i-1],units),vec3.scale(vec3.create(),track.points[i],units),color)
      }
    }
  }
  releaseStereo() {
    this.stereo?.destroy()
    this.stereo=undefined
    this.stereoFailed.clear()
  }

  destroy(device:GfxDevice) {
    for(const {gfxTexture} of this.textures)device.destroyTexture(gfxTexture)
    device.destroyBuffer(this.indices)
    device.destroyBuffer(this.buffer)
    this.releaseStereo()
    this.rightHelper.destroy()
    this.helper.destroy()
  }
}

type World={course:Course,mesh:typeof sunspireMesh,style:WaterStyle}
const island={course:sunspire,mesh:sunspireMesh,style:lagoon}
const worlds:World[]=import.meta.env.MODE==='sunspire'?[island]:[
  {course:aurora,mesh:fjordMesh,style:polar},
  island,
  {course:coral,mesh:coralMesh,style:sunset},
  ...regionalWorlds,
]
export const sceneGroup:SceneGroup={
  id:'Stillwater',name:'Stillwater',
  sceneDescs:worlds.map(world=>({
    id:world.course.scene.split('/')[1],name:world.course.name,
    async createScene(device:GfxDevice){return new Lake(device,world)}
  }))
}
