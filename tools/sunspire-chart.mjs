import { placeName } from '../src/game/placeNames.ts'
// Run with Node 24 to refresh the review map from the playable centerlines.
import { writeFileSync } from 'node:fs'
import { sunspire, covered } from '../src/game/sunspire.ts'

const {nodes,paths}=sunspire
const ink='#102e40',sea='#52def2',ridge='#ffae54',road='#b1e890',cave='#df9bff'
const stops=Object.values(nodes)
const forks=stops.filter(([, ,exits])=>exits.length>1).length
let metres=0
for(const path of Object.values(paths))for(let i=1;i<path.length;i++)
  metres+=Math.hypot(...path[i].map((v,j)=>v-path[i-1][j]))
const output=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-420 -425 840 820" width="1260" height="1230">
<title>Sunspire Island rowing routes</title>
<rect x="-420" y="-425" width="840" height="820" fill="${ink}"/>
<style>text {font: 10px sans-serif; fill: white; paint-order: stroke; stroke: ${ink}; stroke-width: 2.8px; stroke-linejoin:round}</style>
<text x="-384" y="-375" style="font:bold 29px sans-serif">Sunspire Island</text>
<text x="-384" y="-353">${stops.length} stops  /  ${forks} forks  /  ${(metres/1000).toFixed(2)} km of routes</text>`]
for(const [i,[title,color]] of [['Sea',sea],['Road',road],['Heights',ridge],['Cave',cave]].entries()){
  const x=70+i*80
  output.push(`<path d="M${x} -378 h16" stroke="${color}" stroke-width="3"/><text x="${x+21}" y="-375">${title}</text>`)
}
for(const [key,p] of Object.entries(paths)){
  const color=covered(key,.5)?cave:p.some(v=>v[1]>32)?ridge:p.some(v=>v[1]>1.06)?road:sea
  const points=p.filter((_,i)=>i%3===0||i===p.length-1).map(([x,,z])=>x.toFixed(1)+','+z.toFixed(1)).join(' ')
  const i=Math.floor(p.length/2),[x,,z]=p[i],[u,,v]=p[i+1]
  const angle=Math.atan2(v-z,u-x)*180/Math.PI
  output.push(`<polyline points="${points}" stroke="${color}" fill="none" stroke-width="2.2"/><path fill="${color}" transform="translate(${x.toFixed(1)} ${z.toFixed(1)}) rotate(${angle.toFixed(1)})" d="M-4 -4 L5 0 L-4 4Z"/>`)
}
const offsets={'Market Square':[-5,15],Clocktower:[-8,-9],Windmill:[-7,-7],'Mill Pond':[-8,14],Meadow:[-6,15],Terraces:[7,-8],Waterfall:[-6,-9],'Underground River':[7,14],Ridge:[-6,-9],Library:[5,14],Gallery:[-5,14],Monastery:[-5,13],'Old Town':[-6,14],Arcade:[-5,14],Gardens:[7,10],Ferry:[7,12]}
for(const [name,[x,n,exits]] of Object.entries(nodes)){
  const [dx,dz]=offsets[name]??[x<-75?-7:7,-7]
  const fork=exits.length>1
  output.push(`<circle cx="${x}" cy="${-n}" r="${fork?4:2.5}" fill="${fork?'#ff7757':'white'}" stroke="${ink}"/><text x="${x+dx}" y="${-n+dz}" text-anchor="${dx<0?'end':'start'}">${placeName(sunspire,name)}</text>`)
}
writeFileSync(new URL('../docs/sunspire.svg',import.meta.url),output.join('\n')+'\n</svg>\n')
