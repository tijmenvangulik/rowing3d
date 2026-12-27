import { placeName } from '../src/game/placeNames.ts'
// node tools/aurora-chart.mjs
import { writeFileSync } from 'node:fs'
import { aurora, heights, ports, limit, side, step } from '../src/game/aurora.ts'

const paths=Object.entries(aurora.paths)
const km=paths.reduce((total,[,path])=>total+path.slice(1).reduce((s,[x,,z],i)=>s+Math.hypot(x-path[i][0],z-path[i][2]),0),0)/1000
const forks=Object.values(aurora.nodes).filter(n=>n[2].length===3).length
const ink='#0d213a'
const svg=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-415 -495 830 910" width="1245" height="1365">
<title>Aurora Sound</title>
<rect x="-415" y="-495" width="830" height="910" fill="${ink}"/>
<style>text{font:13px sans-serif;fill:#f7fcff;paint-order:stroke;stroke:${ink};stroke-width:3.5px;stroke-linejoin:round}</style>
<text x="-390" y="-450" style="font:bold 30px sans-serif;fill:#7ef1da">Aurora Sound</text>
<text x="-389" y="-420">${km.toFixed(2)} km  ·  ${paths.length} two-way passages  ·  ${forks} forks</text>
<text x="195" y="-453">Solid dots mark launches</text>
<path d="M195 -425h32" stroke="#cca4ff" stroke-width="3"/><text x="235" y="-420">Ice cave</text>`]
const h=heights()
for(const [height,color] of [[.1,'#204363'],[12,'#345677'],[28,'#547697'],[53,'#8cabc3']]){
  let d=''
  for(let j=0;j<side;j++){
    let start=-1
    for(let i=0;i<=side;i++){
      if(i<side&&h[j*side+i]>=height){
        if(start<0)start=i
      }else if(start>=0){
        d+='M'+(start*step-limit)+' '+(j*step-limit)+'h'+((i-start)*step)
        start=-1
      }
    }
  }
  svg.push(`<path d="${d}" stroke="${color}" stroke-width="${step+.1}"/>`)
}
for(const [key,path] of paths){
  const line=path.filter((_,i)=>i%3===0||i===path.length-1).map(([x,,z])=>Math.round(x)+','+Math.round(z)).join(' ')
  svg.push(`<polyline points="${line}" fill="none" stroke="${key.includes('Cavern')?'#cca4ff':'#69e7d9'}" stroke-width="3"/>`)
}
for(const [id,[x,z]] of Object.entries(ports)){
  const spawn=aurora.spawns.includes(id)
  svg.push(`<circle cx="${x}" cy="${z}" r="${spawn?6:4}" fill="${spawn?'#ffe289':ink}" stroke="white" stroke-width="1.6"/>
<text text-anchor="middle" x="${x}" y="${z-11}">${placeName(aurora,id)}</text>`)
}
writeFileSync('docs/aurora.svg',svg.join('\n')+'</svg>')
