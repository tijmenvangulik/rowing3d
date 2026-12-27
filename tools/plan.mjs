import { traceFloor, support } from './floor.mjs'
// Author in Quake coordinates throughout. Only the finished course uses viewer metres.
const point = p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite)
const metres = ([x,y,z]) => [-y/32,z/32,-x/32]
const delta = (a,b) => b.map((v,i)=>v-a[i])
const blend = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*t)

function roundCorners(points, level) {
  for(let pass=0; pass<3; pass++) {
    const next=[points[0]]
    for(let i=1; i<points.length-1; i++) {
      const a=blend(points[i],points[i-1],.25)
      const b=blend(points[i],points[i+1],.25)
      if(level.line(a,b)) next.push(a,b)
      else next.push(points[i])
    }
    next.push(points.at(-1))
    points=next
  }
  return points
}

export function compile(plan, level) {
  const {map,id,name,start,nodes,edges}=plan
  const floating=plan.float??[]
  if(plan.avoidTextures){
    if(!Array.isArray(plan.avoidTextures)||!plan.avoidTextures.every(Number.isInteger)) throw Error("Invalid texture exclusions")
    level={...level,avoid:plan.avoidTextures}
  }
  if(!Array.isArray(floating)||floating.some(k=>!Object.hasOwn(edges,k))) throw Error('Invalid float edge')
  if(!/^[a-z][a-z0-9-]*$/.test(id??'') || !name?.trim() || !Object.hasOwn(nodes,start))
    throw Error('Supply a lowercase slug, name and valid start')
  const course={authored:true,id:map+'-'+id,scene:plan.scene??'Quake/'+map,name,start,units:32,nodes:{},paths:{}}
  // Surveys stay at 32 units/m. Other renderers have independent world scales
  // and may use nested or numeric scene IDs that are unsuitable as filenames.
  if(plan.viewerUnits!==undefined) {
    if(!(Number.isFinite(plan.viewerUnits)&&plan.viewerUnits>0) || !plan.scene) throw Error('Invalid scene scale')
    course.units=plan.viewerUnits
    course.map=map
  }
  if(floating.length) course.float=floating
  if(plan.avoidTextures) course.avoidTextures=plan.avoidTextures
  const joins=new Map()
  for(const [key,p] of Object.entries(nodes)) {
    if(!/^[A-Za-z][\w -]*$/.test(key)||!point(p)) throw Error('Invalid node '+key)
    course.nodes[key]=[-p[1]/32,p[0]/32,[]]
  }
  for(const [edge,via] of Object.entries(edges)) {
    const grounded=!floating.includes(edge)
    const [a,b,...rest]=edge.split('>')
    if(rest.length || !Object.hasOwn(nodes,a) || !Object.hasOwn(nodes,b) || !Array.isArray(via) || !via.every(p=>point(p)|| grounded && Array.isArray(p) && p.length===2 && p.every(Number.isFinite)))
      throw Error('Invalid edge '+edge)
    course.nodes[a][2].push(b)
    const pass=grounded?[]:plan.passThroughTextures??[]
    const line=(a,b)=>level.line(a,b,pass)
    const raw=[nodes[a],...via,nodes[b]]
    for(let i=0;i<raw.length;i++) {
      const p=raw[i]
      if(!grounded && !level.clear(p,pass)) throw Error(edge+' blocked at ['+p+'], open Z intervals '+JSON.stringify(level.column(...p)))
      if(!grounded && i && !line(raw[i-1],p)) throw Error(edge+' blocked from ['+raw[i-1]+'] to ['+p+']')
      if(i && !Math.hypot(...delta(raw[i-1],p).slice(0,2))) throw Error(edge+' has no horizontal heading at '+p)
    }
    const path=grounded
      ? traceFloor(level,roundCorners(raw.map(([x,y,z])=>[x,y,z??0]),{line:()=>true}),edge)
      : roundCorners(raw,{line})
    for(const [node,p] of [[a,path[0]],[b,path.at(-1)]]) {
      if(joins.has(node) && Math.abs(joins.get(node)-p[2])>.01)
        throw Error('Match floating endpoint '+node+' to floor-following height '+joins.get(node)+' or '+p[2])
      joins.set(node,p[2])
    }
    for(let i=1;i<path.length;i++) {
      if(grounded) for(const p of [path[i-1],blend(path[i-1],path[i],.5),path[i]]) {
        const issue=support(level,p)
        if(issue) throw Error(edge+' '+issue+' at ['+p+']')
      }
      if(!line(path[i-1],path[i])) throw Error(edge+' blocked after smoothing near '+path[i])
    }
    course.paths[edge]=path.map(metres)
  }
  if(plan.splitTracks){
    for(const [key,via] of Object.entries(plan.splitTracks)){
      const [a,b]=key.split(">")
      if(!course.paths[a+">"+via]||!course.paths[via+">"+b]) throw Error("Invalid split track "+key)
    }
    course.splitTracks=plan.splitTracks
  }
  if(plan.headingBlend!==undefined) {
    if(!Number.isFinite(plan.headingBlend) || plan.headingBlend<=0) throw Error('Invalid heading blend')
    for(const [key,path] of Object.entries(course.paths)) {
      if(profile(path).metres<2*plan.headingBlend) throw Error('Overlapping heading blends on '+key)
    }
    course.headingBlend=plan.headingBlend
  }
  if(plan.junctions) return connect(course,plan.junctions,plan.spawns,plan.openJunctions)
  const seen=new Set(), active=new Set()
  function visit(key) {
    if(key===start && seen.has(key)) return
    if(active.has(key)) throw Error('Cycle at '+key)
    if(seen.has(key)) return
    const exits=course.nodes[key][2]
    if(!exits.length || exits.length>2 || (key===start && exits.length!==1)) throw Error('Invalid exit count at '+key)
    seen.add(key)
    active.add(key)
    exits.forEach(visit)
    active.delete(key)
  }
  visit(start)
  if(seen.size!==Object.keys(nodes).length) throw Error('Disconnected nodes')
  course.spawns=plan.spawns??[start]
  for(const spawn of course.spawns) {
    if(!seen.has(spawn)||course.nodes[spawn][2].length!==1) throw Error('Invalid spawn '+spawn)
  }
  const first=course.paths[start+'>'+course.nodes[start][2][0]]
  const direction=(a,b)=>{
    const v=delta(a,b)
    return v.map(n=>n/Math.hypot(...v))
  }
  for(const [key,path] of Object.entries(course.paths)) {
    if(!key.endsWith('>'+start)) continue
    const before=direction(path.at(-2),path.at(-1)),after=direction(first[0],first[1])
    if(Math.hypot(...delta(before,after))>.001) throw Error('Align the last and first control points through '+start)
  }
  return course
}

