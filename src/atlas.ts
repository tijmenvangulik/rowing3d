import { towns } from './game/azeroth'
import { passage, ports } from './game/hyrule'

// Keep travel planning inside the regular picker. Previewing a neighbour
// must not leave the active ride until the rider chooses Start rowing.
export function connections(panel:HTMLElement,port:string,exits:Record<string,string>,preview:(id:string)=>void,destination:(id:string)=>string) {
  let here=location.hash.slice(1).split(';')[0]
  try { here=decodeURIComponent(here) } catch { /* Keep literal percent signs. */ }
  const from=Object.keys(towns[port]?towns:ports).find(key=>destination(key)===here)
  if(from && from!==port) {
    const path=document.createElement('p')
    path.textContent=towns[port]?towns[from]+' → '+towns[port]:[from,...passage(from,port)].map(key=>ports[key][0]).join(' → ')
    panel.append(path)
  }
  panel.append('Connected to')
  for(const [key,name] of Object.entries(exits)) {
    const link=document.createElement('button')
    link.textContent=name
    link.onclick=()=>preview(destination(key))
    panel.append(link)
  }
}
