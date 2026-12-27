import type { DebugDraw } from '../noclip/gfx/helpers/DebugDraw'
import { GfxrRenderGraphImpl, GfxrRenderTargetDescription, type GfxrRenderTargetID } from '../noclip/gfx/render/GfxRenderGraph'
import { GfxRenderHelper } from '../noclip/gfx/render/GfxRenderHelper'
import type { SceneGfx, ViewerRenderInput } from '../noclip/viewer'
import { colorNewFromRGBA8 as tint, White } from '../noclip/Color'
import type { Pilot } from '../game/pilot'
import type { Hull } from '../game/hull.mjs'
import type { Track } from '../game/course'
import { vec3 } from 'gl-matrix'
import { EyeCamera } from '../xr/session'

const fresh=tint(0xffbf53ff), explored=tint(0x48e3d1ff)
const crossing=tint(0x98e8ffff)
const solid={flags:0}
const markers=new WeakMap<Track,vec3[]>()

function positions(track:Track,world:Hull|undefined,floating:boolean,scale:number,avoid:number[]=[],narrow=false) {
  const cached=markers.get(track)
  if(cached) return cached
  const result:vec3[]=[]
  const count=Math.max(1,Math.round(track.length/(world || narrow ? 4 : 7)))
  for(let i=0;i<count;i++) {
    const d=(i+.5)*track.length/count
    const p=track.at(d)
    const dir=vec3.sub(vec3.create(),track.at(d+.25),track.at(d-.25))
    const length=Math.hypot(dir[0],dir[2])
    if(!length) continue
    // Test the marker itself. A safe centerline may be next to a pool or a ledge.
    for(const offset of world?[.45,-.45,.22,-.22,0]:[narrow ? .38 : 1.55]) {
      const x=(p[0]-dir[2]*offset/length)*scale
      const z=(p[2]+dir[0]*offset/length)*scale
      let y=.12*scale
      if(!world && floating) y=(p[1]-.98)*scale
      if(world) {
        const eye=p[1]*scale
        const layer=world.surfaces(-z,-x).find(s=>s.floor<=eye && eye<s.ceiling)
        if(!floating && (!layer || avoid.includes(layer.texture) || Math.abs(eye-layer.floor-46)>15)) continue
        y=(floating ? eye-46 : layer!.floor)+.16*scale
      }
      result.push(vec3.fromValues(x,y,z))
      break
    }
  }
  markers.set(track,result)
  return result
}

function drawBuoys(draw:DebugDraw,pilot:Pilot,input:ViewerRenderInput,world?:Hull) {
  const v=pilot.voyage,c=v.course
  const scale=c.units??100
  const normal=vec3.create(),pos=vec3.create()
  const camera=input.camera
  const head=camera instanceof EyeCamera?camera.head:camera.worldMatrix.slice(12,15)
  for(const {key,from,to,track} of v.trails) {
    const exit=c.portals?.[to]
    const color=exit?crossing:v.explored(from,to)?explored:fresh
    if(exit) {
      const end=track.at(track.length),before=track.at(track.length-1)
      const dx=end[0]-before[0],dz=end[2]-before[2]
      const width=1.25/Math.max(.01,Math.hypot(dx,dz))
      const rim=(angle:number):vec3=>vec3.fromValues(
        (end[0]+width*dz*Math.cos(angle))*scale,
        (end[1]+1.25*Math.sin(angle))*scale,
        (end[2]-width*dx*Math.cos(angle))*scale)
      for(let i=0;i<32;i++) draw.drawLine(rim(i*Math.PI/16),rim((i+1)*Math.PI/16),crossing,White,solid)
    }
    const floating=c.float?.includes(key)??false
    for(const anchor of positions(track,world,floating,scale,c.avoidTextures,!!exit || c.map==='lantern' || c.map==='manor')) {
      vec3.copy(pos,anchor)
      if(!world||floating) pos[1]+=.03*scale*Math.sin(input.time*.002+pos[2])
      vec3.set(normal,head[0]-pos[0],0,head[2]-pos[2])
      if(vec3.length(normal)<.2*scale) continue
      vec3.normalize(normal,normal)
      draw.drawDiscSolidN(pos,normal,.125*scale,color,10,solid)
      draw.drawLine(pos,[pos[0],pos[1]+.31*scale,pos[2]],White,White,solid)
    }
  }
}

// The upstream scene owns the render graph. Add a per-eye pass
// between its main pass and antialiasing, using the scene's depth buffer.
export function attachTrails(scene:SceneGfx,pilot:Pilot,input:ViewerRenderInput,world?:Hull) {
  if(!('renderHelper' in scene) || !(scene.renderHelper instanceof GfxRenderHelper)) return
  const {renderGraph,antialiasingSupport,debugDraw}=scene.renderHelper
  if(!(renderGraph instanceof GfxrRenderGraphImpl)) return
  let depth:GfxrRenderTargetID|undefined
  const create=renderGraph.createRenderTargetID.bind(renderGraph)
  renderGraph.createRenderTargetID=(desc,name)=>{
    // The forest has an open canopy and no sky model behind its light shafts.
    if(name==='Main Color' && pilot.voyage.course.map==='wood')
      desc=Object.assign(new GfxrRenderTargetDescription(desc.pixelFormat),desc,{clearColor:tint(0x7ac2e8ff)})
    if(name==="Main Color" && pilot.voyage.course.map==="cabins")
      desc=Object.assign(new GfxrRenderTargetDescription(desc.pixelFormat),desc,{clearColor:tint(0xe4b176ff)})
    const target=create(desc,name)
    if(name==='Main Depth') depth=target
    return target
  }
  const trailPass:typeof antialiasingSupport.pushPasses=(builder,frame,color)=>{
    if(pilot.trails && depth!==undefined) {
      // Kingdom Hearts sets these planes after scheduling AA. Match the room depth here too.
      if(pilot.voyage.course.scene==='kh/tw00_01') input.camera.setClipPlanes(20,5000000)
      debugDraw.beginFrame(input.camera.projectionMatrix,input.camera.viewMatrix,frame.backbufferWidth,frame.backbufferHeight)
      if(import.meta.env.DEV && pilot.review) pilot.review(debugDraw)
      else drawBuoys(debugDraw,pilot,input,world)
      debugDraw.pushPasses(builder,color,depth)
    }
    depth=undefined
  }
  // Diddy Kong Racing resolves its main pass directly, without antialiasing.
  if(pilot.voyage.course.scene==='DiddyKongRacing/0') {
    const resolve=renderGraph.resolveRenderTargetToExternalTexture.bind(renderGraph)
    renderGraph.resolveRenderTargetToExternalTexture=(color,texture,view)=>{
      trailPass(renderGraph,input,color)
      resolve(color,texture,view)
    }
    return
  }
  const antialias=antialiasingSupport.pushPasses.bind(antialiasingSupport)
  antialiasingSupport.pushPasses=(builder,frame,color)=>{
    trailPass(builder,frame,color)
    antialias(builder,frame,color)
  }
}
