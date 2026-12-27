// Metres relative to the calibrated seated eye. The horizontal section has
// a broad base for leaning and tapers toward the end of a forward stroke.
// Padding allows for eye separation, the near plane and tracking variation.
export const seated={forward:.55,back:.25,side:.30,up:.15,down:.25,padding:.10}
const add=(a,b,t)=>a.map((v,i)=>v+t*b[i])
const delta=(a,b)=>b.map((v,i)=>v-a[i])
const round=x=>+x.toFixed(3)
const distance=(a,b)=>Math.hypot(...delta(a,b))

// Clip the triangle itself to the convex volume. Corner rays alone miss
// thin posts, narrow beams and faces entirely inside the slice.
function contact(face,origin,axes,planes,units) {
  let poly=[face.a,face.b,face.c].map(p=>{
    const x=(p[0]-origin[0])/units,y=(p[1]-origin[1])/units
    const [c,s]=axes
    return [x*c+y*s,x*s-y*c,(p[2]-origin[2])/units]
  })
  for(const [a,b,c,d] of planes) {
    const rest=([x,y,z])=>d-a*x-b*y-c*z
    const next=[]
    let prev=poly.at(-1),u=rest(prev)
    for(const p of poly) {
      const v=rest(p)
      if((u<0)!==(v<0)) next.push(add(prev,delta(prev,p),u/(u-v)))
      if(v>=0) next.push(p)
      prev=p
      u=v
    }
    if(!next.length) return
    poly=next
  }
  return [0,1,2].map(i=>poly.reduce((s,p)=>s+p[i],0)/poly.length)
}

function track(points) {
  const ds=[0]
  for(let i=1;i<points.length;i++) ds.push(ds.at(-1)+distance(points[i-1],points[i]))
  function at(d) {
    if(d<=0) return points[0]
    if(d>=ds.at(-1)) return points.at(-1)
    let lo=0,hi=ds.length-1
    while(hi-lo>1) {
      const mid=(lo+hi)>>1
      if(ds[mid]<d) lo=mid
      else hi=mid
    }
    return add(points[lo],delta(points[lo],points[hi]),(d-ds[lo])/(ds[hi]-ds[lo]))
  }
  return {at,length:ds.at(-1)}
}

export function cameraRisks(world,course,plan={}) {
  const cfg={...seated,...plan.camera}
  for(const k of Object.keys(seated)) if(!Number.isFinite(cfg[k])||cfg[k]<0||cfg[k]>3)
    throw Error('Invalid seated camera dimension '+k)
  const {forward,back,side,up,down,padding}=cfg
  const units=course.map?32:course.units??32
  const tracks=new Map(),incoming=new Map(),risks=[]
  for(const [key,path] of Object.entries(course.paths)){
    const p=path.map(([x,h,z])=>[-z,-x,h])
    tracks.set(key,track(p))
    if(course.turns) tracks.set(key.split('>').reverse().join('>'),track(p.slice().reverse()))
  }
  const exits=key=>course.turns?.[key]??course.nodes[key.split('>')[1]][2]
  for(const key of tracks.keys()) for(const exit of exits(key)){
    const next=key.split('>')[1]+'>'+exit
    if(!incoming.has(next)) incoming.set(next,[])
    incoming.get(next).push(key)
  }
  for(const [key,t] of tracks) {
    const [,end]=key.split('>')
    const floating=course.float?.includes(course.paths[key]?key:key.split('>').reverse().join('>'))
    const steps=Math.ceil(t.length/.125),stride=t.length/steps
    // Inflate by half a sample to cover the entire intervening displacement.
    const pad=padding+stride/2, slope=side/(forward||1)
    const planes=[[1,0,0,forward+pad],[-1,0,0,back+pad],[0,0,1,up+pad],[0,0,-1,down+pad]]
    for(const sign of [-1,1]) planes.push([0,sign,0,side+pad],[slope,sign,0,side+pad*Math.hypot(1,slope)])
    const radius=Math.hypot(Math.max(forward,back)+pad,side+pad,Math.max(up,down)+pad)
    const latest=new Map()
    for(let i=0;i<=steps;i++){
      const d=i*stride,here=t.at(d),origin=here.map(v=>v*units)
      const faces=world.nearby(origin,radius*units)
      if(!faces.size) continue
      // Match Voyage.matrix's 1.4 m tangent including each legal fork arm.
      const prev=d<1.4?[...(incoming.get(key)??[]),null]:[null]
      const next=t.length-d<1.4?exits(key).map(id=>end+'>'+id):[null]
      for(const before of prev) for(const after of next){
        const a=before?tracks.get(before).at(tracks.get(before).length+d-1.4):t.at(d-1.4)
        const b=after?tracks.get(after).at(d+1.4-t.length):t.at(d+1.4)
        const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
        const axes=[Math.cos(yaw),Math.sin(yaw)]
        for(const face of faces){
          const hit=contact(face,origin,axes,planes,units)
          if(!hit) continue
          const [f,r,h]=hit
          const side=Math.abs(h)>Math.hypot(f,r)?(h>0?'above':'below'):
            Math.abs(r)>Math.abs(f)?(r>0?'right':'left'):(f>0?'ahead':'behind')
          const allowed=!!(floating&&plan.passThroughTextures?.includes(face.texture))
          const last=latest.get(allowed)
          const gap=Math.hypot(...hit)
          const info={at:round(d/t.length),eye:origin.map(round),yaw:round(yaw*180/Math.PI),
            offset:hit.map(round),side,texture:face.texture,distance:round(gap),before,after}
          if(last && d-last.to<=.38){
            last.to=round(d)
            if(gap<last.distance) Object.assign(last,info)
          } else {
            const row={edge:key,from:round(d),to:round(d),allowed,...info}
            latest.set(allowed,row)
            risks.push(row)
          }
        }
      }
    }
  }
  return risks
}

// Use the seated view plus a view turned toward the nearest flagged face.
// The contact point itself can be inside a wall, so keep the camera at eye.
export function inspectionPose({eye,yaw,offset:[f,r,h]},toward=false) {
  return [...eye,toward?yaw-Math.atan2(r,f)*180/Math.PI:yaw,
    toward?Math.atan2(h,Math.hypot(f,r))*180/Math.PI:0].map(round)
}
