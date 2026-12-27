// Sample the final XR framebuffer before the browser compositor takes it.
// Read a tiny grid through a ring of pixel buffers. Never wait for the GPU.
const side=12,bytes=side*side*2*4
type Slot={buffer:WebGLBuffer,fence:WebGLSync|null,frame:number,scene:string,path:string}
type EyeEvent={frame:number,scene:string,path:string,left:number,right:number}

export class EyeCheck {
  private target=this.gl.createFramebuffer()
  private color=this.gl.createRenderbuffer()
  private pixels=new Uint8Array(bytes)
  private slots:Slot[]=[]
  private cursor=0
  private frame=0
  checked=0
  missed=0
  left=0
  right=0
  both=0
  last?:EyeEvent
  constructor(private gl:WebGL2RenderingContext){
    const out=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING)
    const rb=gl.getParameter(gl.RENDERBUFFER_BINDING)
    const pack=gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING)
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,this.target)
    gl.bindRenderbuffer(gl.RENDERBUFFER,this.color)
    gl.renderbufferStorage(gl.RENDERBUFFER,gl.RGBA8,side*2,side)
    gl.framebufferRenderbuffer(gl.DRAW_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,this.color)
    for(let i=0;i<5;i++){
      const buffer=gl.createBuffer()
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer)
      gl.bufferData(gl.PIXEL_PACK_BUFFER,bytes,gl.STREAM_READ)
      this.slots.push({buffer,fence:null,frame:0,scene:'',path:''})
    }
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pack)
    gl.bindRenderbuffer(gl.RENDERBUFFER,rb)
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,out)
  }

  private collect(slot:Slot) {
    const gl=this.gl
    if(!slot.fence)return true
    const status=gl.clientWaitSync(slot.fence,0,0)
    if(status===gl.TIMEOUT_EXPIRED)return false
    gl.deleteSync(slot.fence)
    slot.fence=null
    if(status===gl.WAIT_FAILED){this.missed++;return true}
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,slot.buffer)
    gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,this.pixels)
    let left=0,right=0
    for(let i=0;i<bytes;i+=4) {
      const peak=Math.max(this.pixels[i],this.pixels[i+1],this.pixels[i+2])
      if(i%(side*8)<side*4)left=Math.max(left,peak)
      else right=Math.max(right,peak)
    }
    this.checked++
    if(left<=4 || right<=4){
      if(left<=4 && right<=4)this.both++
      else if(left<=4)this.left++
      else this.right++
      this.last={frame:slot.frame,scene:slot.scene,path:slot.path,left,right}
    }
    return true
  }

  sample(layer:XRWebGLLayer,views:readonly XRView[],scene:string,path:string) {
    this.frame++
    const left=views.find(v=>v.eye==='left'),right=views.find(v=>v.eye==='right')
    const a=left && layer.getViewport(left),b=right && layer.getViewport(right)
    if(!a || !b || !a.width || !b.width || !a.height || !b.height || layer.antialias){
      this.missed++
      return
    }
    const gl=this.gl,slot=this.slots[this.cursor]
    const pack=gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING)
    if(!this.collect(slot)){this.missed++;return}
    const read=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING),out=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING)
    const scissor=gl.isEnabled(gl.SCISSOR_TEST)
    if(scissor)gl.disable(gl.SCISSOR_TEST)
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,layer.framebuffer)
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,this.target)
    gl.blitFramebuffer(a.x,a.y,a.x+a.width,a.y+a.height,0,0,side,side,gl.COLOR_BUFFER_BIT,gl.NEAREST)
    gl.blitFramebuffer(b.x,b.y,b.x+b.width,b.y+b.height,side,0,2*side,side,gl.COLOR_BUFFER_BIT,gl.NEAREST)
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,this.target)
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,slot.buffer)
    gl.readPixels(0,0,side*2,side,gl.RGBA,gl.UNSIGNED_BYTE,0)
    slot.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
    if(!slot.fence)this.missed++
    slot.frame=this.frame
    slot.scene=scene
    slot.path=path
    this.cursor=(this.cursor+1)%this.slots.length
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pack)
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,read)
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,out)
    if(scissor)gl.enable(gl.SCISSOR_TEST)
  }

  destroy(){
    for(const slot of this.slots){
      if(slot.fence)this.gl.deleteSync(slot.fence)
      this.gl.deleteBuffer(slot.buffer)
    }
    this.gl.deleteRenderbuffer(this.color)
    this.gl.deleteFramebuffer(this.target)
  }
}
