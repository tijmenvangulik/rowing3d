import { courseFor, spawn } from '../maps'
import { mat4, vec3 } from 'gl-matrix'
import { GfxRenderHelper } from '../noclip/gfx/render/GfxRenderHelper'
import { GfxRenderInstList } from '../noclip/gfx/render/GfxRenderInstManager'
import { GfxrAttachmentSlot as Slot } from '../noclip/gfx/render/GfxRenderGraph'
import { GfxBufferUsage, GfxBufferFrequencyHint, GfxDevice, GfxFormat, GfxVertexBufferFrequency } from '../noclip/gfx/platform/GfxPlatform'
import { createBufferFromData } from '../noclip/gfx/helpers/BufferHelpers'
import { fullscreenMegaState } from '../noclip/gfx/helpers/GfxMegaStateDescriptorHelpers'
import { makeBackbufferDescSimple, standardFullClearRenderPassDescriptor } from '../noclip/gfx/helpers/RenderGraphHelpers'
import { fillMatrix4x4, fillVec4 } from '../noclip/gfx/helpers/UniformBufferHelpers'
import { colorNewFromRGBA8 as tint, White } from '../noclip/Color'
import type { SceneGfx, ViewerRenderInput } from '../noclip/viewer'
import type { SceneGroup } from '../noclip/SceneBase'
import { units } from '../game/course'
import { Pilot } from '../game/pilot'
import { terrain } from './terrain'
import { Shore, Water } from './water'

export class Lake implements SceneGfx {
  readonly helper: GfxRenderHelper
  private readonly list=new GfxRenderInstList()
  private readonly buffer
  private readonly layout
  private readonly water
  private readonly shore
  private readonly count: number
  readonly pilot: Pilot
  constructor(device:GfxDevice, seed:number) {
    this.helper=new GfxRenderHelper(device)
    const cache=this.helper.renderCache
    this.water=cache.createProgram(new Water())
    this.shore=cache.createProgram(new Shore())
    const {vertices:verts,shoals}=terrain(seed)
    this.pilot=new Pilot(courseFor('Stillwater/Frostwater')!,shoals,spawn)
    this.count=verts.length/6
    this.buffer=createBufferFromData(device,GfxBufferUsage.Vertex,GfxBufferFrequencyHint.Static,verts.buffer)
    this.layout=cache.createInputLayout({
      vertexAttributeDescriptors:[0,1].map(location=>({location,format:GfxFormat.F32_RGB,bufferIndex:0,bufferByteOffset:12*location})),
      vertexBufferDescriptors:[{byteStride:24,frequency:GfxVertexBufferFrequency.PerVertex}],
      indexBufferFormat:null,
    })
  }

  render(device:GfxDevice, input:ViewerRenderInput) {
    const h=this.helper, cam=input.camera, eye=cam.worldMatrix
    const template=h.pushTemplateRenderInst()
    template.setBindingLayouts([{numSamplers:0,numUniformBuffers:1}])
    for(const mode of [0,1,-1]) {
      const inst=h.renderInstManager.newRenderInst()
      const data=inst.allocateUniformBufferF32(0,20)
      if(mode===0) {
        inst.setGfxProgram(this.water)
        inst.setVertexInput(null,null,null)
        inst.setMegaStateFlags(fullscreenMegaState)
        inst.setDrawCount(3)
        fillMatrix4x4(data,0,mat4.invert(mat4.create(),cam.clipFromWorldMatrix))
        fillVec4(data,16,eye[12],eye[13],eye[14],input.time*.001)
      } else {
        inst.setGfxProgram(this.shore)
        inst.setVertexInput(this.layout,[{buffer:this.buffer,byteOffset:0}],null)
        inst.setDrawCount(this.count)
        fillMatrix4x4(data,0,cam.clipFromWorldMatrix)
        fillVec4(data,16,eye[12]/units,eye[13]/units,eye[14]/units,mode)
      }
      this.list.submitRenderInst(inst)
    }
    h.renderInstManager.popTemplate()
    const graph=h.renderGraph.newGraphBuilder()
    const target=(slot:Slot,name:string)=>graph.createRenderTargetID(makeBackbufferDescSimple(slot,input,standardFullClearRenderPassDescriptor),name)
    const color=target(Slot.Color0,'Lake'), depth=target(Slot.DepthStencil,'Depth')
    graph.pushPass(pass=>{
      pass.setDebugName('Frostwater')
      pass.attachRenderTargetID(Slot.Color0,color)
      pass.attachRenderTargetID(Slot.DepthStencil,depth)
      pass.exec(renderer=>this.list.drawOnPassRenderer(h.renderCache,renderer))
    })
    h.debugDraw.beginFrame(cam.projectionMatrix,cam.viewMatrix,input.backbufferWidth,input.backbufferHeight)
    this.details(input.time/1000)
    h.debugDraw.pushPasses(graph,color,depth)
    h.antialiasingSupport.pushPasses(graph,input,color)
    graph.resolveRenderTargetToExternalTexture(color,input.onscreenTexture)
    h.prepareToRender()
    graph.execute()
  }

