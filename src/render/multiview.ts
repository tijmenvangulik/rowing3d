import { DeviceProgram } from '../noclip/Program'
import { GfxCompareMode, GfxFormat, GfxMipFilterMode, GfxSamplerFormatKind, GfxTexFilterMode,
  GfxTextureDimension, GfxWrapMode, makeTextureDescriptor2D, type GfxRenderPass,
  type GfxTexture, type GfxVendorInfo } from '../noclip/gfx/platform/GfxPlatform'
import type { GfxRenderHelper } from '../noclip/gfx/render/GfxRenderHelper'

export interface OculusMultiview {
  framebufferTextureMultisampleMultiviewOVR(target:number,attachment:number,texture:WebGLTexture,
    level:number,samples:number,baseViewIndex:number,numViews:number):void
}

// WebGL cannot blit a resolved layer into a multisampled draw framebuffer.
// Draw the resolved color and depth into the eye pass so that markers and
// cockpit edges retain their own 4x coverage and terrain still hides markers.
class CopyEye extends DeviceProgram {
  override vert=`
void main(){
  gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
}`
  constructor(view:number) {
    super()
    this.frag=`
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray u_Color;
uniform sampler2DArray u_Depth;
void main(){
  ivec3 p=ivec3(ivec2(gl_FragCoord.xy),${view});
  gl_FragColor=texelFetch(u_Color,p,0);
  gl_FragDepth=texelFetch(u_Depth,p,0).r;
}`
  }
}


// WebGL requires the extension immediately after #version. The shader
// preprocessor has already inserted the version and precision declarations.
export function stereoProgram(program:DeviceProgram,vendor:GfxVendorInfo) {
  program.setDefineBool('LAKE_STEREO',true)
  program.ensurePreprocessed(vendor)
  const header=vendor.glslVersion+'\n#extension GL_OVR_multiview2 : require'
  program.preprocessedVert=program.preprocessedVert.replace(vendor.glslVersion,header+'\nlayout(num_views=2) in;')
  program.preprocessedFrag=program.preprocessedFrag.replace(vendor.glslVersion,header)
  return program
}

// Render the native world once into two array layers. Separate read FBOs
// expose one color/depth pair at a time to the existing marker and FXAA passes.
export class StereoLake {
  private target=this.gl.createFramebuffer()
  private layers=this.msaa?[]:[this.gl.createFramebuffer(),this.gl.createFramebuffer()]
  private color=this.array(GfxFormat.U8_RGBA_RT)
  private depth=this.array(GfxFormat.D24)
  private copies=this.msaa?[this.copyEye(0),this.copyEye(1)]:[]
  constructor(private gl:WebGL2RenderingContext,readonly width:number,readonly height:number,
    private helper:GfxRenderHelper,readonly msaa?:OculusMultiview) {}

  private array(format:GfxFormat) {
    // The WebGL extension needs the backing handle of the renderer texture.
    return this.helper.device.createTexture({...makeTextureDescriptor2D(format,this.width,this.height,1),
      dimension:GfxTextureDimension.n2DArray,depthOrArrayLayers:2}) as GfxTexture & {gl_texture:WebGLTexture}
  }

  private copyEye(view:number) {
    const cache=this.helper.renderCache
    const draw=this.helper.renderInstManager.newRenderInst()
    const dimension=GfxTextureDimension.n2DArray
    const gfxSampler=cache.createSampler({wrapS:GfxWrapMode.Clamp,wrapT:GfxWrapMode.Clamp,
      minFilter:GfxTexFilterMode.Point,magFilter:GfxTexFilterMode.Point,mipFilter:GfxMipFilterMode.Nearest})
    draw.setBindingLayouts([{numSamplers:2,numUniformBuffers:0,samplerEntries:[
      {dimension,formatKind:GfxSamplerFormatKind.Float},{dimension,formatKind:GfxSamplerFormatKind.Depth},
    ]}])
    draw.setUniformBuffer(this.helper.uniformBuffer)
    draw.setSamplerBindings(0,[{gfxTexture:this.color,gfxSampler},{gfxTexture:this.depth,gfxSampler}])
    draw.setMegaStateFlags({depthWrite:true,depthCompare:GfxCompareMode.GreaterEqual})
    draw.setGfxProgram(cache.createProgram(new CopyEye(view)))
    draw.setAllowSkippingIfPipelineNotReady(false)
    draw.setDrawCount(3)
    return draw
  }

  initialize(ext:OVR_multiview2) {
    const gl=this.gl
    const previous=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING)
    try {
      for(const [tex,point] of [
        [this.color.gl_texture,gl.COLOR_ATTACHMENT0],
        [this.depth.gl_texture,gl.DEPTH_ATTACHMENT],
      ] as const) {
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,this.target)
        if(this.msaa) {
          this.msaa.framebufferTextureMultisampleMultiviewOVR(gl.DRAW_FRAMEBUFFER,point,tex,0,4,0,2)
          continue
        }
        ext.framebufferTextureMultiviewOVR(gl.DRAW_FRAMEBUFFER,point,tex,0,0,2)
        this.layers.forEach((fb,i)=>{
          gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb)
          gl.framebufferTextureLayer(gl.DRAW_FRAMEBUFFER,point,tex,0,i)
        })
      }
      return [this.target,...this.layers].every(fb=>{
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb)
        return gl.checkFramebufferStatus(gl.DRAW_FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
      })
    } finally {
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,previous)
    }
  }

  resolve(view:number,renderer:GfxRenderPass,draw:()=>void) {
    const gl=this.gl,w=this.width,h=this.height
    // The enclosing full-clear pass has enabled all color/depth writes
    // and disabled scissoring. Restore its bindings before drawing overlays.
    if(view===0) {
      const out=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING)
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,this.target)
      try {
        gl.clearBufferfv(gl.COLOR,0,[0,0,0,1])
        gl.clearBufferfv(gl.DEPTH,0,[0])
        draw()
      } finally { gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,out) }
    }
    if(this.msaa) {
      this.copies[view].drawOnPass(this.helper.renderCache,renderer)
      return
    }
    const read=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING)
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,this.layers[view])
    gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST)
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,read)
  }

  destroy() {
    for(const fb of [this.target,...this.layers]) this.gl.deleteFramebuffer(fb)
    this.helper.device.destroyTexture(this.color)
    this.helper.device.destroyTexture(this.depth)
  }
}
