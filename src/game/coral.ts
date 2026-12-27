import type { Course, OriginalCourse, Point } from './course'
import type { DriveSurface } from './freeDrive'

export type Plan=[number,number]
export const coralScene='Stillwater/CoralBay'
// Chart coordinates in metres, east and south. Each trunk bends with the coast.
// North-south links alternate banks so each approach has at most two exits.
// Two independent shears let the avenues follow the contours of the bay.
// Keep the inverse exact for steering, street height and chart discovery.
const coast=(z:number)=>31*Math.sin((z+32)/58)+12*Math.cos(z/101)
const river=(x:number)=>29*Math.sin((x+28)/61)-12*Math.sin(x/117)
export function cityPoint(x:number,z:number):Plan{
  const u=.81*x-25+coast(z)
  return [u,z+river(u)]
}
export function district(u:number,v:number):Plan{
  const z=v-river(u)
  return [(u+25-coast(z))/.81,z]
}
export const grid:Record<string,Plan>={
  Dunes:[371,-332],Surfside:[384,-158],Cabana:[396,4],Boardwalk:[352,4],
  Mangroves:[-296,-301],Airfield:[-135,-309],Bayside:[42,-318],Lido:[223,-327],Point:[323,-332],
  Shipyard:[-357,-158],Foundry:[-216,-158],Depot:[-119,-158],Studios:[-22,-158],
  Palms:[79,-158],Casino:[174,-158],Surf:[246,-158],Reef:[341,-158],
  Freight:[-338,6],Market:[-252,14],Arcade:[-152,23],Central:[-56,32],Plaza:[41,41],
  Riviera:[130,49],Marina:[233,58],Beach:[357,69],
  Docks:[-365,186],Fishery:[-262,181],Radio:[-177,177],Stadium:[-96,173],
  Pier:[11,168],Sunset:[104,163],Yacht:[188,159],Hotels:[259,155],Ocean:[326,152],
  Customs:[-307,310],Crane:[-140,317],Arena:[-46,321],Keys:[127,329],Cape:[275,335],
}
export const places:Record<string,Plan>=Object.fromEntries(Object.entries(grid).map(([id,p])=>[id,cityPoint(...p)]))
export const strand=['Point','Dunes','Surfside','Cabana','Boardwalk']
export const onSand=(a:string,b:string)=>strand.includes(a)&&strand.includes(b)
const trunks=[
  'Mangroves Airfield Bayside Lido Point','Shipyard Foundry Depot Studios Palms Casino Surf Reef',
  'Freight Market Arcade Central Plaza Riviera Marina Beach','Docks Fishery Radio Stadium Pier Sunset Yacht Hotels Ocean',
  'Customs Crane Arena Keys Cape'
]
const cuts=[
  'Mangroves:Shipyard Airfield:Depot Bayside:Palms Lido:Surf Point:Reef',
  'Shipyard:Freight Foundry:Arcade Studios:Central Casino:Riviera Reef:Beach',
  'Freight:Docks Market:Fishery Plaza:Pier Marina:Hotels Beach:Ocean',
  'Docks:Customs Radio:Crane Stadium:Arena Yacht:Keys Ocean:Cape'
]
const streets=new Set('Dunes Surfside Cabana Boardwalk Airfield Bayside Lido Point Foundry Depot Studios Palms Casino Surf Reef Market Arcade Central Plaza Riviera Marina Beach Fishery Radio Stadium Pier Sunset Yacht Hotels Ocean'.split(' '))
export const level=(id:string)=>streets.has(id)?1.45:0
// Fraction of the channel held level at each end of the ramp.
export const rampLanding=.24
export function elevation(a:string,b:string,t:number){
  const f=Math.min(1,Math.max(0,(t-rampLanding)/(1-2*rampLanding)))
  return level(a)+(level(b)-level(a))*f*f*(3-2*f)
}
const nodes:Course['nodes']={},paths:Record<string,Point[]>={},turns:Record<string,string[]>={}
for(const [name,[x,z]] of Object.entries(places))nodes[name]=[x,-z,[]]
export const channels:[string,string][]=[]
function link(a:string,b:string) {
  channels.push([a,b])
  nodes[a][2].push(b)
  nodes[b][2].push(a)
  const [x,z]=grid[a],[u,v]=grid[b]
  paths[a+'>'+b]=Array.from({length:65},(_,i)=>{
    const [s,t]=cityPoint(x+(u-x)*i/64,z+(v-z)*i/64)
    return [s,1.05+elevation(a,b,i/64),t]
  })
}
for(const row of trunks){
  const line=row.split(' ')
  for(let i=1;i<line.length;i++)link(line[i-1],line[i])
}
export const blocks:Plan[][]=[]
for(const band of cuts){
  const links=band.split(' ').map(pair=>pair.split(':'))
  for(const [i,[a,b]] of links.entries()){
    if(a==='Reef'){
      link(a,'Boardwalk')
      link('Boardwalk',b)
    }else link(a,b)
    if(!i)continue
    const [c,d]=links[i-1]
    const ids=[c,a,b,d],corners=ids.map(id=>grid[id])
    // Widen the waterfront while keeping block faces near the sidewalk.
    const quay=7.8
    blocks.push(corners.map(([x,z],j)=>{
      const [u,v]=corners[j^1],[s,t]=corners[3-j]
      const dx=(u-x)/Math.hypot(u-x,v-z),dz=(v-z)/Math.hypot(u-x,v-z)
      const ex=(s-x)/Math.hypot(s-x,t-z),ez=(t-z)/Math.hypot(s-x,t-z)
      const k=(level(ids[j])?quay:17)/Math.abs(dx*ez-dz*ex)
      return [x+k*(dx+ex),z+k*(dz+ez)]
    }))
  }
}
for(let i=1;i<strand.length;i++)link(strand[i-1],strand[i])
for(const [a,[x,z,links]] of Object.entries(nodes))for(const b of links){
  const [u,v,next]=nodes[b]
  const bearing=(id:string)=>{
    const [s,t]=nodes[id]
    return Math.atan2((v-z)*(s-u)-(u-x)*(t-v),(u-x)*(s-u)+(v-z)*(t-v))
  }
  turns[a+'>'+b]=next.filter(id=>id!==a).sort((l,r)=>bearing(l)-bearing(r))
}
// Unsteered cruising follows the main avenues and returns by the ocean.
const tour='Marina Riviera Plaza Central Arcade Market Fishery Docks Customs Crane Arena Keys Cape Ocean Beach Boardwalk Cabana Surfside Dunes Point Lido Bayside Airfield Depot Studios Palms Casino Surf Reef Boardwalk Beach Marina'.split(' ')
const preferred:Record<string,string>={}
for(let i=1;i<tour.length;i++)preferred[tour[i-1]+'>'+tour[i]]=tour[i+1]??tour[1]
// Face up the promenade when starting at Ocean.
nodes.Ocean[2]=['Beach','Hotels','Cape']
export const coral:OriginalCourse={
  flavour:"The first few hundred metres give you time to settle in, with hotels on one side and surf on the other. Turn inland and the fun is stitching together a route through the city, block by block. Short harbour ramps are the only hills you’ll meet.",
  scene:coralScene,id:'coral',name:'Coral Bay',start:'Cabana',
  nodes,paths,turns,preferred,cornerRadius:15,spawns:['Cabana','Marina','Ocean','Central','Lido','Pier','Shipyard','Beach','Market','Arena','Cape']}

