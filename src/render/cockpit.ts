import { mat4 } from 'gl-matrix'
import { DeviceProgram } from '../noclip/Program'
import { GfxShaderLibrary } from '../noclip/gfx/helpers/GfxShaderLibrary'
import { createBufferFromData } from '../noclip/gfx/helpers/BufferHelpers'
import { fillMatrix4x4 } from '../noclip/gfx/helpers/UniformBufferHelpers'
import { GfxBufferFrequencyHint, GfxBufferUsage, GfxDevice, GfxFormat, GfxMipFilterMode,
  GfxRenderTarget, GfxTexFilterMode, GfxTexture, GfxVertexBufferFrequency, GfxWrapMode,
  makeTextureDescriptor2D } from '../noclip/gfx/platform/GfxPlatform'
import { makeBackbufferDescSimple, standardFullClearRenderPassDescriptor } from '../noclip/gfx/helpers/RenderGraphHelpers'
import { GfxRenderHelper } from '../noclip/gfx/render/GfxRenderHelper'
import { GfxrAttachmentSlot as Slot, GfxrRenderTargetDescription } from '../noclip/gfx/render/GfxRenderGraph'
import { GfxRenderCache } from '../noclip/gfx/render/GfxRenderCache'
import { GfxRenderDynamicUniformBuffer } from '../noclip/gfx/render/GfxRenderDynamicUniformBuffer'
import { GfxRenderInst } from '../noclip/gfx/render/GfxRenderInstManager'
import type { SceneGfx, ViewerRenderInput } from '../noclip/viewer'
import type { Tuning } from '../tuning'
import type { Seat } from '../xr/session'
import type { Rowing } from '../game/rowing'
import { gridWidth, gridHeight } from './mapGrid'
import { skiff } from './skiff'

class SkiffProgram extends DeviceProgram {
  override both=GfxShaderLibrary.MatrixLibrary+`
layout(std140) uniform ub_Seat { Mat4x4 u_ClipFromSeat; Mat4x4 u_Left; Mat4x4 u_Right; };
uniform sampler2D u_Dash;
`
  override vert=`
out vec3 v_Color;
out vec2 v_UV;
layout(location=0) in vec3 a_Position;
layout(location=1) in vec3 a_Color;
layout(location=2) in vec2 a_UV;
void main() {
  vec4 p=vec4(a_Position,1.);
  if(a_UV.x==2.) p=UnpackMatrix(u_Left)*p;
  if(a_UV.x==3.) p=UnpackMatrix(u_Right)*p;
  gl_Position=UnpackMatrix(u_ClipFromSeat)*p;
  // Infinite reversed depth with a 4 cm near plane, independent of map scale.
  gl_Position.z=.04;
  v_Color=a_Color;
  v_UV=a_UV;
}`
  override frag=`
in vec3 v_Color;
in vec2 v_UV;
void main() {
  // Filter the projected pixel footprint on the tilted instrument panel.
  vec2 dx=dFdx(v_UV)*.25, dy=dFdy(v_UV)*.25;
  if(v_Color.r<0.) {
    gl_FragColor=.25*(
      textureLod(SAMPLER_2D(u_Dash),v_UV-dx-dy,0.)+
      textureLod(SAMPLER_2D(u_Dash),v_UV+dx-dy,0.)+
      textureLod(SAMPLER_2D(u_Dash),v_UV-dx+dy,0.)+
      textureLod(SAMPLER_2D(u_Dash),v_UV+dx+dy,0.));
  } else gl_FragColor=vec4(v_Color,1.);
}`
}

const width=840,height=300