export function profile(path) {
  let length=0, climb=0, descent=0, steepest=0
  for(let i=1;i<path.length;i++) {
    const [x,y,z]=delta(path[i-1],path[i])
    length+=Math.hypot(x,y,z)
    climb+=Math.max(y,0)
    descent+=Math.max(-y,0)
    steepest=Math.max(steepest,Math.atan2(Math.abs(y),Math.hypot(x,z))*180/Math.PI)
  }
  return {metres:+length.toFixed(2),up:+climb.toFixed(2),down:+descent.toFixed(2),maxSlopeDegrees:Math.round(steepest)}
}

// A junction names the stem and its left/right arms in approach order.
// Open junctions allow every turn except going straight back.
function connect(course,junctions,spawns,open=[]) {
  const all=open==='all'
  if(all) open=Object.keys(junctions)
  if(!Array.isArray(open)||open.some(id=>!Object.hasOwn(junctions,id))) throw Error('Unknown open junction')
  const {nodes,paths,start}=course
  for(const key of Object.keys(paths)) {
    const [a,b]=key.split('>')
    if(a===b || paths[b+'>'+a]) throw Error('Draw shared track once: '+key)
    nodes[b][2].push(a)
  }
  const turns=course.turns={}
  for(const [id,node] of Object.entries(nodes)) {
    const links=node[2], fork=junctions[id]
    if(links.length===2 && !fork) {
      const [a,b]=links
      turns[a+'>'+id]=[b]
      turns[b+'>'+id]=[a]
      continue
    }
    const isOpen=open.includes(id)
    if((links.length!==3 && !(isOpen && links.length===4)) || !Array.isArray(fork) ||
      fork.length!==links.length || !links.every(k=>fork.includes(k)))
      throw Error('Expected neighbours in cyclic order at '+id)
    node[2]=fork
    const stem=fork[0]
    // Keep serialized approach order stable for existing three-way plans.
    for(const i of fork.length===3?[0,2,1]:[0,1,2,3]) {
      const from=fork[i]
      const key=from+'>'+id
      turns[key]=isOpen || i===0 ? [...fork.slice(i+1),...fork.slice(0,i)] : [stem]
      // Stay on the original circuit at merges. Four-way crossings default to centre.
      if(all && fork.length===3 && i===1) (course.preferred??={})[key]=stem
    }
  }
  course.spawns=spawns??[start]
  if(!course.spawns.includes(start) || course.spawns.some(k=>!Object.hasOwn(nodes,k)))
    throw Error('Invalid spawn')
  const initial=start+'>'+nodes[start][2][0]
  const seen=new Set(),active=new Set()
  function visit(key) {
    if(key===initial && seen.size) return
    if(active.has(key)) throw Error('Branch never rejoins the circuit at '+key)
    if(seen.has(key)) return
    seen.add(key)
    active.add(key)
    for(const next of turns[key]) visit(key.split('>')[1]+'>'+next)
    active.delete(key)
  }
  if(!open.length) visit(initial)
  // Subloops may bypass the spawn. From each directed edge the rider
  // must still have a way back. Check the reverse graph as well.
  const previous=new Map()
  for(const [key,exits] of Object.entries(turns)) for(const exit of exits) {
    const next=key.split('>')[1]+'>'+exit
    if(!previous.has(next)) previous.set(next,[])
    previous.get(next).push(key)
  }
  // A closed network can have separate clockwise and anticlockwise rides.
  // Each spawn must reach every physical track and be able to return.
  for(const spawn of course.spawns) {
    const seed=spawn+'>'+nodes[spawn][2][0]
    const reachable=new Set([seed])
    for(const key of reachable) for(const next of turns[key])
      reachable.add(key.split('>')[1]+'>'+next)
    const returning=new Set([seed])
    for(const key of returning) for(const pred of previous.get(key)??[]) returning.add(pred)
    for(const key of reachable) if(!returning.has(key)) throw Error('No return to '+spawn+' from '+key)
    for(const key of Object.keys(paths)) {
      if(!reachable.has(key)&&!reachable.has(key.split('>').reverse().join('>')))
        throw Error('Unreachable track from '+spawn+': '+key)
    }
  }
  return course
}
