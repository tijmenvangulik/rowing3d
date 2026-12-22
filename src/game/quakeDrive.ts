import { mat4 } from 'gl-matrix'
import type { Hull } from './hull.mjs'

export class QuakeDrive {
  pose=mat4.create()
  blocked=false
  constructor(readonly world:Hull) { this.reset() }

  reset() {
    for(const [x,y,z,angle] of this.world.starts) {
      for(const dz of [24,16,8,0,32,-8,-16]) {
        if(!this.world.clear([x,y,z+dz])) continue
        mat4.fromYRotation(this.pose,angle*Math.PI/180)
        this.pose[12]=-y
        this.pose[13]=z+dz
        this.pose[14]=-x
        this.blocked=false
        return
      }
    }
    throw Error('No clear player spawn')
  }

  advance(metres:number,lean:number,dt:number,lift:number) {
    const m=this.pose
    const turn=Math.sign(lean)*Math.min(1,Math.max(0,(Math.abs(lean)-.045)/.11))
    mat4.rotateY(m,m,-turn*1.15*Math.min(dt,.1))
    const x=-m[14], y=-m[12], z=m[13]
    const up=lift*48*Math.min(dt,.1)
    const dx=m[10]*metres*32, dy=m[8]*metres*32
    for(const [a,b,c] of [[dx,dy,up],[dx,dy,0],[0,0,up],[dx,0,0],[0,dy,0]]) {
      if(!a&&!b&&!c) continue
      const next=[x+a,y+b,z+c]
      if(!this.world.line([x,y,z],next)) continue
      m[14]=-next[0]
      m[12]=-next[1]
      m[13]=next[2]
      this.blocked=false
      return Math.hypot(a,b,c)/32
    }
    this.blocked=!!(metres||lift)
    return 0
  }
}
