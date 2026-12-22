import { CameraAnimationManager, InterpolationStep, type CameraAnimation } from '../noclip/Studio'
import { mat4, vec3 } from 'gl-matrix'
import { Lean } from './motion'

export type Course = {
  id: string
  name: string
  scene: string
  start: string
  nodes: Record<string, [number, number, string[]]>
  float?: string[]
  avoidTextures?: number[]
  authored?: boolean
  spawns?: string[]
  returnEdge?: string
  turns?: Record<string,string[]>
  paths?: Record<string, Point[]>
  units?: number
  clips?: Record<string, string>
}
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
    if (!exits.length || exits.length > (data.turns?3:2) || (!data.turns && id === data.start && exits.length !== 1))
      throw Error('Use one exit at the start and at most two elsewhere')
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
  at(d: number) {
    let lo=0, hi=this.points.length-1
    while (hi-lo>1) {
      const mid=(lo+hi)>>1
      if (this.lengths[mid]<d) lo=mid
      else hi=mid
    }
    const f=(d-this.lengths[lo])/(this.lengths[hi]-this.lengths[lo])
    return vec3.lerp(vec3.create(),this.points[lo],this.points[hi],Math.max(0,Math.min(1,f)))
  }
}

export class Voyage {
  tracks = new Map<string,Track>()
  from: string
  to: string
  progress = 0
  choice = new Lean()
  private previous?: Track
  visited: Set<string>
  constructor(public course: Course, private storage: Storage, spawn?:string) {
    validate(course)
    this.from=spawn && Object.hasOwn(course.nodes,spawn)?spawn:course.start
    this.to=course.nodes[this.from][2][0]
    for (const [id,n] of Object.entries(course.nodes))
      for (const dest of n[2]) this.tracks.set(edge(id,dest),new Track(segment(course,id,dest)))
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
      if(!turns?.length || turns.length>2 || turns.some(to=>!this.tracks.has(edge(key.split('>')[1],to))))
        throw Error('Invalid connections at '+key)
    }
    this.visited=new Set(JSON.parse(storage.getItem(this.key) ?? '[]'))
  }
  get key() { return 'explored:'+this.course.id }
  get exits() { return this.course.turns?.[edge(this.from,this.to)] ?? this.course.nodes[this.to][2] }
  get track() { return this.tracks.get(edge(this.from,this.to))! }
  get remaining() { return this.track.length-this.progress }
  get fork() { return this.exits.length===2 && this.remaining<=18 }
  explored(from:string,to:string) {
    return this.visited.has(edge(from,to)) || !!this.course.turns && this.visited.has(edge(to,from))
  }
  get prompt() {
    if(!this.fork) return ''
    return this.exits.map((id,i)=> (this.choice.selected===i?'[ '+id+' ]':id)
      +(this.explored(this.to,id)?'':' + new')).join('     /     ')
  }
  advance(m: number, x: number, dt: number) {
    if(this.fork) this.choice.sample(x,dt)
    this.progress+=m
    while(this.remaining<=0) {
      this.visited.add(edge(this.from,this.to))
      this.storage.setItem(this.key,JSON.stringify([...this.visited]))
      this.previous=this.track
      this.progress-=this.track.length
      const next=this.exits[this.choice.selected]
      this.from=this.to
      this.to=next
      this.choice=new Lean()
    }
  }
  matrix() {
    const here=this.track.at(this.progress)
    const next=this.tracks.get(edge(this.to,this.exits[this.choice.selected]))!
    const behind=this.progress<1.4 && this.previous
      ? this.previous.at(this.previous.length+this.progress-1.4) : this.track.at(this.progress-1.4)
    const ahead=this.remaining<1.4 ? next.at(1.4-this.remaining) : this.track.at(this.progress+1.4)
    const tangent=vec3.sub(vec3.create(),ahead,behind)
    tangent[1]=0
    const m=mat4.fromYRotation(mat4.create(),Math.atan2(-tangent[0],-tangent[2]))
    const units=this.course.units??100
    m[12]=here[0]*units
    m[13]=(here[1]+(this.course.paths?0:1.05))*units
    m[14]=here[2]*units
    return m
  }
}
