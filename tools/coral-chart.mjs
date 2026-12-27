import { placeName } from '../src/game/placeNames.ts'
// node tools/coral-chart.mjs
import { writeFileSync } from 'node:fs'
import { blocks, cityPoint, onSand, channels, coral, level, places } from '../src/game/coral.ts'

const ink='#191630',road='#ff86a6',sea='#54dacc',ramp='#ffd088'
const km=Object.values(coral.paths).reduce((m,path)=>path.slice(1).reduce((s,[x,,z],i)=>s+Math.hypot(x-path[i][0],z-path[i][2]),m),0)/1000
const forks=Object.values(coral.nodes).filter(n=>n[2].length===3).length
const svg=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-425 -497 850 900" width="1275" height="1350">
<title>Coral Bay · streets and water</title>
<rect x="-425" y="-497" width="850" height="900" fill="${ink}"/>
<style>text{font:12px sans-serif;fill:white;stroke:${ink};stroke-width:3.8px;stroke-linejoin:round;paint-order:stroke}</style>
<text x="-386" y="-446" style="font:italic bold 32px sans-serif;fill:#ffb095">Coral Bay</text>
<text x="-383" y="-420">${km.toFixed(2)} km  ·  ${channels.length} two-way links  ·  ${forks} forks</text>`]
for(const [i,[title,color]] of [['Walk','#fff5be'],['Street',road],['Ramp',ramp],['Water',sea]].entries()){
  const x=4+i*96
  svg.push(`<path d="M${x} -443 h20" stroke="${color}" stroke-width="4"/><text x="${x+27}" y="-439">${title}</text>`)
}
for(const block of blocks)svg.push(`<polygon points="${block.flatMap(([x,z],i)=>{
  const [u,v]=block[(i+1)%4]
  return Array.from({length:18},(_,j)=>cityPoint(x+(u-x)*j/18,z+(v-z)*j/18).map(Math.round).join(','))
}).join(' ')}" fill="#373054"/>`)
for(const [a,b] of channels){
  const color=onSand(a,b)?'#fff5be':level(a)!==level(b)?ramp:level(a)?road:sea
  const path=coral.paths[a+'>'+b].filter((_,i)=>i%4===0).map(([x,,z])=>Math.round(x)+','+Math.round(z))
  svg.push(`<polyline points="${path.join(' ')}" stroke="${color}" fill="none" stroke-width="3.5"/>`)
}
for(const [name,[x,z]] of Object.entries(places)){
  const spawn=coral.spawns.includes(name)
  svg.push(`<circle cx="${x}" cy="${z}" r="${spawn?6:4}" fill="${spawn?'white':ink}" stroke="white" stroke-width="1.6"/>
<text text-anchor="middle" x="${x+(name==="Surfside"?17:name==="Reef"?-8:0)}" y="${z-11}">${placeName(coral,name)}</text>`)
}
svg.push('<text x="-388" y="385">Solid dots mark starting points</text></svg>')
writeFileSync('docs/coral.svg',svg.join('\n'))
