// A coverage audit, never a path generator. Flood outward from the planned
// track on solid floors, retaining separate layers of the same XY column.
import { floors } from './floor.mjs'

export function gaps(level,course) {
  level={...level,avoid:course.avoidTextures??[]}
  const step=16
  const grid=new Map(),queue=[]
  function cell(x,y) {
    const key=x+','+y
    if(!grid.has(key)) grid.set(key,floors(level,x,y).map(h=>[x,y,h+46])
      .filter(p=>level.clear(p)).map(p=>({p,d:Infinity,neighbors:[]})))
    return grid.get(key)
  }
  const linked=(a,b)=>Math.abs(a[2]-b[2])<=18 && level.line(a,b) &&
    floors(level,(a[0]+b[0])/2,(a[1]+b[1])/2).some(h=>Math.abs(h+46-(a[2]+b[2])/2)<=18)
  for(const [key,path] of Object.entries(course.paths)) {
    if(course.float?.includes(key)) continue
    for(const [u,h,v] of path) {
      const x=-v*32,y=-u*32
      for(const n of cell(Math.round(x/step)*step,Math.round(y/step)*step)) {
        if(n.d===Infinity && linked([x,y,h*32],n.p)) {
          n.d=0
          queue.push(n)
        }
      }
    }
  }
  for(let i=0;i<queue.length;i++) {
    const node=queue[i],[x,y]=node.p
    if(queue.length>250000) throw Error('Survey exceeded 250000 cells')
    for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]) {
      for(const n of cell(x+dx,y+dy)) {
        if(!linked(node.p,n.p)) continue
        node.neighbors.push(n)
        if(n.d!==Infinity) continue
        n.d=node.d+step
        n.origin=node.origin??node.p
          n.aim=node.aim??(n.d>=96?n.p:undefined)
        queue.push(n)
      }
    }
  }
  const regions=[]
  for(const start of queue) {
    if(start.d<128 || start.used) continue
    const cells=[start]
    start.used=true
    let far=start
    for(const n of cells) {
      if(n.d>far.d) far=n
      for(const next of n.neighbors) if(!next.used&&next.d>=128) {
        next.used=true
        cells.push(next)
      }
    }
    if(cells.length>=8 && far.d>=192) regions.push({
      from:far.origin, yaw:Math.round(Math.atan2(far.aim[1]-far.origin[1],far.aim[0]-far.origin[0])*180/Math.PI),
      inspect:far.p,distanceMetres:far.d/32,cells:cells.map(n=>n.p)
    })
  }
  return regions.sort((a,b)=>b.distanceMetres-a.distanceMetres)
}
