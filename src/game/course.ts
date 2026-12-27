import { orderFork } from './circuit'
import { placeName } from './placeNames'
import type { Ring } from './accelerator'
import { CameraAnimationManager, InterpolationStep, type CameraAnimation } from '../noclip/Studio'
import { mat4, vec3 } from 'gl-matrix'
import { Lean } from './motion'

export type Course = {
  id: string
  name: string
  flavour?: string
  rings?: Ring[]
  scene: string
  map?: string
  start: string
  nodes: Record<string, [number, number, string[]]>
  float?: string[]
  avoidTextures?: number[]
  authored?: boolean
  spawns?: string[]
  returnEdge?: string
  portals?: Record<string,string>
  through?: Record<string,string>
  outboundOnly?: string[]
  splitTracks?: Record<string,string>
  turns?: Record<string,string[]>
  paths?: Record<string, Point[]>
  preferred?: Record<string,string>
  cornerRadius?: number
  headingBlend?: number
  units?: number
  clips?: Record<string, string>
}
export type OriginalCourse = Course & { flavour: string }
export const edge = (a: string, b: string) => a + '>' + b
export const units = 100
export type Point = [number,number,number]

export function validate(data: Course) {
  if (!data?.id || !data.nodes?.[data.start]) throw Error('Missing starting point')
  const seen = new Set([data.start])
  for (const id of seen) {
    const [x,z,exits] = data.nodes[id]
    if (!Number.isFinite(x) || !Number.isFinite(z) || !Array.isArray(exits) || id.includes('>'))
      throw Error('Invalid point ' + id)
    if (!exits.length || exits.length > (data.turns?4:2) || (!data.turns && id === data.start && exits.length !== 1))
      throw Error('Invalid exit count at '+id)
    for (const to of exits) {
      if (!data.nodes[to] || (edge(id,to)!==data.returnEdge && !data.paths && data.nodes[to][1] - z < 5))
        throw Error('Exits must be at least 5 m north of ' + id)
      seen.add(to)
    }
    if (data.paths) continue
    exits.sort((a,b) => data.nodes[a][0] - data.nodes[b][0])
    if (exits.length === 2 && data.nodes[exits[0]][0] === data.nodes[exits[1]][0])
      throw Error('Separate the exits of ' + id)
  }
  if (seen.size !== Object.keys(data.nodes).length) throw Error('Connect every point to the start')
}

// The lake uses X east and -Z north. Studio positions are in viewer units.
export function segment(data: Course, from: string, to: string): Point[] {
  const [x,z] = data.nodes[from], [endX,endZ] = data.nodes[to]
  if(data.returnEdge===edge(from,to)) {
    // Join the outer return channel with two tangent semicircles.
    const points:Point[]=[]
    for(let i=0;i<=48;i++) {
      const a=Math.PI*i/48
      points.push([5*(1-Math.cos(a)),0,-z-5*Math.sin(a)])
    }
    for(let i=0;i<=48;i++) {
      const a=Math.PI*i/48
      points.push([5*(1+Math.cos(a)),0,-endZ+5*Math.sin(a)])
    }
    return points
  }
  const path=data.paths?.[edge(from,to)] ?? (data.turns && data.paths?.[edge(to,from)]?.slice().reverse())
  if(data.turns && !path) throw Error('Missing shared track '+edge(from,to))
  if(path) {
    if(path.length<2||path.some(p=>p.length!==3||!p.every(Number.isFinite))) throw Error('Invalid path')
    return path
  }
  const clip = data.clips?.[edge(from,to)]
  if (clip) return sampleStudio(JSON.parse(clip), [x,0,-z], [endX,0,-endZ])
  return Array.from({length: 65}, (_,i) => {
    const t = i / 64
    return [x+(endX-x)*t*t*(3-2*t),0,-z-(endZ-z)*t]
  })
}