  private details(time:number) {
    const draw=this.helper.debugDraw, route=this.pilot.voyage
    const solid={flags:0}, gold=tint(0xffbb55ff), green=tint(0x68e2cbff)
    if(this.pilot.trails) for(const [key,track] of route.tracks) {
      const color=route.visited.has(key)?green:gold
      for(let d=4;d<track.length;d+=7) {
        const pos=track.at(d)
        vec3.scale(pos,pos,units)
        pos[0]+=155
        pos[1]+=12+3*Math.sin(time*2+d)
        draw.drawDiscSolidN(pos,[0,0,1],13,color,8,solid)
        draw.drawLine(pos,[pos[0],pos[1]+31,pos[2]],White,White,solid)
      }
      if(this.pilot.editing) {
        for(let i=1;i<track.points.length;i++)
          draw.drawLine(vec3.scale(vec3.create(),track.points[i-1],units),vec3.scale(vec3.create(),track.points[i],units),color)
      }
    }
    const boat=this.pilot.pose
    if(!this.pilot.editing) {
      const at=(x:number,y:number,z:number)=>vec3.transformMat4(vec3.create(),[x,y,z],boat)
      draw.drawTriSolidP(at(-40,-81,0),at(40,-81,0),at(0,-78,-330),tint(0xf1753eff),solid)
      draw.drawTriSolidP(at(-8,-80,0),at(8,-80,0),at(0,-77,-320),tint(0xffce7cff),solid)
      if(this.pilot.inVR) {
        const label=mat4.translate(mat4.create(),boat,[0,-44,-255])
        mat4.scale(label,label,[.22,.22,.22])
        draw.drawWorldTextMtx(this.pilot.prompt||route.to,label,White,{fontSize:32,textAlign:'center'})
      }
    }
    // Flight paths are world-space and use scene time so both eyes agree.
    for(let i=0;i<7;i++) {
      const x=((time*240+320*i)%7200)-3600, y=1250+100*Math.sin(i)+55*i
      const z=-6000-240*i
      for(const s of [-1,1]) draw.drawTriSolidP([x,y,z],[x+s*85,y+30*Math.sin(time*4+i),z+24],[x+s*18,y+6,z+30],tint(0x354054ff),solid)
    }
    if(boat[14]<-5000 && boat[14]>-8200) {
      const side=boat[12]<0?-1:1
      for(let i=0;i<4;i++) {
        const t=(time*.6+i*.22)%1
        const x=side*(950+300*t), y=190*Math.sin(t*Math.PI), z=-7000-i*120
        draw.drawTriSolidP([x,y,z],[x+side*84,y+22,z],[x+side*18,y+44,z],gold,solid)
        draw.drawTriSolidP([x,y,z],[x-side*30,y+40,z],[x-side*33,y-8,z],tint(0xf67847ff),solid)
      }
    }
    if(boat[14]<-10300 && boat[14]>-16200) {
      for(let i=0;i<34;i++) {
        const p:vec3=[1200*Math.sin(i*23+time*.2),110+95*Math.sin(time+i),-12400-i*130]
        draw.drawDiscSolidN(p,[0,0,1],6+4*Math.sin(i+time*3),gold,6,solid)
      }
    }
  }
  destroy(device:GfxDevice) { device.destroyBuffer(this.buffer); this.helper.destroy() }
}

export const sceneGroup:SceneGroup={
  id:'Stillwater',name:'Stillwater',
  sceneDescs:[{
    id:'Frostwater', name:'Frostwater Lake',
    async createScene(device) {
      const seed=Number(new URLSearchParams(location.search).get('seed')??44)
      return new Lake(device,seed)
    }
  }]
}
