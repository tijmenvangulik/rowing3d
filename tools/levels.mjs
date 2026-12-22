import { existsSync,readFileSync,readdirSync } from 'node:fs'
import { quakeMesh } from '../src/game/quakeMesh.mjs'
import { meshFile } from './mesh.mjs'

const folder='public/data/Quake/id1/maps'
function ids(folder,suffix) {
  if(!existsSync(folder)) return []
  return readdirSync(folder).filter(f=>f.endsWith(suffix)).map(f=>f.slice(0,-suffix.length)).filter(id=>/^[\w-]+$/.test(id))
}
const standalone=ids('surveys','.mesh.json')
export const maps=[...new Set([...standalone,...ids(folder,'.bsp')])].sort()
export function level(id) {
  if(!maps.includes(id)) throw Error('Missing local mesh '+id)
  if(standalone.includes(id)) return meshFile(JSON.parse(readFileSync('surveys/'+id+'.mesh.json','utf8')))
  const b=readFileSync(folder+'/'+id+'.bsp')
  return quakeMesh(new DataView(b.buffer,b.byteOffset,b.byteLength))
}
