import type { DebugDraw } from '../noclip/gfx/helpers/DebugDraw'
import { GfxrRenderGraphImpl, type GfxrRenderTargetID } from '../noclip/gfx/render/GfxRenderGraph'
import { IdTech2Renderer } from '../noclip/Common/IdTech2/Render'
import type { SceneGfx, ViewerRenderInput } from '../noclip/viewer'
import { colorNewFromRGBA8 as tint, White } from '../noclip/Color'
import type { Pilot } from '../game/pilot'
import type { Hull } from '../game/hull.mjs'
import type { Track } from '../game/course'
import { vec3 } from 'gl-matrix'

const fresh=tint(0xffbf53ff), explored=tint(0x48e3d1ff)
const solid={flags:0}
const markers=new WeakMap<Track,vec3[]>()

function positions(track:Track,world:Hull|undefined,floating:boolean,scale:number,avoid:number[]=[]) {
  const cached=markers.get(track)
  if(cached) return cached
  const result:vec3[]=[]
  const count=Math.max(1,Math.round(track.length/(world?4:7)))
  for(let i=0;i<count;i++) {
    const d=(i+.5)*track.length/count
    const p=track.at(d)
    const dir=vec3.sub(vec3.create(),track.at(d+.25),track.at(d-.25))
    const length=Math.hypot(dir[0],dir[2])
    if(!length) continue
    // Test the marker itself. A safe centerline may be next to a pool or a ledge.
    for(const offset of world?[.45,-.45,.22,-.22,0]:[1.55]) {
      const x=(p[0]-dir[2]*offset/length)*scale
      const z=(p[2]+dir[0]*offset/length)*scale
      let y=.12*scale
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
  const eye=input.camera.worldMatrix
  for(const [key,track] of v.tracks) {
    if(c.turns && !c.paths?.[key]) continue
    const [from,to]=key.split('>')
    const color=v.explored(from,to)?explored:fresh
    const floating=c.float?.includes(key)??false
    for(const anchor of positions(track,world,floating,scale,c.avoidTextures)) {
      vec3.copy(pos,anchor)
      if(!world||floating) pos[1]+=.03*scale*Math.sin(input.time*.002+pos[2])
      vec3.set(normal,eye[12]-pos[0],0,eye[14]-pos[2])
      if(vec3.length(normal)<.2*scale) continue
      vec3.normalize(normal,normal)
      draw.drawDiscSolidN(pos,normal,.125*scale,color,10,solid)
      draw.drawLine(pos,[pos[0],pos[1]+.31*scale,pos[2]],White,White,solid)
    }
  }
}

// The upstream IdTech2 scene owns the render graph. Add a per-eye pass
// between its main pass and antialiasing, using the scene's depth buffer.
export function attachTrails(scene:SceneGfx,pilot:Pilot,input:ViewerRenderInput,world?:Hull) {
  if(!(scene instanceof IdTech2Renderer)) return
  const {renderGraph,antialiasingSupport,debugDraw}=scene.renderHelper
  if(!(renderGraph instanceof GfxrRenderGraphImpl)) return
  let depth:GfxrRenderTargetID|undefined
  const create=renderGraph.createRenderTargetID.bind(renderGraph)
  renderGraph.createRenderTargetID=(desc,name)=>{
    const target=create(desc,name)
    if(name==='Main Depth') depth=target
    return target
  }
  const antialias=antialiasingSupport.pushPasses.bind(antialiasingSupport)
  antialiasingSupport.pushPasses=(builder,frame,color)=>{
    if(pilot.trails && depth!==undefined) {
      debugDraw.beginFrame(input.camera.projectionMatrix,input.camera.viewMatrix,frame.backbufferWidth,frame.backbufferHeight)
      drawBuoys(debugDraw,pilot,input,world)
      debugDraw.pushPasses(builder,color,depth)
    }
    depth=undefined
    antialias(builder,frame,color)
  }
}
