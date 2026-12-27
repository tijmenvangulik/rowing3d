import type { Course, Point } from './course'

export type Ports=Record<string,[number,number]>
type Passage=[chain:string,halfWidth:number,...bends:number[]]
// Chains are authored bank to bank. Each signed bend is the lateral offset
// in metres halfway along that leg. Bearings use the local entry tangents.
export function waterways(ports:Ports,chains:Passage[],tour:string){
  const nodes:Course['nodes']={},paths:Record<string,Point[]>={},turns:Record<string,string[]>={}
  for(const [id,[x,z]] of Object.entries(ports))nodes[id]=[x,-z,[]]
  const widths:Record<string,number>={}
  function passage(a:string,b:string,bow:number,width=16){
    const [x,z]=ports[a],[u,v]=ports[b],length=Math.hypot(u-x,v-z)
    const count=Math.ceil(length/1.7)
    nodes[a][2].push(b)
    nodes[b][2].push(a)
    const key=a+'>'+b
    widths[key]=width
    paths[key]=Array.from({length:count+1},(_,i)=>{
      const t=i/count,d=i===count?0:bow*Math.sin(Math.PI*t)/length
      return [x+(u-x)*t-(v-z)*d,1.05,z+(v-z)*t+(u-x)*d]
    })
  }
  function reach(names:string,bows:number[],width:number){
    const ids=names.split(' ')
    if(ids.length!==bows.length+1) throw Error('Bend count for '+names)
    bows.forEach((bow,i)=>passage(ids[i],ids[i+1],bow,width))
  }
  for(const [names,w,...bows] of chains)reach(names,bows,w)
  const entry=(a:string,b:string)=>{
    const path=paths[a+'>'+b],p=path?path[3]:paths[b+'>'+a].at(-4)!
    return Math.atan2(p[2]-ports[a][1],p[0]-ports[a][0])
  }
  for(const [a,[,,links]] of Object.entries(nodes))for(const b of links){
    const heading=entry(b,a)+Math.PI
    const turn=(id:string)=>{
      const d=entry(b,id)-heading
      return Math.atan2(Math.sin(d),Math.cos(d))
    }
    turns[a+'>'+b]=nodes[b][2].filter(id=>id!==a).sort((l,r)=>turn(l)-turn(r))
  }
  const cruise=tour.split(' ')
  const preferred:Record<string,string>={}
  for(let i=1;i<cruise.length;i++)preferred[cruise[i-1]+'>'+cruise[i]]=cruise[i+1]??cruise[1]
  return {nodes,paths,turns,preferred,widths}
}

// Carve the valleys into a shared height field. Render, steering and the
// discovery chart sample the same surface, including along triangle seams.
export const step=6,side=133,limit=(side-1)*step/2
type Shape=(x:number,z:number,d:number,rough:number)=>number
export function basin({paths,widths}:ReturnType<typeof waterways>,shape:Shape){
  let field:Float32Array|undefined
  function heights(){
    if(field)return field
    const h=new Float32Array(side*side).fill(100)
    for(const [key,path] of Object.entries(paths)){
      const w=widths[key],radius=Math.ceil((w+54)/step)
      for(const [x,,z] of path){
        const u=(x+limit)/step,v=(z+limit)/step
        for(let j=Math.max(0,Math.floor(v)-radius);j<=Math.min(side-1,v+radius);j++)
          for(let i=Math.max(0,Math.floor(u)-radius);i<=Math.min(side-1,u+radius);i++){
            const k=j*side+i
            h[k]=Math.min(h[k],Math.sqrt((u-i)**2+(v-j)**2)*step-w)
          }
      }
    }
    for(let i=0;i<h.length;i++){
      const x=i%side*step-limit,z=Math.floor(i/side)*step-limit
      const d=h[i],rough=Math.sin(x*.28+z*.14)*Math.cos(z*.39)+Math.cos(x*1.64+z*2.32)*.52
      h[i]=Math.max(0,shape(x,z,d,rough))
    }
    return field=h
  }
  function elevation(x:number,z:number){
    const u=(x+limit)/step,v=(z+limit)/step,i=Math.floor(u),j=Math.floor(v)
    if(i<0||j<0||i>=side-1||j>=side-1)return 123
    const h=heights(),k=j*side+i,a=u-i,b=v-j
    if(a+b<1)return h[k]*(1-a-b)+h[k+1]*a+h[k+side]*b
    return h[k+side+1]*(a+b-1)+h[k+1]*(1-b)+h[k+side]*(1-a)
  }
  return {heights,elevation}
}