export function sampleStudio(file: {version:number, animation?:CameraAnimation, studioState?:{animation:CameraAnimation}}, start: Point, end: Point): Point[] {
  const animation = file.version === 2 ? file.studioState?.animation : file.version === 3 ? file.animation : null
  if (!animation || animation.loop) throw Error('Choose a non-looping Studio v2 or v3 animation')
  const player = new CameraAnimationManager()
  player.initAnimationPlayback(animation, 0)
  if (!(player.durationMs > 0 && player.durationMs <= 300000)) throw Error('Invalid Studio duration')
  const pose = new InterpolationStep()
  const steps = Math.max(64, Math.ceil(player.durationMs / 33))
  const points: Point[] = []
  for (let i=0;i<=steps;i++) {
    player.getAnimFrame(pose, player.durationMs*i/steps)
    const p: Point = [pose.pos[0]/units, pose.pos[1]/units-1.05, pose.pos[2]/units]
    if (!p.every(Number.isFinite)) throw Error('Invalid Studio position')
    if (!i || vec3.distance(p,points.at(-1)!) > .001) points.push(p)
  }
  if (points.length < 2 || vec3.distance(start,points[0]) > 1 || vec3.distance(end,points.at(-1)!) > 1)
    throw Error('Place the first and last camera keys within 1 m of the two nodes at seated height')
  points[0]=start
  points[points.length-1]=end
  return points
}

export class Track {
  lengths = [0]
  constructor(public points: Point[]) {
    for (let i=1;i<points.length;i++)
      this.lengths.push(this.lengths[i-1]+vec3.distance(points[i-1],points[i]))
  }
  get length() { return this.lengths.at(-1)! }
  private segmentAt(d:number) {
    let lo=0, hi=this.points.length-1
    while (hi-lo>1) {
      const mid=(lo+hi)>>1
      if (this.lengths[mid]<d) lo=mid
      else hi=mid
    }
    return lo
  }
  private fraction(i:number,d:number) {
    const length=this.lengths[i+1]-this.lengths[i]
    return length ? Math.max(0,Math.min(1,(d-this.lengths[i])/length)) : 0
  }
  at(d:number) {
    const i=this.segmentAt(d)
    return vec3.lerp(vec3.create(),this.points[i],this.points[i+1],this.fraction(i,d))
  }
  elevation(d:number) {
    const i=this.segmentAt(d),y=this.points[i][1]
    return y+(this.points[i+1][1]-y)*this.fraction(i,d)
  }
  grade(d:number) {
    // Track distance is 3D arc length. Measure over several metres to
    // smooth individual steps, without borrowing height from another exit.
    const lo=Math.max(0,d-3),hi=Math.min(this.length,d+3)
    const rise=this.elevation(hi)-this.elevation(lo)
    const run=Math.sqrt(Math.max(0,(hi-lo)**2-rise**2))
    return run>.01 ? rise/run : 0
  }
}

