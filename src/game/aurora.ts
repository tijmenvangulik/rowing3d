import type { OriginalCourse } from './course'
import type { DriveSurface } from './freeDrive'
import { basin, waterways } from './waterways.ts'
export { limit, step, side } from './waterways.ts'

export const auroraScene='Stillwater/Aurora'
type Plan=[number,number]
// Three glacial valleys meet in the inner sound. Positive Z is south.
export const ports:Record<string,Plan>={
  Haven:[-42,307],Ferry:[-52,195],Trestle:[-75,72],Fork:[-8,-34],Chapel:[-72,-154],
  Falls:[-51,-265],Glacier:[-161,-324],Needles:[-274,-253],Flume:[-307,-115],
  Quarry:[-235,6],Shipyard:[-306,101],Herring:[-256,240],Skerry:[-138,286],
  Mill:[-175,164],Cleft:[-161,-84],Frost:[-171,-211],
  Narrows:[112,-114],Observatory:[99,-260],Summit:[227,-305],Iceberg:[307,-204],
  Seal:[248,-55],Grotto:[317,92],Beacon:[254,245],Dunes:[107,313],
  Wharf:[95,162],Village:[170,64],Church:[62,51],Cavern:[209,-171]
}
const network=waterways(ports,[
  ['Haven Ferry Trestle Fork Chapel Falls',22,14,-10,15,-14,13],
  ['Falls Glacier Needles Flume Quarry Shipyard Herring Skerry Haven',14,12,18,17,-14,9,23,12,9],
  ['Falls Observatory Summit Iceberg Seal Grotto Beacon Dunes Haven',21,-24,10,-16,21,-23,15,-21,12],
  ['Skerry Mill Trestle',13,-17,-12],
  ['Quarry Cleft Frost Glacier',12,10,19,-12],
  ['Frost Chapel',11,-9],
  ['Mill Shipyard',16,-12],
  ['Ferry Wharf Village Seal',15,18,6,11],
  ['Fork Church Village',12,4,-4],
  ['Observatory Narrows Cavern Iceberg',12,18,9,-6],
  ['Narrows Church',11,-8],
  ['Dunes Wharf',17,-12],
  ['Cleft Flume',11,16],
],'Haven Ferry Trestle Fork Chapel Falls Glacier Needles Flume Cleft Quarry Shipyard Mill Skerry Haven Dunes Wharf Village Church Narrows Cavern Iceberg Seal Grotto Beacon Dunes Haven')
export const {widths}=network
const {nodes,paths,turns,preferred}=network
export const aurora:OriginalCourse={
  flavour:"That patch of blue between the railway piers is your first glimpse of the next valley. Row out from the warm windows of Haven and watch it fill the whole view. The water stays level all the way into the fjords, even as the mountains close in.",
  id:'aurora',name:'Aurora Sound',scene:auroraScene,start:'Haven',
  nodes,paths,turns,preferred,cornerRadius:14,spawns:['Haven','Trestle','Chapel','Glacier','Mill','Observatory','Narrows','Cavern','Beacon','Village']}

export const {heights,elevation}=basin(network,(x,z,d,rough)=>{
  const village=Math.min(...['Haven','Ferry','Chapel','Village','Herring','Mill'].map(id=>Math.hypot(x-ports[id][0],z-ports[id][1])))
  const peak=.72+.25*Math.sin(x*.032+z*.022)+.2*Math.cos(z*.047)+.065*rough
  const slope=(.42+Math.max(0,Math.min(1,(100-z)/175)))*Math.min(1,Math.max(.09,(village-36)/45))
  return 118*Math.tanh((d+rough*1.6)*(peak*slope+.16)/118)
})
export const fjordDrive:DriveSurface=(_,u,v)=>elevation(u/100,v/100)<.01?105:undefined
