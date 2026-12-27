import { ringOn } from './accelerator.ts'
import { basin, waterways, type Ports } from './waterways.ts'
import type { OriginalCourse } from './course'

type Network=ReturnType<typeof waterways>
function region(id:string,name:string,flavour:string,network:Network,spawns:string[],shape:Parameters<typeof basin>[1],colors:number[]){
  const {nodes,paths,turns,preferred}=network
  const course:OriginalCourse={id:id.toLowerCase(),name,flavour,scene:'Stillwater/'+id,start:spawns[0],
    nodes,paths,turns,preferred,spawns,cornerRadius:15}
  return {id,course,...basin(network,shape),widths:network.widths,colors}
}
export type Region=ReturnType<typeof region>
const {sin,cos,tanh,max,min}=Math

// The only way between the upper and lower canyon is through Well.
// Travelling home reveals the back of the same cliffs. Side cuts alternate
// banks so the return voyage can bypass the outbound bends.
const copper:Ports={
  Prospect:[-285,300],Span:[-141,263],Ferry:[22,308],Delta:[203,263],Chimney:[263,159],
  Flint:[168,89],Gulch:[28,145],Bend:[-129,104],Mine:[-274,135],Well:[-333,33],
  Split:[-258,-64],Kiln:[-100,-18],Pueblo:[54,-64],Steps:[189,-24],Gorge:[258,-119],
  Plateau:[234,-235],Saddle:[82,-255],Raven:[-40,-188],Bluff:[-210,-225],
  Crown:[-305,-320],Wash:[-156,-342],Crest:[68,-342],Mouth:[334,-286],
  Slot:[352,-70],Reeds:[335,273],Spire:[332,132],Echo:[-302,-165],Oxbow:[66,212],Forge:[-71,-103],Ochre:[-325,217]
}
const river=waterways(copper,[
  ['Prospect Span Ferry Delta Chimney Flint Gulch Bend Mine Well Split Kiln Pueblo Steps Gorge Plateau Saddle Raven Bluff Crown',20,
    -11,11,14,12,1,-8,-11,12,16,18,9,-14,18,12,9,12,-13,-14,-12],
  ['Crown Wash Crest Mouth Slot Gorge',13,-16,10,-13,-14,-4],
  ['Chimney Spire Reeds Delta',12,-9,15,-16],
  ['Ferry Oxbow Gulch',13,8,4],['Kiln Forge Raven',12,-6,-8],
  ['Split Echo Bluff',12,-15,8],
  ['Mine Ochre Prospect',14,9,8],['Saddle Crest',12,6]
],'Prospect Span Ferry Delta Chimney Flint Gulch Bend Mine Well Split Kiln Pueblo Steps Gorge Plateau Saddle Raven Bluff Crown Wash Crest Mouth Slot Gorge Steps Pueblo Kiln Split Well Mine Ochre Prospect')
export const canyon=region('Copper','Copper Narrows',
  "The river doubles back so often that you get to know the mesas from both sides. Keep a steady rhythm through the big, level bends on the way out. Coming home, try the narrow cuts between them and see which familiar cliffs you can recognise.",
  river,['Prospect','Well','Pueblo','Saddle','Crown','Reeds','Bend'],(x,z,d,r)=>{
  const mesa=45+16*sin(x*.027)+12*cos(z*.034)+7*sin((x-z)*.07)
  const dist=max(0,d+1.45*r)
  return min(mesa,dist*.27+17*tanh(max(0,dist-6)/4)+31*tanh(max(0,dist-20)/6)+.7*dist)
},[0x873e30,0xdb7749,0xffc275])

