// Prefer common landing heights, then cover remaining steps and small rooms.
export function layerHeights(columns) {
  const counts=new Map()
  for(const levels of columns) for(const {floor} of levels) {
    const h=Math.round(floor+46)
    counts.set(h,(counts.get(h)??0)+1)
  }
  const chosen=[]
  for(const [h] of [...counts].sort((a,b)=>b[1]-a[1])) {
    if(!chosen.some(z=>Math.abs(z-h)<=56)) chosen.push(h)
  }
  return chosen.sort((a,b)=>b-a)
}
export function layerAt(levels,z) {
  if(!Number.isFinite(z)) return levels.at(-1)
  return levels.find(s=>Math.abs(s.floor+46-z)<=56 && z<s.ceiling)
}
