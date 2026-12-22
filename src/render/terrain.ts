import type { Point } from '../game/course'

// All positions are in metres. Bake flat lighting into the static triangles.
export function terrain(seed: number) {
  function random() {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed/4294967296
  }
  const vertices: number[]=[]
  const shoals=[] as import("../game/freeDrive").Shoal[]
  function tri(a: Point,b: Point,c: Point,color:number, shade:number) {
    for (const p of [a,b,c]) vertices.push(...p, (color>>16)*shade/255, ((color>>8)&255)*shade/255,(color&255)*shade/255)
  }
  // A profile revolved about Y. Each ring can have a different colour.
  function shape(x:number,z:number,rx:number,rz:number,base:number,h:number,sides:number,
                 rings:number[][], rough=0) {
    if (base===0 && Math.abs(x)<50) shoals.push({x,z,rx:rx*(1+rough*.5),rz:rz*(1+rough*.5)})
    const radii=Array.from({length:sides},()=>1+rough*(random()-.5))
    function ring(y:number,r:number):Point[] {
      return radii.map((factor,i)=>{
        const theta=i*2*Math.PI/sides
        return [x+rx*r*factor*Math.cos(theta),base+y*h,z+rz*r*factor*Math.sin(theta)]
      })
    }
    let prev=ring(0,1)
    for (const [y,r,color] of rings) {
      const next=ring(y,r)
      for(let i=0;i<sides;i++) {
        const j=(i+1)%sides, shade=.83+.2*Math.cos((i+.5)*Math.PI*2/sides+1.4)+.08*random()
        tri(prev[i],prev[j],next[i],color,shade)
        if (r) tri(prev[j],next[j],next[i],color,shade)
      }
      prev=next
    }
  }
  function pine(x:number,z:number,y:number,h:number) {
    const tint=[0x173e47,0x215859,0x32706a,0x284b50][Math.floor(random()*4)]
    shape(x,z,.09,.09,y,h*.34,5,[[1,.75,0x523f38]])
    for(let i=0;i<3;i++) {
      const r=h*(.22-i*.04)
      shape(x,z,r,r,y+h*(.13+i*.21),h*.47,6,[[1,0,tint]],.25)
    }
  }
  for(let i=0;i<52;i++) {
    const a=i*2*Math.PI/52, d=97+random()*32
    shape(Math.cos(a)*d,Math.sin(a)*(d+60)-80,26+random()*19,34,0,23+random()*48,8,
      [[.42,.62,0x575c7a],[.71,.33,0x777993],[1,0,0xffeeeb]],.85)
  }
  for(const side of [-1,1]) {
    for(let i=-4;i<24;i++) {
      const z=-i*10, x=side*(29+6*Math.cos(i*.72)+random()*5)
      shape(x,z,10,15,0,3+random()*6,9,[[.16,.86,0x586368],[1,0,0x3d6250]],.22)
      for(let j=0;j<14;j++) {
        const t=random()
        pine(x-side*(8-t*6),z+random()*12-6,.18+t*1.6,2+random()*7)
      }
      for(let j=0;j<7;j++) shape(x-side*(9+random()*2),z+random()*11-6,1.3,1,0,.3+random(),6,[[.65,.62,0x5f696b],[1,0,0xa9a08c]],.7)
    }
  }
  for(const z of [-54,-137]) {
    shape(0,z,4.7,14,0,2,12,[[.3,.93,0x656575],[.8,.67,0x77864e],[1,0,0x9f995d]],.18)
    for(let i=0;i<13;i++) pine(random()*4-2,z+random()*11-5,1.3,2+random()*4)
  }
  // Painted beacon on the north spit.
  shape(0,-45,1,1,1,7,10,[[.34,.85,0xffeed8],[.62,.74,0xe75c42],[.94,.65,0xffeed8],[1,.93,0x324453]])
  shape(0,-45,.61,.61,8,.95,10,[[1,1,0xffdb62]])
  shape(0,-45,1.02,1.02,8.95,1,10,[[1,0,0xd84a37]])
  for(const x of [-6,6]) shape(x,-188,11,9,0,12,8,[[1,0,0x567670]])
  return {vertices:new Float32Array(vertices),shoals}
}