// A compact garden built around a chain of ponds. Short curved channels
// weave through the islands, with a single long detour to the hill temple.
const ponds=waterways({
  Festival:[-106,173],Gate:[-128,85],Drums:[-204,45],Heron:[-227,-36],Blossom:[-165,-99],
  Tea:[-78,-52],Lanterns:[-50,36],Willow:[-16,133],Fan:[56,214],Koi:[152,167],
  Moon:[223,86],Reed:[151,4],Lotus:[63,47],Bell:[36,-50],Orchid:[95,-121],
  Pavilion:[211,-93],Fountain:[279,-16],Cedar:[-98,-201],Temple:[21,-317],
  Bamboo:[155,-268],Mirror:[25,-174],Bridge:[-16,-102],Garden:[-183,209],
  Bath:[-304,156],Spring:[-304,268],Carp:[-180,309],Lilies:[-45,288],Pond:[315,184]
},[
  ['Festival Gate Drums Heron Blossom Tea Lanterns Willow Fan Koi Moon Reed Lotus Bell Orchid Pavilion Fountain Moon',14,
    7,-8,9,8,-8,-10,12,15,11,14,8,6,-11,-8,8,-9,-8],
  ['Gate Lanterns',12,0],['Willow Lotus',16,-9],['Tea Bridge Bell',11,-5,6],
  ['Cedar Temple Bamboo Mirror',13,-37,-20,17],
  ['Garden Bath Spring Carp Lilies Festival',18,-18,18,21,22,-8],
  ['Cedar Mirror',15,11],['Mirror Bridge',11,1],['Koi Pond Fountain',11,22,33],
  ['Drums Garden Festival',12,23,7],['Blossom Cedar',13,-14]
],'Festival Gate Lanterns Willow Fan Koi Pond Fountain Pavilion Orchid Bell Bridge Mirror Bamboo Temple Cedar Blossom Heron Drums Garden Bath Spring Carp Lilies Festival')
export const garden=region('Lanterns','Lantern Gardens',
  "A few strokes can take you from a pond full of floating lights into a quiet channel beneath the blossoms. The winding paths offer plenty of short, level loops. For a longer stretch between forks, take the half-kilometre detour from Mirror Pool past the temple to North Bend.",
  ponds,['Festival','Gate','Lotus','Moon','Cedar','Temple','Tea'],(x,z,d,r)=>{
  const edge=max(0,d+r)
  return 1.35*tanh(edge*.6)+max(0,edge-8)*(.19+.14*sin(x*.045))*(z<-140?1.95:1)
},[0x28485f,0x517663,0x9fc39a])

// Two ways around the keep, a tributary out to the orchard, and a long
// exposed crossing of the loch before the approach to the abbey.
const moat=waterways({
  Mill:[-305,244],Sheep:[-187,282],Ford:[-89,186],Drawbridge:[66,90],Bastion:[-42,15],
  Dungeon:[-28,-108],Northgate:[78,-164],Tower:[206,-127],Harbor:[238,4],Banner:[168,88],
  Quarry:[-142,-56],Orchard:[-246,28],Falls:[-313,-105],Pine:[-198,-243],
  Abbey:[-62,-316],Herald:[112,-312],Farm:[261,-262],Reach:[330,-57],Loch:[313,233],
  Island:[105,288],Reed:[-45,320],Jetty:[183,198],Chapel:[-198,142],Vine:[-128,-161]
},[
  ['Mill Sheep Ford Drawbridge Bastion Dungeon Northgate Tower Harbor Banner Drawbridge',17,-4,-15,18,-17,9,-7,-7,-12,-6,-4],
  ['Bastion Quarry Orchard Chapel Mill',13,-9,14,-6,14],
  ['Orchard Falls Pine Abbey Herald Farm Reach Loch Island Reed Sheep',22,-20,-12,-20,-11,-18,-14,-16,-38,-7,-8],
  ['Northgate Herald',14,-17],['Tower Farm',16,-16],['Harbor Reach',15,8],
  ['Quarry Vine Abbey',12,8,-5],['Ford Chapel',14,17],['Banner Jetty Island',32,9,1],['Jetty Loch',39,-7]
],'Mill Sheep Ford Drawbridge Bastion Dungeon Northgate Tower Harbor Banner Jetty Loch Reach Farm Herald Abbey Vine Quarry Orchard Chapel Mill')
export const crown=region('Crownmere','Crownmere',
  "The keep makes a fine landmark until you’re right under its walls. Follow the moat for a close look at the towers, then head out past the jetty. The long, flat crossing of the loch gives you time to watch the whole castle come back into view.",
  moat,['Mill','Drawbridge','Tower','Abbey','Jetty','Orchard','Falls'],(x,z,d,r)=>{
  const dist=max(0,d+r)
  const hill=1+.56*cos(x*.028+z*.019)+.26*sin(z*.06)
  return 1.8*tanh(dist*.4)+dist*hill*(z>130?.12:.35)
},[0x305949,0x8ab74b,0xd6ce87])

