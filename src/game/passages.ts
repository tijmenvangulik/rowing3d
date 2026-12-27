import type { Point } from './course'

// Scene spawn slots, paired by the connected approaches. The coordinates
// come from the same ZSI that the current room renderer loaded.
export const slots:Record<string,Record<string,number>>={
  spot00:{market_day:7,spot01:1,spot03:2,spot04:3,spot06:4,spot09:5,spot20:6},
  spot20:{spot00:0},spot06:{spot00:0,spot09:1,spot07:7},
  spot09:{spot00:0,spot06:1,spot12:2},spot12:{spot09:0,spot13:15},
  spot13:{spot12:0,spot11:1},spot11:{spot13:0},
  market_day:{spot00:0,spot15:1,shrine:2},spot15:{market_day:0,ganon_tou:1},
  ganon_tou:{spot15:0},shrine:{market_day:0},
  spot01:{spot00:0,spot16:1,spot02:2},spot02:{spot01:0},
  spot16:{spot01:0,spot18:1,spot17:2},spot18:{spot16:0,spot17:1,spot10:3},
  spot17:{spot16:0,spot18:1},spot03:{spot00:0,spot07:2,spot10:4},
  spot07:{spot03:0,spot08:1,spot06:4},spot08:{spot07:2},
  spot04:{spot00:2,spot10:6},spot10:{spot04:0,spot05:1,spot18:6,spot03:7},
  spot05:{spot10:0}
}

export function entrances(data:DataView):Point[] {
  for(let i=16;i+8<=data.byteLength;i+=8) {
    const command=data.getUint8(i)
    if(command===20) break
    if(command!==0) continue
    const base=16+data.getUint32(i+4,true)
    return Array.from({length:data.getUint8(i+1)},(_,n)=>{
      const at=base+n*16
      return [data.getInt16(at+2,true)/64,(data.getInt16(at+4,true)+74)/64,data.getInt16(at+6,true)/64]
    })
  }
  throw Error('Missing scene entrances')
}

