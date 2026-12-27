import type { Course, OriginalCourse, Point } from './course'
import type { DriveSurface } from './freeDrive'

export const sunspireScene='Stillwater/Sunspire'
export const boundary=390
// East, south, elevation, bearing clockwise from east, then exits left to right.
// A shared tangent at each junction keeps the view continuous through every turn.
const places:Record<string,[number,number,number,number,string,string?]>={
  Marina:[-92,234,0,-90,'Quay'],
  Quay:[-92,195,0,-90,'Breakwater','Old Town'],
  Breakwater:[-163,184,0,175,'Palm Key','Beacon'],
  'Palm Key':[-217,269,0,72,'Sandbar'],
  Sandbar:[-117,350,0,5,'Ferry'],
  Ferry:[58,345,0,-88,'Pier'],
  Beacon:[-274,144,0,-112,'Sea Gate','Dunes'],
  'Sea Gate':[-316,16,0,-95,'Needles'],
  Needles:[-290,-134,0,-46,'Cove'],
  Cove:[-172,-219,0,-35,'Fjord','Waterfall'],
  Fjord:[-43,-311,0,-5,'North Beach'],
  'North Beach':[117,-278,0,29,'Reef','Orchard'],
  Reef:[270,-193,0,64,'Lagoon'],
  Lagoon:[319,-40,0,86,'Atoll','Boathouse'],
  Atoll:[315,180,0,124,'Sails'],
  Sails:[162,300,0,170,'Pier'],
  Pier:[-10,299,0,184,'Marina'],
  'Old Town':[-86,132,6,-73,'Vineyard','Clocktower'],
  Vineyard:[-143,75,11,-142,'Dunes','Monastery'],
  Dunes:[-229,44,7,-101,'Pines'],
  Pines:[-199,-62,19,-44,'High Pass','Fern Cave'],
  'High Pass':[-155,-142,36,-33,'Ridge'],
  Ridge:[-61,-183,57,4,'Observatory','Crags'],
  Observatory:[44,-203,73,-8,'East Peak'],
  'East Peak':[130,-153,61,72,'Meadow'],
  Crags:[-8,-110,68,79,'Summit'],
  Summit:[56,-56,71,-20,'Meadow'],
  Meadow:[161,-72,40,41,'Terraces','Windmill'],
  Terraces:[224,-40,21,65,'Boathouse'],
  Boathouse:[255,58,0,99,'Estuary'],
  Estuary:[200,184,0,148,'Sails','Canal'],
  Canal:[105,211,0,174,'Locks'],
  Locks:[16,221,0,158,'Pier'],
  Clocktower:[-20,104,7,4,'Arcade','Market Square'],
  Market:[61,146,5,17,'Gardens','Canal'],
  Gardens:[147,125,8,-46,'East Road'],
  'East Road':[176,47,15,-107,'Mill Pond'],
  'Mill Pond':[112,13,17,178,'Library','Aqueduct'],
  Library:[54,77,10,77,'Gardens','Market Square'],
  'Market Square':[10,122,7,73,'Market','Locks'],
  Monastery:[-128,-13,20,-47,'Fern Cave','Viaduct'],
  'Fern Cave':[-113,-67,19,-15,'Gallery'],
  Gallery:[-45,-55,16,53,'Viaduct'],
  Viaduct:[-32,12,16,94,'Arcade'],
  Arcade:[19,58,11,2,'Library'],
  Waterfall:[-89,-217,1,19,'Underground River'],
  'Underground River':[-11,-170,3,26,'Crystal Hall'],
  'Crystal Hall':[77,-141,4,40,'Spring'],
  Spring:[101,-89,12,78,'Windmill'],
  Orchard:[188,-196,7,64,'Terraces'],
  Windmill:[134,-4,20,116,'Mill Pond'],
  Aqueduct:[22,-3,20,178,'Viaduct'],
}
export function junctionNormal(node:string){
  const a=places[node][3]*Math.PI/180
  return [Math.sin(a),-Math.cos(a)]
}

const nodes:Course['nodes']={},paths:Record<string,Point[]>={}
for(const [name,[x,z,h,yaw,left,right]] of Object.entries(places)) {
  const exits=right?[left,right]:[left]
  nodes[name]=[x,-z,exits]
  for(const to of exits) {
    const [u,v,k,end]=places[to]
    const distance=Math.hypot(x-u,z-v)
    const count=Math.ceil(distance/2)
    const handle=distance*.39
    const a=yaw*Math.PI/180,b=end*Math.PI/180
    paths[name+'>'+to]=Array.from({length:count+1},(_,i)=>{
      const t=i/count,s=1-t,f=t*t*(3-2*t),w=3*s*t*handle
      return [x+(u-x)*f+w*(s*Math.cos(a)-t*Math.cos(b)),1.05+(h+(k-h)*t**3*(10-15*t+6*t*t)),
        z+(v-z)*f+w*(s*Math.sin(a)-t*Math.sin(b))]
    })
  }
}
const turns:Record<string,string[]>={}
for(const key in paths) turns[key]=nodes[key.split('>')[1]][2]
export const sunspire:OriginalCourse={
  flavour:"You can spend a whole lap skimming the coast without climbing a metre. Head inland and the island opens up in layers. At Pines, slip under the ridge through Fern Cave or climb 54 m over High Pass to the observatory, then coast down towards Meadow.",
  scene:sunspireScene,name:'Sunspire Island',id:'sunspire',nodes,paths,turns,
  start:'Marina',spawns:['Marina','Old Town','Pines','Ridge','Waterfall','Meadow','Lagoon','Market','Monastery']}

