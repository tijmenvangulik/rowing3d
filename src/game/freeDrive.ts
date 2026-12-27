import { mat4 } from 'gl-matrix'

export type DriveSurface = (pose:mat4,x:number,z:number)=>number|undefined
export type Shoal = { x:number, z:number, rx:number, rz:number }
export class FreeDrive {
  pose: mat4
  blocked=false
  grade=0
  private shoals:Shoal[]
  private scale:number
  private surface?:DriveSurface
  constructor(start: mat4, shoals: Shoal[], scale=100, surface?:DriveSurface) {
    this.shoals=shoals
    this.scale=scale
    this.surface=surface
    this.pose=mat4.clone(start)
  }
  private clear(x:number,z:number) {
    if(this.surface) {
      const y=this.surface(this.pose,x*this.scale,z*this.scale)
      if(y===undefined) return false
      this.pose[13]=y
      return true
    }
    if (Math.abs(x)>18 || z>22 || z < -177) return false
    return !this.shoals.some(s=> ((x-s.x)/(s.rx+.55))**2+((z-s.z)/(s.rz+.55))**2<1)
  }
  advance(metres:number,lean:number,dt:number) {
    // Ignore ordinary rowing sway. Allow pivoting even when stopped at shore.
    const turn=Math.sign(lean)*Math.min(1,Math.max(0,(Math.abs(lean)-.045)/.11))
    mat4.rotateY(this.pose,this.pose,-turn*.82*Math.min(dt,.1))
    const height=this.pose[13]
    const x=this.pose[12]/this.scale,z=this.pose[14]/this.scale
    const dx=-this.pose[8]*metres, dz=-this.pose[10]*metres
    this.blocked=false
    if(!metres) return 0
    if(this.clear(x+dx,z+dz)) {
      this.pose[12]+=dx*this.scale
      this.pose[14]+=dz*this.scale
    } else {
      this.blocked=true
      if(this.clear(x+dx,z)) this.pose[12]+=dx*this.scale
      else if(this.clear(x,z+dz)) this.pose[14]+=dz*this.scale
    }
    const moved=Math.hypot(this.pose[12]/this.scale-x,this.pose[14]/this.scale-z)
    // Use accepted travel, never a speculative surface query. Smooth over
    // about a metre and discard steps between floors and blocked motion.
    const rise=(this.pose[13]-height)/this.scale
    if(this.blocked || !moved || Math.abs(rise)>moved) this.grade=0
    else this.grade+=(rise/moved-this.grade)*-Math.expm1(-moved)
    return moved
  }
}
