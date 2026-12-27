import type { Point } from './course'

// The frame is in course metres. The same centre, normal and radius drive
// the mesh and the swept crossing test in either direction.
export type Ring={x:number,z:number,dx:number,dz:number,radius:number,gold:boolean}
export function ringOn(path:Point[],fraction:number,radius:number,gold:boolean):Ring {
  const i=Math.floor(fraction*(path.length-1))
  const [x,,z]=path[i],[u,,v]=path[i+1]
  const length=Math.hypot(u-x,v-z)
  return {x,z,dx:(u-x)/length,dz:(v-z)/length,radius,gold}
}

export class Accelerator {
  private rings:Ring[]
  private last=-1
  private direction=0
  private travelled=0
  private idle=0
  chain=0
  pulse?:{x:number,z:number,gold:boolean,age:number}
  constructor(rings:Ring[]) { this.rings=rings }

  // Advance once per simulation step, independently of the number of eyes.
  advance(dt:number,x:number,z:number,u:number,v:number) {
    if(this.pulse && (this.pulse.age+=dt)>=1.6) this.pulse=undefined
    const distance=Math.hypot(u-x,v-z)
    this.travelled+=distance
    this.idle=distance<.25*dt?this.idle+dt:0
    if(this.idle>5 || this.travelled>100) this.chain=0
    if(!distance) return
    for(let i=0;i<this.rings.length;i++){
      const r=this.rings[i]
      if(i===this.last && this.travelled<12) continue
      const a=(x-r.x)*r.dx+(z-r.z)*r.dz
      const b=(u-r.x)*r.dx+(v-r.z)*r.dz
      if(!((a<0 && b>=0)||(a>0 && b<=0))) continue
      const t=a/(a-b),cx=x+(u-x)*t,cz=z+(v-z)*t
      // The ring centre sits 0.39 radii above the waterline.
      const side=(cz-r.z)*r.dx-(cx-r.x)*r.dz
      if(Math.abs(side)>r.radius*Math.sqrt(1-.39**2)-.55) continue
      const direction=Math.sign(b-a)
      this.chain=this.direction===direction && i===this.last+direction ? this.chain+1 : 1
      this.last=i
      this.direction=direction
      this.travelled=this.idle=0
      this.pulse={x:cx,z:cz,gold:r.gold,age:0}
      return {gold:r.gold,chain:this.chain,duration:(r.gold?3.2:2.4)+.3*Math.min(4,this.chain-1),
        acceleration:r.gold?1.65:1.05}
    }
  }
}
