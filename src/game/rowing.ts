export const terrainLevels=['Off','Gentle','Rolling','Mountain'] as const
const terrainIntensity=[0,.45,.75,1]
// Stroke distance includes a full uncapped glide on level ground.
export const boatDefaults={
  terrain:2,
  strength:5, strokeMetres:1.6/.35, gainPercent:10, maxSpeed:6, drag:.35,
}

export function strokeDistance(s:typeof boatDefaults) {
  return s.strokeMetres*(1+(s.strength-5)*s.gainPercent/100)
}

export class Rowing {
  private readonly settings:typeof boatDefaults
  constructor(settings=boatDefaults) { this.settings=settings }
  distance = 0
  speed = 0

  private thrust=0
  boostRemaining=0

  // External propulsion does not change stroke count or machine calibration.
  boost(acceleration:number,seconds:number) {
    this.thrust=acceleration
    this.boostRemaining=seconds
  }

  // The rowing machine supplies the speed, the metres and the stroke rate.
  private machineSpm?:number
  drive(speed:number,metres:number,spm:number) {
    this.speed=speed
    this.distance+=metres
    this.machineSpm=spm
  }

  strokes = 0
  private elapsed = 0
  private recent:number[] = []

  // Average the last three intervals. Let cadence fall during a pause.
  get spm() {
    if(this.machineSpm!==undefined) return Math.round(this.machineSpm)
    if(this.recent.length<2) return 0
    const last=this.recent[this.recent.length-1]
    const interval=(last-this.recent[0])/(this.recent.length-1)
    return Math.round(60/Math.max(interval,this.elapsed-last))
  }

  stroke() {
    this.strokes++
    if(this.recent.at(-1)!==this.elapsed) this.recent.push(this.elapsed)
    if(this.recent.length>4) this.recent.shift()
    this.speed = Math.min(this.settings.maxSpeed, this.speed + strokeDistance(this.settings)*this.settings.drag)
  }

  advance(seconds: number, elapsedSeconds=seconds, grade=0) {
    this.elapsed+=elapsedSeconds
    if(this.recent.length && this.elapsed-this.recent[this.recent.length-1]>=10) this.recent.length=0
    const {drag,maxSpeed}=this.settings
    this.speed=Math.min(this.speed,maxSpeed)
    if(this.boostRemaining>0) {
      // Solve dv/dt = thrust - k*v with reduced drag. Integrate only
      // up to the speed cap, then travel at the cap for the rest of the pulse.
      const powered=Math.min(seconds,this.boostRemaining)
      // Even a high-drag calibration should accelerate up to its own limit.
      const k=Math.min(drag*.3,this.thrust/(1.25*maxSpeed))
      const terminal=this.thrust/k
      const ramp=Math.min(powered,Math.log((terminal-this.speed)/(terminal-maxSpeed))/k)
      const change=(terminal-this.speed)*-Math.expm1(-k*ramp)
      this.distance+=terminal*ramp-change/k+maxSpeed*(powered-ramp)
      this.speed=Math.min(maxSpeed,this.speed+change)
      this.boostRemaining-=powered
      seconds-=powered
      if(!seconds) return
    }
    // Grade is rise / horizontal run. Ignore water noise and saturate steep
    // slopes so an abrupt change of deck cannot launch or stop the boat.
    const intensity=terrainIntensity[this.settings.terrain]??0
    const hill=intensity*Math.min(1,Math.max(0,Math.abs(grade)-.01)/.19)
    if(!hill || !this.speed) {
      const next=this.speed*Math.exp(-drag*seconds)
      this.distance+=(this.speed-next)/drag
      this.speed=next
      return
    }
    // Solve dv/dt = k (coast - v) exactly for this step. The stroke impulse
    // stays calibrated. Descents approach a bounded speed without a new stroke.
    const downhill=grade<0
    const k=drag*(downhill ? 1-.45*hill : 1+hill)
    const coast=downhill ? Math.min(maxSpeed,4.5*hill) : 0
    const change=(coast-this.speed)*-Math.expm1(-k*seconds)
    this.distance+=coast*seconds-change/k
    this.speed+=change
  }
}
