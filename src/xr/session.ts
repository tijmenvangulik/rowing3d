import { mat4, vec3 } from 'gl-matrix'
import { XRCameraController } from '../noclip/Camera'
import type { WebXRContext, WebXRInputManager } from '../noclip/WebXR'
import { Motion } from '../game/motion'

// Keep the tracking reference fixed to the seat, independent of turns in the course.
export class Seat extends XRCameraController {
  origin?: mat4
  boat = mat4.create()
  motion = new Motion()
  worldScale = 100

  reset = () => { this.origin=undefined; this.motion.reset() }

  sample(context: WebXRContext,dt:number) {
    const pose=context.currentFrame.getViewerPose(context.xrLocalSpace)
    if(!pose || pose.emulatedPosition || context.xrSession?.visibilityState!=='visible') {
      this.motion.reset()
      return null
    }
    const m=pose.transform.matrix
    if(!this.origin) {
      const yaw=Math.atan2(m[8],m[10])
      this.origin=mat4.fromYRotation(mat4.create(),-yaw)
      mat4.translate(this.origin,this.origin,[-m[12],-m[13],-m[14]])
    }
    const p=vec3.transformMat4(vec3.create(),[m[12],m[13],m[14]],this.origin)
    return {lean:p[0], lift:Math.abs(m[9])>.25 ? -m[9] : 0, stroke:this.motion.sample(p[2],dt)}
  }

  override update(context:WebXRContext,input:WebXRInputManager) {
    super.update(context,input)
    if(!this.origin) return false
    for(let i=0;i<this.cameras.length;i++) {
      const camera=this.cameras[i], m=camera.worldMatrix
      mat4.mul(m,this.origin,context.views[i].transform.matrix)
      m[12]*=this.worldScale; m[13]*=this.worldScale; m[14]*=this.worldScale
      mat4.mul(m,this.boat,m)
      camera.worldMatrixUpdated()
    }
    return true
  }
}
