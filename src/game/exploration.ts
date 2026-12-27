import type { ReadonlyMat4 } from 'gl-matrix'
import type { SaveData } from './profiles'
import type { Voyage } from './course'

// Keep a metre grid of actual camera positions, including off-course travel.
// Retain elevation for choosing the visible surface on the flat map.
export class Exploration {
  readonly points:number[][]=[]
  private seen=new Set<string>()
  private key:string
  private scale:number
  private legacyKey?:string
  private storage:SaveData
  constructor(id:string,v:Voyage|undefined,storage:SaveData,seed=44) {
    this.storage=storage
    this.scale=v?.course.units??(id.startsWith('Stillwater/')?100:32)
    const suffix=id.startsWith('Stillwater/')?'/'+seed:''
    this.key='footprint:'+(v?.course.id??id)+suffix
    if(v && (!suffix||seed===44)) this.legacyKey='survey:'+v.course.id
    const saved=storage.getItem(this.key)
    if(saved) {
      for(const point of JSON.parse(saved)) this.add(point)
    } else if(this.legacyKey) {
      // Previously recorded track samples were named edge@x,y,z in quarter metres.
      for(const sample of JSON.parse(storage.getItem(this.legacyKey)??'[]')) {
        const point=sample.split('@').pop().split(',').map((s:string)=>Number(s)/4)
        if(point.length===3 && point.every(Number.isFinite)) this.add(point)
      }
    }
  }
  clear(v?:Voyage) {
    this.storage.removeItem(this.key)
    if(this.legacyKey) this.storage.removeItem(this.legacyKey)
    if(v) {
      this.storage.removeItem(v.key)
      v.visited.clear()
    }
    this.seen.clear()
    this.points.length=0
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
