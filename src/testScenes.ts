export { upstreamGroups as extraScenes } from './noclip/upstreamScenes'
import { checkedArchiveFetch, warcraftDrive } from './game/warcraft'
import { viceDrive } from './game/vice'
import { manorDrive, craterDrive, holidayDrive, lanternDrive, streetDrive, cabinDrive, timberDrive, geffenDrive, ocarinaDrive, plazaDrive, snapDrive, spyroDrive, townDrive, woodDrive } from './game/sceneSurvey'
import { islandDrive, kartDrive } from './game/wuhu'
import { azeroth, towns } from './game/azeroth'
import { circuit, ports, type Itinerary } from './game/hyrule'
import { lakeTerrain, openHyrulePassages } from './game/sceneSurvey'
import type { Course } from './game/course'
import type { SceneGfx } from './noclip/viewer'
import type { Soundtrack } from './game/sound'
import { islandChart, wuhuScene } from './game/wuhu'
import { sceneChart } from './game/sceneSurvey'
export { default as landingMusic } from './game/landingMusic.json'
import type { SceneGroup } from './noclip/SceneBase'
import type { DataFetcher } from './noclip/DataFetcher'
import type { IdTech2Renderer } from './noclip/Common/IdTech2/Render'
import { QuakeDrive } from './game/quakeDrive'
import { hull, type Hull } from './game/hull.mjs'
import { sceneURL } from './remote'
export { lakeTerrain }
export { connections } from './atlas'

export const networkName=(port:string)=>towns[port]?'World of Warcraft':'Hyrule'
export const portName=(port:string)=>towns[port]??ports[port][0]
export const isHyrule=(port:string)=>Object.hasOwn(ports,port)
export const destination=(id:string)=>warcraft.get(id)?.scene??'oot3d/'+id
export function portFor(group:SceneGroup,id:string) {
  if(group.id==='oot3d' && isHyrule(id)) return id
  if(group.id==='WorldOfWarcraft') return Object.keys(towns).find(key=>destination(key)===group.id+'/'+id)
}
export const isIsland=(group:SceneGroup)=>group.id==='WiiSportsResort'
export const isBsp=(group:SceneGroup)=>group.id==='Quake'

export function configure(fetcher:DataFetcher,group:SceneGroup,onBsp:(drive:QuakeDrive)=>void) {
  fetcher.getDataURLForPath=sceneURL
  if(group.id.startsWith('WorldOfWarcraft')) fetcher.fetchData=checkedArchiveFetch(fetcher.fetchData.bind(fetcher))
  if(group.id==='Quake') {
    const fetch=fetcher.fetchData.bind(fetcher)
    fetcher.fetchData=async (path,options)=>{
      const data=await fetch(path,options)
      if(path.endsWith('.bsp')) onBsp(new QuakeDrive(hull(data.createDataView())))
      return data
    }
  }
}

export const courses=Object.values(import.meta.glob<Course>(['../routes/*.json','../routes/authored/*.json'],{eager:true,import:'default'}))
export const mixes=Object.values(import.meta.glob<Soundtrack>('../soundtracks/*.json',{eager:true,import:'default'}))
const warcraft=new Map(courses.filter(c=>c.map && Object.hasOwn(towns,c.map)).map(c=>[c.map!,c]))
const plans=import.meta.glob<Itinerary>('../plans/hyrule/*.json',{eager:true,import:'default'})
export function network(id:string) {
  const local=warcraft.get(id)
  if(local) return azeroth(local)
  return circuit(id,plans['../plans/hyrule/'+id+'.json'],courses.find(c=>c.scene===destination(id)))
}

export function terrain(course?:Course) {
  return course?.scene===wuhuScene ? islandChart : course?.map ? sceneChart(course.map) : undefined
}

export function surfaceFor(scene:SceneGfx,course:Course|undefined,island:boolean,port:string|undefined,initialTerrain:ReturnType<typeof lakeTerrain>|undefined,gl:WebGL2RenderingContext) {
  if(port && isHyrule(port)) openHyrulePassages(scene,port)
  return island ? islandDrive(scene)
  : course?.scene.startsWith('WorldOfWarcraft/') ? warcraftDrive(scene)
  : course?.scene==='GrandTheftAutoViceCity/0' ? viceDrive(scene)
  : course?.scene==='sms/dolpic6' ? plazaDrive(scene)
  : course?.scene==='pik2/user/Kando/map/forest/arc.szs' ? woodDrive(scene)
  : course?.scene==='katamari_damacy/lvl3' ? townDrive(scene)
  : course?.scene==='psychonauts/CAKC' ? cabinDrive(scene)
  : course?.scene==='JetSetRadio/Stage1' ? streetDrive(scene)
  : course?.scene==='kh/tw00_01' ? lanternDrive(scene,gl)
  : course?.scene==='Pilotwings64/0:0' ? holidayDrive(scene,course)
  : course?.scene==='Spyro1/11' ? spyroDrive(scene,gl)
  : course?.scene==='Spyro3/104' ? craterDrive(scene,gl,course)
  : course?.scene==='luigis_mansion/map2' ? manorDrive(scene,course)
  : course?.scene==='RagnarokOnline/geffen' ? geffenDrive(scene,gl)
  : course?.scene==='DiddyKongRacing/0' ? timberDrive(scene,course)
  : port ? ocarinaDrive(scene,port,initialTerrain)
  : course?.scene.startsWith('snap/') ? snapDrive(scene)
  : course?.scene.startsWith('mkwii/') ? kartDrive(scene,course.units??24)
  : undefined
}

export function openBrushPassages(scene:SceneGfx,course:Course,world:Hull) {
  if(!course.scene.startsWith('Quake/') || !course.paths) return
  const {modelRenderers}=(scene as IdTech2Renderer).bspRenderers[0]
  for(const i of world.blockers(course.paths)) modelRenderers[i].visible=false
}

export async function bspChart(id:string,existing?:Hull) {
  if(id.startsWith('Quake/')) {
    const bytes=async (path:string)=>{
      const r=await fetch(sceneURL('Quake/id1/'+path))
      if(!r.ok) throw Error('Missing map data')
      return r.arrayBuffer()
    }
    const world=existing??hull(new DataView(await bytes('maps/'+id.split('/')[1]+'.bsp')))
    const palette=new Uint8Array(await bytes('gfx/palette.lmp'))
    return {world,palette}
  }
}
