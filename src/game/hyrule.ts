import { linkedCircuit } from './circuit.ts'
import type { Course, Point } from './course'

// Schematic positions in the travel chart. The local charts use scene coordinates.
export const ports:Record<string,[string,number,number]>={
  spot00:['Hyrule Field',49,53], spot20:['Lon Lon Ranch',47,68],
  spot06:['Lake Hylia',29,88], spot09:['Gerudo Valley',24,59],
  spot12:['Gerudo Fortress',12,45], spot13:['Haunted Wasteland',15,28],
  spot11:['Desert Colossus',15,10], market_day:['Market',40,33],
  spot15:['Hyrule Castle',37,16], ganon_tou:["Ganon’s Castle",34,5],
  shrine:['Temple of Time',48,23], spot01:['Kakariko',61,33],
  spot02:['Graveyard',59,45], spot16:['Death Mountain',65,21],
  spot18:['Goron City',81,16], spot17:['Crater',65,6],
  spot03:["Zora’s River",65,54], spot07:["Zora’s Domain",87,48],
  spot08:["Zora’s Fountain",88,62], spot04:['Kokiri Forest',66,81],
  spot10:['Lost Woods',70,66], spot05:['Forest Meadow',86,81]
}
export const links=[
  'spot11 spot13 spot12 spot09 spot00 spot06 spot07 spot08',
  'spot09 spot06','spot00 spot20','spot00 market_day spot15 ganon_tou','market_day shrine',
  'spot00 spot01 spot16 spot17 spot18 spot16','spot01 spot02',
  'spot00 spot03 spot07','spot00 spot04 spot10 spot05','spot03 spot10','spot18 spot10'
].flatMap(chain=>{
  const ids=chain.split(' ')
  return ids.slice(1).map((id,i)=>[ids[i],id])
})

export function passage(start:string,end:string) {
  const routes=new Map([[start,[] as string[]]])
  for(const [at,path] of routes) {
    if(at===end) return path
    for(const [a,b] of links) {
      const next=a===at?b:b===at?a:null
      if(next && !routes.has(next)) routes.set(next,[...path,next])
    }
  }
  throw Error('No passage to '+end)
}

// Coordinates are seated eye positions in metres, in the viewer's X,Y,Z order.
// A return lists the incoming track and the next node. This lets a single
// corridor serve both directions without drawing two lines on the chart.
export type Itinerary = {
  start:string
  paths:Record<string,Point[]>
  returns?:Record<string,string|string[]>
  outboundOnly?:string[]
  preferred?:Record<string,string>
  splits?:Record<string,[string,number]>
}

export function circuit(id:string, plan:Itinerary, base?:Course):Course {
  const paths={...plan.paths}
  // Keep every original Field and Lake sample, even when several exits
  // split one edge. Indices refer to the unsplit authored path.
  const splits=Object.entries(plan.splits??{}).sort((a,b)=>a[1][1]-b[1][1])
  for(const [key,track] of Object.entries(base?.paths??{})) {
    let [from,to]=key.split('>')
    let offset=0
    for(const [fork,[source,index]] of splits) {
      if(source!==key) continue
      paths[from+'>'+fork]=track.slice(offset,index+1)
      from=fork
      offset=index
    }
    paths[from+'>'+to]=track.slice(offset)
  }

  return linkedCircuit({...base,id:base?.id??'tour-'+id,scene:'oot3d/'+id,name:base?.name??ports[id][0],
    units:64,start:plan.start,preferred:plan.preferred??base?.preferred,outboundOnly:plan.outboundOnly},paths,Object.fromEntries(Object.entries(ports).map(([key,[name]])=>[key,name])),plan.returns)
}