export class Cockpit {
  private cache=new GfxRenderCache(this.device)
  private uniforms=new GfxRenderDynamicUniformBuffer(this.device)
  private draw=new GfxRenderInst()
  private texture=this.device.createTexture(makeTextureDescriptor2D(GfxFormat.U8_RGBA_NORM,width,height,1))
  private buffer
  private gridTexture?:GfxTexture
  private sampler
  private hullCount:number
  private grid=false
  private target?:GfxTexture
  private color:GfxRenderTarget
  private depth:GfxRenderTarget
  private depthTexture:GfxTexture
  private ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true})!

  constructor(private device:GfxDevice) {
    const vertices=skiff()
    this.buffer=createBufferFromData(device,GfxBufferUsage.Vertex,GfxBufferFrequencyHint.Static,vertices.buffer)
    const layout=this.cache.createInputLayout({
      vertexAttributeDescriptors:[GfxFormat.F32_RGB,GfxFormat.F32_RGB,GfxFormat.F32_RG]
        .map((format,location)=>({location,format,bufferIndex:0,bufferByteOffset:12*location})),
      vertexBufferDescriptors:[{byteStride:32,frequency:GfxVertexBufferFrequency.PerVertex}],
      indexBufferFormat:null,
    })
    const sampler=this.sampler=this.cache.createSampler({
      minFilter:GfxTexFilterMode.Bilinear,magFilter:GfxTexFilterMode.Bilinear,
      mipFilter:GfxMipFilterMode.Nearest,wrapS:GfxWrapMode.Clamp,wrapT:GfxWrapMode.Clamp,
    })
    this.draw.setUniformBuffer(this.uniforms)
    this.draw.setBindingLayouts([{numSamplers:1,numUniformBuffers:1}])
    this.draw.setGfxProgram(this.cache.createProgram(new SkiffProgram()))
    this.draw.setSamplerBindings(0,[{gfxTexture:this.texture,gfxSampler:sampler}])
    this.draw.setVertexInput(layout,[{buffer:this.buffer,byteOffset:0}],null)
    this.hullCount=vertices.length/8-6
    this.draw.setDrawCount(this.hullCount)
    this.draw.setAllowSkippingIfPipelineNotReady(false)
    this.ctx.canvas.width=width
    this.ctx.canvas.height=height
  }

  private displayGrid(enabled:boolean) {
    if(this.grid===enabled) return
    this.grid=enabled
    if(enabled) this.gridTexture??=this.device.createTexture(makeTextureDescriptor2D(GfxFormat.U8_RGBA_NORM,gridWidth,gridHeight,1))
    this.ctx.canvas.width=enabled?gridWidth:width
    this.ctx.canvas.height=enabled?gridHeight:height
    this.draw.setSamplerBindings(0,[{gfxTexture:enabled?this.gridTexture!:this.texture,gfxSampler:this.sampler}])
    this.draw.setDrawCount(enabled?6:this.hullCount,enabled?this.hullCount:0)
  }

  private rideFrame=''
  private settingsFrame=''
  showSettings(tuning:Tuning) {
    const key=tuning.frameKey
    if(this.settingsFrame===key) return
    this.rideFrame=''
    this.settingsFrame=key
    this.displayGrid(tuning.showGrid)
    tuning.draw(this.ctx)
    this.upload()
  }

  update(rowing:Rowing,prompt:string,map?:HTMLCanvasElement,mapChanged=false) {
    const speed=rowing.speed.toFixed(1),distance=rowing.distance.toFixed(0)
    const key=[speed,distance,rowing.spm,rowing.strokes,!!map,prompt].join('/')
    if(!mapChanged && key===this.rideFrame) return
    this.displayGrid(false)
    this.rideFrame=key
    const c=this.ctx
    c.fillStyle='#081d29'
    c.fillRect(0,0,width,height)
    c.textAlign='center'
    if(map) c.drawImage(map,6,3,350,225)
    c.fillStyle='#285064'
    c.fillRect(360,12,3,207)
    c.fillRect(600,12,3,207)
    c.fillRect(380,113,440,3)
    c.fillRect(14,230,812,3)
    function metric(x:number,y:number,label:string,value:string) {
      c.fillStyle='#70e7ce'
      c.font='bold 29px sans-serif'
      c.fillText(label,x,y)
      c.fillStyle='#fff7df'
      c.font='bold 64px sans-serif'
      c.fillText(value,x,y+63,210)
    }
    metric(480,35,'M/S',speed)
    metric(720,35,'METRES',distance)
    metric(480,147,'SPM',String(rowing.spm))
    metric(720,147,'STROKES',String(rowing.strokes))
    c.fillStyle='#ffbd68'
    const lines=prompt.split(/ +\/ +/)
    c.font='bold 40px sans-serif'
    lines.forEach((line,i)=>c.fillText(line,(i+.5)*width/lines.length,281,width/lines.length-20))
    this.settingsFrame=''
    this.upload()
  }

  private upload() {
    const pixels=this.ctx.getImageData(0,0,this.ctx.canvas.width,this.ctx.canvas.height)
    this.device.uploadTextureData(this.grid?this.gridTexture!:this.texture,0,[new Uint8Array(pixels.data.buffer)])
  }

  private desktopTarget?:GfxTexture
  private desktopClip=mat4.create()
  private width=0
  private height=0

  // The desktop backbuffer has no depth attachment. Use the same texture
  // path as XR, with a wider cockpit lens to leave room for the controls.
  desktop(input:ViewerRenderInput,renderScene:SceneGfx['render']) {
    const {onscreenTexture,backbufferWidth:w,backbufferHeight:h}=input
    if(!this.desktopTarget || w!==this.width || h!==this.height) {
      if(this.desktopTarget) this.device.destroyTexture(this.desktopTarget)
      this.desktopTarget=this.device.createTexture(makeTextureDescriptor2D(GfxFormat.U8_RGBA_RT,w,h,1))
      this.width=w
      this.height=h
      mat4.perspective(this.desktopClip,Math.PI*.47,w/h,.04,10)
      mat4.rotateX(this.desktopClip,this.desktopClip,.055)
    }
    input.onscreenTexture=this.desktopTarget
    try {
      renderScene(this.device,input)
      this.render(input,this.desktopClip)
    } finally {
      input.onscreenTexture=onscreenTexture
    }
    this.device.copySubTexture2D(onscreenTexture,0,0,this.desktopTarget,0,0)
  }

  solo=false
  eyeDraws=0
  filteredDraws=0

  // Insert the cockpit after the scene and trails, before the scene's FXAA.
  // Keep a separate depth buffer so the hull never clips into the terrain.
  attach(scene:SceneGfx,seat:Seat,editing:()=>boolean) {
    const helper='renderHelper' in scene?scene.renderHelper:'helper' in scene?scene.helper:null
    let eye:ViewerRenderInput|undefined
    let clip:mat4
    let scheduled=false
    const helpers='rightHelper' in scene?[helper,scene.rightHelper]:[helper]
    for(const target of helpers) {
      if(!(target instanceof GfxRenderHelper)) continue
      const aa=target.antialiasingSupport
      const finish=aa.pushPasses.bind(aa)
      aa.pushPasses=(builder,frame,color)=>{
        if(eye && !scheduled && frame===eye) {
          scheduled=true
          const depth=new GfxrRenderTargetDescription(GfxFormat.D24)
          depth.copyDimensions(builder.getRenderTargetDescription(color))
          depth.clearDepth=0
          const id=builder.createRenderTargetID(depth,'Cockpit depth')
          builder.pushPass(pass=>{
            pass.setDebugName('Cockpit')
            pass.attachRenderTargetID(Slot.Color0,color)
            pass.attachRenderTargetID(Slot.DepthStencil,id)
            pass.exec(renderer=>{
              this.prepare(clip,seat.grips)
              this.draw.drawOnPass(this.cache,renderer)
              this.eyeDraws++
              if(frame.antialiasingMode!==0) this.filteredDraws++
            })
          })
        }
        finish(builder,frame,color)
      }
    }
    const render=scene.render.bind(scene)
    scene.render=(device,input)=>{
      if(editing()) return render(device,input)
      const camera=seat.cameras.find(c=>c===input.camera)
      if(!camera) return this.desktop(input,render)
      clip=camera.clipFromSeat
      scheduled=false
      eye=input
      try {
        if(this.solo && helper instanceof GfxRenderHelper) {
          // Keep the real cockpit pass, resolution and AA. Omit only scene work.
          const graph=helper.renderGraph.newGraphBuilder()
          const desc=makeBackbufferDescSimple(Slot.Color0,input,standardFullClearRenderPassDescriptor)
          desc.clearColor={r:.15,g:.23,b:.29,a:1}
          const color=graph.createRenderTargetID(desc,'Cockpit test')
          helper.antialiasingSupport.pushPasses(graph,input,color)
          graph.resolveRenderTargetToExternalTexture(color,input.onscreenTexture)
          helper.prepareToRender()
          graph.execute()
        } else render(device,input)
        // Some upstream scenes resolve directly without an AA stage.
        if(eye && !scheduled) {
          this.render(input,clip,seat.grips)
          this.eyeDraws++
        }
      } finally {eye=undefined}
    }
  }

  private render(input:ViewerRenderInput,clipFromSeat:mat4,grips?:Seat['grips']) {
    const {onscreenTexture,backbufferWidth:w,backbufferHeight:h}=input
    if(this.target!==onscreenTexture) {
      this.releaseTargets()
      this.target=onscreenTexture
      this.color=this.device.createRenderTargetFromTexture(onscreenTexture)
      this.depthTexture=this.device.createTexture(makeTextureDescriptor2D(GfxFormat.D24_S8,w,h,1))
      this.depth=this.device.createRenderTargetFromTexture(this.depthTexture)
    }
    this.prepare(clipFromSeat,grips)
    const attachment={view:{level:0,z:0},resolveTo:null,resolveView:null,store:true}
    const pass=this.device.createRenderPass({
      colorAttachments:[{...attachment,renderTarget:this.color,clearColor:'load'}],
      depthStencilAttachment:{...attachment,renderTarget:this.depth,clearDepth:0,clearStencil:0,store:false},
      occlusionQueryPool:null,
    })
    pass.setViewport(0,0,w,h)
    this.draw.drawOnPass(this.cache,pass)
    this.device.submitPass(pass)
  }

  private prepare(clipFromSeat:mat4,grips?:Seat['grips']) {
    const uniforms=this.draw.allocateUniformBufferF32(0,48)
    fillMatrix4x4(uniforms,0,clipFromSeat)
    if(grips) {
      fillMatrix4x4(uniforms,16,grips.left)
      fillMatrix4x4(uniforms,32,grips.right)
    } else uniforms.fill(0,16,48)
    this.cache.prepareToRender()
    this.uniforms.prepareToRender()
  }

  private releaseTargets() {
    if(!this.target) return
    this.device.destroyRenderTarget(this.color)
    this.device.destroyRenderTarget(this.depth)
    this.device.destroyTexture(this.depthTexture)
  }

  destroy() {
    this.releaseTargets()
    if(this.desktopTarget) this.device.destroyTexture(this.desktopTarget)
    this.cache.destroy()
    this.uniforms.destroy()
    if(this.gridTexture) this.device.destroyTexture(this.gridTexture)
    this.device.destroyTexture(this.texture)
    this.device.destroyBuffer(this.buffer)
  }
}
