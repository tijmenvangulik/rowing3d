import type { ReadonlyMat4 } from 'gl-matrix'
import type { Voyage } from './course'

// Keep a metre grid of actual camera positions, including off-course travel.
// Retain elevation for choosing the visible surface on the flat map.
export class Exploration {
  readonly points:number[][]=[]
  private seen=new Set<string>()
  private key:string
  private scale:number
  private storage:Storage
  constructor(id:string,v:Voyage|undefined,storage:Storage,seed=44) {
    this.storage=storage
    this.scale=v?.course.units??(id.startsWith('Quake/')?32:100)
    const suffix=id.startsWith('Stillwater/')?'/'+seed:''
    this.key='footprint:'+(v?.course.id??id)+suffix
    const saved=storage.getItem(this.key)
    if(saved) {
      for(const point of JSON.parse(saved)) this.add(point)
    } else if(v && (!suffix||seed===44)) {
      // Previously recorded track samples were named edge@x,y,z in quarter metres.
      for(const sample of JSON.parse(storage.getItem('survey:'+v.course.id)??'[]')) {
        const point=sample.split('@').pop().split(',').map((s:string)=>Number(s)/4)
        if(point.length===3 && point.every(Number.isFinite)) this.add(point)
      }
    }
  }
  private add(point:number[]) {
    const cell=point.map(Math.round).join(',')
    if(this.seen.has(cell)) return false
    this.seen.add(cell)
    this.points.push(point)
    return true
  }
  sample(pose:ReadonlyMat4) {
    const point=[12,13,14].map(i=>Math.round(pose[i]/this.scale*100)/100)
    if(this.add(point)) this.storage.setItem(this.key,JSON.stringify(this.points))
  }
}
