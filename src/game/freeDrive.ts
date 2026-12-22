import { mat4 } from 'gl-matrix'

export type Shoal = { x:number, z:number, rx:number, rz:number }
export class FreeDrive {
  pose: mat4
  blocked=false
  constructor(start: mat4, private shoals: Shoal[], private scale=100) {
    this.pose=mat4.clone(start)
  }
  private clear(x:number,z:number) {
    if (Math.abs(x)>18 || z>22 || z < -177) return false
    return !this.shoals.some(s=> ((x-s.x)/(s.rx+.55))**2+((z-s.z)/(s.rz+.55))**2<1)
  }
  advance(metres:number,lean:number,dt:number) {
    // Ignore ordinary rowing sway. Allow pivoting even when stopped at shore.
    const turn=Math.sign(lean)*Math.min(1,Math.max(0,(Math.abs(lean)-.045)/.11))
    mat4.rotateY(this.pose,this.pose,-turn*.82*Math.min(dt,.1))
    const x=this.pose[12]/this.scale,z=this.pose[14]/this.scale
    const dx=-this.pose[8]*metres, dz=-this.pose[10]*metres
    this.blocked=false
    if(this.clear(x+dx,z+dz)) {
      this.pose[12]+=dx*this.scale
      this.pose[14]+=dz*this.scale
    } else {
      this.blocked=true
      if(this.clear(x+dx,z)) this.pose[12]+=dx*this.scale
      else if(this.clear(x,z+dz)) this.pose[14]+=dz*this.scale
    }
    return Math.hypot(this.pose[12]/this.scale-x,this.pose[14]/this.scale-z)
  }
}