// Open sea. Navigation runs along two launch axes that meet at a transfer
// hub. Long unobstructed diagonals connect the outlying docks.
const port=waterways({
  Launch:[-296,235],Pulse:[-183,129],Transit:[-61,7],Core:[52,-98],Apex:[190,-224],Orbit:[315,-320],
  Solar:[43,-326],Relay:[-218,-303],Dish:[-336,-114],Cargo:[-277,35],
  Beacon:[-83,-140],Lift:[-91,-303],Gate:[146,73],Turbine:[308,155],Fuel:[294,-56],
  South:[145,309],Dock:[-67,309],Hub:[-7,176],Cradle:[-327,309],Drone:[316,309],
  Array:[-325,-252],Lab:[224,-11]
},[
  ['Launch Pulse Transit Core Apex Orbit',33,0,0,0,0,0],
  ['Orbit Solar Lift Relay Array Dish Cargo Pulse',26,24,0,0,0,0,4,8],
  ['Lift Beacon Transit',22,10,0],['Dish Beacon',19,-16],
  ['Core Gate Turbine Drone South Dock Cradle Launch',31,0,0,0,0,0,0,-12],
  ['Apex Fuel Turbine',25,-24,13],['Gate Lab Fuel',23,7,-8],
  ['Cargo Launch',21,8],['Dock Hub South',27,-16,-10]
],'Launch Pulse Transit Core Apex Orbit Solar Lift Relay Array Dish Cargo Pulse Launch Cradle Dock Hub South Drone Turbine Fuel Lab Gate Core Transit Pulse Cargo Launch')
export const meridian=region('Meridian','Meridian Station',
  "Line up the rings for an 800 m run across flat, open water. Each cyan ring carries you a little farther between strokes. Chain them into the gold rings for a stronger push, then peel off at Core to glide past the solar arrays.",
  port,['Launch','Transit','Core','Orbit','Lift','South','Turbine'],(x,z,d)=>{
  // Only the outer breakwater and fabrication pads rise out of open water.
  if(d<3)return 0
  const pad=Math.cos(x*.043)+Math.sin(z*.052)
  return pad>1.25?min(4,(d-3)*.65):0
},[0x293854,0x556796,0x70d9ff])

// Keep the first stretch clear of the launch dock. The largest three
// rings light up gold on the approach to Core.
export const acceleratorLine=['Launch>Pulse','Pulse>Transit','Transit>Core','Core>Apex','Apex>Orbit']
meridian.course.rings=acceleratorLine.flatMap((key,j)=>{
  const radius=13+7*(2-Math.abs(2-j))
  return (j===0?[.49,.73]:[.25,.49,.73]).map(t=>ringOn(port.paths[key],t,radius,j===2))
})

// A distributary fan. Four mouths share a tidal bay, so a crossing lets
// you choose a different channel upstream. The narrow crosscuts stay inland.
const delta=waterways({
  Market:[-65,-182],Silk:[14,-128],Fork:[-105,-68],Rice:[-234,-101],
  Mango:[-313,-14],Roots:[-262,97],Mudflat:[-310,193],
  Spice:[-122,43],Jackfruit:[-161,157],Sandbar:[-109,271],
  East:[125,-106],Heron:[69,9],Jade:[119,123],Reef:[70,294],
  Lime:[269,-160],Needle:[330,-27],Shrine:[249,67],Cape:[289,184],
  Sampan:[-230,279],Buoy:[191,257],Pearl:[-25,149],
  Gorge:[147,-238],Rainfall:[56,-336],Clove:[-95,-315],Bamboo:[-194,-219]
},[
  ['Market Silk Fork',15,-6,11],
  ['Fork Rice Mango Roots Mudflat',12,13,18,-15,12],
  ['Fork Spice Jackfruit Sandbar',14,-13,-3,9],
  ['Silk East Heron Jade Reef',19,4,-3,-18,-3],
  ['East Lime Needle Shrine Cape',13,-10,-23,17,11],
  ['Mudflat Sampan Sandbar Reef Buoy Cape',51,9,8,13,9,6],
  ['Roots Spice',10,-9],['Jackfruit Pearl Jade',11,-19,-9],
  ['Lime Gorge Rainfall Clove Bamboo Market',16,13,12,14,17,8],
  ['Bamboo Rice',11,6]
],'Market Silk Fork Rice Mango Roots Mudflat Sampan Sandbar Jackfruit Pearl Jade Reef Buoy Cape Shrine Needle Lime Gorge Rainfall Clove Bamboo Market')
export const monsoon=region('Monsoon','Monsoon Market',
  "A few bends through the mangroves and the last light of the floating market slips out of sight. Four rivers open onto the same rain-swept bay. The trick is finding your way back. Look beyond the sails for a glint of gold on the eastern cliffs.",
  delta,['Market','Roots','Rainfall','Shrine','Reef','Spice','Needle'],(x,z,d,r)=>{
  const bank=max(0,d+1.4*r)
  const ridge=max(0,cos(.043*x-.015*z)+sin(.037*z)+.37)
  return 1.6*tanh(bank*.4)+max(0,bank-7)*(.09+ridge*.52)*(1-tanh(max(0,z+45)*.014))
},[0x1f4950,0x42916d,0xb1d792])

export const regions=[canyon,garden,crown,meridian,monsoon]
