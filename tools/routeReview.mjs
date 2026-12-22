// Review the rider's actual approaches. Distances are in metres on the
// finished 3D track, so splitting an edge cannot hide a short decision.
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
function at(points,d) {
  for(let i=1;i<points.length;i++) {
    const a=points[i-1],b=points[i],length=distance(a,b)
    if(d<=length && length) return a.map((v,k)=>v+(b[k]-v)*d/length)
    d-=length
  }
  return points.at(-1)
}
const bearing=(a,b)=>Math.atan2(a[0]-b[0],a[2]-b[2])
const degrees=r=>Math.round(Math.atan2(Math.sin(r),Math.cos(r))*180/Math.PI)
export function decisions({paths,turns={}}) {
  const track=key=>paths[key]??paths[key.split('>').reverse().join('>')].slice().reverse()
  const rows=[]
  for(const [approach,exits] of Object.entries(turns)){
    if(exits.length!==2) continue
    const node=approach.split('>')[1],incoming=track(approach).slice().reverse()
    const heading=bearing(at(incoming,3),incoming[0])
    const arms=exits.map(exit=>{
      let key=node+'>'+exit, metres=0
      const angle=degrees(bearing(incoming[0],at(track(key),3))-heading)
      const seen=new Set()
      while(!seen.has(key)){
        seen.add(key)
        const path=track(key)
        for(let j=1;j<path.length;j++) metres+=distance(path[j-1],path[j])
        if(turns[key].length===2) break
        key=key.split('>')[1]+'>'+turns[key][0]
      }
      return {exit,angle,next:key.split('>')[1],metres:+metres.toFixed(1)}
    })
    rows.push({approach,arms})
  }
  return rows
}

// Length-weighted 3D proximity. A bridge and its underpass stay separate.
// This measures similarity, not quality. Some corridors are unavoidable.
export function overlap(course,reference,radius=1) {
  const bins=new Map()
  const cell=v=>Math.floor(v/radius)
  function sample(c,visit){
    for(const path of Object.values(c.paths)) for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],length=distance(a,b),count=Math.ceil(length/.25)
      for(let j=0;j<count;j++) visit(a.map((v,k)=>v+(b[k]-v)*(j+.5)/count),length/count)
    }
  }
  sample(reference,p=>{
    const key=p.map(cell).join()
    if(!bins.has(key)) bins.set(key,[])
    bins.get(key).push(p)
  })
  let total=0,shared=0
  sample(course,(p,length)=>{
    total+=length
    const [x,y,z]=p.map(cell)
    for(let i=x-1;i<=x+1;i++) for(let j=y-1;j<=y+1;j++) for(let k=z-1;k<=z+1;k++){
      if(bins.get([i,j,k].join())?.some(q=>distance(p,q)<=radius)){
        shared+=length
        return
      }
    }
  })
  return Math.round(100*shared/total)
}
