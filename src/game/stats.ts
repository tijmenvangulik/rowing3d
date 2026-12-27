import type { Profiles, SaveData } from './profiles.ts'

export type Effort={metres:number,seconds:number,strokes:number}
export type Ride={started:number,maps:Record<string,Effort>}
const empty=():Effort=>({metres:0,seconds:0,strokes:0})
const prefix='rowing.ride.v1.'

// One checkpoint per workout. Rewriting the same key makes pagehide and
// periodic saves idempotent without loading past workouts in the render loop.
export class RideLog {
  private data:SaveData
  private key=''
  private ride?:Ride
  private dirty=false
  private manual=false
  private remaining=0
  failed=false

  constructor(data:SaveData) { this.data=data }

  stroke(map:string) {
    if(!this.ride) {
      this.ride={started:Date.now(),maps:{}}
      this.key=prefix+this.ride.started+'.'+crypto.getRandomValues(new Uint32Array(1))[0]
    }
    this.manual=true
    ;(this.ride.maps[map]??=empty()).strokes++
    this.dirty=true
  }

  advance(map:string,metres:number,seconds:number,cruise:boolean) {
    if(cruise) this.manual=false
    if(!this.ride) return
    if(this.manual && metres>0 && seconds>0 && Number.isFinite(metres)) {
      const part=this.ride.maps[map]??=empty()
      part.metres+=metres
      if(metres>=.1*seconds) part.seconds+=seconds
      this.dirty=true
    }
    this.remaining-=seconds
    if(this.dirty && this.remaining<=0) this.flush()
  }

  flush() {
    if(!this.dirty) return
    this.remaining=5
    try {
      this.data.setItem(this.key,JSON.stringify(this.ride))
      this.dirty=this.failed=false
    } catch {
      this.failed=true
    }
  }

  history(profiles:Profiles) {
    this.flush()
    const rides:Ride[]=[]
    for(const key of profiles.keys(prefix)) {
      if(key===this.key) continue
      const raw=this.data.getItem(key)
      if(raw) rides.push(JSON.parse(raw))
    }
    if(this.ride) rides.push(this.ride)
    return rides.sort((a,b)=>b.started-a.started)
  }
}

export function summary(rides:Ride[],map='',since=0) {
  const total=empty()
  let longest=0
  const rows=[]
  for(const ride of rides) {
    if(ride.started<since || (map && !ride.maps[map])) continue
    const maps=map?[map]:Object.keys(ride.maps)
    const effort=empty()
    for(const id of maps) {
      const part=ride.maps[id]
      effort.metres+=part.metres
      effort.seconds+=part.seconds
      effort.strokes+=part.strokes
    }
    total.metres+=effort.metres
    total.seconds+=effort.seconds
    total.strokes+=effort.strokes
    longest=Math.max(longest,effort.metres)
    rows.push({started:ride.started,maps,...effort})
  }
  return {total,longest,rows}
}
