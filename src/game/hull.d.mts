export type Hull = {
  blockers(paths:Record<string,number[][]>):number[]
  clear(p:number[]):boolean
  visible(a:number[],b:number[]):boolean
  line(a:number[],b:number[]):boolean
  column(x:number,y:number):number[][]
  surfaces(x:number,y:number):{floor:number,ceiling:number,texture:number,u:number,v:number}[]
  bounds:number[]
  texel(hit:{texture:number,u:number,v:number}):number|undefined
  starts:number[][]
}
export function hull(view:DataView):Hull