export const beachfront=[grid.Point,grid.Reef,grid.Beach,grid.Ocean]
export const beachWidth=(z:number)=>67+5*Math.sin(z/18)+5*Math.cos(z/32)
export function land(u0:number,v0:number){
  const [x,z]=district(u0,v0)
  for(let i=1;i<beachfront.length;i++){
    const [u,v]=beachfront[i-1],[s,t]=beachfront[i]
    const dx=s-u,dz=t-v,len=Math.hypot(dx,dz)
    const along=((x-u)*dx+(z-v)*dz)/len,out=((x-u)*dz-(z-v)*dx)/len
    if(along>=-10&&along<=len+10&&out>7&&out<beachWidth(z))return true
  }
  return blocks.some(block=>block.every(([u,v],i)=>{
    const [a,b]=block[(i+1)%4]
    return (a-u)*(z-v)-(b-v)*(x-u)>=-Math.hypot(b-v,a-u)*.5
  }))
}
export function streetLevel(east:number,south:number){
  const [x,z]=district(east,south)
  for(const [a,b] of channels){
    if(!level(a)&&!level(b))continue
    const [u,v]=grid[a],[s,t]=grid[b]
    const dx=s-u,dz=t-v
    const f=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
    if((x-u-f*dx)**2+(z-v-f*dz)**2<(onSand(a,b)?5.8:7.5)**2)return elevation(a,b,f)
  }
}
export const coralDrive:DriveSurface=(pose,u,v)=>{
  const x=u/100,z=v/100
  if(Math.max(Math.abs(x),Math.abs(z))>=390)return
  const h=streetLevel(x,z)
  if(h===undefined&&land(x,z))return
  const y=105+100*(h??0)
  if(Math.abs(pose[13]-y)<35)return y
}