// Index the road samples locally. At a crossing the boat's current elevation
// distinguishes the road deck from the cave underneath it.
export const keys=[[-257,260],[-107,305],[144,262],[233,239],[285,66],[-352,-77],[-92,-253]]
const cell=6,extent=65,width=extent*2+1
const offset=(i:number,j:number)=>(j+extent)*width+i+extent
// Narrow the approach to shared junctions before the grades diverge.
export const roadWidth=(i:number,count:number)=>Math.min(5,2.35+Math.min(i,count-1-i)*.095)
type Sample={width:number,x:number,z:number,y:number,cave:boolean,end:Point}
const near=new Map<number,Sample[]>()
const grid=new Float32Array(width*width)
export function covered(key:string,t:number) {
  switch(key) {
    case 'Waterfall>Underground River':return t>.25
    case 'Underground River>Crystal Hall':return true
    case 'Crystal Hall>Spring':return true
    case 'Spring>Windmill':return t<.65
    case 'Pines>Fern Cave':return t>.42
    case 'Fern Cave>Gallery':return t<.76
    default:return false
  }
}
let ready=false
function prepare() {
  if(ready)return
  ready=true
  for(const [key,path] of Object.entries(paths)) path.forEach(([x,h,z],k)=>{
    const q={width:roadWidth(k,path.length),x,z,y:h-1.05,end:path[Math.min(k+1,path.length-1)],cave:covered(key,k/(path.length-1))}
    const i=Math.round(x/cell),j=Math.round(z/cell)
    for(let a=i-2;a<=i+2;a++) for(let b=j-2;b<=j+2;b++){
      const index=offset(a,b)
      if(!near.has(index))near.set(index,[])
      near.get(index)!.push(q)
    }
  })
  for(let j=-extent;j<=extent;j++)for(let i=-extent;i<=extent;i++){
    const x=i*cell,z=j*cell
    const mound=(u:number,v:number,w:number,d:number,h:number)=>
      h*Math.exp(-(((x-u)/w)**2+((z-v)/d)**2))
    const coast=1-((x+5)/263)**2-((z+17)/232)**2
    const noise=2*Math.cos(.11*x+.04*z)+2*Math.sin(.09*z)+4*Math.cos(.048*x-.02*z)
    let y=coast*16+noise+mound(0,-126,113,81,101)+mound(105,-154,48,54,54)
      +mound(-139,-52,67,70,46)+mound(185,-93,69,99,24)+mound(-192,-143,68,63,30)
    y=Math.max(y,mound(232,156,43,60,18)-5,mound(-258,-81,26,53,28)-5,
      mound(-124,186,44,46,9)-5,mound(0,245,39,25,12)-6)
    for(const [u,v] of keys)y=Math.max(y,4.6-.012*((x-u)**2+(z-v)**2))
    let upper=Infinity,lower=-Infinity
    for(const q of near.get(offset(i,j))??[]) {
      const d=Math.hypot(q.x-x,q.z-z)
      if(q.cave) {
        lower=Math.max(lower,q.y+10-Math.max(0,d-7)*1.4)
        continue
      }
      upper=Math.min(upper,q.y-.28+Math.max(0,d-9)*(q.y>28?2:1.15))
      if(q.y>.3) lower=Math.max(lower,q.y-1.4-d*.55)
    }
    grid[offset(i,j)]=Math.min(upper,Math.max(lower,y))
  }
}
export function height(x:number,z:number) {
  prepare()
  const u=x/cell,v=z/cell,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j
  if(Math.max(Math.abs(i),Math.abs(j))>=extent)return -6
  const k=offset(i,j)
  return a+b<=1 ? grid[k]*(1-a-b)+grid[k+1]*a+grid[k+width]*b :
    grid[k+1]*(1-b)+grid[k+width]*(1-a)+grid[k+width+1]*(a+b-1)
}
export function closest(x:number,z:number,y?:number) {
  prepare()
  let best=Infinity,level=0,inside=false,width=0
  for(const q of near.get(offset(Math.round(x/cell),Math.round(z/cell)))??[]) {
    if(y!==undefined && Math.abs(q.y-y)>5)continue
    const dx=q.end[0]-q.x,dz=q.end[2]-q.z
    const t=Math.max(0,Math.min(1,((x-q.x)*dx+(z-q.z)*dz)/(dx*dx+dz*dz||1)))
    const d=(q.x+dx*t-x)**2+(q.z+dz*t-z)**2
    if(d<best){best=d;level=q.y+(q.end[1]-1.05-q.y)*t;inside=q.cave;width=q.width}
  }
  return {distance:Math.sqrt(best),level,inside,width}
}
export const sunspireDrive:DriveSurface=(pose,u,v)=>{
  const x=u/100,z=v/100,y=pose[13]/100-1.05
  if(Math.max(Math.abs(x),Math.abs(z))>boundary-8)return
  const {distance,level,inside,width}=closest(x,z,y)
  if(inside && distance>width-.45)return
  const ground=Math.max(0,height(x,z))
  const next=distance<width?level:ground
  if(Math.abs(next-y)>1.3)return
  return (next+1.05)*100
}
