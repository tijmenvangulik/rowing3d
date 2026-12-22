// Input is a Z-up triangle soup in 32 units per metre. Vertices are
// [x,y,z,u,v] with UVs in texels. Front faces have CCW winding.
// No navigation graph, entities, or semantic surface labels are required.
export function survey(triangles) {
  const index=new Map(),bin=v=>Math.floor(v/128)
  const bounds=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
  for(const {vertices:[a,b,c],texture} of triangles) {
    const ab=b.map((v,i)=>v-a[i]),ac=c.map((v,i)=>v-a[i])
    const det=ab[0]*ac[1]-ab[1]*ac[0]
    const normal=[ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],det]
    const area=dot(normal,normal)
    if(area<1e-10) continue
    for(let i=0;i<3;i++){
      bounds[i]=Math.min(bounds[i],a[i],b[i],c[i])
      bounds[i+3]=Math.max(bounds[i+3],a[i],b[i],c[i])
    }
    const slope=Math.hypot(ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2])/Math.abs(det)
    const face={a,b,c,ab,ac,det,slope,texture,normal,area,bb:dot(ab,ab),bc:dot(ab,ac),cc:dot(ac,ac)}
    for(let i=bin(Math.min(a[0],b[0],c[0]));i<=bin(Math.max(a[0],b[0],c[0]));i++)
      for(let j=bin(Math.min(a[1],b[1],c[1]));j<=bin(Math.max(a[1],b[1],c[1]));j++) {
        const key=i+','+j
        if(!index.has(key)) index.set(key,[])
        index.get(key).push(face)
      }
  }
  function surfaces(x,y){
    const faces=index.get(bin(x)+','+bin(y))
    if(!faces) return []
    const hits=[]
    for(const {a,ab,ac,det,slope,texture} of faces) {
      if(Math.abs(det)<1e-6) continue
      const u=((x-a[0])*ac[1]-(y-a[1])*ac[0])/det
      if(u< -1e-6||u>1.000001) continue
      const v=((y-a[1])*ab[0]-(x-a[0])*ab[1])/det
      if(v< -1e-6||u+v>1.000001) continue
      const at=i=>a[i]+u*ab[i]+v*ac[i]
      hits.push({floor:at(2),up:det>0,slope,texture,u:at(3),v:at(4)})
    }
    hits.sort((a,b)=>a.floor-b.floor)
    const out=[]
    for(const hit of hits) {
      if(!hit.up || hit.slope>1) continue
      const ceiling=hits.find(s=>s.floor>hit.floor+.01)?.floor??Infinity
      if(ceiling-hit.floor>=1) out.push({...hit,ceiling})
    }
    return out
  }
  // Intersect a segment with each candidate triangle, including vertical walls.
  function line(p,q,pass=[]) {
    for(let i=bin(Math.min(p[0],q[0]));i<=bin(Math.max(p[0],q[0]));i++)
      for(let j=bin(Math.min(p[1],q[1]));j<=bin(Math.max(p[1],q[1]));j++) {
        for(const {a,ab,ac,normal,area,bb,bc,cc,texture} of index.get(i+','+j)??[]) {
          const plane=dot(normal,a)
          const d=dot(normal,p)-plane,e=dot(normal,q)-plane
          if(d*e>0 || d===e || pass.includes(texture)) continue
          const t=d/(d-e)
          const r=[0,1,2].map(k=>p[k]+t*(q[k]-p[k])-a[k])
          const b=dot(ab,r),c=dot(ac,r)
          const u=(cc*b-bc*c)/area,v=(bb*c-bc*b)/area
          if(u>=-1e-6 && v>=-1e-6 && u+v<=1.000001) return false
        }
      }
    return true
  }
  const column=(x,y)=>surfaces(x,y).map(s=>[s.floor,s.ceiling])
  const clear=([x,y,z],pass=[])=>line([x-8,y,z],[x+8,y,z],pass) && line([x,y-8,z],[x,y+8,z],pass) &&
    surfaces(x,y).some(s=>s.floor<z && z+4<=s.ceiling)
  // The same bins include vertical walls and undersides for camera review.
  function nearby([x,y,z],r) {
    const found=new Set()
    for(let i=bin(x-r);i<=bin(x+r);i++) for(let j=bin(y-r);j<=bin(y+r);j++)
      for(const face of index.get(i+','+j)??[]) {
        const {a,b,c}=face
        if(Math.min(a[2],b[2],c[2])<=z+r && Math.max(a[2],b[2],c[2])>=z-r &&
           Math.min(a[0],b[0],c[0])<=x+r && Math.max(a[0],b[0],c[0])>=x-r &&
           Math.min(a[1],b[1],c[1])<=y+r && Math.max(a[1],b[1],c[1])>=y-r) found.add(face)
      }
    return found
  }
  return {surfaces,bounds,line,clear,column,nearby}
}
