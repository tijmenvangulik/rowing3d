import type { OculusMultiview } from '../render/multiview'
import { mat4, vec3 } from 'gl-matrix'
import { Camera, XRCameraController } from '../noclip/Camera'
import type { WebXRContext } from '../noclip/WebXR'
import { Motion, trackingDefaults } from '../game/motion'

// Some renderers schedule the buoy pass before setting their own clip planes.
// Use one asymmetric frustum for the entire eye, in this map's units.
export class EyeCamera extends Camera {
  eye:XREye='none'
  pair?:{cameras:EyeCamera[],gl:WebGL2RenderingContext,ext:OVR_multiview2,msaa?:OculusMultiview}
  readonly head=vec3.create()
  readonly clipFromSeat=mat4.create()
  setEye(view:XRView,units:number) {
    this.eye=view.eye
    const p=view.projectionMatrix
    // Native eye transform in metres. Map scale and voyage pose only affect the world.
    mat4.mul(this.clipFromSeat,p,view.transform.inverse.matrix)
    this.fovY=2*Math.atan(1/p[5])
    this.aspect=p[5]/p[0]
    this.near=.04*units
    this.far=50000*units
    this.left=this.near*(p[8]-1)/p[0]
    this.right=this.near*(p[8]+1)/p[0]
    this.bottom=this.near*(p[9]-1)/p[5]
    this.top=this.near*(p[9]+1)/p[5]
    this.updateProjectionMatrix()
  }

  override setClipPlanes() {
    // Keep scene depth in sync with the already scheduled trail pass.
  }
}

// Keep the tracking reference fixed to the seat, independent of turns in the course.
export class Seat extends XRCameraController {
  private space?:XRReferenceSpace
  readonly grips={left:mat4.create(),right:mat4.create()}
  boat = mat4.create()
  motion:Motion
  private msaa?:OculusMultiview
  private multiview?:OVR_multiview2|null
  constructor(private tracking=trackingDefaults,private gl?:WebGL2RenderingContext) {
    super()
    this.motion=new Motion(tracking)
  }
  worldScale = 100

  reset = () => { this.space=undefined; this.motion.reset() }

  track(context:WebXRContext) {
    const frame=context.currentFrame
    if(!this.space) {
      const initial=frame.getViewerPose(context.xrLocalSpace)
      if(!initial || initial.emulatedPosition || context.xrSession?.visibilityState!=='visible') return null
      // Calibrate at seated eye height. Looking down must not tilt the boat.
      const m=initial.transform.matrix
      const yaw=Math.atan2(m[8],m[10])
      this.space=context.xrLocalSpace.getOffsetReferenceSpace(new XRRigidTransform(
        {x:m[12],y:m[13],z:m[14]},
        {x:0,y:Math.sin(yaw/2),z:0,w:Math.cos(yaw/2)},
      ))
    }
    const pose=frame.getViewerPose(this.space)
    // Use the same seated views for the XR layer viewports and both render paths.
    if(!pose || !pose.views.length) {
      this.motion.reset()
      return null
    }
    context.views=pose.views
    return pose
  }

  sample(pose:XRViewerPose,dt:number) {
    if(pose.emulatedPosition) {
      this.motion.reset()
      return null
    }
    const m=pose.transform.matrix
    return {lean:m[12]*this.tracking.leanPercent/100, lift:Math.abs(m[9])>.25 ? -m[9] : 0, stroke:this.motion.sample(m[14],dt)}
  }

  override cameras:EyeCamera[]=[]

  override update(context:WebXRContext) {
    while(this.cameras.length<context.views.length) this.cameras.push(new EyeCamera())
    this.cameras.length=context.views.length
    // A zero transform hides a grip as soon as tracking is lost.
    for(const grip of [this.grips.left,this.grips.right]) mat4.multiplyScalar(grip,grip,0)
    if(!this.space || !this.cameras.length) return false
    if(context.xrSession?.visibilityState==='visible') for(const source of context.xrSession.inputSources) {
      if(!source.gripSpace || source.handedness==='none') continue
      const pose=context.currentFrame.getPose(source.gripSpace,this.space)
      if(pose) mat4.copy(this.grips[source.handedness],pose.transform.matrix)
    }
    for(let i=0;i<this.cameras.length;i++) {
      const camera=this.cameras[i], m=camera.worldMatrix
      // Scene renderers rebuild the projection when they set their clip planes.
      // They need the same depth convention as the desktop camera.
      camera.clipSpaceNearZ=context.device.queryVendorInfo().clipSpaceNearZ
      camera.setEye(context.views[i],this.worldScale)
      mat4.copy(m,context.views[i].transform.matrix)
      m[12]*=this.worldScale; m[13]*=this.worldScale; m[14]*=this.worldScale
      mat4.mul(m,this.boat,m)
      camera.worldMatrixUpdated()
    }
    for(const camera of this.cameras) camera.pair=undefined
    const layer=context.xrSession?.renderState.baseLayer
    if(this.gl && layer && this.cameras.length===2) {
      if(this.multiview===undefined) {
        this.multiview=this.gl.getExtension('OVR_multiview2')
        const ext=this.gl.getExtension('OCULUS_multiview')
        if(ext?.framebufferTextureMultisampleMultiviewOVR) this.msaa=ext
      }
      const a=layer.getViewport(context.views[0]),b=layer.getViewport(context.views[1])
      if(this.multiview && a && b && a.width===b.width && a.height===b.height) {
        const pair={cameras:this.cameras,gl:this.gl,ext:this.multiview,msaa:this.msaa}
        for(const camera of this.cameras) camera.pair=pair
      }
    }
    // Both eyes must see exactly the same marker orientation and visibility.
    const first=this.cameras[0].worldMatrix,last=this.cameras[this.cameras.length-1].worldMatrix
    for(const eye of this.cameras) for(let i=0;i<3;i++) eye.head[i]=(first[12+i]+last[12+i])*.5
    return true
  }
}