export class Voyage {
  tracks = new Map<string,Track>()
  // Render each path once. Reverse tracks only exist for navigation.
  readonly trails:{key:string,from:string,to:string,track:Track}[]=[]
  readonly hasHills:boolean
  from: string
  to: string
  progress = 0
  choice = new Lean()
  private previous?: Track
  // One entry per physical route. Keep directed arrivals for unlocked starts
  // and preserve the existing save format.
  readonly visited=new Map<string,string[]>()
  private readonly trailKeys=new Map<string,string>()
  private readonly reverseTurns=new Map<string,string[]>()
  constructor(public course: Course, private storage: Pick<Storage,'getItem'|'setItem'>, spawn?:string, private seed=44) {
    validate(course)
    this.from=spawn && Object.hasOwn(course.nodes,spawn)?spawn:course.start
    this.to=course.nodes[this.from][2][0]
    for (const [id,n] of Object.entries(course.nodes))
      for (const dest of n[2]) {
        const key=edge(id,dest),track=new Track(segment(course,id,dest))
        this.tracks.set(key,track)
        if(!course.turns || course.paths?.[key]) this.trails.push({key,from:id,to:dest,track})
      }
    this.hasHills=Array.from(this.tracks.values()).some(t=>t.points.some(p=>Math.abs(p[1]-t.points[0][1])>.5))
    const ends=new Set<string>()
    const check=(node:string,stack:Set<string>)=>{
      if(node===course.start && stack.size) return
      if(stack.has(node)) throw Error('Cyclic course')
      if(ends.has(node)) return
      stack.add(node)
      for(const exit of course.nodes[node][2]) check(exit,stack)
      stack.delete(node)
      ends.add(node)
    }
    if(!course.turns) check(course.start,new Set())
    else for(const key of this.tracks.keys()) {
      const turns=course.turns[key]
      if(!turns?.length || turns.length>3 || turns.some(to=>!this.tracks.has(edge(key.split('>')[1],to))))
        throw Error('Invalid connections at '+key)
    }
    this.addReturnTrips()
    this.choice.selected=this.defaultExit(this.from,this.to,this.exits)
    // A junction added to an existing road splits credit in both directions.
    for(const key of JSON.parse(storage.getItem(this.key) ?? '[]')) {
      const [from,to]=key.split('>')
      const via=course.splitTracks?.[key]??course.splitTracks?.[edge(to,from)]
      if(via) {
        this.record(edge(from,via))
        this.record(edge(via,to))
      } else this.record(key)
    }
    if(spawn && this.tracks.has(spawn) && this.starts.includes(spawn.split('>')[0])) this.place(spawn,0)
  }
  // Older courses describe only the outbound circuit. Follow its joins
  // backwards, preserving explicit turns and portal approaches where supplied.
  private addReturnTrips() {
    const incoming=new Map<string,string[]>()
    for(const {from,to,track,key:outbound} of this.trails) {
      const key=edge(to,from)
      this.trailKeys.set(outbound,outbound)
      this.trailKeys.set(key,outbound)
      // A drop or jump may only be used in its authored direction.
      if(this.course.outboundOnly?.includes(outbound)) continue
      if(!this.tracks.has(key)) {
        this.tracks.set(key,new Track(track.points.slice().reverse()))
        this.reverseTurns.set(key,[])
      }
      if(!incoming.has(to)) incoming.set(to,[])
      incoming.get(to)!.push(from)
    }
    for(const [key,choices] of this.reverseTurns) {
      const [from,to]=key.split('>')
      const track=this.tracks.get(key)!
      const here=track.at(track.length),before=track.at(track.length-5)
      const bearing=(p:vec3)=>Math.atan2(p[2]-here[2],p[0]-here[0])
      const heading=bearing(before)+Math.PI
      const turn=(dest:string)=>{
        const angle=bearing(this.tracks.get(edge(to,dest))!.at(8))-heading
        return Math.atan2(Math.sin(angle),Math.cos(angle))
      }
      for(const dest of incoming.get(to)??[]) {
        if(this.course.turns?.[edge(dest,to)]?.includes(from)??true) choices.push(dest)
      }
      if(!choices.length) choices.push(...this.course.nodes[to][2].filter(id=>id!==from))
      if(!choices.length) choices.push(from)
      if(this.course.scene.startsWith('oot3d/') && this.course.paths) {
        const portal=this.course.nodes[to][2].find(id=>this.course.portals?.[id])
        if(portal && choices.length===1 && !choices.includes(portal)) choices.push(portal)
        this.reverseTurns.set(key,orderFork(this.course.paths,from,to,choices))
      } else choices.sort((a,b)=>turn(a)-turn(b))
    }
  }
  private record(key:string) {
    const route=this.trailKeys.get(key)
    if(!route) return
    const arrivals=this.visited.get(route)??[]
    if(!arrivals.includes(key)) arrivals.push(key)
    this.visited.set(route,arrivals)
  }
  get starts() {
    const initial=this.course.spawns?.length?this.course.spawns:[this.course.start]
    const reached=new Set<string>()
    for(const arrivals of this.visited.values()) for(const key of arrivals) {
      const to=key.split('>')[1]
      if(!initial.includes(to) && !this.course.portals?.[to]) reached.add(to)
    }
    return [...initial,...[...reached].sort()]
  }
  directions(from:string) {
    const exits=[...this.course.nodes[from][2]]
    for(const {from:dest,to} of this.trails) if(to===from && this.tracks.has(edge(from,dest)) && !exits.includes(dest)) exits.push(dest)
    return exits.map(to=>({
      key:edge(from,to),label:(this.course.portals?.[to]??placeName(this.course,to))+(this.explored(from,to)?'':' · new')
    }))
  }
  // Recompute the default turn for this approach, including reverse travel.
  place(key:string,at:number) {
    const [from,to]=key.split('>')
    this.from=from
    this.to=to
    this.previous=undefined
    this.progress=Math.max(0,Math.min(1,at||0))*this.track.length
    this.choice=new Lean()
    this.choice.selected=this.defaultExit(from,to,this.exits)
  }
  private defaultExit(from:string,to:string,exits:string[]) {
    const straight=this.course.preferred?.[edge(from,to)]??this.course.through?.[to]
    if(straight && exits.includes(straight)) return exits.indexOf(straight)
    if(this.course.through?.[to] && exits.length===2)
      return this.course.portals?.[exits[0]]?1:0
    // Three approaches can merge on the outbound ride. In reverse, stay
    // centred for the middle branch or lean to select the outer branches.
    return exits.length===3?1:0
  }
  get key() {
    const variant=this.course.scene.startsWith('Stillwater/') && this.seed!==44 ? '/'+this.seed : ''
    return 'explored:'+this.course.id+variant
  }
  private exitsFor(key:string,to:string) {
    return this.course.turns?.[key]??this.reverseTurns.get(key)??this.course.nodes[to][2]
  }
  get exits() { return this.exitsFor(edge(this.from,this.to),this.to) }
  get track() { return this.tracks.get(edge(this.from,this.to))! }
  get remaining() { return this.track.length-this.progress }
  // Preview the selected route, then follow the same defaults as advance().
  // Stop at a scene exit because the next map has a separate height datum.
  elevationAhead() {
    const heights:number[]=[]
    let from=this.from,to=this.to,track=this.track,d=this.progress
    let exit=this.exits[this.choice.selected]
    for(let i=0;i<=30;i++,d+=5) {
      while(d>track.length) {
        if(this.course.portals?.[to] || !track.length) return heights
        d-=track.length
        from=to
        to=exit
        const key=edge(from,to)
        track=this.tracks.get(key)!
        const exits=this.exitsFor(key,to)
        exit=exits[this.defaultExit(from,to,exits)]
      }
      heights.push(track.elevation(d))
    }
    return heights
  }
  get fork() {
    const distance=this.remaining-(this.course.cornerRadius??this.course.headingBlend??0)
    return this.exits.length>=2 && distance>=0 && distance<=18
  }
  explored(from:string,to:string) {
    const key=this.trailKeys.get(edge(from,to))
    return key!==undefined && this.visited.has(key)
  }
  get prompt() {
    if(this.course.portals?.[this.to]) return 'To '+this.course.portals[this.to]
    if(!this.fork) return ''
    if(this.course.through?.[this.to]) return this.exits.map((id,i)=>{
      const label=this.course.portals?.[id]??'Continue'
      const arrow=i?' '+label+' →':'← '+label
      return this.choice.selected===i?'[ '+arrow+' ]':arrow
    }).join(' / ')
    const changes=this.exits.map(id=>{
      const t=this.tracks.get(edge(this.to,id))!
      return Math.round(t.elevation(t.length)-t.elevation(0))
    })
    const hills=changes.some(m=>m!==0)
    return this.exits.map((id,i)=> (this.choice.selected===i?'[ '+placeName(this.course,id)+' ]':placeName(this.course,id))
      +(hills?' '+(changes[i]>0?'+'+changes[i]:changes[i])+' m':'')
      +(this.explored(this.to,id)?'':hills?' · new':' + new')).join('     /     ')
  }
  advance(m: number, x: number, dt: number) {
    let unlocked:string|undefined
    if(this.fork) this.choice.sample(x,dt,this.exits.length)
    this.progress+=m
    while(this.remaining<=0) {
      if(!this.course.portals?.[this.to] && !this.starts.includes(this.to)) unlocked=this.to
      this.record(edge(this.from,this.to))
      this.storage.setItem(this.key,JSON.stringify([...this.visited.values()].flat()))
      this.previous=this.track
      this.progress-=this.track.length
      const next=this.exits[this.choice.selected]
      this.from=this.to
      this.to=next
      this.choice=new Lean()
      this.choice.selected=this.defaultExit(this.from,this.to,this.exits)
    }
    return unlocked
  }
  // Street crossings use a quadratic fillet. Commit to the exit before
  // entering the bend and continue the same curve on the outgoing track.
  private streetPoint(d:number,next:Track,r:number) {
    const incoming=d<r?this.previous:this.track
    const outgoing=d<r?this.track:next
    const offset=d<r?d:d-this.track.length
    if(!incoming||Math.abs(offset)>=r)return this.track.at(d)
    const a=incoming.at(incoming.length-r),b=outgoing.at(0),c=outgoing.at(r)
    const t=(offset+r)/(2*r)
    vec3.lerp(a,a,b,t)
    vec3.lerp(b,b,c,t)
    return vec3.lerp(a,a,b,t)
  }
  // Rotate across tight joins without cutting across terrain. Use the same
  // two headings on both sides of the seam, even for a near reversal.
  private blendedYaw(next:Track,r:number) {
    const entering=this.remaining<=r && this.exits.length>1
    const leaving=this.progress<r && this.previous && this.course.nodes[this.from][2].length>2
    if(!entering && !leaving) return
    const incoming=entering?this.track:this.previous!
    const outgoing=entering?next:this.track
    const heading=(track:Track,d:number)=>{
      const a=track.at(d-1.4),b=track.at(d+1.4)
      return Math.atan2(a[0]-b[0],a[2]-b[2])
    }
    const start=heading(incoming,incoming.length-r)
    const delta=heading(outgoing,r)-start
    const t=(r+(entering?-this.remaining:this.progress))/(2*r)
    return start+Math.atan2(Math.sin(delta),Math.cos(delta))*t*t*(3-2*t)
  }
  matrix() {
    const r=this.course.cornerRadius
    const next=this.tracks.get(edge(this.to,this.exits[this.choice.selected]))!
    const here=r?this.streetPoint(this.progress,next,r):this.track.at(this.progress)
    const blend=this.course.headingBlend
    let yaw=blend?this.blendedYaw(next,blend):undefined
    if(yaw===undefined) {
      const behind=r?this.streetPoint(this.progress-1.4,next,r):this.progress<1.4 && this.previous
        ? this.previous.at(this.previous.length+this.progress-1.4) : this.track.at(this.progress-1.4)
      const ahead=r?this.streetPoint(this.progress+1.4,next,r):this.remaining<1.4 ? next.at(1.4-this.remaining) : this.track.at(this.progress+1.4)
      yaw=Math.atan2(behind[0]-ahead[0],behind[2]-ahead[2])
    }
    const m=mat4.fromYRotation(mat4.create(),yaw)
    const units=this.course.units??100
    m[12]=here[0]*units
    m[13]=(here[1]+(this.course.paths?0:1.05))*units
    m[14]=here[2]*units
    return m
  }
}
