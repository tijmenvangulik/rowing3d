import { finishLandscape } from './landmarks'
import { aurora, widths, side, step, limit, heights, elevation, fjordDrive } from '../game/aurora'
import type { Point } from '../game/course'
import type { DriveSurface } from '../game/freeDrive'

const {sin,cos,PI}=Math
const snow=0xc8daef,wood=0x503949,night=0x172039,glow=0xffd17a,red=0xc6433e
export function fjordMesh(){
  const data:number[]=[],h=heights()
  let seed=823
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function tri(a:Point,b:Point,c:Point,color:number,k=1){
    for(const [x,y,z] of [a,b,c])data.push(x,y,z,(color>>16)*k/255,((color>>8)&255)*k/255,(color&255)*k/255)
  }
  function quad(a:Point,b:Point,c:Point,d:Point,color:number,k=1){
    tri(a,b,c,color,k)
    tri(a,c,d,color,k)
  }
  function slope(a:Point,b:Point,c:Point){
    const top=Math.max(a[1],b[1],c[1])
    if(!top)return
    const dx=(b[1]-a[1])/step,dz=(c[1]-a[1])/step
    const steep=Math.hypot(dx,dz)
    const ice=top>30+sin(a[0]*.06)*10+steep*9 || steep<.64 && top>2
    const color=ice?snow:steep>1.1?0x405276:top>6?0x637495:0x38546b
    tri(a,b,c,color,.79+.18*(dx+.65*dz)/Math.hypot(1,steep)+rand()*.1)
  }
  function pine(x:number,y:number,z:number,size:number){
    for(let j=0;j<3;j++){
      const ring=(i:number):Point=>[x+cos(i*PI*.5)*size*(.3-.06*j),y+size*(j*.27-.08),z+sin(i*PI*.5)*size*(.3-.06*j)]
      for(let i=0;i<4;i++)tri(ring(i),ring(i+1),[x,y+size*(.56+.25*j),z],j===2?0x98b7cc:j?0x245064:0x173748,i%2?.78:1)
    }
  }
  for(let j=0;j<side-1;j++)for(let i=0;i<side-1;i++){
    const k=j*side+i,x=i*step-limit,z=j*step-limit
    const a:Point=[x,h[k],z],b:Point=[x+step,h[k+1],z],c:Point=[x,h[k+side],z+step],d:Point=[x+step,h[k+side+1],z+step]
    slope(a,b,c)
    slope(d,c,b)
    if(h[k]>2&&h[k]<30&&rand()<.17)pine(x,h[k]-.6,z,4+rand()*7)
  }
  // Local coordinates follow each stretch of water. Positive X is starboard.
  const obstacles:{x:number,z:number,r:number}[]=[]
  const drive:DriveSurface=(pose,u,v)=>{
    const level=fjordDrive(pose,u,v)
    if(level===undefined)return
    for(const o of obstacles)if((u/100-o.x)**2+(v/100-o.z)**2<o.r**2)return
    return level
  }
  function frame(key:string,t:number){
    const path=aurora.paths![key],i=Math.floor((path.length-1)*t)
    const [x,,z]=path[i],[u,,v]=path[i+1]
    const a=Math.atan2(v-z,u-x)
    const p=(r:number,y:number,s:number):Point=>[x-sin(a)*r+cos(a)*s,y,z+cos(a)*r+sin(a)*s]
    function obstacle(r:number,s:number,radius:number){
      const [x,,z]=p(r,0,s)
      obstacles.push({x,z,r:radius})
    }
    function box(r:number,y:number,s:number,w:number,h:number,d:number,color:number,roof=color){
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
      const edge=(i:number,k:number)=>p(r+corners[i%4][0]*w/2,k,s+corners[i%4][1]*d/2)
      for(let i=0;i<4;i++)quad(edge(i,y),edge(i+1,y),edge(i+1,y+h),edge(i,y+h),color,i%2?.97:.79)
      quad(edge(0,y+h),edge(1,y+h),edge(2,y+h),edge(3,y+h),roof)
    }
    return {p,box,obstacle}
  }
  function village(key:string,bank:number,church=false){
    for(let i=0;i<5;i++){
      if(key==='Wharf>Village'&&i>=3)continue
      const {p,box,obstacle}=frame(key,.17+i*.155)
      const r=bank*(widths[key]-.5+rand()*2),wall=[red,0xe79142,0xa03742,0x257c84,red][i]
      const height=church&&i===2?9:4+rand()*2
      box(r,1,0,12,.65,11,wood,snow)
      for(const j of [-1,1]){
        box(r-bank*5,0,j*4,.48,1.85,.48,wood)
        obstacle(r-bank*3,j*2.8,3.8)
      }
      box(r,1.65,0,7,height,8,wall)
      for(const j of [-1,1]){
        box(r,3.3,j*4,2.6,1.45,.24,glow)
        box(r,3.25,j*4,.13,1.55,.32,wood)
      }
      for(const end of [-1,1]){
        const e=r+end*3.5
        tri(p(e,height+1.65,-4),p(e,height+5,0),p(e,height+1.65,4),wall)
        quad(p(r-4,height+1.4,4.6*end),p(r+4,height+1.4,4.6*end),p(r+4,height+5.2,0),p(r-4,height+5.2,0),snow,end<0?.78:1)
        for(const j of [-1,1])box(e,3.2,j*2,.15,1.5,1.24,glow)
        box(e,1.65,0,.2,2.7,1.3,night)
        box(e,4.6,0,.24,.3,6,snow)
        for(const j of [-1,1])box(e,3.16,j*2,.2,1.59,.12,wood)
      }
      box(r+1,height+3,1.2,.88,3,.85,wood,snow)
      if(church&&i===2){
        box(r,9,0,4,8,4,ivory)
        box(r,15,0,4.15,1.2,4.15,glow)
        for(let j=0;j<4;j++){
          const corner=(n:number)=>p(r+3.5*cos(n*PI/2),17,3.5*sin(n*PI/2))
          tri(corner(j),corner(j+1),p(r,26,0),night)
        }
      }
    }
  }
  const ivory=0xf3dfbb
  village('Haven>Ferry',-1)
  village('Haven>Ferry',1,true)
  village('Herring>Skerry',-1)
  village('Chapel>Falls',1,true)
  village('Wharf>Village',-1)
  village('Skerry>Mill',1)
  for(const key of ['Haven>Ferry','Mill>Trestle','Village>Seal']){
    const {box,p,obstacle}=frame(key,key==='Haven>Ferry'?.84:.52)
    const y=key==='Haven>Ferry'?16:23
    box(0,y,0,112,1.1,6,night,snow)
    for(const j of [-1,1]){
      for(let i=0;i<3;i++){
        const r=j*(12+i*16)
        box(r,0,0,2,y,3,0x67566a)
        obstacle(r,0,2)
      }
      for(let i=0;i<14;i++){
        const arch=(n:number,h:number)=>p(12*cos(n*PI/14),y-11+11*sin(n*PI/14)+h,j*2.65)
        quad(arch(i,0),arch(i+1,0),arch(i+1,1),arch(i,1),red)
        if(i%2===0)box(12*cos(i*PI/14),y-11+11*sin(i*PI/14),j*2.65,.3,11*(1-sin(i*PI/14)),.3,red)
      }
    }
    if(key==='Haven>Ferry')for(let i=-2;i<=2;i++){
      box(i*10,y+1.1,0,9.7,3,3,red,snow)
      for(let j=-2;j<=2;j++)box(i*10+j*1.65,y+2.2,0,1.08,1,3.08,glow)
    }
  }
  // A vaulted sea cave and ice pillars. The arch opens onto the eastern basin.
  for(const key of ['Narrows>Cavern','Cavern>Iceberg']){
    const path=aurora.paths![key]
    const ring=(i:number,j:number)=>{
      const {p}=frame(key,i/(path.length-1))
      const angle=j*PI/10
      return p((9.8+sin(i*.46+j))*cos(angle),15*sin(angle)*(1+.08*sin(i*.62)),0)
    }
    const start=key==='Narrows>Cavern'?12:9,end=path.length-13
    for(let i=start;i<end;i+=2){
      const {p,obstacle}=frame(key,i/(path.length-1))
      for(let j=0;j<10;j++){
        const a=ring(i,j),b=ring(i+2,j),c=ring(i+2,j+1),d=ring(i,j+1)
        quad(a,b,c,d,j<2||j>7?0x268098:0x2a4669,.72+.28*rand())
        if(i===start||i+2>=end){
          // The eastern lip backs onto the Seal channel.
          const width=key==='Cavern>Iceberg' && i+2>=end ? 15 : 29
          const lip=(j:number)=>p(width*cos(j*PI/10),34*sin(j*PI/10),0)
          quad(a,d,lip(j+1),lip(j),0x7794bc,.7+.3*rand())
        }
      }
      for(const s of [-1,1])obstacle(10*s,0,2.35)
    }
  }
  for(const key of ['Glacier>Needles','Iceberg>Seal','Falls>Observatory','Grotto>Beacon']){
    for(let i=0;i<20;i++){
      const {p,obstacle}=frame(key,.1+.8*rand()),r=(i%2?1:-1)*(7+rand()*6),size=.6+rand()*2.1
      for(let j=0;j<6;j++){
        const edge=(k:number,y:number)=>p(r+size*cos(k*PI/3),y,size*sin(k*PI/3))
        quad(edge(j,0),edge(j+1,0),edge(j+1,size*.42),edge(j,size*.42),0x5fcdda)
        tri(edge(j,size*.42),edge(j+1,size*.42),p(r+.3,size*1.36,0),snow,.74+rand()*.26)
      }
      obstacle(r,0,size+.3)
    }
  }
  return finishLandscape(aurora,data,drive)
}
