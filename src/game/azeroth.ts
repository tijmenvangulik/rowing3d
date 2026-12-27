import type { Course, Point } from './course'
import { linkedCircuit } from './circuit.ts'

export const towns:Record<string,string>={bluff:'Thunder Bluff',everlook:'Everlook',lakeshire:'Lakeshire'}

// Short side trails in viewer metres. Keep the local track first for
// unlocked launches and use its exact eye position at the junction.
const exits:Record<string,Record<string,Point>>={
  bluff:{
    'Rise>everlook':[16951,136,18222],
    'Pool>lakeshire':[16996,129,18323],
  },
  everlook:{
    'Snow>lakeshire':[21801,701,10242],
    'Bend>bluff':[21776,701,10445],
  },
  lakeshire:{
    'Shore>bluff':[18981,67,26398],
    'Crossroads>everlook':[19322,78,26569],
  },
}

export function azeroth(base:Course) {
  const paths={...base.paths}
  for(const [key,end] of Object.entries(exits[base.map!])) {
    const [fork]=key.split('>')
    const next=base.nodes[fork][2][0]
    paths[key]=[paths[fork+'>'+next][0],end]
  }
  return linkedCircuit(base,paths,towns)
}
