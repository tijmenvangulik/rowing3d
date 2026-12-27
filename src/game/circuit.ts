import type { Course, Point } from './course'

export function linkedCircuit(base:Omit<Course,'nodes'>, paths:Record<string,Point[]>,
  names:Record<string,string>, returns?:Record<string,string|string[]>):Course {
  const nodes:Course['nodes']={}
  const portals:Record<string,string>={}
  const through:Record<string,string>={}
  const turns:Record<string,string[]>={}
  for(const [key,path] of Object.entries(paths)) {
    const [from,to]=key.split('>')
    const [x,,z]=path[0], [u,,v]=path.at(-1)!
    nodes[from]??=[x,-z,[]]
    nodes[to]??=[u,-v,[]]
    nodes[from][2].push(to)
    if(names[to]) {
      portals[to]=names[to]
      nodes[to][2].push(from)
    }
  }
  for(const [incoming,next] of Object.entries(returns??{})) {
    const [from,to]=incoming.split('>')
    if(!paths[incoming]) nodes[from][2].push(to)
    turns[incoming]=Array.isArray(next)?next:[next]
  }
  for(const dest in portals) {
    const fork=nodes[dest][2][0]
    through[fork]=nodes[fork][2].find(n=>n!==dest)!
    turns[dest+'>'+fork]=[through[fork]]
  }

  for(const [from,node] of Object.entries(nodes)) for(const to of node[2]) {
    const key=from+'>'+to
    if(turns[key]?.length===1) continue
    if(portals[to]) { turns[key]=[from]; continue }
    const choices=turns[key]??nodes[to][2].filter(n=>n!==from)
    turns[key]=orderFork(paths,from,to,choices)
  }
  return {...base,nodes,paths,turns,portals,through,float:Object.keys(paths)}
}

// Look a few metres along each arm in the rider's direction of travel.
// Project onto screen-right so a hairpin crossing the rear bearing can't
// jump from the leftmost to the rightmost choice at the angle wrap.
export function orderFork(paths:Record<string,Point[]>,from:string,to:string,choices:string[]) {
  if(choices.length<2) return choices
  function arm(node:string) {
    const forward=paths[to+'>'+node]
    const points=forward??paths[node+'>'+to]
    const step=forward?1:-1
    let i=forward?0:points.length-1
    const [x,,z]=points[i]
    let distance=0
    while(points[i+step]) {
      const [a,,b]=points[i],[u,,v]=points[i+step]
      const length=Math.hypot(u-a,v-b)
      if(distance+length>=3) {
        const t=(3-distance)/length
        return [a-x+t*(u-a),b-z+t*(v-b)]
      }
      distance+=length
      i+=step
    }
    return [points[i][0]-x,points[i][2]-z]
  }
  const [x,z]=arm(from)
  const offset=(dest:string)=>{
    const [u,v]=arm(dest)
    return z*u-x*v
  }
  return [...choices].sort((a,b)=>offset(a)-offset(b))
}
