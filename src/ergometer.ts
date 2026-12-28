// Ergometer Space shows the game in an iframe or in a separate window and sends
// the values of the rowing machine with postMessage. The machine then moves the boat.
export type ErgometerData={speed:number,distance:number,strokesPerMinute:number,strokeCount:number}

// The plugin gives the separate window this name. It survives the reload after a
// map change, and a link from another web site still opens the normal game.
const windowName='ergometerspace_rowing3d'

export function findHost(w:Pick<Window,'parent'|'opener'|'name'>):Window|undefined {
  if(w.parent!==w as unknown) return w.parent
  return w.name===windowName && w.opener?w.opener:undefined
}

// The window of Ergometer Space.
export const host=typeof window!=='undefined' && import.meta.env?.MODE==='ergometer'?findHost(window):undefined
export const linked=!!host
export const separate=linked && window.parent===window

// The monitor sends nothing when the rower stops. Slow strokes take about 4 s.
const silence=5
const maxSpeed=15

export function parseMessage(value:unknown):{type:'data',data:ErgometerData}|{type:'stroke'}|undefined {
  const message=value as Record<string,unknown>|null
  if(!message || typeof message!=='object' || message.target!=='rowing3d') return
  if(message.type==='stroke') return {type:'stroke'}
  if(message.type!=='data') return
  const {speed,distance,strokesPerMinute,strokeCount}=message
  const values=[speed,distance,strokesPerMinute,strokeCount] as number[]
  if(!values.every(v=>typeof v==='number' && Number.isFinite(v) && v>=0)) return
  return {type:'data',data:{speed:Math.min(maxSpeed,values[0]),distance:values[1],strokesPerMinute:values[2],strokeCount:values[3]}}
}

export class ErgometerLink {
  speed=0
  strokesPerMinute=0
  private target=0
  private age=Infinity
  private monitor?:number
  // Metres the boat is behind the monitor, measured when data arrives.
  private behind=0
  private travelled=0
  private correction=0

  data(d:ErgometerData) {
    // Another value changed, such as the heart rate. This is no new position,
    // and it must not keep the boat going when the rower has stopped.
    if(d.distance===this.monitor) {
      if(this.age<=silence) this.set(d)
      return
    }
    if(this.monitor!==undefined && d.distance>=this.monitor)
      this.behind+=d.distance-this.monitor-this.travelled
    // The monitor starts again at zero for a new workout or interval.
    else this.behind=0
    // After a hidden tab or an open menu, do not chase a large distance.
    if(Math.abs(this.behind)>100) this.behind=0
    this.travelled=0
    this.monitor=d.distance
    this.set(d)
    this.age=0
  }
  private set(d:ErgometerData) {
    this.target=d.speed
    this.strokesPerMinute=d.strokesPerMinute
  }

  stroke() { this.age=0 }

  // Returns the metres travelled in this step.
  advance(seconds:number,elapsed=seconds) {
    this.age+=elapsed
    if(this.age>silence) this.target=this.strokesPerMinute=0
    const ease=Math.exp(-seconds/(this.target>0?.6:2))
    const next=this.target+(this.speed-this.target)*ease
    // Correct the metres by at most 15% of the speed, so the boat never jumps.
    // The speed itself stays the speed of the monitor.
    const limit=this.target>0?.15*this.speed:0
    const extra=Math.max(-limit,Math.min(limit,this.behind/5))
    this.correction=extra+(this.correction-extra)*ease
    const metres=Math.max(0,(this.speed+next)/2+this.correction)*seconds
    this.speed=next<.02 && !this.target?0:next
    if(!this.speed && !this.target) this.correction=0
    this.travelled+=metres
    return metres
  }
}
