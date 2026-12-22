// Sample rendered triangles and use collision checks independently.
const eye=46, maxStep=18, spacing=4
export function floors(level,x,y) {
  return level.surfaces(x,y).filter(s=>!level.avoid?.includes(s.texture) && s.ceiling-s.floor>=eye+4).map(s=>s.floor)
}
export function traceFloor(level,controls,edge) {
  const samples=[]
  let floor,dist=0
  function add(x,y) {
    const near=floor??(controls[0][2]-eye)
    const levels=floors(level,x,y).sort((a,b)=>Math.abs(a-near)-Math.abs(b-near))
    const next=levels[0]
    if(next===undefined || Math.abs(next-near)>(samples.length?maxStep:32))
      throw Error(edge+' missing tread near ['+[x,y].map(Math.round)+'] from floor '+near+' to ['+levels+'] surfaces '+JSON.stringify(level.surfaces(x,y)))
    if(samples.length) dist+=Math.hypot(x-samples.at(-1).x,y-samples.at(-1).y)
    floor=next
    samples.push({x,y,floor,dist})
  }
  add(...controls[0])
  for(let i=1;i<controls.length;i++) {
    const [x,y]=controls[i-1],[u,v]=controls[i]
    const n=Math.ceil(Math.hypot(u-x,v-y)/spacing)
    for(let j=1;j<=n;j++) add(x+(u-x)*j/n,y+(v-y)*j/n)
  }
  if(Math.abs(floor+eye-controls.at(-1)[2])>32)
    throw Error(edge+' arrives on a different level, floor '+floor)
  // Ease over adjacent risers. Keep the two endpoints tied to exact landings.
  return samples.map(({x,y,floor,dist},i)=>{
    let sum=0,weight=0
    for(let j=i;j>=0 && dist-samples[j].dist<36;j--) {
      const w=36-(dist-samples[j].dist)
      sum+=samples[j].floor*w
      weight+=w
    }
    for(let j=i+1;j<samples.length && samples[j].dist-dist<36;j++) {
      const w=36-(samples[j].dist-dist)
      sum+=samples[j].floor*w
      weight+=w
    }
    const smooth=i===0||i===samples.length-1?floor:sum/weight
    const z=Math.max(floor-10,Math.min(floor+10,smooth))+eye
    const p=[x,y,z].map(v=>+v.toFixed(3))
    if(!level.clear(p)) throw Error(edge+' insufficient clearance at ['+p+'] floor '+floor+' open '+JSON.stringify(level.column(x,y)))
    return p
  })
}

// Check the ride between samples as well as the samples themselves.
export function support(level,[x,y,z]) {
  const surface=level.surfaces(x,y).find(s=>s.floor<=z && z<s.ceiling)
  if(!surface) return 'no supporting geometry'
  if(level.avoid?.includes(surface.texture)) return 'excluded texture '+surface.texture
  const height=z-surface.floor
  if(Math.abs(height-eye)>12) return 'eye height '+height.toFixed(1)+' above floor '+surface.floor
  return null
}
