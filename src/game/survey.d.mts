export function survey(triangles:{vertices:number[][],texture?:number}[]):{
  bounds:number[]
  surfaces(x:number,y:number):{floor:number,ceiling:number,texture?:number}[]
  clear(point:number[]):boolean
  line(a:number[],b:number[],pass?:number[]):boolean
  column(x:number,y:number):number[][]
  nearby(point:number[],radius:number):Set<unknown>
}
